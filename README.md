# Donna

Donna is a personal agentic assistant — voice-first, with near-human skills.

## Architecture

A single Next.js frontend serves both the public marketing site and the
signed-in product, with a FastAPI backend behind it.

- **`/`** — marketing/landing pages (server-rendered, SEO-friendly)
- **`/app`, `/app/history`, `/app/settings`** — the product UI (client-rendered)
- **`/api/*`** — proxied to the FastAPI backend (via Next.js rewrites)

```
backend/            FastAPI app
frontend/           Next.js 16 app (App Router, Tailwind v4 + DaisyUI)
  src/app/          routes (/, /app/*)
  src/stores/       client state (Zustand)
Dockerfile          multi-stage: backend, frontend (dev), web (Next standalone)
docker-compose.yml  local dev (frontend + backend)
```

## Requirements

- Node.js 20+
- Python 3.11+
- Docker (optional, for containerized dev/prod)
- MongoDB (provided automatically via Docker Compose)

## Configuration

Copy `.env.example` to `.env` and fill in strong secrets:

```bash
cp .env.example .env
# generate a strong value:
python3 -c "import secrets,string;a=string.ascii_letters+string.digits;print(''.join(secrets.choice(a) for _ in range(40)))"
```

`.env` is git-ignored and must never be committed. The MongoDB container
bootstraps with the root credentials, then a least-privilege application user
(`MONGO_APP_USERNAME`) scoped to the app database is created via
[`deploy/mongo-init.sh`](deploy/mongo-init.sh). The backend connects only with
that app user — never root.

## Waitlist API

`POST /waitlist` (proxied from the frontend as `/api/waitlist`) stores signups
in MongoDB. Security measures: Pydantic `EmailStr` validation, a unique
case-insensitive email index (idempotent, no enumeration on duplicates),
per-IP rate limiting (`WAITLIST_RATE_LIMIT`, default 5/min), restrictive CORS
and trusted-host middleware, security headers, and disabled API docs in
production.

## Local development

Install dependencies:

```bash
make install
```

Run the backend (http://localhost:8000) and frontend (http://localhost:3000)
in separate terminals:

```bash
make dev-backend
make dev-frontend
```

The frontend proxies `/api/*` to the backend. Override the backend location
with the `BACKEND_URL` environment variable (defaults to `http://localhost:8000`).

### With Docker

```bash
make dev-docker        # docker compose watch (frontend on :3000)
```

## Production

```bash
make build-prod        # build images
make run-prod          # start (web on :80, backend internal)
```

The `web` image runs the Next.js standalone server; `BACKEND_URL` points it at
the `backend` service.
