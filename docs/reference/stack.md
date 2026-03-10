# APPLICATION STACK

## Core Technologies
- Frontend: React + TypeScript
- Backend: Node.js + TypeScript (Express)
- Database: PostgreSQL
- Runtime validation: Zod
- Configuration: dotenv with typed config module

## Architecture Support Services
- Cache/rate limiting: Redis (planned)
- Queue/broker: managed queue (planned)
- Object storage + CDN: S3-compatible storage + CDN (planned)
- Auth provider: external provider integration (planned)
- Billing provider: external payment/subscription provider (planned)

## Dependency Baseline
- Runtime dependencies: `express`, `zod`, `pg`, `dotenv`, `react`, `react-dom`
- Dev dependencies: `typescript`, `tsx`, `@types/node`, `@types/express`, `@types/react`, `@types/react-dom`

## Environment Targets
- `dev`
- `staging`
- `production`
