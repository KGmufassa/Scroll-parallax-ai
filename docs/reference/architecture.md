# APPLICATION ARCHITECTURE DOCUMENT

This document defines how the application MUST be structured, organized, and implemented.

It serves as the engineering contract for build consistency and long-term maintainability.

---

# 1. Architectural Philosophy

## 1.1 Design Principles

- Separation of Concerns
- Single Responsibility
- Stateless Services (where possible)
- Explicit Dependency Boundaries
- Configuration over Hardcoding
- Observability by Default
- Security by Design
- Testability First

Implementation enforcement:
- Every feature follows `controller -> service -> repository` call direction only.
- All external providers (AI, billing, storage, auth) are accessed through infrastructure adapters.
- All long-running operations are asynchronous jobs and never block request threads.

---

# 2. Project Structure (Enforced Layout)

## 2.1 Root Directory Layout

/src
/app -> Route definitions / entry layer
/modules -> Feature-based domain modules
/core -> Shared domain logic
/infrastructure -> External systems (DB, cache, APIs)
/interfaces -> Controllers, API handlers, DTOs
/config -> Environment config
/lib -> Utilities (pure functions only)
/types -> Global types/interfaces
/tests -> Unit & integration tests

No business logic allowed in `/app`.

Additional enforced directories for this system:
- `/src/jobs` for queue consumers and job orchestrators.
- `/src/realtime` for SSE/WebSocket event emitters and contracts.
- `/src/observability` for logging/tracing/metrics wrappers.

---

## 2.2 Module Structure (Feature-Based)

Each domain module must follow:

/modules/{feature}/
index.ts
service.ts
repository.ts
schema.ts
types.ts
validator.ts

### Rules:
- `service.ts` = business logic only
- `repository.ts` = database access only
- `schema.ts` = DB models
- `validator.ts` = input validation
- `types.ts` = module-specific types
- No cross-module imports except through public exports

Required MVP modules:
- `auth`
- `projects`
- `uploads`
- `generation`
- `editor`
- `publish`
- `billing`
- `usage`
- `audit`

---

# 3. Layered Architecture

## 3.1 Layer Responsibilities

### Presentation Layer
- Handles HTTP / UI input
- No business logic
- Calls service layer only
- Converts transport DTOs to internal command/query objects

### Service Layer
- Contains core business rules
- Orchestrates repositories
- No framework-specific code
- Enforces entitlements, quotas, and tenant boundaries before state mutation

### Repository Layer
- Handles persistence only
- No business rules
- Applies `tenant_id` filters on every tenant-scoped read/write

### Infrastructure Layer
- DB connection
- Cache
- Message queues
- Third-party APIs
- Provider adapters for AI/auth/billing/storage

---

# 4. Frontend Architecture

## 4.1 Structure

/src
/app
/components
/features
/hooks
/state
/services
/styles

### Rules:
- No API calls inside components
- All API calls in `/services`
- All global state in `/state`
- Components must be dumb/presentational when possible

MVP state slices:
- `auth`
- `projectComposer`
- `generationJob`
- `editorSettings`
- `publishStatus`
- `billingEntitlements`

Rendering strategy:
- Canvas/WebGL preview renderer isolated in `features/editor`.
- Scroll playback engine must consume server-generated scene config without client-side schema mutation.

---

# 5. API Design Conventions

## 5.1 REST Standards

- `/api/v1/`
- Noun-based endpoints
- No verbs in routes
- Proper HTTP status codes

Required endpoint groups:
- `/api/v1/projects`
- `/api/v1/jobs`
- `/api/v1/publish`
- `/api/v1/billing`
- `/api/v1/webhooks`

## 5.2 Validation

- All requests validated before reaching service layer
- Schema validation required

Validation enforcement:
- Reject invalid payloads with `422` and structured error format `{ code, message, details, request_id }`.
- Reject unauthorized calls with `401`; forbidden tenant/resource access returns `403` or `404`.

---

# 6. Database Design Standards

## 6.1 Conventions

- Snake_case tables
- UUID primary keys
- Timestamps required:
  - created_at
  - updated_at

Required multi-tenant rules:
- All tenant-owned tables include `tenant_id` (indexed).
- Soft delete for project-owned content via `deleted_at`.

## 6.2 Indexing Strategy

- Index foreign keys
- Index frequently filtered columns
- Avoid premature over-indexing

Required MVP indexes:
- `projects(tenant_id, status)`
- `project_images(project_id, sequence_index)`
- `generation_jobs(project_id, status, created_at)`
- `usage_records(tenant_id, period_key)`
- `published_links(slug)` unique

---

# 7. Configuration Management

- No environment variables accessed directly in business logic
- All config centralized in `/config`
- Strict typing of config values

Startup requirements:
- Application fails fast if required variables are missing.
- Separate config sets for `dev`, `staging`, `production`.
- Secrets loaded from managed secret store only.

---

# 8. Error Handling

- Centralized error handler
- No raw error leakage to client
- Structured error responses

Required error taxonomy:
- `VALIDATION_ERROR`
- `AUTH_ERROR`
- `TENANT_SCOPE_ERROR`
- `QUOTA_EXCEEDED`
- `PROVIDER_FAILURE`
- `NOT_FOUND`

Async job failures:
- Retries: max 3 with exponential backoff.
- Terminal failures routed to dead-letter queue with operator metadata.

---

# 9. Logging & Observability

- Structured JSON logs
- Correlation IDs
- Request tracing
- Error logging with stack traces
- Health check endpoint required

Mandatory telemetry:
- API: latency, status code counts, error rates.
- Jobs: queue depth, processing duration, failure rate by provider/model.
- Billing/usage: quota checks, plan-limit denials.
- Quality: generation success vs regeneration rate.

Health endpoints:
- `/health/live`
- `/health/ready`

---

# 10. Testing Strategy

## 10.1 Unit Tests
- Service layer tested independently
- Repository mocked

Required coverage targets:
- Service layer >= 80% line coverage for critical modules (`generation`, `publish`, `billing`, `usage`).

## 10.2 Integration Tests
- DB integration tests
- API endpoint tests

Required integration scenarios:
- Tenant isolation enforcement.
- Trial expiration and entitlement denial.
- Generation job lifecycle (`queued -> processing -> needs_fix/ready/failed`).
- Publish blocked until fix pass complete.

## 10.3 Test Placement

/tests/unit
/tests/integration

---

# 11. DevOps & Deployment

- Separate environments: dev, staging, production
- CI must:
  - Lint
  - Type-check
  - Run tests
- No direct deploys to production
- Feature flags for risky changes

Deployment topology:
- Stateless API service behind load balancer.
- Separate worker service pool for AI/media jobs.
- Redis for cache, rate-limit counters, and lightweight coordination.
- Managed queue for job dispatch.
- S3-compatible object storage + CDN for assets.

Release policy:
- Rolling or blue/green deployment with health gate.
- Migrations executed in controlled step before traffic shift.

---

# 12. Security Standards

- Rate limiting
- Input sanitization
- JWT validation
- Secure cookies
- CSRF protection
- Secrets never committed

Additional required controls:
- Private-by-default project visibility.
- Repository-level tenant scoping on every query.
- Webhook signature verification for billing events.
- Audit logging for publish/unpublish, plan changes, and account deletion.

---

# 13. Performance Strategy

- Caching layer defined
- Lazy loading where possible
- Avoid N+1 queries
- Background job processing for heavy tasks

Concrete performance targets:
- Non-generation API P95 <= 300 ms at 200 RPS baseline.
- Generation enqueue acknowledgment <= 2 seconds.
- Preview rendering >= 30 FPS on supported desktop baseline.

Cost-performance controls:
- Per-plan generation concurrency caps.
- Model routing by mode (`fast`, `balanced`, `high_quality`).

---

# 14. Scaling Plan

## 14.1 Horizontal Scaling

- Stateless API servers
- External session store

MVP to growth plan:
- Scale API by request load.
- Scale workers by queue depth and provider budget thresholds.
- Apply backpressure when queue age exceeds configured threshold.

## 14.2 Database Scaling

- Read replicas
- Query optimization
- Partitioning if needed

Scaling milestones:
- 0-10k users: primary DB + read replica optional.
- >10k users: add read replica for public payload reads and analytics queries.
- >50k users: evaluate partitioning `usage_records` by `period_key` and archival strategy.

---

# 15. Anti-Patterns (Prohibited)

- Business logic in controllers
- Cross-module circular imports
- Hardcoded secrets
- Global mutable state
- Direct DB queries inside controllers
- Silent error swallowing

Additional prohibited patterns:
- Direct provider SDK calls from service layer without adapter boundary.
- Missing `tenant_id` predicates on tenant-owned repository operations.
- Blocking HTTP request on long-running generation tasks.

---

# 16. Architectural Trade-offs

Document:
- Why specific technologies were chosen
- What constraints influenced decisions
- What future refactors may be required

Trade-offs for MVP:
- Third-party AI APIs chosen over self-hosted models to reduce time-to-market; increases variable cost and provider dependency.
- Monolithic modular backend chosen over microservices to simplify delivery; may require extraction of `generation` and `publish` services later.
- Desktop-first editor chosen to maximize quality and tooling depth; delays full mobile creation support.
- Manual fix pass required before publish to protect output quality; adds user effort but reduces poor public outputs.

---

# 17. Future Evolution

- Multi-tenant expansion
- Event-driven migration
- Microservice extraction plan
- AI/LLM integration plan (if applicable)

Planned evolution path:
- Add direct mask editing in advanced mode (v2).
- Introduce lightweight mobile editing mode.
- Expand policy controls from terms-only IP posture to moderation workflows.
- Migrate from single queue to domain queues (`generation`, `publish`, `billing-events`) as volume grows.
