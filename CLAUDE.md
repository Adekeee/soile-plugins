# Soile design system — instructions for Claude

## Start of every session
1. Read this file, then `docs/progress.md` (state, node IDs, next step).
2. Read `skill/soile-design-system/SKILL.md` and the reference you need.
3. Continue from the first unchecked item in `docs/progress.md` → "Next". Don't re-audit the whole Figma file.

## Project
- Figma file: https://www.figma.com/design/V0MurGqrHpKaJed3I56nNW/Soile_Adilet_Maxim (key `V0MurGqrHpKaJed3I56nNW`), edited through the Figma MCP (`use_figma`). Call `create_session` first.
- Goal: compact mobile-first design system + mobile screens for Soile; desktop stays supported.
- User prefers action over plans; make reasonable design decisions without asking; communicate in Russian.

## Rules
- Never edit page `draft (original desktop — do not edit)`. Never delete pages/components without asking.
- New work only with existing tokens, text styles and components (see `skill/soile-design-system/references/components.md`).
- After each significant step: update `docs/progress.md` (done, IDs, next step) and, if relevant, `docs/design-system.md` and the references.
- End of session: report what changed in Figma, which files changed, what's left, where to continue.

## Repo layout
- `docs/` — audit, decisions, progress, original brief
- `skill/soile-design-system/` — the Claude Skill (SKILL.md + references)
- `.claude-plugin/` — plugin + marketplace manifests so the skill installs on other machines
