# Soile components (Figma file `V0MurGqrHpKaJed3I56nNW`)

Use `figma.getNodeByIdAsync(id)` with these IDs. If an ID is stale, find by exact name on the listed page.

| Component | ID | Page | Variants / properties | Use |
|---|---|---|---|---|
| Button | 110:204 | Button | Variant: Primary, Outline, Ghost, Success, Danger, Danger outline · Size: L(56), M(48) · State: Default, Hover, Pressed, Focus, Disabled (Ghost: Default/Pressed/Disabled; Success/Danger: Default L only) · Label (text) · Show icon (bool) · Icon (swap) | Primary = single main action. Outline = secondary / social login. Ghost = tertiary text action. Success/Danger only inside Feedback sheet |
| Input | 111:223 | Input | State: Default, Focus, Error · Label, Value, Helper text, Show helper | All text fields. Full width on mobile |
| Answer | 111:181 | Answer | State: Default, Selected, Correct, Wrong · Label | Lesson options AND onboarding single-choice options |
| Chip | 111:236 | Chip | State: Default, Selected | Multi-select filters/tags |
| Toggle | 111:249 | Toggle | State: On, Off | Settings switches (place after List item with chevron hidden) |
| Icon button | 139:168 | Navigation | Style: Plain, Filled · State: Default, Pressed · Icon (swap) | 44×44. Back, close, settings, play audio |
| Tab item | 139:179 | Navigation | State: Active, Inactive · Label · Icon | Only inside Tab bar |
| Tab bar | 139:284 | Navigation | Active: Home, Lessons, Plans, Profile | Mobile primary nav, bottom of top-level screens |
| Top bar | 139:306 | Navigation | Type: Title, Back · Title · Show action | Mobile header. Title for tab screens, Back for nested |
| Top nav (desktop) | 143:998 | Navigation | Active: Home, Lessons, Plans, Profile | ≥1024 only |
| Lesson header | 139:307 | Navigation | — (close button, progress, streak) | Top of lesson + onboarding-like flows |
| Status bar | 141:246 | Navigation | — | First child of every mobile screen mock |
| Sticker | 141:250 | Navigation | Text | Brand cream sticker with Kazakh phrase, rotate −3°, max 1 per screen |
| Progress bar | 138:160 | Lesson & Feedback | Tone: Accent, Success | Resize inner `fill` layer to show value |
| Feedback sheet | 138:183 | Lesson & Feedback | Type: Correct, Wrong · Title · Message | Bottom sheet after Check |
| Lesson card | 140:156 | Cards & Lists | Overline, Title, Description, Show progress | Home hero "continue" card, one per screen |
| Unit row | 140:195 | Cards & Lists | State: Done, Current, Locked · Title, Subtitle | Course map list |
| Stat card | 140:212 | Cards & Lists | Type: Progress, Value · Label, Value, Icon, Show icon | Metrics in 2-col (mobile) / sidebar (desktop). Hide icon in 3-col rows |
| List item | 140:233 | Cards & Lists | State: Default, Pressed · Title, Value, Show value, Show icon, Icon, Show chevron | Settings/benefit rows inside a surface/card group (radius 16, padding 4 vertical) |
| Plan card | 140:252 | Cards & Lists | Selected: On, Off · Title, Price, Badge, Show badge | Paywall plan radio cards |

Icons (Icons page, 24px, 2px round stroke, recolour via icon/* tokens): Check 109:157, Close 109:162, Speaker 109:167, Lock 109:173, Google 109:179, Apple 109:186, Home 137:158, Lessons 137:161, Plans 137:164, Profile 137:168, Chevron left 137:171, Chevron right 137:174, Settings 137:180, Flame 137:183, Target 137:188, Play 137:191.

### Mobile-Soile file (`5x8jwAUBX2DS5DtNuxfN70`, page "Soile components")
Button 4:148 (Primary/Outline/Ghost × L/M × Default/Hover/Pressed/Focus/Disabled) · Input 4:189 (Default=placeholder, Filled, Focus, Error, Disabled; trailing icon sits in a 44×44 `icon tap area`) · Logo 4:21 · Status bar 4:24. Screen: Skill Test → `Mobile / Sign up` 4:190 (+ Light copy 4:245).

## Creating a new component — checklist
1. Search this table first. Prefer a new variant/property on an existing component over a new component (e.g. new button colour → new `Variant` value, not a new set).
2. Put it on the matching page (Navigation / Cards & Lists / Lesson & Feedback / its own page for a new family).
3. Auto layout always. Text: Fill + textAutoResize HEIGHT. Containers: Hug height. Width Fill when used in a screen.
4. Bind every fill/stroke to Theme tokens, padding/gap to `space/*`, radius to `radius/*`, heights to `size/*`.
5. Text via text styles only (Nunito ramp).
6. States: interactive → Default, Pressed (+ Hover, Focus for web/desktop), Disabled; inputs → Focus, Error.
7. Expose text as TEXT properties, optional parts as BOOLEAN, icons as INSTANCE_SWAP. Variant matrix ≤ 30.
8. Name variants `Prop=Value, Prop=Value`; layers lowercase (`label`, `icon`, `badge`, `fill`).
9. Write a `description` on the set: what for, where, size rules.
10. `createAutoLayout()` frames get a white fill by default → set `fills = []` on wrappers.
11. Grid the variants after `combineAsVariants` (they stack at 0,0), give the set surface/page fill + radius 16.
12. Verify in both modes: clone a frame and `setExplicitVariableModeForCollection(Theme, Light)`.
13. Update this file and `docs/progress.md`.
