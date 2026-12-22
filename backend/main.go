// The backend of mmagdiel.com: PocketBase as a library, with the built site inside the binary.
package main

import (
	"log"

	"github.com/pocketbase/pocketbase"
	"github.com/pocketbase/pocketbase/core"
)

func main() {
	app := pocketbase.New()
	setup(app)
	if err := app.Start(); err != nil {
		log.Fatal(err)
	}
}

// setup is everything the app adds to PocketBase. The tests use it too.
func setup(app core.App) {
	bindForms(app)
	bindNotifications(app)

	// Migrations have already run when this hook fires.
	app.OnServe().BindFunc(func(se *core.ServeEvent) error {
		if err := ensureSuperuser(se.App); err != nil {
			return err
		}
		if err := applyMailSettings(se.App); err != nil {
			return err
		}
		if err := serveSite(se); err != nil {
			return err
		}
		return se.Next()
	})
}
