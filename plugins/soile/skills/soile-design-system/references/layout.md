# Spacing, radius, sizes, layout (collection `Dimensions`)

## Spacing (4-pt grid)
`space/2 4 8 12 16 20 24 32 40 48 64 80` + `space/safe-bottom 34` (bottom padding of sticky bottom actions — always bind it, don't type 34)
- 4 / 8: inside small components (icon–label gap 8, text stack 2–4)
- 12: list items in a stack, answer options, stat grid gap
- 16: default gap between blocks on mobile; card padding
- 20: mobile screen side padding; card padding for hero cards
- 24: section gap on desktop, gap between columns
- 32–48: top padding of centered screens, desktop section spacing

## Radius
`radius/xs 4` (tiny bars) · `radius/sm 8` (sticker, chip) · `radius/md 12` (buttons, inputs, answers, list rows) · `radius/xl 16` (cards, list groups) · `radius/lg 24` (bottom-sheet top corners) · `radius/full 999` (avatars, pills, icon buttons, progress)

## Control sizes
| Token | Value | Use |
|---|---|---|
| size/control-l | 56 | Button L — main CTA on mobile; Input field |
| size/control-m | 48 | Button M (inline) |
| size/control-s | 40 | Small button (desktop/inline only) |
| size/tap-min | 44 | Minimum touch target (icon buttons) |
| size/option | 64 | Answer option min height |
| size/top-bar | 56 | Top bar, Lesson header |
| size/tab-bar | 64 | Tab bar (+24 safe area) |
| size/icon | 24 | Icons (20 inside small controls) |

## Mobile frame (base 390 × 844)
```
Status bar 44
[Top bar 56 | Lesson header 56]       ← optional
content: VERTICAL auto layout, Fill, padding 20/8/20/24, gap 16, clip (scrolls)
[bottom actions: padding 20, top 12, bottom 34 (safe area), gap 12]  ← sticky CTA
[Tab bar 84]                           ← top-level screens only
```
- Everything Fill container horizontally inside content; buttons in bottom actions are full width.
- Don't show both a sticky CTA bar and Tab bar unless unavoidable (Plans screen does: CTA bottom padding 16).

## Breakpoints
| Name | Width | Layout |
|---|---|---|
| Mobile | 360–599 (design at 390) | 1 column, Tab bar, padding 20 |
| Tablet | 600–1023 | 1 column max 560 centered, Tab bar |
| Desktop | ≥1024 (design at 1440) | Top nav (desktop) 72, container 1040 centered, main + 320 sidebar, gap 24 |
