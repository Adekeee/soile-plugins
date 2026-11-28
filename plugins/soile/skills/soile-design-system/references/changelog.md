# Changelog — soile-design-system

Rule: every change → bump `version` in `plugins/soile/.claude-plugin/plugin.json` AND the `vX.Y.Z` at the start of the SKILL.md description, add an entry here, commit, push. Without a new version installed copies won't update.
1.0.0 → 1.0.1 small fix · 1.1.0 new section/component · 2.0.0 rules changed fundamentally.

## 1.0.0 — 2026-11-28
First release in the teacher's plugin format (`soile-plugins` marketplace → plugin `soile` → skill `soile-design-system`).
- references/keys.md, tokens.md, icons.md with component/variable/style/icon keys exported from Figma; layout.md and mobile-guidelines.md kept.
- Figma: variable descriptions filled; Primitives hidden from publishing; new `Platform` collection (Mobile/Desktop) bound into Heading/Display, H1, H2; `Heading/Display XL` deprecated.
- Figma: 10 stroke icons converted to single filled vectors bound to `icon/*` (one icon technique for all 16 icons).
- Figma: contrast fixes — `red/600` darkened to #B82C42; new `action/on-status` for text on Success/Danger fills (Light theme ≥ 4.5:1).
- Figma: `——— Archive` section (UX Research, old Design System draft as sandbox, original draft).
- Mobile-Soile test file: Input field 56 (= source), same token fixes, icons converted.

## Pre-1.0 (same day)
- Design system built mobile-first: Theme Dark/Light, Nunito ramp, 20 components, 8 mobile screens + 2 light copies, desktop Home.
- Skill test: Sign up screen in Mobile-Soile, audit → `space/safe-bottom` token, 44px icon tap area in Input.
