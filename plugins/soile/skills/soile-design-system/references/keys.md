# Soile — component keys

Source file: **Soile_Adilet_Maxim** `V0MurGqrHpKaJed3I56nNW`. Exported 2026-11-28 (v1.0.0), updated 2026-12-17 (v1.4.0).

How to insert (works in ANY file once the library is published):
```js
const set = await figma.importComponentSetByKeyAsync(SET_KEY);           // whole set
const v = set.children.find(c => c.name === 'Variant=Primary, Size=L, State=Default');
const inst = v.createInstance();
// or a single variant / single component directly:
const comp = await figma.importComponentByKeyAsync(COMPONENT_KEY);
```
Inside the source file itself you may use `figma.getNodeByIdAsync(nodeId)`.
Set properties with `inst.setProperties({...})`, matching keys by the name before `#` (e.g. `Label#110:0`).

"Used on" = number of key screens (Mobile + Desktop screens pages) that use it. **0–1 = don't pick unless the task needs exactly that.**

## Button (page Button)
| Component | node id | set key | default variant key |
|---|---|---|---|
| Button | 110:204 | `796738bfa6d9f57472aa5471e9902976cc92f736` | `98e72b2e8d7d2cd0e5e7d6a043fb8ac6b833d2bf` (Primary, L, Default) |

Properties: `Variant` Primary / Outline / Ghost / Success / Danger / Danger outline · `Size` L (56) / M (48) · `State` Default / Hover / Pressed / Focus / Disabled · `Label` TEXT · `Show icon` BOOLEAN (false) · `Icon` INSTANCE_SWAP.
Available states: Primary & Outline — all 5 (L and M); Ghost — Default / Pressed / Disabled (L, M); Success, Danger — Default L only; Danger outline — Default M only.
Used on: Primary 21 screens · Outline 7 · Ghost 2 · Success 2 · Danger 1 · Danger outline 3 (Quit lesson, Card declined, Profile).

## Input (page Input)
| Component | node id | set key | default variant key |
|---|---|---|---|
| Input | 111:223 | `bb6417f3b50130213ec407dfae4de4b939726112` | `b43abbffc4e2c4239403cf5c3dd55b5d4ee6d9c3` |

`State` Default (placeholder) / Focus / Error · `Label`, `Value`, `Helper text` TEXT · `Show helper` BOOLEAN. Helper colour: `text/secondary` in Default/Focus, `text/error` in Error. Field height 56 (`size/control-l`), width Fill. Used on 7+ screens.

## Answer (page Answer)
| Answer | 111:181 | `7eb2787e0ec532089223c179b0041b59648f9c70` | `dd598df37c84c1a2200f4232cf2cf79c44850cde` |
|---|---|---|---|

`State` Default / Selected / Correct / Wrong · `Label` TEXT. Lesson options and onboarding single choice. Used on 8 screens.

## Chip (page Chip)
| Chip | 111:236 | `66aa74d4b237f32a4d5dba453e4bc7a3119c587c` | `81626638c951f6c3ec78a0ad48f49791e9362939` |
|---|---|---|---|

`State` Default / Selected · `Label` TEXT. Single-choice tile (payment method, onboarding daily goal on desktop). Used on 8 desktop screens.

## Toggle (page Toggle)
| Toggle | 111:249 | `f6a4e9ae8c15536b9d97d64dfde3bb5b981ef40e` | `e621476cc19237a3165e4af29e7215e74746ad61` |
|---|---|---|---|

`State` On / Off. 48×28 fixed. Used on 1 screen (Profile settings) — planned for mobile Profile settings.

## Navigation (page Navigation)
| Component | node id | key (set / component) | default variant key | Properties | Used on |
|---|---|---|---|---|---|
| Icon button | 139:168 | `ba862eeb6611df64d9f070c799f8560de33484ff` | `d9be82aa0e7f77c19b5efabf58d440b45c2650c3` | Style Plain/Filled · State Default/Pressed · Icon swap | 6 |
| Tab item | 139:179 | `2d0b457aefaf0524267959f0c8c20a1975647f4f` | `a6805a19ef5dafa8fdd2859521db76f21c7408cb` | State Active/Inactive · Label · Icon | only inside Tab bar |
| Tab bar | 139:284 | `f3750b9aae903f9622e686b7a00f02ed42d2b6d1` | `1de319184cdfe96529349921f87ffa993bcd0691` | Active Home/Lessons/Plans/Profile | 3 |
| Top bar | 139:306 | `36afd619d721d178780f1f7b0962b2794b233b00` | `fd7344fae51093f415f12f2a4ce2e069dd67ed13` | Type Title/Back · Title · Show action | Title 2, **Back 0** |
| Top nav (desktop) | 143:998 | `36d804acb123d7f2337e341c8920fb563b1980a2` | `fc51b399b48b53eed7e2a5e62bc04f5e500644c4` | Active Home/Lessons/Plans/Profile | 1 (desktop) |
| Lesson header | 139:307 | `87755311c88f2fba26df66932ed55590804c93c4` | — | — | 2 |
| Status bar | 141:246 | `22d00a9309e47adc72925b4dff4b61d6b95438f1` | — | — | all mobile |
| Sticker | 141:250 | `7dd41d604ce625ff7d12b084af2091535d96de63` | — | Text | 2 |

## Lesson & Feedback (page Lesson & Feedback)
| Component | node id | set key | default variant key | Properties | Used on |
|---|---|---|---|---|---|
| Progress bar | 138:160 | `2debbb2d4195fe145e483bf65b449b2343b7b89a` | `5448a8aa81f513ba3013b582178852b5949adc76` (Tone=Accent, Value=40) | Tone Accent/Success · **Value 0…100, step 10** (22 variants). The fill scales with the width. Nested in Lesson header, Lesson card, Stat card: exposed, set Value on the nested instance | 6 |
| Feedback sheet | 138:183 | `b09489175e3a06702cb7b0963f8e3a2ae288a066` | `889d130e6ce7002248273fe4013a5a97249cb86a` | Type Correct/Wrong · Title · Message | 2 (Correct 1, Wrong 1 — Mobile-Soile) |

## Cards & Lists (page Cards & Lists)
| Component | node id | key (set / component) | default variant key | Properties | Used on |
|---|---|---|---|---|---|
| Lesson card | 140:156 | `19b76d66d8d87871f9248c3a0642302fd78da470` | — | Overline · Title · Description · Show progress | 2 |
| Unit row | 140:195 | `1f4460ee047e7864ab9df45299c60a678bc0cf07` | `9abd0369e8d94c94f4f47f62c3e8e9547792bc34` | State Done/Current/Locked · Title · Subtitle | 2 |
| Stat card | 140:212 | `6c0d3644fd598f769ab5310592cd8db61b572be4` | `ead801a4544fefd36ce62d25cbcbce172911294b` | Type Progress/Value · Label · Value · Icon · Show icon | 4 |
| List item | 140:233 | `8a00161078df49c34937cebb42a46a73dba27973` | `ddf54af774c3d700eae514488eb43ae8ccdc51f9` | State Default/Pressed · Title · Value · Show value · Show icon · Icon · Show chevron | 2 |
| Plan card | 140:252 | `b51ec4ce1a3f61d5ff2c86d06a8d697c328e02ff` | `8bfb0fd3394ebabf0380b0851ccf5d307fc958e9` | Selected On/Off · Title · Price · Badge · Show badge | 1 |

## Heading, Alert & States (page Heading, Alert & States, 212:2) — added in 1.4.0
| Component | node id | set key | default variant key | Properties |
|---|---|---|---|---|
| Heading | 212:9 | `5625827f5a0b47f5a0dcb9570c03304780a7803d` | `38c8f9bbc6293490a9bc4c88dc5aa822e589e438` (L) · `2475798f9af738b9fd99a4d8c25c9a8324406a31` (M) | Size L/M · Title · Subtitle · Show subtitle. Width 480, resize freely |
| Alert | 212:34 | `633835507cea52c20bcf1ab1ba443d7b7da53e51` | `e2965eea8cf9c45a7a66fc8c3b5e02143988a78c` (Info) | Tone Info/Success/Warning/Error · Title · Message · Show message. Width 320 or Fill |
| Empty state | 212:58 | `cc64eb21f14a4c12e7d26b8b4955c95db5fe1bf8` | `7367565d9c584618f98faf347e9c8fc5632eac1f` (Empty) | Type Empty/Error · Icon (always set it) · Title · Message · Show action · nested Button exposed |
| Skeleton | 212:71 | `2cd5d5395b8a79875f30315b60d7d679255bf781` | `53999a45758cdd1c5418ed64a41dc6e714848b64` (Line) | Type Line/Row/Card |

## Mobile-Soile test file (`5x8jwAUBX2DS5DtNuxfN70`)
Local copies built before the library was published (page `Soile components`): Button 4:148, Input 4:189 (adds Filled / Disabled states + 44px icon tap area), Logo 4:21, Status bar 4:24. **Replace them with library instances after publishing.**
