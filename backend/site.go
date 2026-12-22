package main

import (
	"embed"
	"errors"
	"io/fs"
	"net/http"
	"strings"

	"github.com/pocketbase/pocketbase/apis"
	"github.com/pocketbase/pocketbase/core"
	"github.com/pocketbase/pocketbase/tools/router"
)

// embedded holds frontend/dist, copied to public/ before compiling.
//
//go:embed all:public
var embedded embed.FS

// serveSite answers every path that is not /api/ or /_/ with the site.
func serveSite(se *core.ServeEvent) error {
	site, err := fs.Sub(embedded, "public")
	if err != nil {
		return err
	}
	se.Router.GET("/{path...}", siteHandler(site)).Bind(apis.Gzip())
	return nil
}

func siteHandler(site fs.FS) func(*core.RequestEvent) error {
	static := apis.Static(site, false)
	return func(e *core.RequestEvent) error {
		path := e.Request.URL.Path
		// Astro puts a hash in these names, so a change is always a new file.
		if strings.HasPrefix(path, "/_astro/") {
			if _, err := fs.Stat(site, strings.TrimPrefix(path, "/")); err == nil {
				e.Response.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
			}
		} else {
			e.Response.Header().Set("Cache-Control", "no-cache")
		}
		err := static(e)
		if !errors.Is(err, router.ErrFileNotFound) || strings.HasPrefix(path, "/api/") {
			return err
		}
		page := "404.html"
		if strings.HasPrefix(path, "/en/") {
			page = "en/404/index.html"
		}
		content, readErr := fs.ReadFile(site, page)
		if readErr != nil {
			return err
		}
		return e.HTML(http.StatusNotFound, string(content))
	}
}
