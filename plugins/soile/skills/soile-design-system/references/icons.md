# Soile — icons

Page **Icons** in `V0MurGqrHpKaJed3I56nNW`. One style for the whole product: **outline look, 2px-weight geometry, round caps**, frame 24×24 (artwork ≤ 20–22), each icon = a component with a **single filled vector named `vector`**, fill bound to `icon/*` (default `icon/primary`). Colour an icon by changing the vector's fill variable, never by HEX.

Naming: `Category / Name` — search by it. Categories: Navigation, Status, Action, Media, Security, Brand.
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
| Status / Alert | 210:12 | `1aa7cf5b1cb3e1f120dc132371d922ad4d1a56e6` | status/error | Alert Error |
| Status / Info | 210:23 | `768ccd12690eb1fb54044e2e8f312c5879384b18` | icon/accent | Alert Info |
| Status / Offline | 210:36 | `b629b54db3a1b137a4618cf06b5944d7aeaf490c` | status/error | No connection |
| Status / Clock | 210:45 | `4a196815585ca66c0195cc00aebd544753cf205f` | icon/highlight | Time, Alert Warning |
| Status / Bell | 210:54 | `f539682693fa7a3aee275ea257a4996af10c8206` | icon/primary | Reminders |
| Status / Calendar | 210:67 | `1fc3cb91eb1b13a681141a1f56eb7c850e2139ae` | icon/primary | Dates |
| Action / Plus | 210:76 | `2e3dace58e41841af63d5a521faf28619558d963` | icon/primary | Add |
| Action / Search | 210:85 | `774dcb838087e2388d41aec32309df6255e0e75f` | icon/secondary | Search |
| Action / Retry | 210:94 | `c99331cf49ef22bfe98236b64dafd127a5279021` | icon/primary | Try again |
| Action / Bookmark | 210:100 | `a32898253627547b8371b1fb0e70e02ecef3b58b` | icon/accent | Save a word |
| Action / Trash | 210:111 | `fb2e6aa693971e3351f4f4d48df7b70e8e976073` | status/error | Delete |
| Media / Microphone | 210:122 | `bfbeda368734f0f0970e47aaf76d8ef54cab4c55` | icon/primary | Voice |
| Navigation / People | 210:135 | `2aa40ff4b69c2366e28bcfb5d90b36228ff4a94b` | icon/primary | Friends, group |
| Security / Lock | 109:173 | `798558f88a7ba1515e985246adacf1f84323ae45` | icon/disabled | Locked unit |
| Brand / Google | 109:179 | `05974ffae565a98c853d7e89f5cea685ceada606` | brand colours (fixed) | Social sign-in only |
| Brand / Apple | 109:186 | `3cb7337f94cbc68b3e206450e14bea42f27bbc47` | icon/primary | Social sign-in only |

Missing icon? Don't draw one inline in a screen. Say which icon is missing, use the closest existing one, and (if the user agrees) add a new component on the Icons page following the rules above.

Still missing: Eye (show password), Arrow. Mobile-Soile has local copies (Eye 4:7), don't use them.
