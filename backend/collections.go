package main

import (
	"github.com/pocketbase/pocketbase/core"
	"github.com/pocketbase/pocketbase/migrations"
	"github.com/pocketbase/pocketbase/tools/types"
)

// One collection per form. The names are part of the URL that the frontend calls.
const (
	leadsCollection       = "leads"
	messagesCollection    = "messages"
	subscribersCollection = "subscribers"
)

var formCollections = []string{leadsCollection, messagesCollection, subscribersCollection}

// The values match src/components/forms/NeedsForm.astro.
func init() {
	// The name is what PocketBase stores as applied: never change it. A schema change is a new migration.
	migrations.Register(createCollections, dropCollections, "1766430000_create_collections.go")
}

func createCollections(app core.App) error {
	fields := map[string][]core.Field{
		leadsCollection: {
			&core.SelectField{Name: "need", Required: true, MaxSelect: 1, Values: []string{"landing", "app", "ai", "improve", "unsure"}},
			&core.SelectField{Name: "stage", Required: true, MaxSelect: 1, Values: []string{"idea", "defined", "live"}},
			&core.SelectField{Name: "when", Required: true, MaxSelect: 1, Values: []string{"now", "months", "open"}},
			&core.TextField{Name: "name", Required: true, Max: 120},
			&core.TextField{Name: "phone", Required: true, Max: 30, Pattern: `^\+?[0-9 ()\-]{7,30}$`},
		},
		messagesCollection: {
			&core.TextField{Name: "name", Required: true, Max: 120},
			&core.EmailField{Name: "email", Required: true},
			&core.TextField{Name: "message", Required: true, Max: 5000},
		},
		subscribersCollection: {
			&core.EmailField{Name: "email", Required: true},
		},
	}

	settings := app.Settings()
	settings.Meta.AppName = "mmagdiel.com"
	settings.Meta.AppURL = "https://mmagdiel.com"
	settings.RateLimits.Enabled = true
	// The proxy in front (Traefik in Coolify) adds the visitor's IP last.
	settings.TrustedProxy.Headers = []string{"X-Forwarded-For"}
	settings.TrustedProxy.UseLeftmostIP = false

	for _, name := range formCollections {
		collection := core.NewBaseCollection(name)
		collection.Fields.Add(fields[name]...)
		collection.Fields.Add(
			&core.SelectField{Name: "lang", MaxSelect: 1, Values: []string{"es", "en"}},
			&core.TextField{Name: "page", Max: 300},
			&core.AutodateField{Name: "created", OnCreate: true},
		)
		// Anyone can send a form. Only superusers read, change or delete: the other rules stay nil.
		collection.CreateRule = types.Pointer("")
		if name == subscribersCollection {
			collection.AddIndex("idx_subscribers_email", true, "email COLLATE NOCASE", "")
		}
		if err := app.Save(collection); err != nil {
			return err
		}
		settings.RateLimits.Rules = append(settings.RateLimits.Rules, core.RateLimitRule{
			Label: name + ":create", MaxRequests: 5, Duration: 60,
		})
	}
	return app.Save(settings)
}

func dropCollections(app core.App) error {
	for _, name := range formCollections {
		collection, err := app.FindCollectionByNameOrId(name)
		if err != nil {
			continue // already gone
		}
		if err := app.Delete(collection); err != nil {
			return err
		}
	}
	return nil
}
