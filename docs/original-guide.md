# Original brief (condensed from the user's instructions, 2026-11-28)

Goal: a compact, professional Soile design system in Figma, **mobile-first**, desktop still supported, plus a Claude Skill so future sessions build/modify Soile UI by the same rules.

Rules from the brief:
- Act, don't over-plan. Make real changes in Figma; document in parallel.
- Keep original desktop mockups; never delete existing pages/components without need; put new work on separate pages.
- Foundations: Colors (semantic tokens: Primary, Background, Surface, Text, Border, Error, Success…; Light + Dark if appropriate; no near-duplicate colours), Typography (small clear set, mobile readable), Spacing (multiples of 4), Radius (few values), control sizes, touch targets ≥ 44.
- Components: reusable, Auto Layout, Hug/Fill used correctly, variants + component properties, states Default/Hover/Pressed/Disabled/Focus/Error where needed, clear names, no component per tiny difference.
- Mobile: proper navigation, hierarchy, vertical structure, readable text, touch targets, adaptive cards/forms, no horizontal scroll, one-hand use. Don't just shrink desktop.
- Quality: modern, minimal, consistent; avoid random colours/sizes, excess components, decoration, tiny text.
- Persist progress in CLAUDE.md, docs/audit.md, docs/design-system.md, docs/progress.md. New sessions read CLAUDE.md + progress.md first.
- Priorities: access → foundations → components → mobile screens → align with desktop → Skill → Plugin + GitHub repo.
- End each session with: what changed in Figma, which files changed, what's left, where to continue.
