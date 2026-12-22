# Local helpers. In production the same steps run in deploy/Dockerfile.

# The whole app at http://127.0.0.1:8090, dashboard at /_/
run: build
	cd backend && ./server serve --http=127.0.0.1:8090

# Only the API, for `npm run dev`, which sends /api/ here
api:
	cd backend && go run . serve --http=127.0.0.1:8090

build:
	cd frontend && npm ci && npm run build
	find backend/public -mindepth 1 ! -name .gitkeep -delete
	cp -R frontend/dist/. backend/public/
	cd backend && CGO_ENABLED=0 go build -trimpath -o server .

test:
	cd backend && go vet ./... && go test ./...
	cd frontend && npm run check

.PHONY: run api build test
