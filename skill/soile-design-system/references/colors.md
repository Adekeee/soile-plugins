# Soile colours

Three variable collections. **Only bind `Theme` tokens in designs.** Primitives are raw values (hidden from pickers). `Legacy / Soile colors (do not use)` and `Legacy/Color/*` paint styles exist only so old frames don't break.

## Theme (modes: Dark = default brand, Light = optional)

| Token | Dark | Light | Use |
|---|---|---|---|
| surface/page | navy/900 #12162B | navy/25 #F5F6FB | Screen background |
| surface/card | navy/800 #1D2240 | white | Cards, tab bar, top nav, list groups |
| surface/raised | navy/700 #262C52 | navy/75 #E8EAF6 | Selected plan card, filled icon button, pressed outline btn |
| surface/strong | navy/600 #3A4070 | navy/100 #D5D9EE | Progress track, active tab pill |
| surface/hover | navy/700 | navy/75 | Hover / pressed row & ghost button |
| surface/paper | cream/100 #F6EFE0 | cream/100 | Sticker only |
| surface/overlay | navy/950 | navy/950 | Scrim behind dialogs (use 70% opacity) |
| text/primary | navy/50 #F2F4FF | navy/900 | Headings, body |
| text/secondary | navy/200 #A9B0D0 | navy/500 #4B5280 | Helper, meta, inactive tab |
| text/disabled | navy/400 #6B74AD | navy/200 | Disabled labels |
| text/accent | indigo/400 #8C9BFF | indigo/600 #5563E0 | Links, ghost buttons, overlines |
| text/highlight | yellow/400 | amber/700 | Streak count |
| text/success / text/error | green/400 / red/400 | green/700 / red/600 | Feedback titles, field errors |
| text/inverse | navy/900 | navy/50 | Text on the opposite surface (rare) |
| action/primary | yellow/400 #FFD166 | same | Primary button, badges |
| action/primary-hover | yellow/300 #FFDC85 | same | |
| action/primary-pressed | yellow/500 #F2BC3D | same | |
| action/on-primary | navy/900 | navy/900 | Text/icons on yellow, green, red fills and on Sticker |
| action/disabled | navy/600 | navy/75 | Disabled filled button |
| accent/default | indigo/400 | indigo/600 | Progress fill, selected border, radio |
| border/default | navy/600 | navy/100 | Card/input borders, dividers |
| border/strong | navy/400 | navy/200 | Outline button, unselected radio |
| border/focus | indigo/400 | indigo/600 | 2px outside focus ring |
| status/success, status/success-bg | green/400, green/900 | green/700, green/50 | Correct answer, daily goal done |
| status/error, status/error-bg | red/400, red/900 | red/600, red/50 | Wrong answer, field error |
| decor/avatar | teal/600 | teal/600 | Avatar circle |
| icon/primary, secondary, disabled, accent, highlight, success | mirror text/* | | Icon strokes |

## Rules
- Yellow = the ONE main action on a screen. Never use yellow for decoration or text on dark.
- Indigo = progress, selection, focus, links. Never use for a primary CTA.
- Green/red only for lesson feedback and validation, never for brand decoration.
- Text on yellow/green/red fills → `action/on-primary` (stays dark in both themes). Do NOT use `text/inverse` there.
- Light theme: set the frame's explicit mode for the `Theme` collection to Light. Don't create separate light components.
- New colour needed? First try an existing token. If truly new, add a primitive, then a Theme token with both modes, scope it (no ALL_SCOPES), add WEB code syntax `var(--token-name)`.
