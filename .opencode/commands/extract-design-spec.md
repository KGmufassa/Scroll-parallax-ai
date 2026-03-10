---
description: Generate the frontend architecture specification from design exports
agent: build
subtask: true
---

# Extract Design Specification

Generate the **frontend architecture document** by analyzing all design artifacts located in the repository.

This command converts design files into a structured UI architecture specification.

---

# Preconditions

Read:

docs/reference/project-state.md

If Current Phase < Plan Generated:
Abort execution.

---

# Input Directory

Scan the following directory recursively:

design/

The directory structure is expected to follow:

design/
    <design-source>/
        <page-or-screen>/
            <design files>

Example:

design/
    figma-export/
        dashboard/
            layout.json
            tokens.json
            components.json

    stitch/
        landing-page/
            landing.html

    web-scrape/
        homepage/
            homepage.png

---

# Supported Design File Types

The system should analyze the following file types when present.

### Structured Design Files


json
yaml


Examples:


layout trees
component maps
design tokens
style definitions


---

### HTML Exports


html
htm


Extract:

- DOM structure
- layout sections
- navigation hierarchy
- reusable UI blocks

---

### Image Design References


png
jpg
jpeg
svg


Use images as **visual reference only** to infer:

- layout zones
- UI sections
- component groupings

Images should **not be interpreted as exact implementation instructions**.

---

# Step 1 — Discover Design Sources

Scan the design directory.

Identify:

• design source name  
• page or screen label  
• available files  

Build a design index:


Design Source
Page Name
Available Files


If the design directory is empty:

Abort and report:


No design artifacts found in design/ directory


---

# Step 2 — Extract Layout Structure

For each page or screen:

Identify the layout hierarchy.

Possible layout regions include:


header
navigation
sidebar
content area
footer
modal regions


If HTML exists, extract structure from the DOM.

If JSON layout trees exist, extract parent-child relationships.

If only images exist:

Mark layout as:


Layout inferred from visual reference


---

# Step 3 — Identify Component Architecture

From design artifacts determine reusable UI components.

Examples:


Navbar
Sidebar
Button
Card
Form
Modal
Table
List


Determine:

• component name  
• parent layout  
• reusability scope  

Group components into:


shared components
page components
layout components


---

# Step 4 — Extract Design Tokens

If design token files exist, extract:


color palette
spacing scale
typography
border radius
breakpoints


Token sources may include:


tokens.json
styles.json
design-system.json


If tokens do not exist:

Mark:


Design tokens not provided


---

# Step 5 — Build Page Map

Generate a mapping of pages to layouts.

Example format:


/login → AuthLayout
/dashboard → MainLayout
/settings → MainLayout


Page names should be derived from the design folder labels.

---

# Step 6 — Infer Frontend Architecture

Using the design structure, determine the required frontend architecture.

Define:


pages directory
components directory
layouts directory
hooks directory
services directory
styles directory


Respect the frontend framework defined in:

docs/reference/stack.md

Do not introduce frameworks not present in the stack document.

---

# Step 7 — Define UI State and Data Flow

Identify UI state requirements.

Examples:


authentication state
form state
API request state
navigation state


Define where state should live:


local component state
global state
data fetching hooks


---

# Template

Generate the architecture specification using:

@docs/templates/FRONTEND_ARCHITECTURE_TEMPLATE.md

---

# Validation

Before completing ensure:

• every design page has a route mapping  
• components are reusable and modular  
• layouts are clearly defined  
• token usage is documented  
• file structure is consistent  

---

# Output

Write the generated architecture document to:


docs/reference/frontend-architecture.md


Overwrite existing file.

---

# Completion Output

Return confirmation only:


Frontend architecture successfully generated.


---

# Update Project State

Update:


docs/reference/project-state.md


Modify fields:


Phase: Frontend Architecture Generated
Last Updated: [CURRENT_TIMESTAMP]


Save changes.
