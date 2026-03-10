# APPLICATION CLASSIFICATION

## System Type
AI-native, creator-focused SaaS web application (desktop-first) with subscription monetization and hosted publish links.

## Tenant Model
Multi-tenant (user accounts, per-account projects/usage limits, subscription plans).

## Scale Profile
MVP -> designed to grow toward 1k-10k users after launch; not yet architected as a 100k+ platform in current scope.

## Data Sensitivity
Moderate (user-uploaded creative assets, account data, billing metadata, usage telemetry; no stated regulated health/financial records storage).

## Compliance Tier
Moderate / non-regulated baseline (privacy policy, terms, copyright/IP handling, processor-based payment compliance such as PCI scope reduction via provider).

## Real-Time Requirements
Moderate: real-time interactive scroll playback on published links; backend generation is asynchronous with latency targets, not strict low-latency transactional real-time.

## AI Involvement
High: AI is core to value delivery (depth/layer inference, motion cues, continuity stitching, quality-mode selection).

## External Integrations
Third-party AI model APIs, authentication provider, payment/subscription provider, asset storage/CDN/hosting pipeline, internal usage tracking/limits.

## Risk Level
Moderate-High (output quality variance, inference cost scaling, upload copyright misuse exposure, workflow friction risk).
