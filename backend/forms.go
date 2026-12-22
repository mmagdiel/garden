package main

import (
	"net/http"
	"strings"

	"github.com/pocketbase/dbx"
	"github.com/pocketbase/pocketbase/core"
)

// honeypotField is an input that people never see. It is not in the schema, so it is never stored.
const honeypotField = "website"

func bindForms(app core.App) {
	app.OnRecordCreateRequest(formCollections...).BindFunc(func(e *core.RecordRequestEvent) error {
		info, err := e.RequestInfo()
		if err != nil {
			return e.BadRequestError("Invalid request.", err)
		}
		if value, ok := info.Body[honeypotField]; ok {
			if text, isText := value.(string); !isText || strings.TrimSpace(text) != "" {
				return e.BadRequestError("Invalid request.", nil)
			}
		}
		return e.Next()
	})

	// Subscribing twice gets the same answer as the first time, so nobody can find out who is on the list.
	app.OnRecordCreateRequest(subscribersCollection).BindFunc(func(e *core.RecordRequestEvent) error {
		_, err := e.App.FindFirstRecordByFilter(subscribersCollection, "email:lower = {:email}",
			dbx.Params{"email": strings.ToLower(e.Record.GetString("email"))})
		if err != nil {
			// Saved here and not with e.Next(), which would answer with the new record.
			if err := e.App.Save(e.Record); err != nil {
				return e.BadRequestError("Failed to create record", err)
			}
		}
		return e.NoContent(http.StatusNoContent)
	})
}
