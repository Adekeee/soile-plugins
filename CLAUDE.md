# Soile design system — instructions for Claude

## Start of every session
1. Read this file, then `docs/progress.md` (state, node IDs, next step).
2. Read `docs/teacher-guide.md` — the **acceptance criteria** for the skill (structure, SKILL.md, keys, versions). Any change must keep the skill compliant with it.
3. Read `plugins/soile/skills/soile-design-system/SKILL.md` and the reference you need.
4. Continue from the first unchecked item in `docs/progress.md` → "Next". Don't re-audit the whole Figma file.

## Project
- Figma library: https://www.figma.com/design/V0MurGqrHpKaJed3I56nNW/Soile_Adilet_Maxim (key `V0MurGqrHpKaJed3I56nNW`); test file Mobile-Soile `5x8jwAUBX2DS5DtNuxfN70`. Edit through the Figma MCP (`use_figma`), `create_session` first.
- GitHub: https://github.com/Adekeee/soile-plugins (repo name = marketplace name). Plugin `soile`, four skills: `product-brainstorming` and `grilling` (third-party, never edit), `idea-to-flow`, `soile-design-system`.
- User prefers action over plans, communicates in Russian.

## Rules
- Never edit page `draft (original desktop — do not edit)`. Never delete pages/components without asking.
- New work only with existing tokens, text styles and components (keys in `references/keys.md`).
- Every skill change: bump `version` in `plugins/soile/.claude-plugin/plugin.json` + `vX.Y.Z` in SKILL.md description + entry in `references/changelog.md`, then commit & push.
- After each significant step update `docs/progress.md`. If Figma IDs/keys change, re-export them into references.
- End of session: report what changed in Figma, which files changed, what's left, where to continue.
