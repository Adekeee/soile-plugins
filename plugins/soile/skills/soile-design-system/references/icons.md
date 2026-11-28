# Soile — icons

Page **Icons** in `V0MurGqrHpKaJed3I56nNW`. One style for the whole product: **outline look, 2px-weight geometry, round caps**, frame 24×24 (artwork ≤ 20–22), each icon = a component with a **single filled vector named `vector`**, fill bound to `icon/*` (default `icon/primary`). Colour an icon by changing the vector's fill variable, never by HEX.

Naming: `Category / Name` — search by it. Categories: Navigation, Status, Media, Security, Brand.
Size: 24 by default; 20 inside Button M and Stat card header. Touch target is provided by the parent (Icon button 44×44, Input icon tap area 44×44), never by the icon.

| Name | node id | key | Typical colour token | Where |
|---|---|---|---|---|
| Navigation / Home | 137:158 | `47a63c37c5a7ef402b751c87c9901f42cea43ee1` | icon/accent (active) · icon/secondary | Tab bar |
| Navigation / Lessons | 137:161 | `f712d8e9da7d62df2a180e52be2fa0d73f8c4543` | same | Tab bar, Stat card |
| Navigation / Plans | 137:164 | `1b8b21e2033c3163d8e0f950c980549f9b3b71eb` | same | Tab bar, List item |
| Navigation / Profile | 137:168 | `9c6e50ef0f6f8d08b84293cf9d37b2820fad1253` | same | Tab bar, List item |
| Navigation / Chevron left | 137:171 | `9b5564bb01b1fc4d065836246efd8a8144c90c3b` | icon/primary | Back button |
| Navigation / Chevron right | 137:174 | `50034748faf71ea0df51eacaadda81ff18b2d0b4` | icon/secondary | List item, Unit row |
| Navigation / Close | 109:162 | `c0b6e265d6e47dd8f3222befdf20e1b900f51049` | icon/primary | Lesson header, dialogs |
| Navigation / Settings | 137:180 | `58b4f824fb63df27f4e997bb42714e9b81e7cae2` | icon/primary | Top bar action |
| Status / Check | 109:157 | `6256b0cf29d66a33b3a38f55b4410d2fb7e6ffb3` | icon/success | Done unit, benefits, feedback |
| Status / Flame | 137:183 | `a40040a21986292ba56bacf7a8437f6dab6fc40f` | icon/highlight | Streak |
| Status / Target | 137:188 | `bf82d1cd676f50bb8e2d615a554663d5524300bb` | icon/success | Daily goal |
| Media / Play | 137:191 | `39dc56b3273af2f62d780fb8dec8841110c743c5` | icon/accent | Current unit |
| Media / Speaker | 109:167 | `2b43349c8ec06c5daf2b50f148a234be8ae18223` | icon/primary | Play audio in lessons |
| Security / Lock | 109:173 | `798558f88a7ba1515e985246adacf1f84323ae45` | icon/disabled | Locked unit |
| Brand / Google | 109:179 | `05974ffae565a98c853d7e89f5cea685ceada606` | brand colours (fixed) | Social sign-in only |
| Brand / Apple | 109:186 | `3cb7337f94cbc68b3e206450e14bea42f27bbc47` | icon/primary | Social sign-in only |

Missing icon? Don't draw one inline in a screen. Say which icon is missing, use the closest existing one, and (if the user agrees) add a new component on the Icons page following the rules above.

Mobile-Soile test file local icons: Eye 4:7, Alert 4:11, Check 4:14, Close 4:17, Chevron left 4:20 (Eye and Alert don't exist in the main library yet — add them there before publishing).
