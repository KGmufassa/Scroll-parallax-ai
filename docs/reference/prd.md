# PRODUCT REQUIREMENTS DOCUMENT (TECHNICAL BUILD VERSION)

## 1. Document Control
- Product Name: Scroll Parallax AI
- Version: v1.0
- Status: Approved for Implementation
- Author: OpenCode (AI Assistant)
- Engineering Lead: TBD
- Last Updated: 2026-03-09T04:26:42Z
- Target Release: 2026-Q2 MVP

## 2. System Overview
### 2.1 Product Summary
Scroll Parallax AI is a desktop-first, multi-tenant SaaS web application for individual creators/artists. Users upload an ordered sequence of images, generate an AI-assisted parallax story draft, refine the output in a two-mode editor (simple/advanced), and publish a hosted interactive scroll link.

### 2.2 Problem Definition
Creators using static image sequences cannot easily produce immersive, scroll-native storytelling without high manual effort or advanced animation skills. Existing tools are either low quality, too complex, or not optimized for action storytelling.

### 2.3 System Scope
#### In Scope (MVP)
- Account-based multi-tenant web platform with trial and subscription plans.
- Ordered multi-image upload and project creation.
- AI generation pipeline using third-party model APIs for depth/layer/motion inference.
- Manual fix pass before publish.
- Two editing modes (simple and advanced parameter controls).
- Hosted interactive publish links with real-time playback behavior in browser.
- Usage metering and monthly limits enforcement.
- Basic security posture suitable for MVP (private-by-default projects, basic access control).

#### Out of Scope
- Direct mask painting/path editing (planned for v2).
- Native mobile creation apps.
- Automated copyright detection/blocking.
- Team collaboration, shared workspaces, and enterprise SSO.
- Social network direct publishing integrations.

## 3. Functional Requirements
Use numbered format:
FR-1: Authentication & Identity
- The system shall support user signup, login, password reset, and session management via an external auth provider.
- The system shall require authentication for all creator actions except viewing public published links.
- Testability: Verify unauthorized API requests return `401`; authenticated requests include user identity and tenant context.

FR-2: Tenant Isolation
- The system shall enforce tenant scoping for all user-owned resources (`projects`, `uploads`, `renders`, `published_links`, `usage_records`).
- The system shall prevent cross-tenant reads/writes at middleware and repository layers.
- Testability: Cross-tenant access integration tests must return `403` or `404` for non-owned resource IDs.

FR-3: Project Creation and Ordered Upload
- The system shall allow users to create a project and upload 2-50 images per project in explicit user-defined order.
- The system shall persist the sequence order and allow reorder before generation.
- Testability: Upload order remains stable after refresh and is reflected in generation input payload.

FR-4: AI Generation Modes
- The system shall offer at least three generation modes: `fast`, `balanced`, and `high_quality`.
- The system shall submit generation jobs asynchronously and expose progress states (`queued`, `processing`, `needs_fix`, `ready`, `failed`).
- Testability: For each mode, job transitions and final status are observable in API and UI.

FR-5: AI Draft Output
- The system shall generate scene metadata including inferred depth/layer groupings, motion vectors, and transition data for stitched scrolling.
- The system shall store model/provider metadata per generation for auditability.
- Testability: Generated project payload includes non-null scene config objects and provider/version fields.

FR-6: Manual Fix Pass
- The system shall require creators to complete a manual fix pass checklist before publish.
- The checklist shall include scene order verification, motion intensity review, and transition continuity review.
- Testability: Publish endpoint rejects requests until checklist completion flag is true.

FR-7: Editor Modes
- The system shall provide `simple` mode controls (global parallax intensity, scroll speed, transition smoothness).
- The system shall provide `advanced` mode controls (per-scene depth strength, layer weighting, transition timing) without direct mask editing.
- Testability: Parameter updates persist and modify preview rendering deterministically.

FR-8: Preview and Playback
- The system shall render an interactive preview in browser matching publish behavior.
- The player shall support mouse wheel/trackpad scroll and touch scroll fallback.
- Testability: Playback contract tests validate deterministic scene progression for fixed settings.

FR-9: Publish Hosted Link
- The system shall publish projects to unique hosted URLs and support unpublish/republish.
- Published links shall be viewable without login unless user marks visibility as private/unlisted.
- Testability: Published URL returns HTTP 200 and correct project content; unpublished link returns HTTP 404/410.

FR-10: Billing, Trial, and Entitlements
- The system shall enforce a time-limited trial and block generation/publish when trial expires unless upgraded.
- The system shall support monthly subscription plans with plan-specific limits (project count, monthly processing quota, quality access).
- Testability: Entitlement checks are enforced server-side and validated with plan-switch integration tests.

FR-11: Usage Metering and Quotas
- The system shall meter generation usage per project/job and aggregate monthly totals per account.
- The system shall enforce strict monthly usage caps and return clear error codes/messages when limits are exceeded.
- Testability: Quota breach tests confirm generation job creation is rejected with a deterministic error code.

FR-12: External Integrations
- The system shall integrate with third-party AI APIs via provider abstraction and fallback policy.
- The system shall integrate with payment provider webhook processing for subscription state.
- The system shall integrate with object storage + CDN for uploaded and published assets.
- Testability: Provider adapters have contract tests and webhook signature verification tests.

## 4. Non-Functional Requirements
### Performance
- P95 API latency for non-generation endpoints shall be <= 300 ms under 200 RPS baseline load.
- Preview interactions shall maintain >= 30 FPS on baseline target devices for supported scene complexity.
- Generation queue acknowledgement shall complete within <= 2 seconds.

### Scalability
- Architecture shall support MVP to 10k users with horizontal API scaling and autoscaled worker pools.
- Queue-based backpressure shall prevent worker overload; per-plan concurrency limits shall be enforced.

### Reliability
- Availability target for core API and publish-view endpoints: 99.5% monthly.
- Background jobs shall implement retry with exponential backoff and dead-letter queue after max retries.
- Idempotency keys shall be required for publish and payment webhook handlers.

### Security
- TLS required in transit; encryption at rest required for DB and object storage.
- Secrets must be stored in managed secret manager; no secrets in code or logs.
- Centralized input validation and structured error handling shall be mandatory.
- Role checks and tenant checks shall execute on every protected endpoint.

### Compliance
- Baseline non-regulated compliance posture: Terms of Service, Privacy Policy, and takedown workflow.
- Payment card handling shall be delegated to payment provider-hosted components to minimize PCI scope.
- Data export/delete endpoints shall exist for user account closure workflows.

## 5. System Architecture
### High-Level Architecture
- Web frontend (desktop-first SPA) communicates with versioned API (`/api/v1`).
- API layer handles auth, entitlement checks, project CRUD, and publish operations.
- Async worker pipeline processes AI generation and media composition jobs from queue.
- Storage layer uses relational DB for metadata and object storage + CDN for assets.
- Real-time progress updates delivered via SSE or WebSocket channel.

### Technology Stack
- Frontend: TypeScript + React + WebGL/Canvas rendering.
- Backend API: TypeScript service framework (Node.js runtime), layered architecture.
- Database: PostgreSQL.
- Cache/Coordination: Redis.
- Queue: managed queue/broker (e.g., SQS, RabbitMQ, or equivalent).
- Storage/CDN: S3-compatible object storage + CDN.
- Auth: external identity provider.
- Billing: external subscription/payment provider.
- AI: third-party model APIs (provider-abstraction required).

### Data Model Overview
- Multi-tenant model keyed by `tenant_id` on all user-owned entities.
- Core entities: `users`, `tenants`, `subscriptions`, `projects`, `project_images`, `generation_jobs`, `scene_configs`, `published_links`, `usage_records`, `audit_logs`.
- Soft-delete for projects and generated artifacts; hard-delete for account closure workflows.

### API Design
- REST JSON API with explicit versioning at `/api/v1`.
- Long-running tasks exposed through job resources and event streams.
- Error schema standardized across all endpoints (`code`, `message`, `details`, `request_id`).

### Deployment Strategy
- Separate dev/staging/prod environments with isolated infra and secrets.
- Stateless API instances behind load balancer.
- Independent worker deployment with autoscaling by queue depth.
- Blue/green or rolling deploy strategy with health gate checks.

## 6. Data Model Design
### Core Entities
- `users(id, tenant_id, email, status, created_at, updated_at)`
- `tenants(id, name, plan_id, trial_ends_at, created_at, updated_at)`
- `subscriptions(id, tenant_id, provider_customer_id, provider_subscription_id, status, period_end)`
- `projects(id, tenant_id, title, status, editor_mode, visibility, created_at, updated_at)`
- `project_images(id, project_id, sequence_index, storage_key, width, height, checksum)`
- `generation_jobs(id, project_id, mode, provider, provider_model, status, error_code, started_at, finished_at)`
- `scene_configs(id, project_id, scene_index, depth_strength, motion_profile, transition_ms, config_json)`
- `published_links(id, project_id, slug, status, published_at, unpublished_at)`
- `usage_records(id, tenant_id, metric_type, amount, source_job_id, period_key)`
- `audit_logs(id, tenant_id, actor_user_id, action, resource_type, resource_id, metadata_json, created_at)`

### Relationships
- One `tenant` has many `users`, `projects`, `usage_records`, `audit_logs`.
- One `project` has many `project_images`, `generation_jobs`, `scene_configs`.
- One `project` has zero or one active `published_link` in MVP.
- One `tenant` has one active `subscription` in MVP.

### Migration Plan
- Create baseline schema with all core entities and required indexes (`tenant_id`, `project_id`, `status`, `period_key`).
- Add FK constraints and cascading policies (restrict for billing data, cascade for project child records where safe).
- Apply migrations through CI/CD with rollback scripts for each version.
- Seed non-production environments with synthetic fixture data.

## 7. API Design
### API Paradigm
- RESTful JSON endpoints with asynchronous job orchestration pattern.

### Endpoint Specifications
- `POST /api/v1/auth/session` - create authenticated session (provider token exchange).
- `POST /api/v1/projects` - create project.
- `POST /api/v1/projects/{projectId}/images` - upload image and set sequence index.
- `PATCH /api/v1/projects/{projectId}/sequence` - reorder images.
- `POST /api/v1/projects/{projectId}/generate` - enqueue generation job (`mode` required).
- `GET /api/v1/jobs/{jobId}` - fetch job status/progress.
- `GET /api/v1/projects/{projectId}/scenes` - retrieve generated scene config.
- `PATCH /api/v1/projects/{projectId}/settings` - update editor parameters.
- `POST /api/v1/projects/{projectId}/fix-pass/complete` - mark manual fix pass complete.
- `POST /api/v1/projects/{projectId}/publish` - publish hosted link.
- `POST /api/v1/projects/{projectId}/unpublish` - disable hosted link.
- `GET /api/v1/p/{slug}` - public published viewer payload.
- `GET /api/v1/billing/entitlements` - current plan + limits.
- `POST /api/v1/billing/webhooks` - subscription lifecycle events.

### Rate Limiting
- Auth endpoints: 10 req/min/IP.
- Project mutation endpoints: 60 req/min/user.
- Generation enqueue endpoints: 10 req/min/user plus plan quota checks.
- Public viewer payload endpoints: CDN edge caching with origin fallback and abuse throttling.

## 8. State Management & Event Flow
- Frontend state slices: `auth`, `project`, `uploadQueue`, `generationJob`, `editorSettings`, `publishStatus`, `billingEntitlements`.
- Event flow:
  1. User uploads ordered images.
  2. Client submits generation request with selected mode.
  3. API validates entitlement and enqueues job.
  4. Worker calls AI providers and writes scene configs.
  5. Job status events stream to client.
  6. User performs manual fix pass and completes checklist.
  7. Publish call creates slug and activates hosted link.
- All events include correlation ID and idempotency token where applicable.

## 9. Background Processing
- Worker responsibilities: image preprocessing, AI inference orchestration, scene stitching metadata generation, usage metering writeback, failure classification.
- Retry policy: 3 retries with exponential backoff for transient provider/storage failures.
- Dead-letter queue for terminal failures with operator triage workflow.
- Concurrency controls by plan tier and global cost budget guard.

## 10. Frontend Requirements
- Desktop-first responsive web UI; minimum supported width: 1280px for full editor experience.
- Viewer and basic controls must remain functional on mobile browsers for published links.
- Editor must provide simple/advanced mode toggle without page reload.
- Preset style templates shall be selectable before and after first generation.
- Accessibility baseline: keyboard navigation for primary controls, visible focus states, semantic labels.

## 11. DevOps & Deployment
- CI pipeline: lint, type-check, unit tests, integration smoke tests, migration validation.
- CD pipeline: deploy API and workers independently, run post-deploy health checks.
- Environment promotion: dev -> staging -> production with approval gate.
- Infrastructure as code required for network, compute, DB, queue, storage, CDN, and secrets.

## 12. Observability
- Structured JSON logs with `request_id`, `tenant_id`, `user_id` (if authenticated), `job_id` (if async).
- Tracing across API, queue, worker, AI provider calls, and storage operations.
- Dashboards: API latency/error, queue depth, job success rate, publish success rate, provider error rates, cost per job.
- Alerting:
  - P95 API latency breach > 300 ms for 15 minutes.
  - Job failure rate > 5% over 30 minutes.
  - Queue backlog exceeds 15 minutes expected drain time.
  - Daily inference cost exceeds budget threshold.

## 13. Analytics & Instrumentation
- North star metric: weekly active creators who publish at least one project.
- Required product events:
  - `signup_completed`
  - `trial_started`
  - `project_created`
  - `upload_completed`
  - `generation_started`
  - `generation_completed`
  - `fix_pass_completed`
  - `project_published`
  - `subscription_started`
  - `quota_exceeded`
- Funnel reporting: signup -> first project -> first generation -> first publish -> paid conversion.

## 14. Risk Assessment
- Output quality inconsistency across styles and action scenes.
  - Mitigation: manual fix pass, presets, per-mode quality controls, regeneration option.
- AI API cost volatility.
  - Mitigation: strict monthly caps, model routing by quality tier, per-tenant concurrency controls.
- Copyright misuse risk.
  - Mitigation: Terms-based user responsibility, takedown workflow, auditable content ownership actions.
- Adoption friction.
  - Mitigation: preset templates and simplified mode defaults for fast first publish.

## 15. Milestones & Implementation Phases
- Phase 1: Foundation (Week 1-2)
  - Auth integration, tenant model, project CRUD, file upload pipeline.
- Phase 2: AI Generation Core (Week 3-5)
  - Queue/workers, provider abstraction, generation modes, scene config persistence.
- Phase 3: Editor + Fix Pass (Week 6-7)
  - Simple/advanced controls, preview player, fix-pass checklist enforcement.
- Phase 4: Publish + Billing (Week 8-9)
  - Hosted link publish system, trial/subscription entitlements, quota enforcement.
- Phase 5: Hardening (Week 10)
  - Observability, alerts, performance tuning, security checks, launch checklist.

## 16. Assumptions
- Engineering team will choose concrete vendor implementations consistent with framework constraints.
- Desktop-first scope means no full-feature parity on mobile editor at MVP launch.
- Trial duration and plan prices will be finalized before billing implementation freeze.
- AI provider contracts and rate limits are available and sufficient for launch demand.
- Basic legal artifacts (Terms/Privacy/takedown policy) will be prepared before public launch.
- Architecture baseline targets 1k-10k users; 100k+ scaling changes are deferred.

## 17. Open Questions
- What is the exact trial length and default paid tiers?
- What are final latency SLO targets per generation mode (`fast`, `balanced`, `high_quality`)?
- Should published links support optional password protection in MVP?
- What visual quality acceptance threshold blocks publish versus allows warning-only?
- Which AI providers/models are primary and fallback at launch?
