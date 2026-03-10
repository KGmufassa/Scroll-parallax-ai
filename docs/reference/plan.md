# APPLICATION BUILD PLAN

## Infrastructure Phase
- Provision core infrastructure: PostgreSQL, Redis, managed queue/broker, object storage + CDN, secrets manager, centralized logs/metrics/tracing, and load balancer.
- Create environment isolation (`dev`, `staging`, `prod`) with separate secrets and billing/AI credentials.
- Scaffold enforced code layout from framework: `src/presentation`, `src/services`, `src/repositories`, `src/infrastructure`, `src/features`, `src/jobs`, `src/realtime`, `src/config`, `src/observability`, `tests`, `migrations`.
- Establish CI/CD gates: lint, type-check, unit tests, integration smoke tests, migration validation, deployment health checks.
- Implement shared foundations: tenant context middleware, structured error format, typed config loader, correlation ID propagation, rate limiting middleware.

## Core Module Setup
- Auth + Identity module: signup/login/session flows through external auth provider; RBAC primitives.
- Tenant Isolation module: tenant resolution and mandatory query scoping helper used by every repository.
- Billing + Entitlements module: trial windows, subscription status sync, plan limits and quota policy checks.
- Usage + Metering module: usage event writer, period aggregation, quota check API used by generation/publish services.
- AI Orchestration module: provider abstraction, mode router (`fast`, `balanced`, `high_quality`), provider metadata capture.
- Asset module: upload validation, media storage adapter, CDN URL issuance, checksum + metadata handling.
- Publish + Playback module: slug generation, visibility controls, published payload API.
- Observability module: logs, traces, metrics wrappers; health endpoints.

## Feature-by-Feature Breakdown
- Feature: Authentication and Identity (FR-1)
  - Module scope: account lifecycle, session exchange, route protection, identity context resolution.
  - Required schema: `users`, `tenants`, optional `user_roles`.
  - Service layer logic: create/attach tenant on first signup, enforce authenticated context for creator APIs, password reset handoff to provider.
  - Repository structure: `user-repository`, `tenant-repository`, role lookup repository.
  - Validation rules: email format, auth token presence and signature, role enum constraints.
  - API endpoints: `POST /api/v1/auth/session`, `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`.
  - Test requirements: unauthenticated access returns `401`; session exchange happy/invalid paths.
  - Security checks: JWT/session validation, secure cookie settings, brute-force/rate limits.
  - Observability hooks: `auth_login_success`, `auth_login_failed`, auth latency, 401 rate.

- Feature: Tenant Isolation (FR-2)
  - Module scope: tenant binding per request and repository-scoped access policy.
  - Required schema: `tenant_id` on all tenant-owned entities.
  - Service layer logic: block cross-tenant resource access before business execution.
  - Repository structure: base tenant-scoped repository utilities consumed by feature repositories.
  - Validation rules: tenant context required for protected routes; resource ownership checks.
  - API endpoints: applied as middleware to all `/api/v1/*` creator routes.
  - Test requirements: cross-tenant read/write attempts return `403` or `404`.
  - Security checks: deny missing tenant context; audit cross-tenant denial events.
  - Observability hooks: tenant-scope-denied counter; suspicious access alerting.

- Feature: Project Creation and Ordered Upload (FR-3)
  - Module scope: create project, upload images, reorder sequence.
  - Required schema: `projects`, `project_images`.
  - Service layer logic: enforce 2-50 image constraints, validate order uniqueness, persist sequence updates atomically.
  - Repository structure: `project-repository`, `project-image-repository`.
  - Validation rules: MIME type whitelist, max file size, sequence indices unique and contiguous.
  - API endpoints: `POST /api/v1/projects`, `POST /api/v1/projects/{id}/images`, `PATCH /api/v1/projects/{id}/sequence`.
  - Test requirements: upload order persistence after reload; invalid sequence rejected.
  - Security checks: tenant ownership of project; upload content-type checks.
  - Observability hooks: upload success/failure, bytes stored, reorder events.

- Feature: AI Generation Modes + Draft Output (FR-4, FR-5)
  - Module scope: generation job enqueue, provider routing, scene metadata production.
  - Required schema: `generation_jobs`, `scene_configs`.
  - Service layer logic: entitlement pre-check, mode-based model selection, async job creation, state transitions, provider metadata capture.
  - Repository structure: `generation-job-repository`, `scene-config-repository`.
  - Validation rules: mode enum validation, minimum image count, project readiness checks.
  - API endpoints: `POST /api/v1/projects/{id}/generate`, `GET /api/v1/jobs/{jobId}`, `GET /api/v1/projects/{id}/scenes`.
  - Test requirements: valid state transitions (`queued`, `processing`, `needs_fix`, `ready`, `failed`); provider metadata persisted.
  - Security checks: per-plan concurrency caps, queue abuse protection.
  - Observability hooks: queue depth, job duration by mode/provider, failure codes, regeneration rate.

- Feature: Manual Fix Pass (FR-6)
  - Module scope: checklist completion gate prior to publish.
  - Required schema: `projects.fix_pass_completed_at`, checklist status payload in project settings.
  - Service layer logic: enforce checklist completion and reject publish attempts when incomplete.
  - Repository structure: project settings repository methods.
  - Validation rules: all checklist items true before complete flag allowed.
  - API endpoints: `POST /api/v1/projects/{id}/fix-pass/complete`.
  - Test requirements: publish blocked until completion; idempotent complete endpoint.
  - Security checks: owner-only update.
  - Observability hooks: fix-pass completion ratio, publish-blocked-by-fix counter.

- Feature: Editor Modes and Scene Settings (FR-7)
  - Module scope: simple/advanced settings persistence and preview payload computation.
  - Required schema: `projects.editor_mode`, `scene_configs` configuration fields.
  - Service layer logic: apply deterministic parameter updates, bounds enforcement, mode-specific editable fields.
  - Repository structure: scene config repository update methods with optimistic concurrency.
  - Validation rules: parameter min/max bounds for intensity, speed, transition timing.
  - API endpoints: `PATCH /api/v1/projects/{id}/settings`.
  - Test requirements: deterministic preview output for fixed input settings.
  - Security checks: settings mutation only for owner tenant.
  - Observability hooks: setting-change events, advanced-mode adoption metrics.

- Feature: Preview and Playback (FR-8)
  - Module scope: browser rendering of stitched scenes with scroll progression.
  - Required schema: read from `scene_configs` and published payload projection.
  - Service layer logic: return normalized playback payload contract.
  - Repository structure: read model repository for playback payload.
  - Validation rules: payload schema version validation before delivery.
  - API endpoints: `GET /api/v1/projects/{id}/preview` (internal/auth) and public viewer payload endpoint.
  - Test requirements: contract tests for scene progression and fallback input handling.
  - Security checks: preview endpoint authenticated; public endpoint only for published visibility states.
  - Observability hooks: viewer load latency, playback error rate, FPS client telemetry ingestion.

- Feature: Publish Hosted Link (FR-9)
  - Module scope: publish/unpublish lifecycle and hosted slug resolution.
  - Required schema: `published_links`.
  - Service layer logic: verify fix pass + entitlements, generate unique slug, idempotent publish/unpublish.
  - Repository structure: `published-link-repository` with unique slug operations.
  - Validation rules: allowed visibility enum, slug uniqueness constraints.
  - API endpoints: `POST /api/v1/projects/{id}/publish`, `POST /api/v1/projects/{id}/unpublish`, `GET /api/v1/p/{slug}`.
  - Test requirements: published link returns `200`; unpublished returns `404/410`.
  - Security checks: idempotency key required; ownership checks on mutations.
  - Observability hooks: publish success rate, slug lookup latency, unpublish events.

- Feature: Billing, Trial, Entitlements (FR-10)
  - Module scope: plan status, trial expiry, entitlement checks, subscription sync.
  - Required schema: `subscriptions`, plan fields on `tenants`.
  - Service layer logic: authorize/deny generation and publish based on plan and trial state.
  - Repository structure: `subscription-repository`, plan policy repository.
  - Validation rules: webhook signature validation, plan enum validation.
  - API endpoints: `GET /api/v1/billing/entitlements`, `POST /api/v1/billing/webhooks`.
  - Test requirements: trial expiry blocks actions; plan upgrade immediately unlocks allowed features.
  - Security checks: signed webhook verification; replay protection.
  - Observability hooks: trial conversions, entitlement denial reasons, webhook failure alerts.

- Feature: Usage Metering and Quotas (FR-11)
  - Module scope: per-job usage writes, monthly aggregation, hard quota enforcement.
  - Required schema: `usage_records` with `period_key`.
  - Service layer logic: write usage on job completion; deny enqueue on cap exceeded.
  - Repository structure: `usage-repository` with aggregate and lock-safe increment methods.
  - Validation rules: metric type enum and non-negative amount validation.
  - API endpoints: internal entitlement/usage checks + surfaced errors on generation endpoint.
  - Test requirements: quota exceeded returns deterministic error code.
  - Security checks: tenant-bound usage accounting; tamper-proof server-side meter writes only.
  - Observability hooks: quota utilization dashboards, daily cost projection.

- Feature: External Integrations (FR-12)
  - Module scope: AI provider adapters, payment provider adapter, storage adapter.
  - Required schema: provider metadata fields in `generation_jobs`, billing IDs in `subscriptions`.
  - Service layer logic: provider failover policy, retryable error classification.
  - Repository structure: integration adapter interfaces in `src/infrastructure` plus persistence repositories.
  - Validation rules: provider response schema checks and webhook payload verification.
  - API endpoints: integration surface already covered in generation and billing endpoints.
  - Test requirements: adapter contract tests; webhook signature verification tests.
  - Security checks: scoped provider keys, outbound timeout/circuit breaker.
  - Observability hooks: provider latency/error metrics and fallback invocation counters.

## Cross-Cutting Concerns
- Enforce architecture layering: presentation -> service -> repository -> infrastructure only.
- Centralize schema validation before service execution and structured error mapping at API boundary.
- Use correlation IDs across API, queue, workers, and provider calls.
- Guarantee migration discipline: every schema change via `migrations` with rollback notes.
- Maintain feature isolation: no direct cross-feature imports except public exports via `index.ts`.

## Performance Strategy
- Asynchronous job pipeline for generation and media processing; never process in request thread.
- Queue backpressure with plan-tier concurrency caps.
- Cache read-heavy viewer metadata and entitlement snapshots.
- Database indexing on `tenant_id`, `project_id`, status, and period keys; avoid N+1 with batched queries.
- Operational SLOs: non-generation API P95 <= 300 ms; enqueue ack <= 2s; preview >= 30 FPS baseline.

## Security Enforcement
- Middleware-level auth + tenant context required for all creator endpoints.
- Repository-level tenant filter enforcement for all tenant-owned tables.
- TLS in transit and encryption at rest for DB/object storage.
- Secret management exclusively via managed secret store; no direct env reads outside `src/config`.
- Signed webhook validation, rate limiting, and audit logs for sensitive events.

## Validation Checklist
- Architecture gate: no business logic in controllers/routes.
- Data gate: all tenant entities include indexed `tenant_id` and timestamp columns.
- API gate: `/api/v1` versioning, deterministic error schema, request validation coverage.
- Security gate: auth, tenant scope, rate limiting, webhook verification, secret scanning pass.
- Testing gate: unit tests for service logic, integration tests for critical flows, provider contract tests.
- Observability gate: dashboards + alerts for latency, errors, queue, provider failures, cost anomalies.

## Deployment Strategy
- Delivery sequence:
  1. Deploy infrastructure baseline and shared foundations.
  2. Roll out core modules (auth, tenant, billing, usage).
  3. Roll out content pipeline (projects/uploads/generation/editor/fix-pass).
  4. Roll out publish/viewer endpoints and CDN integration.
  5. Enable production alerts, SLO monitoring, and launch guardrails.
- Deploy API and workers independently with rolling or blue/green strategy.
- Run migrations as a controlled pre-traffic step; block release on migration/test/health failures.
- Enforce staged promotions: `dev -> staging -> production` with approval gates.
