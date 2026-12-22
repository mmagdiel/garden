package main

import (
	"errors"
	"fmt"
	"os"

	"github.com/pocketbase/pocketbase/core"
)

// ensureSuperuser makes the environment the source of truth for the dashboard login:
// it creates the superuser, or updates the password if it no longer matches.
func ensureSuperuser(app core.App) error {
	email, password := os.Getenv("PB_SUPERUSER_EMAIL"), os.Getenv("PB_SUPERUSER_PASSWORD")
	if email == "" && password == "" {
		return nil
	}
	if email == "" || password == "" {
		return errors.New("set both PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD, or neither")
	}

	record, err := app.FindAuthRecordByEmail(core.CollectionNameSuperusers, email)
	if err != nil {
		collection, err := app.FindCollectionByNameOrId(core.CollectionNameSuperusers)
		if err != nil {
			return err
		}
		record = core.NewRecord(collection)
		record.SetEmail(email)
	} else if record.ValidatePassword(password) {
		return nil // saving again would close the open sessions
	}
	record.SetPassword(password)
	if err := app.Save(record); err != nil {
		return fmt.Errorf("could not save the superuser: %w", err)
	}
	return nil
}
