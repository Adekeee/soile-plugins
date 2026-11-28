# Soile design skill

Claude Skill + docs for the Soile (Kazakh learning app) design system in Figma.

## Install on another computer

**As a plugin (recommended)** — after this repo is on GitHub:
```
/plugin marketplace add <github-user>/soile-design-skill
/plugin install soile-design@soile-design-marketplace
```

**Manually** — copy the skill folder:
```powershell
Copy-Item -Recurse skill\soile-design-system "$env:USERPROFILE\.claude\skills\soile-design-system"
```

Requires the Figma MCP connector with edit access to file `V0MurGqrHpKaJed3I56nNW`.

## Contents
- `CLAUDE.md` — session start instructions
- `docs/` — audit, design-system decisions, progress log, original brief
- `skill/soile-design-system/` — SKILL.md + references (colors, typography, layout, components, mobile guidelines)
