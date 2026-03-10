# CUSTOM DEVELOPMENT FRAMEWORK

## Folder Structure
- `src/presentation/` - route handlers, controllers, API versioning (`/api/v1`), request/response DTO mapping only.
- `src/services/` - business use cases; orchestrates repositories, AI pipelines, billing, and policy checks.
- `src/repositories/` - data access abstractions and query implementations; no business logic.
- `src/infrastructure/` - external adapters (DB, cache, queue, storage, CDN, auth provider, payments, AI providers).
- `src/features/` - feature-isolated modules (each feature includes `service`, `repository`, `schema`, `validation`, `types`).
- `src/ai/` - prompt templates (versioned), model routing/configuration, guardrails, usage metering, evaluation hooks.
- `src/realtime/` - event contracts, publisher/subscriber logic, idempotency keys, reconnection policy handling.
- `src/core/` - shared domain primitives, errors, utilities, cross-feature interfaces.
- `src/config/` - typed environment/config resolution for dev/staging/prod.
- `src/observability/` - structured logging, tracing, metrics emitters, health/readiness/liveness endpoints.
- `src/jobs/` - asynchronous generation workers, retries, dead-letter handling.
- `tests/` - unit (service), integration (critical flows), contract tests for provider boundaries.
- `migrations/` - schema migrations with rollback notes.
- `docs/` - architecture decisions, tenant isolation strategy, data retention, incident procedures.

## Required Modules
- Authentication + RBAC module (roles, permissions, account ownership checks).
- Tenant scoping middleware module (enforce tenant isolation on all tenant-owned resources).
- Subscription and billing abstraction module (plan limits, usage accounting, entitlement checks).
- Account lifecycle module (signup, verification, suspension, cancellation, deletion workflows).
- AI orchestration module (model selection, prompt versioning, safety guardrails, fallback policy).
- Asset ingestion and storage module (upload validation, processing pipeline, CDN publish flow).
- Scroll playback/publish module (link generation, playback metadata, access controls).
- Real-time event module (state updates, progress streaming, throttling, reconnect handling).
- Usage telemetry and quota enforcement module (token usage, inference cost, plan-limit enforcement).
- Audit logging module for sensitive actions (billing changes, role changes, publish/unpublish, data export/delete).

## Infrastructure Requirements
- Stateless API services behind load balancer.
- Primary relational database with UUID PKs, `created_at` and `updated_at`, indexed FKs, indexed `tenant_id`.
- Message broker + background job queue for asynchronous AI generation and media processing.
- Redis (or equivalent) for caching, short-lived coordination, and rate-limiting counters.
- Object storage + CDN for user-uploaded creative assets and published outputs.
- External auth provider integration and payment/subscription provider integration.
- Centralized structured log sink and metrics/tracing backend.
- Separate environments (dev/staging/prod) with isolated configs and secrets.
- Backup and restore workflow documented; migration rollback strategy documented.

## Security Requirements
- Strong typed config; no direct env access outside `src/config/`.
- Secrets in managed secret store; never committed.
- Tenant isolation enforced at middleware + repository query layer; no cross-tenant reads/writes.
- Encryption in transit (TLS) and at rest for databases/object storage.
- Input validation at API boundary before service layer; schema-based validation required.
- Centralized error handling; no raw stack traces to clients; structured error responses only.
- Rate limiting for API and live event channels.
- Audit trails and access logs retained for sensitive account/billing/content actions.
- Copyright/IP abuse handling workflow for uploads and takedown actions.
- Least-privilege service credentials and scoped provider API keys.

## Scaling Strategy
- MVP to growth profile targets 1k-10k users with horizontal API scaling.
- Keep request path thin; move heavy generation/media tasks to async workers.
- Introduce queue-based backpressure and concurrency controls by plan tier.
- Cache read-heavy metadata and playback configuration paths.
- Partition workload by tenant and project; enforce per-tenant quotas.
- Define SLOs for generation latency and publish-link playback readiness.
- Add read replicas and queue worker autoscaling as usage grows.
- Maintain model routing by quality/cost tier to control inference spend.

## Observability Standards
- Structured JSON logs with correlation ID per request/job/event.
- Health, readiness, and liveness probes exposed.
- Metrics required: request latency, error rate, queue depth, worker success/failure, retry counts, token usage, inference cost, tenant quota utilization.
- Distributed tracing across API -> worker -> AI provider -> storage pipeline.
- Alerting thresholds for error spikes, queue saturation, provider failures, and abnormal cost growth.
- Audit log searchability for security and billing investigations.
- Periodic quality telemetry for AI output consistency and regeneration rates.

## Governance Rules
- Enforce strict layering: Presentation -> Service -> Repository -> Infrastructure.
- No business logic in controllers/routes or infrastructure adapters.
- Services may call repositories; repositories never call services.
- Feature isolation required; no direct cross-feature imports; shared logic only in `src/core/`.
- API versioning required (`/api/v1` minimum).
- Every schema change must ship via migration with rollback plan.
- Unit tests required for service logic; integration tests required for critical user flows.
- Architectural drift review required after major feature additions.
- Tenant isolation strategy, retention policy, and backup policy must remain documented and current.

## Prohibited Patterns
- Business logic in controllers/handlers.
- Direct database access from presentation layer.
- Cross-tenant queries or missing `tenant_id` filters.
- Global mutable shared state.
- Silent error swallowing or unstructured ad-hoc error formats.
- Hardcoded secrets or direct env reads outside config module.
- Circular dependencies between layers/features.
- Unversioned prompts or hardcoded model/provider selection.
- Tight coupling to a single AI provider without abstraction/fallback.
