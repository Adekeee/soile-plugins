# Mobile-first guidelines for Soile

## Navigation model
| Context | Top | Bottom |
|---|---|---|
| Top-level tabs (Home, Lessons, Plans, Profile) | Top bar Type=Title (Home uses custom greeting header instead) | Tab bar, Active = current tab |
| Nested screens (settings, edit profile, checkout) | Top bar Type=Back | Sticky bottom actions if there is a CTA; no Tab bar |
| Lesson / onboarding flows | Lesson header (close + progress) or back + progress | Sticky CTA (Check/Continue) → replaced by Feedback sheet |
| Auth | Brand row (● Soile), no bar | Sticky CTA + legal text |
| Dialogs (Quit lesson, Card declined) | — | Bottom sheet (radius 24 top), not centered modal |

Desktop top nav → mobile Tab bar. Same 4 destinations, same order.

## Desktop → mobile adaptation rules (what changed)
- Desktop split auth screen (illustration left, form right) → single column: brand, Kazakh headline, social buttons, divider, inputs, ghost link, sticky Log in.
- Desktop 3 horizontal unit cards → vertical Unit rows (full width, 82px, chevron).
- Desktop Daily goal side card → Stat card pair at the top of Home (Daily goal + Day streak).
- Desktop centered 400px answer column → full-width Answers, CTA pinned to bottom within thumb reach.
- Lesson correct/incorrect color banners → Feedback sheet at the bottom with the next action.
- Paywall side-by-side plan columns → stacked Plan cards (radio) + benefits list + one CTA.
- Profile 4-across stats → 2×2 Stat card grid; settings → List item group.
- Desktop decorative stickers kept but limited to one per screen.

## One-hand / touch rules
- Primary action in the bottom 1/3 (sticky bottom actions or Feedback sheet).
- Touch targets ≥ 44×44; buttons 56 (L) for main CTA, 48 (M) inline.
- 8px minimum between adjacent tappable elements (12 between answers).
- Inputs: Body/M 16px value, label above, helper/error below. Never placeholder-only labels.
- No horizontal scroll except intentional carousels (none currently).
- Safe areas: status bar 44 top, 34 bottom (24 under Tab bar).

## Screen inventory (page "Mobile screens", 137:195)
| Frame | ID |
|---|---|
| Mobile / Log in | 142:156 |
| Mobile / Onboarding 1 of 3 | 142:210 |
| Mobile / Home | 142:242 |
| Mobile / Lesson — question | 143:302 |
| Mobile / Lesson — correct | 143:345 |
| Mobile / Lesson complete | 143:394 |
| Mobile / Plans | 143:455 |
| Mobile / Profile | 143:574 |
| Mobile / Home (Light) | 143:719 |
| Mobile / Lesson — question (Light) | 143:738 |

Desktop reference built with the new system: `Desktop / Home (new system)` 143:1226 on page Desktop screens.
