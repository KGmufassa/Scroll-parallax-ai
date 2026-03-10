---
description: Generate detailed build plan aligned to PRD and framework
agent: build
subtask: true
---

If Current Phase < Architecture Generated:
Abort.

---
Reference:

@docs/reference/prd.md
@docs/reference/framework.md

Extract all features from PRD.

For each feature:

- Define module scope
- Define required schema
- Define service layer logic
- Define repository structure
- Define validation rules
- Define API endpoints
- Define test requirements
- Define security checks
- Define observability hooks

Respect framework constraints strictly.

---

Output:

# APPLICATION BUILD PLAN

## Infrastructure Phase
## Core Module Setup
## Feature-by-Feature Breakdown
## Cross-Cutting Concerns
## Performance Strategy
## Security Enforcement
## Validation Checklist
## Deployment Strategy

---

After generating:

1. Save to:

docs/reference/plan.md

2. Create directory if missing.
3. Overwrite existing file.
4. Output confirmation only:
"Build plan saved to docs/reference/plan.md"

---

# Update Project State

Update the following file:

docs/reference/project-state.md

Modify:

Phase: [CURRENT_COMMAND_PHASE]
Last Updated: [CURRENT_TIMESTAMP]

Save changes.
