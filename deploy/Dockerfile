# syntax=docker/dockerfile:1
# Build context: the root of the repository.

# 1) The static site
FROM node:22-alpine AS web
WORKDIR /web
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ .
RUN npm run build

# 2) One Go binary with the site inside
FROM golang:1.27-alpine AS api
WORKDIR /src
COPY backend/go.mod backend/go.sum ./
RUN go mod download
COPY backend/ .
COPY --from=web /web/dist/ ./public/
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/server .

# 3) What runs in production
FROM alpine:3.22
RUN apk add --no-cache ca-certificates tzdata && adduser -D -u 10001 app && mkdir -p /pb/pb_data && chown -R app /pb
WORKDIR /pb
COPY --from=api /out/server ./server
USER app
VOLUME /pb/pb_data
EXPOSE 8090
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s CMD wget -qO /dev/null http://127.0.0.1:8090/api/health || exit 1
CMD ["./server", "serve", "--http=0.0.0.0:8090", "--dir=/pb/pb_data"]
