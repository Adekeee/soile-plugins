# Soile — tokens (variables & styles)

Source `V0MurGqrHpKaJed3I56nNW`. Import a variable in another file: `await figma.variables.importVariableByKeyAsync(KEY)`; a text style: `await figma.importStyleByKeyAsync(KEY)`. Bind colours with `figma.variables.setBoundVariableForPaint`, numbers with `node.setBoundVariable(prop, variable)`.

**Bind only Theme, Dimensions, Platform.** Primitives are hidden from publishing. `Legacy / Soile colors` (hidden) and `_Legacy/*` styles (not published) are deprecated — never use.

## Collections
| Collection | key | Modes | Purpose |
|---|---|---|---|
| Primitives | `97879c2f445fc8ca70099553dd288e99d5eea2f8` | Value | raw palette, hidden — only as alias targets |
| Theme | `a847384f6af6b56db7c3f310b39bab503c8d90a2` | **Dark** (default, brand) · Light | semantic colours |
| Dimensions | `c8f5e936653ba6ec083b6ec2fd511e0d51a5363f` | Value | spacing, radius, sizes |
| Platform | `4c0781b9471e3f0b7fcdded35f772626725fc291` | **Mobile** (default) · Desktop | type sizes that differ by platform |

Switch theme/platform on the root frame: `frame.setExplicitVariableModeForCollection(collection, modeId)`. Never make separate light/desktop components.

## Theme — colours (Dark → Light)
| Token | key | Dark | Light | Description |
|---|---|---|---|---|
| text/primary | `d21eebf2031d8065c4a7b12e2a455a44fed35834` | navy/50 #F2F4FF | navy/900 #12162B | Main text and headings on surface/page and surface/card |
| text/secondary | `7b36624e8c1d053dafaaeac42259c267d3cfd231` | navy/200 #A9B0D0 | navy/500 #4B5280 | Subtitles, helper text, meta, inactive tabs |
| text/disabled | `8724218cddca10d937a40684bbba7d2e65578be4` | navy/400 #6B74AD | navy/200 | Disabled labels only |
| text/inverse | `aea9623a24bcbf0e9420549615e11a8135303a60` | navy/900 | navy/50 | Inverted surface. NOT on yellow/green/red |
| text/paper | `079347939a4c9264b8a253c1af55502237de8e48` | cream/100 | navy/900 | Text on surface/paper |
| text/accent | `8d25dacfdabc1bae968ab72c2391147e6fc004af` | indigo/400 #8C9BFF | indigo/600 #5563E0 | Links, Ghost buttons, overlines |
| text/highlight | `557f26e536dc1858f7bef3671a58c30fea7cc3fa` | yellow/400 | amber/700 #9A6200 | Streak count |
| text/success | `4089cd868d6a2848b04c2be26153d1b419f97b4e` | green/400 #6EE7A8 | green/700 #0F7A45 | Correct / success titles |
| text/error | `6d447d9da3d367084f22fc1ab4f55db6318a1458` | red/400 #FF7A8A | red/600 #B82C42 | Field errors, wrong answer |
| surface/page | `7f9d5f63c9405851cc3fccf547e400355e90bdf2` | navy/900 #12162B | navy/25 #F5F6FB | Root frame fill |
| surface/card | `cb1ae822465b67f9bbc12619b03f55c916074e06` | navy/800 #1D2240 | white | Cards, inputs, Tab bar, Top nav, list groups |
| surface/raised | `40ed1cbbca486f3f0e90376566e0a405f84f1c6f` | navy/700 #262C52 | navy/75 #E8EAF6 | Selected plan, filled icon button, pressed Outline |
| surface/strong | `4c16c04fa57512ecab747c0010848ace037b7b4a` | navy/600 #3A4070 | navy/100 #D5D9EE | Progress track, active tab pill |
| surface/hover | `e8170dfb74160f40bf79f865d8070efcf322bbab` | navy/700 | navy/75 | Hover/pressed rows, Ghost/Outline |
| surface/paper | `e51dfff57e8faae608e125f8ccd2e6af00339edb` | cream/100 #F6EFE0 | cream/100 | Sticker only |
| surface/overlay | `0f2bfbfffe63e9dfa5beab3b7bc2716689833191` | navy/950 | navy/950 | Scrim (70% opacity) |
| border/default | `5bc281449ebeb88beb356c8c723f283e3b8fb65b` | navy/600 | navy/100 | Card, input, divider borders |
| border/strong | `b68d09f8b18b408e0ad014215dee5ba119283a29` | navy/400 | navy/200 | Outline button, unselected radio |
| border/focus | `f9b7985032ef5aae7184ec4011d5cc41ca60b2f1` | indigo/400 | indigo/600 | 2px outside focus ring |
| border/ink | `5d41d385ddc67380277ed5a148debf611b334994` | black | black | Legacy — avoid |
| accent/default | `2101c417cc19b8ae2231868683d1efedc3f645ec` | indigo/400 | indigo/600 | Progress fill, selected border, radio dot. Never a CTA |
| action/primary | `db03365069d29c515c3913f7443a9f1e583fcfdb` | yellow/400 #FFD166 | yellow/400 | Primary button — one per screen |
| action/primary-hover | `94d999e97de60559ca56a22cc4ecaeebd75dc976` | yellow/300 | yellow/300 | Primary hover |
| action/primary-pressed | `b9a248d2680b708bef2c7e0a3479a0241a9075e3` | yellow/500 | yellow/500 | Primary pressed |
| action/on-primary | `827dec657a2ec259335d444838e4654360ae20f7` | navy/900 | navy/900 | Text/icons on yellow and on Sticker |
| action/on-status | `d5c0831ef31aa027a69723326f161289c269ad92` | navy/900 | white | Text/icons on status/success & status/error fills |
| action/disabled | `6e1e1becfb8b69458a08bb9d2f4d847dcae9749f` | navy/600 | navy/75 | Disabled filled button |
| status/success | `a5b2e35a00140167d3a95b90bb8f1657bca69731` | green/400 | green/700 | Correct answer, completed goal |
| status/success-bg | `13347b71a4f47aee99d2a02e318a9b5ed387fdee` | green/900 | green/50 | Success feedback background |
| status/error | `e42b1e6bb37b7164eb7d40cc56a0bd6d5a4f0358` | red/400 | red/600 | Wrong answer, error border |
| status/error-bg | `26237a1eae85d00fc627ae90ae8be5455423b63e` | red/900 | red/50 | Error feedback background |
| decor/avatar | `d6cad337ec654d77647f5a16ae0f523d526b1e17` | teal/600 | teal/600 | Avatar circle |
| icon/primary | `3d303ac78f643244c9305efad8720d2ee78a02a8` | navy/50 | navy/900 | Default icon |
| icon/secondary | `87bbe0d4cd48c8b203a19f2148e1a7f71133523a` | navy/200 | navy/500 | Inactive icons, chevrons |
| icon/disabled | `1e1edd2ff279460c1911c17e55564eeae946f5a4` | navy/400 | navy/200 | Disabled icons |
| icon/inverse | `3a63219ff6bada0eed77d35056406b6443351bc3` | navy/900 | navy/50 | Inverted surfaces |
| icon/accent | `15aac1af4fcef4ea9585ba4950b184c96dd82c15` | indigo/400 | indigo/600 | Active tab, play |
| icon/highlight | `6cbdde498bfe06cfa2f9a5628a6f6402ef810cfd` | yellow/400 | amber/700 | Streak flame |
| icon/success | `880fff9c21da4137dbbcf2d19bf73ac110c8e5ff` | green/400 | green/700 | Success icons |
| icon/success-strong | `fe2d5cf11815753c1207c9153182d8106656b557` | green/600 | green/600 | Legacy |

Contrast (WCAG, checked 2026-11-28): all text pairs ≥ 4.5:1 in both themes (lowest: text/accent on page Light 4.58; text/error on error-bg Light 5.16).

## Dimensions
| Token | key | Value | Use |
|---|---|---|---|
| space/2 | `6c113d5c58a4a6889105aa92ddd368264e4a1e29` | 2 | text stacks |
| space/4 | `067a4f07484ac0d2288d80ae81ba1e4e302d44ff` | 4 | |
| space/8 | `6c24a491131704bb2b82e85ab5ba1125964d2723` | 8 | icon–label gap |
| space/12 | `ba705419678258c0220a2be9325a46db2618e74a` | 12 | list gap, bottom actions gap |
| space/16 | `ca8e0b991c7f77dcfc374cbcc7d536c070273f20` | 16 | default block gap, card padding |
| space/20 | `29be74ea70964253fe2b762b671f8fd3d61aa606` | 20 | mobile side padding |
| space/24 | `b14e37f6f81d486ba45ed721a1dab12010bb4f2e` | 24 | section gap, desktop columns |
| space/32 | `21bad4f32e3d56ab116f5d784034a4b92bc37e37` | 32 | Button L side padding |
| space/40 · 48 · 64 · 80 | `0ca0db8f10c3ee583ec6ddce0233b3a0157656c0` · `249fc728c32198013cef99b0ba1f36f8075b6592` · `6edb78167f6feb74a679033f0d47f8e430978077` · `9710aa51f613ac082d2ba33b424fb6ed59439fd9` | | large desktop spacing |
| space/safe-bottom | `485485b332692687bbbdef8c9171f35109c4584b` | 34 | bottom padding of sticky bottom actions |
| radius/xs | `5c9f55148cdb28f0232928d394de32486d340bb6` | 4 | tiny bars |
| radius/sm | `4c5cb82e8a73726f4e9109d82e51c2b91758a31f` | 8 | sticker, chip |
| radius/md | `cd334c278c7b389784ad7a67301a970d729fcefa` | 12 | **controls**: buttons, inputs, answers, rows |
| radius/xl | `55b7af8dc08090465ca7052b5395d455a2af2fea` | 16 | **cards**, list groups |
| radius/lg | `b7a78215dc6007ccadf488b59c60a7d4cd164854` | 24 | **sheets** (top corners) |
| radius/full | `67d8c6574dc75b04494b3172e0e8f97f6de67e9f` | 999 | **circle**: avatars, pills, icon buttons |
| size/control-l | `c8ed868da87f8303ead41d1636b91cfbf1ad56c3` | 56 | Button L, Input |
| size/control-m | `b089368c85aad1da08fdfbc2115c598009a17dc4` | 48 | Button M |
| size/control-s | `890d34dd83e72da0f926a1cf1716a53b3dd4bdec` | 40 | desktop inline only |
| size/tap-min | `37b30039c4d3d76ed12dd466eb3527833140e680` | 44 | minimum touch target |
| size/option | `19aafaf9bea6c88ca698b1a70e8335150c46a997` | 64 | Answer min height |
| size/top-bar | `2db86a6697400631296368b63e55b26602267baf` | 56 | Top bar, Lesson header |
| size/tab-bar | `5ac41bd71675df5322b2bb1b2b8e812c539fadb5` | 64 | Tab bar (+24 safe area) |
| size/icon | `298b1e3b9e327a0ff19cd122d275432aa07e3187` | 24 | icon frame |

## Platform (Mobile → Desktop) — bound inside the text styles
| Token | key | Mobile | Desktop |
|---|---|---|---|
| type/display/size | `bbe481fde0b7833b1508c69e639c2e3cd23aa14b` | 40 | 54 |
| type/display/line-height | `ff873112da3df887e6a8af6384f69b8e5af5679c` | 48 | 64 |
| type/h1/size | `7e5aca7d56ec3b12707dae6a77d015b6532810f1` | 32 | 40 |
| type/h1/line-height | `fa19a7c275e86f79fe985cd8ee0e4ca6f2836b7e` | 40 | 48 |
| type/h2/size | `44702a9cd26ccad0c0157712d7b6358050e46133` | 24 | 28 |
| type/h2/line-height | `2979cadabafa1fc1bc335ef6453e212c11cdbf7f` | 32 | 36 |

## Text styles (Nunito only)
| Style | key | Weight | Mobile size/line | Use |
|---|---|---|---|---|
| Heading/Display | `4ac23631c1f0a7c91fbb3bafa47e8f5ce14dc3ce` | ExtraBold | 40/48 (Desktop 54/64) | Kazakh word in lesson, hero numbers |
| Heading/H1 | `fdee17db247c15dfcaa1fe970de77a83ed262d5b` | ExtraBold | 32/40 (Desktop 40/48) | screen title, one per screen |
| Heading/H2 | `5252920c4113e6ba59ffc5024a0c4c300c1b4e4c` | Bold | 24/32 (Desktop 28/36) | top bar title, card title |
| Heading/H3 | `59e979690cf09c9e881a27484f03ca31d5943f67` | Bold | 20/28 | section title, sheet title |
| Body/L | `78c38b67676f1efe8b21ca13e274a8334adaa4dc` | Regular | 18/28 | lead text |
| Body/M | `cd422e932f3fb0bf370afe73a05fc11c291dec0c` | Regular | 16/24 | default body, input values |
| Body/S | `803dd36c083a56cb64b39b263529fe34df7a6376` | Regular | 14/20 | helper, meta |
| Label/L | `d312c66ed405b30131c7a4dae45c244d72cb22f0` | Bold | 18/24 | Button L |
| Label/M | `130616602f4cd9ab0277d3e6173311220808539c` | Bold | 16/24 | Button M, input labels, list titles |
| Label/S | `1eaccd45fbb9a4fe7528646d499531d444ec368e` | Bold | 14/20 | overlines, badges |
| Caption | `ee1ba36c635338153bd33eedbce9ac5b95064930` | SemiBold | 13/16 | tab labels only (minimum size) |
| ~~_Heading/Display XL (deprecated)~~ | `f94cdc7dbd453ce84e052ed7c1e84e4dac05e5cf` | ExtraBold | 54/64 | not published; use Heading/Display + Platform=Desktop |

Effect styles: none. The only shadow (Sticker) is part of the Sticker component.
