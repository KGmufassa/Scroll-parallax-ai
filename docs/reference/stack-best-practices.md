# STACK BEST PRACTICES

## Stack Overview

- Frontend: React (TypeScript, WebGL/Canvas rendering)
- Backend: Node.js TypeScript service layer (specific framework not yet defined)
- Database: PostgreSQL
- ORM: Not defined in PRD/classification
- Deployment Target: Containerized stateless API + worker services behind load balancer (cloud vendor not fixed)

---

## Recommended Folder Structure

- Use feature-oriented structure to keep domain boundaries clear (`features/projects`, `features/billing`, `features/publish`).
- Split backend by layer: `routes/controllers`, `services`, `repositories`, `integrations`, `workers`, `config`.
- Keep shared cross-cutting modules centralized (`config`, `errors`, `observability`, `auth`).
- Keep React UI components separate from state/data orchestration modules.
- Avoid deep cross-feature imports; expose feature public interfaces.

---

## Service & Layering Patterns

- Keep controllers/HTTP handlers thin; business logic belongs in services.
- Isolate external dependencies (AI provider, billing, storage) behind adapter interfaces.
- Inject dependencies at module composition boundaries (factory/bootstrap wiring), not inside business logic.
- Keep data-access logic in repository modules; do not leak raw DB client across layers.
- For React, keep state transitions explicit and colocated by feature.

---

## Configuration Management

- Load environment variables once at process startup and validate required values.
- Separate config by environment (`dev`, `staging`, `prod`) with explicit defaults only for non-secrets.
- Keep secrets in managed secret storage; never commit or log them.
- Centralize configuration access through a typed config module.
- Fail fast on invalid/missing critical config.

---

## Database Best Practices

- Use normalized schema with clear PK/FK constraints and tenant-scoped keys.
- Add indexes based on query paths (`tenant_id`, `project_id`, status/time fields, sequence fields).
- Use transactions for multi-step state changes (publish, quota consumption, billing-linked updates).
- Apply least-privilege role model in PostgreSQL; avoid broad superuser access.
- Maintain routine VACUUM/ANALYZE and monitor query plans (`EXPLAIN`) for regressions.
- Treat schema changes as migrations with rollback planning.

---

## API Patterns

- Keep versioned API contracts (`/api/v1`) and stable error schema (`code`, `message`, `details`, `request_id`).
- Standardize async job pattern: enqueue -> status endpoint -> stream progress.
- Use idempotency keys for publish and webhook endpoints.
- Validate all request boundaries and return deterministic error codes.
- Propagate correlation/request IDs across API, queue, and workers.

---

## Testing Strategy

- Backend: service unit tests plus integration tests for tenant isolation, quotas, publish flow, and webhook idempotency.
- Use Node's built-in test runner (`node:test`) for stable core test execution.
- Frontend: component behavior tests for editor controls and scene/playback state transitions.
- Add contract tests for third-party adapters (AI, billing, auth, storage).
- Run migration and database integration tests against disposable PostgreSQL instances in CI.

---

## Deployment & DevOps

- Deploy API and workers independently; scale workers by queue depth.
- Use rolling or blue/green rollout with health checks and fast rollback.
- Enforce CI gates: lint, typecheck, tests, migration validation.
- Keep infra and app config environment-isolated with separate secrets per environment.
- Execute migrations in controlled release steps.

---

## Performance Considerations

- Offload generation/composition workloads to background workers.
- Cache read-heavy viewer/project metadata where safe.
- Control concurrency and enforce per-plan limits to protect latency and cost.
- Use streaming/progress updates for long-running jobs.
- Profile frontend render paths and reduce unnecessary re-renders in editor/player.

---

## Security Considerations

- Enforce tenant scoping in every protected query and mutation path.
- Apply strict input validation and centralized error handling.
- Use TLS in transit and encryption at rest for DB/object storage.
- Implement least-privilege credentials and role separation for services.
- Add rate limiting on auth, generation, and public-view endpoints.
- Keep audit logs for sensitive actions (billing, publish/unpublish, entitlement changes).
