package main

import (
	"fmt"
	"html"
	"net/mail"
	"os"
	"strconv"
	"strings"

	"github.com/pocketbase/pocketbase/core"
	"github.com/pocketbase/pocketbase/tools/mailer"
	"github.com/pocketbase/pocketbase/tools/routine"
)

// applyMailSettings copies the SMTP variables to PocketBase. Without SMTP_HOST it changes nothing.
func applyMailSettings(app core.App) error {
	host := os.Getenv("SMTP_HOST")
	if host == "" {
		return nil
	}
	port := 587
	if value := os.Getenv("SMTP_PORT"); value != "" {
		parsed, err := strconv.Atoi(value)
		if err != nil {
			return fmt.Errorf("SMTP_PORT must be a number: %w", err)
		}
		port = parsed
	}
	settings := app.Settings()
	settings.SMTP.Enabled = true
	settings.SMTP.Host = host
	settings.SMTP.Port = port
	settings.SMTP.TLS = port == 465 // 587 upgrades the connection with STARTTLS
	settings.SMTP.Username = os.Getenv("SMTP_USERNAME")
	settings.SMTP.Password = os.Getenv("SMTP_PASSWORD")
	settings.Meta.SenderName = "mmagdiel.dev"
	if from := os.Getenv("SMTP_FROM"); from != "" {
		settings.Meta.SenderAddress = from
	}
	return app.Save(settings)
}

// bindNotifications emails NOTIFY_EMAIL about each new lead and message.
// The record is already saved: a mail error is logged and never reaches the visitor.
func bindNotifications(app core.App) {
	app.OnRecordAfterCreateSuccess(leadsCollection, messagesCollection).BindFunc(func(e *core.RecordEvent) error {
		if to := os.Getenv("NOTIFY_EMAIL"); to != "" && e.App.Settings().SMTP.Enabled {
			app, record := e.App, e.Record
			routine.FireAndForget(func() {
				if err := app.NewMailClient().Send(notification(app, record, to)); err != nil {
					app.Logger().Error("Could not send the notification", "error", err, "record", record.Id)
				}
			})
		}
		return e.Next()
	})
}

func notification(app core.App, record *core.Record, to string) *mailer.Message {
	subject, fields := "Nuevo proyecto en mmagdiel.dev", []string{"name", "phone", "need", "stage", "when", "lang", "page"}
	if record.Collection().Name == messagesCollection {
		subject, fields = "Nuevo mensaje en mmagdiel.dev", []string{"name", "email", "message", "lang", "page"}
	}
	var body strings.Builder
	for _, field := range fields {
		fmt.Fprintf(&body, "<p><strong>%s:</strong> %s</p>\n", field, html.EscapeString(record.GetString(field)))
	}
	meta := app.Settings().Meta
	return &mailer.Message{
		From:    mail.Address{Name: meta.SenderName, Address: meta.SenderAddress},
		To:      []mail.Address{{Address: to}},
		Subject: subject,
		HTML:    body.String(),
	}
}
