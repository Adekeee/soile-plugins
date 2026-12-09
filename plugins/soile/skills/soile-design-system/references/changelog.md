# Changelog — soile-design-system

Rule: every change → bump `version` in `plugins/soile/.claude-plugin/plugin.json` AND the `vX.Y.Z` at the start of the SKILL.md description, add an entry here, commit, push. Without a new version installed copies won't update.
1.0.0 → 1.0.1 small fix · 1.1.0 new section/component · 2.0.0 rules changed fundamentally.

## 1.1.0 — 2026-12-09
Teacher feedback: a UX project needs comments per screen, links between screens, transition arrows, a label per screen, flows, documentation and a block diagram. Added as rules:
- New reference **ux-documentation.md**: required parts (label, note, arrows, prototype links, Sections per flow, flowchart page, Read me with screen inventory), page structure, spacing, ID scheme (M-xx / D-xx), Dark page = clone of Light with re-linked reactions, pre-delivery checklist.
- SKILL.md: iron rule 10 (multi-screen flows ship only with UX documentation), workflow step 6, description triggers «флоу, user flow, прототип, блок-схема».
- Proven in **Prototype** `khfndUr7HJzqeHuNojoBl3`: 00 Read me, 01 User flow (28 blocks, 33 arrows), 02/03 Mobile Light/Dark (28 screens × 2, 7 flows, 3 lessons, 41 links each), 04/05 Desktop Light/Dark (7 screens × 2, 13 links each). Audit: 0 raw values, 0 local components.

## 1.0.2 — 2026-11-28
Skill test #3 with the **installed plugin** (from GitHub, `soile@soile-plugins` 1.0.1) in a fresh file **Prototype** `khfndUr7HJzqeHuNojoBl3`: page «Lessons — Unit 2 Greetings», 10 lesson screens (choose translation, reverse, listen, type, fill gap, true/false, dialogue, match pairs, build sentence, wrong result), Light theme, 100% library instances/styles/variables — audit 0 issues.
Errors found → rules (teacher guide §7):
- New section «Для уроков нет»: Word tile, Match pair, Dialogue bubble + agreed substitutes (Chip, card group).
- New section «Известные ограничения»: Progress bar value can't change inside Lesson header (resize override ignored, no Value property); Input helper text is always `text/error`.
- keys.md: Progress bar note corrected.

## 1.0.1 — 2026-11-28
- Library **published** (libraryKey `lk-443e1da7…`); verified from Mobile-Soile: components, variables (Theme, Dimensions, Platform) and text styles import by the keys in keys.md / tokens.md.
- Skill test #2: `Mobile / Lesson — wrong answer` (Mobile-Soile 12:284 + Light 12:338) built 100% from library instances/styles/variables — audit: 0 issues.
- Figma: `Legacy/*` text & paint styles → `_Legacy/*`, `Heading/Display XL` → `_Heading/Display XL (deprecated)` so they are no longer published (requires a re-publish).
- SKILL.md: libraryKey, check `remote === true`, rule 8 covers `_Legacy` styles.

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
