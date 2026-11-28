---
name: soile-design-system
description: Design, build or modify Soile (Kazakh-language learning app) screens and components in Figma using the Soile design system — tokens, Nunito type ramp, mobile-first layouts, existing components. Use whenever the task mentions Soile, the Soile_Adilet_Maxim Figma file, or creating/adapting Soile mobile or desktop UI.
---

# Soile design system

## What Soile is
Soile is an app for learning Kazakh: short lessons (choose the meaning, type the answer), daily goal + streak, units that unlock in sequence, a Free/Plus paywall, and a profile. Voice: warm, encouraging, bilingual. Kazakh phrases headline the moment ("Қош келдің!", "Дұрыс!", "Керемет!"); English explains.

Visual style: **dark navy, calm and minimal, one warm yellow action per screen**, soft indigo for progress/selection, mint/coral only for right/wrong feedback, rounded Nunito type, 16px-rounded cards with thin borders, and an occasional cream "paper sticker" with a Kazakh phrase as the single playful brand touch. No gradients, illustrations or shadows in UI (the sticker shadow is the only exception).

## Source of truth
- Figma file key `V0MurGqrHpKaJed3I56nNW` ("Soile_Adilet_Maxim").
- Pages: Foundations (Colors, Typography, Spacing & Radius, Icons) → Components (Button, Input, Answer, Chip, Toggle, Navigation, Cards & Lists, Lesson & Feedback) → Templates (**Mobile screens**, Desktop screens).
- `draft (original desktop — do not edit)` holds the original desktop mockups. Read it for content; never modify it.
- Read the references before building:
  - `references/colors.md` — Theme tokens (Dark/Light) and colour rules
  - `references/typography.md` — Nunito ramp
  - `references/layout.md` — spacing, radius, sizes, mobile frame anatomy, breakpoints
  - `references/components.md` — every component with node ID, variants, properties + how to create new ones
  - `references/mobile-guidelines.md` — navigation model, desktop→mobile rules, screen inventory

## Workflow in Figma (via Figma MCP `use_figma`)
1. `create_session` with the file key; load the `figma-use` skill (and `figma-generate-library` for components / `figma-generate-design` for screens).
2. Read `docs/progress.md` of this repo for the latest IDs and open tasks.
3. Inspect before creating: look up components by ID from `components.md`; fetch variables by name (`getLocalVariablesAsync`), text styles by name.
4. Build screens **only from instances** of existing components + auto-layout wrappers. Set properties via `setProperties` using the property name prefix (`Label`, `Title`, `Icon`…).
5. Every fill/stroke → Theme variable; spacing/radius → Dimensions variables; text → text style. No hex values, no raw font settings.
6. Mobile screen = 390×844 frame, vertical auto layout: Status bar → (Top bar | Lesson header) → `content` (Fill, padding 20, gap 16, clip) → (bottom actions | Feedback sheet) → (Tab bar). Name frames `Mobile / <Screen>`; desktop `Desktop / <Screen>` at 1440 with Top nav (desktop) + 1040 container.
7. Screenshot once after composing; fix clipping/overlap; check Light mode by cloning and setting the Theme mode to Light.
8. Update `docs/progress.md` (what changed, IDs) and `references/components.md` if you added a component.

## Do
- One Primary (yellow) button per screen; it sits at the bottom on mobile, full width, size L.
- Use Outline for secondary, Ghost for tertiary ("Forgot password?", "Review mistakes", "Skip").
- Use Answer for any single-choice list (lessons and onboarding).
- Use Feedback sheet for lesson results; the sheet's button is the next action.
- Keep side padding 20 on mobile and spacing on the 4-pt scale.
- Keep text ≥ 13px (Caption only in tab bar); inputs use 16px.
- Add new states as variants of existing sets, not as new components.

## Don't
- Don't shrink desktop layouts to 390 — restructure (see mobile-guidelines.md).
- Don't use desktop Top nav on mobile, or Tab bar inside lessons/checkout.
- Don't use Legacy styles/variables (`Legacy/…`, `Legacy / Soile colors`), Manrope or Inter.
- Don't introduce new colours, radii or font sizes ad hoc; don't use yellow as decoration or green/red outside feedback/validation.
- Don't put text on yellow/green/red with `text/inverse` — use `action/on-primary`.
- Don't place more than one Sticker per screen or use stickers in dense screens (lists, settings, checkout).
- Don't detach instances; if an instance can't do what's needed, extend the component.
- Don't edit `draft (original desktop — do not edit)`; don't delete pages or components without the user's OK.

## Working in a different Figma file
The Soile library is **not published** yet, so other files (e.g. `Mobile-Soile` `5x8jwAUBX2DS5DtNuxfN70`) can't use its components. Order of preference:
1. `get_libraries` + `search_design_system` — if the Soile library has been published, import from it.
2. Otherwise check the target file for local Soile foundations (`Theme`, `Primitives`, `Dimensions` collections, Nunito text styles, page `Soile components`) and reuse them.
3. Only if absent: recreate the foundations exactly as in `references/colors.md`, `typography.md`, `layout.md` (same names, values, scopes, code syntax) and build the needed components on a page `Soile components`, matching the API in `components.md`. Never restyle or rename them.
Mobile-Soile already has: Primitives (31), Theme Dark/Light (39), Dimensions (27 incl. `space/safe-bottom`), 12 text styles, components Button 4:148, Input 4:189, Logo 4:21, Status bar 4:24, icons Eye 4:7, Alert 4:11, Check 4:14, Close 4:17, Chevron left 4:20.

## Plugin API gotchas seen in this file
- `figma.createAutoLayout()` adds a white fill — clear it on wrappers.
- `resize()` after setting `primaryAxisSizingMode='AUTO'` resets it to FIXED; set AUTO after resizing.
- Cloned variants keep text but may lose property references — re-link `componentPropertyReferences`.
- Switch page with `await figma.setCurrentPageAsync(page)` once per call; component pages IDs are in components.md.
