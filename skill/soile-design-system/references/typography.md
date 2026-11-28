# Soile typography

Family: **Nunito** only (rounded, friendly, full Cyrillic + Kazakh letters ә ғ қ ң ө ұ ү һ і). Manrope/Inter styles are under `Legacy/` — never apply them to new work.

| Style | Font | Size / line | Use |
|---|---|---|---|
| Heading/Display | ExtraBold | 40 / 48, −1% | Kazakh word in a lesson, hero numbers |
| Heading/Display XL | ExtraBold | 54 / 64 | Desktop only (≥1024) marketing/hero |
| Heading/H1 | ExtraBold | 32 / 40 | Screen title, greeting, onboarding question. One per screen |
| Heading/H2 | Bold | 24 / 32 | Top bar title (tab screens), card title, profile name |
| Heading/H3 | Bold | 20 / 28 | Section title ("Your course"), feedback title, sticker |
| Body/L | Regular | 18 / 28 | Lead text |
| Body/M | Regular | 16 / 24 | Default body, input value (never smaller in inputs → avoids iOS zoom) |
| Body/S | Regular | 14 / 20 | Helper, meta, subtitles |
| Label/L | Bold | 18 / 24 | Button L (56), plan title, back-bar title |
| Label/M | Bold | 16 / 24 | Button M (48), list/unit titles, input labels |
| Label/S | Bold | 14 / 20 | Overlines ("Unit 2 · Lesson 3 of 8"), badges, chips |
| Caption | SemiBold | 13 / 16 | Tab bar labels only. Minimum text size in the product |

## Rules
- Always apply a text style; never set raw font/size.
- Hierarchy per mobile screen: max one H1, then H3 sections, Body content.
- Nothing below 13px. Body text never below 14.
- Left-align on mobile. Center only for: lesson prompt/word, completion screens, legal footnote.
- Wrapping text: `textAutoResize = HEIGHT` + Fill container width.
- Kazakh + English pairing: Kazakh phrase as headline/sticker, English as supporting text ("Қош келдің!" + "Welcome back…").
