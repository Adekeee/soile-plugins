# Audit — Soile_Adilet_Maxim (Figma)

File key: `V0MurGqrHpKaJed3I56nNW`
Audited: 2026-11-28

## Product
Soile is an app for learning the Kazakh language (greetings like «Сәлем», «Рахмет», «Қош келдің!»).
Flows in the desktop mockups:
- Auth: Log in, Sign up, Sign-In valid / invalid email / invalid password, Forgot password, Change password, Password changed, Successful sign in
- Onboarding: 3 steps (goal, level, daily time) with chip/option selection
- Home: Main page (new user / returning user) — greeting, "Continue lesson" hero card, Daily goal card, Unit cards (done / in progress / locked)
- Plans / Paywall: Offer for month / year, Checkout monthly / yearly, Card filled, Processing, Card declined, Payment success
- Lesson ("Core"): progress bar + close, prompt, Kazakh word + speaker, 4 answer options, Check button; Answer selected / Correct / Incorrect / Type the answer / Quit lesson / Lesson complete
- Profile: overview, settings, subscription

## Visual style
- Dark only. Deep navy page (#12162B), navy cards (#1D2240) with thin indigo border (#3A4070).
- Primary action: warm yellow (#FFD166) with dark navy text — high-contrast, friendly.
- Accent: soft indigo (#8C9BFF) — links, progress, focus, "in progress".
- Success mint (#6EE7A8), error coral (#FF7A8A), cream "paper" sticker (#F6EFE0) used for playful Kazakh stickers.
- Rounded, friendly. Fonts in use: Nunito (brand headings), Manrope, Inter (mixed — inconsistent).

## Pages found
- `draft` (0:1) — 40 original desktop frames (1440×1024). **Source of truth, never edit.**
- `Key screens` (108:171) — 40 desktop copies rebuilt with components (159 instances).
- `Cover`, `Read me`, `Inventory`, Foundations (`Colors`, `Typography`, `Spacing & Radius`, `Icons`), Components (`Button`, `Input`, `Answer`, `Chip`, `Toggle`) — created by an earlier pass, desktop-only.
- `Design System` (103:156), `UX Research pages` (empty).

## Existing tokens (before this work)
- `Soile colors` (16 vars, flat hex) — legacy, duplicates Primitives.
- `Primitives` (19), `Theme` (33 semantic, Dark only), `Dimensions` (space 4–80, radius 8/12/24/999, control 48/56, icon 24, option 64).
- Text styles: 3 overlapping sets — `Text/*` (Manrope, 17 styles), Inter (5), Nunito `Heading/Body/Label/Caption` (9).
- Paint styles: `Color/*` (17) — duplicate the variables.

## Existing components
Button (8 variants, no pressed/focus/hover), Input (Default/Focus/Error), Answer (Default/Selected/Correct/Wrong), Chip (Default/Selected), Toggle (On/Off), 6 icons (Check, Close, Speaker, Lock, Google, Apple).

## Problems
1. No mobile layouts at all; desktop top nav would not work on a phone.
2. Three competing type systems; Display 54–64 px too large for mobile.
3. Duplicate colour sources (Soile colors vs Primitives vs paint styles).
4. Missing states (pressed, focus, hover, disabled) on Button; no navigation, card, progress, list, sheet components.
5. Light theme absent (dark is the brand; light is optional).
6. Desktop pages have small 12–13px captions and center-aligned, wide cards.
