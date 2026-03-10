# Brainstorm

## Problem
Creators using static images struggle to produce immersive, scroll-native storytelling experiences. Existing workflows are either too manual, too flat visually, or too complex for solo creators.

## Target Users
- Primary: individual creators/artists
- Secondary (future): social content creators, small studios

## Industry Context
This product fits the AI creative tooling / creator SaaS space, with overlap across:
- Visual storytelling apps
- Motion design automation tools
- Interactive publishing platforms

Common patterns in this category:
- Upload -> AI draft -> creator refinement -> publish/share
- Subscription or credit-based monetization
- Hosted output links for distribution
- Gradual progression from simple controls to advanced editing

## Product Concept
A desktop-first web app where creators upload an ordered sequence of images. The system generates a stitched, interactive scroll experience with parallax depth and motion cues, then allows creators to refine and publish a hosted interactive link.

## Core Features
- Ordered multi-image upload flow (manual sequence)
- Semi-automatic AI draft generation (scene depth/layer/motion inference)
- Scroll-based stitched story output
- Creator editor with two modes:
  - Simple mode: high-level adjustments
  - Advanced mode: deeper scene controls (excluding direct mask editing in v1)
- Hosted interactive link publishing
- AI processing mode selector (quality/speed tradeoff)
- Authentication and account system
- Subscription billing with trial onboarding

## Secondary Features
- Preset style/templates to reduce time-to-first-good-output
- Manual fix pass before publish to handle low-quality drafts
- Lightweight mobile edit mode (post-v1 extension path)
- Quality-focused action storytelling optimization as strategic moat

## Platform
- V1 creator experience: desktop-first web app
- Viewer experience: hosted web links
- Mobile creation: lightweight mode later

## Data Sources
- User-uploaded image sequences (ordered manually)
- Project metadata (scene ordering, settings, publish state)
- Processing telemetry (time, quality mode, usage)
- Subscription/account data

## AI Requirements
- Third-party model APIs for v1 (fastest launch)
- Pipeline capabilities:
  - Scene structure understanding (foreground/background separation)
  - Depth estimation for parallax
  - Motion direction cues for scroll choreography
  - Multi-image continuity stitching
- User-selectable generation modes:
  - Fast / balanced / high-quality variants
- V1 exclusion:
  - No direct mask editing tools (planned for v2)

## Integrations
- Auth provider (accounts/session management)
- Payment provider (monthly subscriptions)
- Internal usage tracking for plan limits
- Hosted asset/storage + delivery pipeline (implementation detail, required for publish links)

## Risks
- Output inconsistency across varied art styles/content
- High AI inference costs at scale
- Adoption friction if workflow feels too heavy
- Copyright/IP misuse risk from user uploads
- Quality control challenges for action-heavy scenes

## Risk Mitigations Chosen
- Manual fix pass before publish
- Preset styles/templates to reduce creator effort
- Strict monthly usage caps for cost control
- Copyright posture at launch: user-responsibility terms only
- Product moat focus: best action-storytelling quality

## Open Questions
- Exact post-trial plan pricing and included limits (projects/credits/quality tiers)
- Minimum acceptable generation latency per quality mode
- Publish-side performance targets for low-end devices
- Abuse/moderation roadmap beyond terms-only policy
- Timing for v2 direct mask editing and mobile editor scope
