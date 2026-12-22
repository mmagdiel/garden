# mmagdiel.com

Personal site of Magdiel Márquez Hernández, in Spanish and English.

| Folder | What it holds |
|---|---|
| `frontend/` | Static site: Astro and Tailwind CSS |
| `backend/` | PocketBase as a Go library: stores the forms and serves the site |
| `deploy/` | Dockerfile and docker-compose for Coolify |
| `docs/` | `SPEC.md`, the design system, and templates for new projects |

The site is compiled into the backend's binary, so production is one container, one port (8090) and one volume.

## Local work

```sh
make api                      # API at http://127.0.0.1:8090, dashboard at /_/
cd frontend && npm run dev    # site at http://localhost:4321, sends the forms to the API
make run                      # or everything together, as in production
make test
```

To create the local superuser, set `PB_SUPERUSER_EMAIL` and `PB_SUPERUSER_PASSWORD` before `make api`.

## Collections

`leads`, `messages` and `subscribers`, in `backend/collections.go`. Anyone can create a record; only the superuser can read them. Each one accepts 5 submissions a minute per IP. To change a collection, add a new migration: never edit one that is already in production.

## Deploy on Coolify

1. New resource from this repository, build pack **Docker Compose**.
2. Base directory `/deploy`, compose location `/docker-compose.yml`.
3. Environment variables: those in `deploy/.env.example`. The first two are required.
4. Domain of the `garden` service: `https://mmagdiel.com:8090`. The port tells the proxy where to send visitors; it does not show in the URL.

The data lives in the `pb_data` volume. Turn on backups in the dashboard, under Settings.
