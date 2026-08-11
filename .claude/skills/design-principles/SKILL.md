---
name: design-principles
description: >
  Project-specific design principles, product context, and UI/UX decision
  rules for this project. Load this for ANY UI, frontend, component, layout,
  visual design, accessibility, or design-system work in this repository —
  it takes precedence over generic or global design skills (frontend-design,
  web-design-guidelines, react-best-practices, composition-patterns,
  impeccable) when they conflict. Currently a scaffold: the project has no
  code or confirmed product definition yet, so most sections below are
  placeholders pending real content.
disable-model-invocation: false
---

# Design Principles — notification

## STATUS: scaffold

This project directory is currently **empty** — no git history, no application
code, no confirmed product definition. "notification" is only the name of the
working directory; it is an **unconfirmed hint**, not an assumed product
domain. Do not treat any section below as real product/design fact until a
human fills it in. Where a section is unresolved, it is marked
`[PLACEHOLDER]` — do not invent specifics to fill these in on your own.

## Precedence

When guidance conflicts, resolve in this order (highest wins):

1. **Explicit user request** — whatever the user says in the current conversation
2. **Project requirements** (functional/business requirements for this repo)
3. **Project design system** (this project's own component library, tokens, patterns)
4. **Project design principles** — this file
5. **Accessibility requirements**
6. **Technical/framework constraints**
7. **Global specialist skills** — `frontend-design`, `web-design-guidelines`,
   `vercel-react-best-practices`, `vercel-composition-patterns`, `impeccable`
8. **Generic aesthetic recommendations**

Concretely: if a global skill suggests a UI pattern that conflicts with this
project's design system (once one exists), the design system wins. If a
visual recommendation conflicts with an accessibility requirement,
accessibility wins. If any of the above conflicts with what the user
explicitly asked for, the user's request wins.

## Product Context

`[PLACEHOLDER]` — no product has been defined yet. What is being built, and why?

## Target Users

`[PLACEHOLDER]` — no target users have been defined yet.

## Interaction Principles

`[PLACEHOLDER]` — no project-specific interaction principles exist yet. Until
defined, fall back to the global `frontend-design` and `web-design-guidelines`
skills for general interaction/UX guidance (level 7 in Precedence, below
anything project-specific).

## Information Hierarchy

`[PLACEHOLDER]` — no information architecture or content hierarchy defined yet.

## Accessibility Requirements

`[PLACEHOLDER]` — no explicit compliance target set (e.g. WCAG level) yet.
Do not assume a specific legal/compliance requirement; ask if it matters for
this project. Until set, treat WCAG 2.1 AA as a reasonable working default
for review purposes only, not a confirmed requirement.

## Responsive Behavior

`[PLACEHOLDER]` — no breakpoints, target devices, or responsive strategy defined yet.

## Design-System Rules

`[PLACEHOLDER]` — no design system, tokens, or component library exist yet.
Once one exists, document its rules here (or link to a `DESIGN.md` if one is
created later) — this section then outranks global design skills per Precedence.

## Component Reuse Rules

`[PLACEHOLDER]` — no component library exists yet. Default principle once
one exists: prefer existing components over new ones; propose new components
only when no existing one reasonably fits.

## Content / UX Writing Principles

`[PLACEHOLDER]` — no voice/tone or UX writing guidelines defined yet.

## States and Edge Cases

`[PLACEHOLDER]` — no project-specific state requirements defined yet. As a
general engineering default (not a product decision), remember to consider:
loading, empty, error, success, offline, and permission-denied states for
any new interface, until project-specific guidance says otherwise.

## Visual Principles

`[PLACEHOLDER]` — no project-specific visual language (color, type, spacing
system) defined yet. Until defined, defer to the global `frontend-design`
skill, but do not invent a brand identity on this project's behalf.

## Technical Constraints

`[PLACEHOLDER]` — no framework, styling system, or browser/runtime targets
chosen yet. Do not assume React/Next.js or any other stack until confirmed —
check for a `package.json` or ask before assuming.

## Things Claude Should Avoid

- Do not invent brand guidelines, product requirements, or user personas that
  aren't stated by the user or present in the repo.
- Do not create `PRODUCT.md`, `DESIGN.md`, or other project-level design/config
  files unprompted — this file is the single source of truth for now. If those
  files become genuinely useful later, propose them explicitly rather than
  creating them silently.
- Do not run `/impeccable init`, `/impeccable document`, or `/impeccable live`
  without asking first — `init`/`document` generate `PRODUCT.md`/`DESIGN.md`
  (which would create a second source of truth alongside this file), and
  `live` can call an external, billed image-generation API.
- Do not assume a tech stack, framework, or design system that isn't actually
  present in the repo.

## Maintenance

Update this file as real product and design decisions are made — replace
`[PLACEHOLDER]` sections with real content as it becomes available. Only
introduce separate `PRODUCT.md` / `DESIGN.md` files later if there is
genuine, substantial content that doesn't belong here; if created, link them
from this file and keep this file as the place Claude reasons from.
