# Frontend Architecture

This document defines the UI architecture for the application.
It is generated from available design exports in `design/` and used by the `/build-frontend` stage.

Design source:

- Google Stitch HTML exports under `design/stitch/*/code.html`
- design directory artifacts

Missing artifacts:

- `design/figma/layout-tree.json`
- `design/figma/components.json`
- `design/figma/tokens.json`
- `design/stitch/component-map.json`
- `design/stitch/styles.json`

---

# 1. Frontend Framework

Framework: Next.js (App Router)

Language: TypeScript

Styling System:

- Tailwind CSS
- Design tokens extracted from Stitch Tailwind config and consolidated in `app/styles/tokens.css`

State Management:

- Zustand (global client state)
- React Query (server state cache)

Form Handling:

- React Hook Form
- Zod validation

---

# 2. Application Layout

The application uses three layout systems derived from the design pages.

## Marketing Layout

Used for public-facing pages.

Structure:

MarketingLayout
|- MarketingHeader
|- Content
`- MarketingFooter

Pages:

- `/`
- `/demo`

---

## Auth Layout

Used for onboarding/authentication pages.

Structure:

AuthLayout
|- AuthHeader
|- AuthCardContainer
`- MinimalFooter

Pages:

- `/signup`

---

## Main Application Layout

Used for authenticated product pages.

Structure:

MainLayout
|- SidebarNav
|- Topbar
`- Content

Pages:

- `/dashboard`
- `/settings`

---

# 3. Page Map

Defines the route structure from design pages.

`/` -> Landing page (hero, features, process timeline, CTA)
`/demo` -> Demo player page (video preview + steps)
`/signup` -> Account signup form page
`/dashboard` -> Creator dashboard (upload, stats, project cards)
`/settings` -> Account settings (profile, billing, security)

Each page must be generated during `/build-frontend`.

---

# 4. Component Architecture

Components follow a modular feature-first structure.

`components/`
|- `ui/`
|- `navigation/`
|- `marketing/`
|- `auth/`
|- `dashboard/`
`- `settings/`

Core reusable components:

- `ui/Button`, `ui/Input`, `ui/Textarea`, `ui/Card`, `ui/Badge`, `ui/Modal`, `ui/Progress`
- `ui/Icon` (Material Symbols wrapper)
- `ui/Avatar`, `ui/StatTile`, `ui/SectionHeading`

Navigation components:

- `navigation/MarketingHeader`
- `navigation/SidebarNav`
- `navigation/DashboardTopbar`
- `navigation/Footer`

Marketing module:

- `marketing/HeroSection`
- `marketing/FeaturesGrid`
- `marketing/HowItWorksTimeline`
- `marketing/FinalCta`
- `marketing/DemoPlayer`

Auth module:

- `auth/SignupCard`
- `auth/SocialSignupButton`
- `auth/SignupForm`
- `auth/PasswordField`

Dashboard module:

- `dashboard/BulkUploadDropzone`
- `dashboard/StatsGrid`
- `dashboard/ProjectGrid`
- `dashboard/ProjectCard`
- `dashboard/UpgradeBanner`

Settings module:

- `settings/ProfileSection`
- `settings/BillingSection`
- `settings/SecuritySection`
- `settings/PaymentMethodItem`
- `settings/TwoFactorToggle`

---

# 5. Hooks

Hooks manage data fetching, local UI behavior, and interaction workflows.

`hooks/`
|- `useAuth`
|- `useSignupForm`
|- `useDashboardStats`
|- `useProjects`
|- `useUploadQueue`
|- `useSettingsProfile`
|- `useBilling`
`- `useSecuritySettings`

Responsibilities:

- call API endpoints through API client layer
- manage loading, optimistic updates, and error states
- isolate UI logic (dropzone state, password visibility, toggles)

---

# 6. API Client Layer

Location:

- `lib/api/client.ts`
- `lib/api/endpoints/*.ts`

Responsibilities:

- typed request wrapper (fetch + JSON parsing)
- attach auth/session headers
- centralized error normalization
- retry/backoff for idempotent requests

Primary endpoint groups:

- `auth` (signup, session)
- `projects` (list, details, upload, render status)
- `dashboard` (stats, recent activity)
- `settings` (profile, billing, security)

---

# 7. State Management

Global state locations:

- `stores/auth-store.ts`
- `stores/ui-store.ts`
- `stores/upload-store.ts`

Server state cache:

- React Query query keys under `lib/queryKeys.ts`

Responsibilities:

- cache API responses and invalidate by feature
- manage auth/session identity on client
- manage transient UI state (sidebar open, modal state, theme mode)

---

# 8. Design Tokens

Source extracted from Stitch Tailwind config in design pages.

Includes:

- color palette
- typography
- spacing/radius
- breakpoints

Base color tokens:

- `--color-primary: #38f91a`
- `--color-background-light: #f6f8f5`
- `--color-background-dark: #12230f`
- neutrals from Slate scale (`slate-50` through `slate-900`)

Typography tokens:

- `--font-display: "Space Grotesk", sans-serif`
- weight scale: 300, 400, 500, 600, 700

Radius tokens:

- `--radius-sm: 0.25rem`
- `--radius-lg: 0.5rem`
- `--radius-xl: 0.75rem`
- `--radius-full: 9999px`

Breakpoint tokens (Tailwind defaults used by exports):

- `sm: 640px`
- `md: 768px`
- `lg: 1024px`
- `xl: 1280px`

---

# 9. Asset System

Location:

- `design/stitch/*/screen.png` (reference imagery)
- remote image URLs present in Stitch HTML exports

Includes:

- icons (Material Symbols)
- image thumbnails/hero references
- avatar and project preview assets

Implementation note:

- mirror required remote assets into local static storage before production hardening.

---

# 10. UI Data Flow

The UI data flow follows this structure.

Page
↓
Feature Component
↓
Hook
↓
API Client
↓
Backend Endpoint
↓
Database

Upload flow extension:

BulkUploadDropzone
↓
useUploadQueue
↓
upload-store + API multipart client
↓
render job endpoint
↓
job status polling hook

---

# 11. Validation Rules

All forms must include validation using:

Zod

Signup validation:

- full name required
- email required + valid format
- password minimum length 8

Settings validation:

- display name required
- bio max length constraint
- billing/security actions require confirmation modals

---

# 12. Accessibility

All components must support:

- keyboard navigation and focus-visible styles
- ARIA labels for icon-only actions
- semantic landmarks (`header`, `main`, `nav`, `footer`, `section`)
- sufficient contrast for primary-on-dark and dark-on-light variants

---

# 13. Responsive Design

Breakpoints follow tokenized Tailwind defaults:

Mobile
Tablet
Desktop

Responsive behavior by page:

- Landing/Demo: stacked sections on mobile, multi-column grids on md+
- Dashboard/Settings: sidebar collapses to top navigation or drawer below md
- Forms: single-column with reduced padding on small screens

---

# 14. File Structure

The frontend generator must produce the following structure.

`app/`
|- `(marketing)/`
|  |- `page.tsx`
|  `- `demo/page.tsx`
|- `(auth)/`
|  `- `signup/page.tsx`
|- `(app)/`
|  |- `dashboard/page.tsx`
|  `- `settings/page.tsx`
|- `components/`
|- `hooks/`
|- `layouts/`
|- `stores/`
|- `lib/`
`- `styles/`

Layout files:

- `layouts/MarketingLayout.tsx`
- `layouts/AuthLayout.tsx`
- `layouts/MainLayout.tsx`

---

# 15. Validation Checklist

The build process must confirm:

- pages match the derived page map from Stitch exports
- components match modular feature architecture
- hooks exist for each data-bearing page/feature
- design tokens are applied via shared theme layer
- layout wrappers are implemented and route-group aligned
