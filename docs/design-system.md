# Soile design system — what actually exists (v1, 2026-11-28)

Figma: `V0MurGqrHpKaJed3I56nNW`. Detailed specs live in `plugins/soile/skills/soile-design-system/references/`; this file is the summary of decisions.

## Decisions
1. **Dark is the brand default; Light is a supported mode** of the same `Theme` collection (no duplicate components).
2. **Nunito is the only product font.** Manrope and Inter styles were moved to `Legacy/` (kept so old frames don't break).
3. **Mobile-first base frame 390×844**; desktop 1440 with 1040 container. Tablet = mobile layout centered at max 560.
4. **Navigation:** mobile Tab bar (Home, Lessons, Plans, Profile) ↔ desktop Top nav with the same destinations. Lessons hide global nav and use Lesson header.
5. **One primary action per screen**, yellow, bottom-pinned on mobile.
6. Existing components (Button, Input, Answer, Chip, Toggle) were **extended, not replaced**, so the 159 instances on Desktop screens keep working.
7. Token additions were minimal: 12 primitives (light + state shades), 6 semantic tokens, 7 dimensions.

## Foundations
- Colors → `references/tokens.md` (Theme: 40 tokens × Dark/Light, Dimensions, Platform Mobile/Desktop, text styles — with keys)
- Type → `references/tokens.md` (11 Nunito styles + deprecated Display XL)
- Spacing/radius/sizes/breakpoints → `references/layout.md`
- Icons: 16 × 24px outline icons, single filled vector each → `references/icons.md`

## Components (20 sets/components)
Button, Input, Answer, Chip, Toggle, Icon button, Tab item, Tab bar, Top bar, Top nav (desktop), Lesson header, Status bar, Sticker, Progress bar, Feedback sheet, Lesson card, Unit row, Stat card, List item, Plan card → `references/keys.md`.

## Screens
8 mobile screens + 2 light-mode copies (page Mobile screens), 1 desktop screen rebuilt with the new system (Desktop screens) → `references/mobile-guidelines.md`.

## Known gaps
- Foundations doc pages (Colors/Typography/Spacing) still show the earlier dark-only specimens; Light column and new tokens not drawn yet.
- Desktop screens page (40 frames) still uses some Legacy text styles (Manrope); migrate gradually.
- Missing mobile screens: Sign up, Forgot/Change password, Onboarding 2–3, Type the answer, Wrong answer, Quit lesson sheet, Checkout + Processing/Declined/Success, Profile settings & subscription, Lessons tab.
- No Dialog/Bottom sheet generic component yet (Quit lesson, Card declined).
