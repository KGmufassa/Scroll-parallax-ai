# Scroll Parallax AI

Project scaffold for a multi-tenant scroll-story generation platform with React frontend surfaces and a Node.js TypeScript backend.

## Technology Stack
- React + TypeScript
- Node.js + Express + TypeScript
- PostgreSQL (`pg`)
- Zod validation

## Architecture Summary
- Layered backend flow: presentation -> services -> repositories -> infrastructure.
- Feature isolation under `src/modules` and `src/features`.
- Async-ready structure with `src/jobs` and `src/realtime`.
- Shared observability and config boundaries via `src/observability` and `src/config`.

## Project Structure
- `src/` application source
- `api/`, `components/`, `services/`, `db/`, `lib/`, `config/`, `scripts/`, `tests/`
- `migrations/` database migrations
- `app/main.ts` and `server/index.ts` scaffold entry points

## Setup
1. Install dependencies:
   - `npm install`
2. Copy environment template:
   - `cp .env.example .env`
3. Start local frontend:
   - `npm run dev`
4. Start local API in a second terminal:
   - `npm run dev:api`

## Scripts
- `npm run dev` starts Next.js frontend at `http://localhost:3000`
- `npm run dev:api` starts the Express API
- `npm run build` builds frontend and backend
- `npm run typecheck` runs frontend and backend type checks
