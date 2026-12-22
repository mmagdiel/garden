package main

import (
	"net/http"
	"strings"
	"testing"

	"github.com/pocketbase/pocketbase/core"
	"github.com/pocketbase/pocketbase/tests"
)

const (
	validLead    = `{"need":"ai","stage":"idea","when":"now","name":"Ana","phone":"+57 (300) 000-0000","lang":"es","page":"/","website":""}`
	validMessage = `{"name":"Ana","email":"ana@example.com","message":"Hola","lang":"es","page":"/"}`
)

// newApp starts from an empty database, so the migrations run in every test.
func newApp(t testing.TB) *tests.TestApp {
	t.Helper()
	app, err := tests.NewTestApp(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	setup(app)
	return app
}

func recordsURL(collection string) string { return "/api/collections/" + collection + "/records" }

func count(t testing.TB, app core.App, collection string) int64 {
	t.Helper()
	total, err := app.CountRecords(collection)
	if err != nil {
		t.Fatal(err)
	}
	return total
}

func TestForms(t *testing.T) {
	for _, tc := range []struct {
		name, collection, body string
		status                 int
		saved                  int64
	}{
		{"lead", leadsCollection, validLead, 200, 1},
		{"lead without phone", leadsCollection, strings.Replace(validLead, "+57 (300) 000-0000", "", 1), 400, 0},
		{"lead with letters as phone", leadsCollection, strings.Replace(validLead, "+57 (300) 000-0000", "call me now", 1), 400, 0},
		{"lead with an unknown answer", leadsCollection, strings.Replace(validLead, `"ai"`, `"other"`, 1), 400, 0},
		{"lead from a bot", leadsCollection, strings.Replace(validLead, `"website":""`, `"website":"http://spam"`, 1), 400, 0},
		{"message", messagesCollection, validMessage, 200, 1},
		{"message with a bad email", messagesCollection, strings.Replace(validMessage, "ana@example.com", "ana", 1), 400, 0},
		{"subscriber with a bad email", subscribersCollection, `{"email":"ana"}`, 400, 0},
		{"subscriber", subscribersCollection, `{"email":"ana@example.com","lang":"en"}`, 204, 1},
	} {
		(&tests.ApiScenario{
			Name: tc.name, Method: http.MethodPost, URL: recordsURL(tc.collection), Body: strings.NewReader(tc.body),
			ExpectedStatus: tc.status, ExpectedContent: contentFor(tc.status), TestAppFactory: newApp,
			AfterTestFunc: func(t testing.TB, app *tests.TestApp, _ *http.Response) {
				if got := count(t, app, tc.collection); got != tc.saved {
					t.Errorf("saved %d records, want %d", got, tc.saved)
				}
			},
		}).Test(t)
	}
}

func contentFor(status int) []string {
	switch status {
	case 200:
		return []string{`"id":`}
	case 204:
		return nil
	}
	return []string{`"status":400`}
}

func TestSubscribingTwiceLooksTheSame(t *testing.T) {
	(&tests.ApiScenario{
		Name: "same email in capitals", Method: http.MethodPost, URL: recordsURL(subscribersCollection),
		Body: strings.NewReader(`{"email":"ANA@example.com"}`), ExpectedStatus: 204, TestAppFactory: newApp,
		BeforeTestFunc: func(t testing.TB, app *tests.TestApp, _ *core.ServeEvent) {
			collection, err := app.FindCollectionByNameOrId(subscribersCollection)
			if err != nil {
				t.Fatal(err)
			}
			record := core.NewRecord(collection)
			record.Set("email", "ana@example.com")
			if err := app.Save(record); err != nil {
				t.Fatal(err)
			}
		},
		AfterTestFunc: func(t testing.TB, app *tests.TestApp, _ *http.Response) {
			if got := count(t, app, subscribersCollection); got != 1 {
				t.Errorf("saved %d subscribers, want 1", got)
			}
		},
	}).Test(t)
}

func TestVisitorsCannotReadAnything(t *testing.T) {
	for _, collection := range formCollections {
		(&tests.ApiScenario{
			Name: "list " + collection, Method: http.MethodGet, URL: recordsURL(collection),
			ExpectedStatus: 403, ExpectedContent: []string{`"status":403`}, TestAppFactory: newApp,
		}).Test(t)
	}
}

func TestSuperuserFromEnvironment(t *testing.T) {
	app := newApp(t)
	defer app.Cleanup()
	const email = "admin@example.com"

	t.Setenv("PB_SUPERUSER_EMAIL", email)
	t.Setenv("PB_SUPERUSER_PASSWORD", "")
	if ensureSuperuser(app) == nil {
		t.Error("an email without a password must fail")
	}
	// The second password checks that changing the variable changes the login.
	for _, password := range []string{"first-password", "second-password"} {
		t.Setenv("PB_SUPERUSER_PASSWORD", password)
		if err := ensureSuperuser(app); err != nil {
			t.Fatal(err)
		}
		record, err := app.FindAuthRecordByEmail(core.CollectionNameSuperusers, email)
		if err != nil {
			t.Fatal(err)
		}
		if !record.ValidatePassword(password) {
			t.Errorf("%s does not work", password)
		}
		before := record.TokenKey()
		if err := ensureSuperuser(app); err != nil {
			t.Fatal(err)
		}
		again, _ := app.FindAuthRecordByEmail(core.CollectionNameSuperusers, email)
		if again.TokenKey() != before {
			t.Error("a restart with the same password must keep the sessions open")
		}
	}
}

func TestNotificationEscapesTheVisitorsText(t *testing.T) {
	app := newApp(t)
	defer app.Cleanup()
	collection, err := app.FindCollectionByNameOrId(messagesCollection)
	if err != nil {
		t.Fatal(err)
	}
	record := core.NewRecord(collection)
	record.Set("message", "<script>alert(1)</script>")
	message := notification(app, record, "me@example.com")
	if strings.Contains(message.HTML, "<script>") || !strings.Contains(message.HTML, "&lt;script&gt;") {
		t.Errorf("the text is not escaped: %s", message.HTML)
	}
}
