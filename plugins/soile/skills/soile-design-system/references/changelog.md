# Changelog — soile-design-system

Rule: every change → bump `version` in `plugins/soile/.claude-plugin/plugin.json` AND the `vX.Y.Z` at the start of the SKILL.md description, add an entry here, commit, push. Without a new version installed copies won't update.
1.0.0 → 1.0.1 small fix · 1.1.0 new section/component · 2.0.0 rules changed fundamentally.

## 1.7.0 — 2026-12-19
- D2 «No attempts yet» looked unconnected on the canvas: it opens from Home through the diamond «Any attempts?», which the sections did not show. `21-flow-arrows.js`: optional `ENTRIES` — a heading «From Home · My progress / Any attempts?» in an empty cell and arrows «attempts found» → D1, «no attempts yet» → D2. Old entries are removed arrows first. `22-flow-audit.js` skips entry arrows.
- New `scripts/24-flow-to-project.js`: copies a feature onto the project pages 02–05 (one theme per page) as «Flow 9 · …» / «Flow D3 · …», relinks arrows and prototype links to the copies, restores frame timeouts, replaces the flow starts that clones bring along. Found: links in nested instances need a second pass, a clone drops the reaction of the frame itself, reactions read in the same call can be stale.
- Speaking task shown in the main project: Flow 9 on 02 / 03, Flow D3 on 04 / 05 (32 links each), and its block diagram on 01 · User flow under the main one (34 arrows, lanes A–D, legend).

## 1.6.0 — 2026-12-19
- New `scripts/23-flow-links.js`: prototype links for a Flow to design feature. Buttons, rows with a chevron and back arrows link to the screen of the same platform and theme (ovals of the flowchart too), loading screens move on by timeout, controls that leave the feature are listed in `OUT`, flow starting points for the main entry and each error state. Returns `unlinked` and `missing`, both must be empty. Reason: after 20–22 nothing was clickable in Present.
- Speaking task (feature №6) rebuilt with 13 screens instead of 8 and separated from Сөйлесу (flow 8): exam-style monologue, own screens for microphone permission, no sends left, too short or quiet, feedback failed, full transcript. Hints on A1 are one small card «Hints, if you get stuck · Not required». Arrows 14+14, links 32 per platform and theme, audit 0 errors.
- idea-to-flow 1.2.0: rule 6 no longer caps a feature at 8 screens; more screens are fine when each adds its own check or state, the author confirms the number.

## 1.5.0 — 2026-12-19
- First real run of the four skills on a new feature from the exam sheet: №6 Speaking practice with AI feedback (8 screens, mobile and web, both themes). Audit 22: 0 errors.
- Found: `21-flow-arrows.js` draws only between screens in the same or the next column, but idea-to-flow did not know it, so the flowchart was drawn twice. idea-to-flow 1.1.0: iron rule 10 and the section «Сетка макета» in flow-rules.md (place the codes on the layout grid before drawing; a transition further than one column ends with an oval or the screen moves to the source lane; no two opposite vertical arrows between one pair; no two arrows through one corridor). Order step 3 checks it before «ок».

## 1.4.3 — 2026-12-19
- Full flow audit of the main project (all 4 screen pages). Found: tabs in Tab bar went only to Home (M-08, M-24, M-27); × did nothing on 17 lesson and dialogue screens; no back on onboarding steps; Google / Apple sign-in, the email link row, the Home unit card, Daily goal in Settings and two free situations led nowhere; on desktop Top nav had no Lessons link, × and lesson rows did nothing, and «Try Plus free» was a dead end.
- Fixed: every tab and Top nav link works; × in a lesson → M-37, Keep learning = Back (returns to the same question); × in a dialogue → M-54; M-51 Daily goal returns with Back to Profile or Settings; free situations after today's dialogue → M-60 (1 free dialogue a day).
- New screen D-08 · Plus trial started (desktop, light and dark) after «Try Plus free», with label, note and arrows. Desktop Edit profile removed (not in the concept), desktop settings rows read-only (no chevron).
- M-23 and D-05: their flows show no wrong answer, so Accuracy 100 % and no Review mistakes.
- Scripts 05 and 08: list `X` of links without canvas arrows; notes list them in Next. 07 builds D-08; 11 Read me text; 12-audit counts Back, skips flow starts in `unreachable`, reports `controlsWithoutLink`.
- Note texts are re-applied with Nunito loaded: otherwise lines with → rendered blank in screenshots.

## 1.4.2 — 2026-12-19
- Lesson logic check of the main project (mobile and desktop, both themes). Match pairs (M-18): Answer tiles instead of Chip; a found pair is Correct (green) and locked, the current tap is Selected, Check stays Disabled until all pairs are found. Notes explain wrong pairs.
- Every lesson bar showed 40 %. Now bar = answered questions / questions in the lesson (L3: 0-30-30-70-100, L4: 0-30-50-80-100, L5: 0-30-50-80, dialogue 30-30-50-80, onboarding 30-70-100). Daily goal bars match their text (7/10 → 70, 9/10 → 90 Accent, reached → 100 Success); unit bars 2/8 → 30.
- Accuracy matches the number of questions: L3 67 % (1 mistake of 3), L5 75 %. L4 at 100 % no longer shows Review mistakes.
- M-37 Leave lesson is opened from Q1, so it no longer says "halfway"; Questions left 3.
- Word notebook B1/B2 bars 20 → 0, so the rehearsal follows the same rule ("Word 1 of 5" is not rated yet). Script 20 DATA comment says it.
- Scripts 02, 03, 04b, 05, 07, 08 build the same result; SKILL.md has the lesson logic rule and the new Match pairs substitute.

## 1.4.1 — 2026-12-17
- First run of script 21 with a real arrow: 18 arrows, routes correct, but labels stayed Inter 16, because Figma ignores the font of an empty connector label. Now the text is set first; labels are 24 on mobile and 32 on web.
- The second and third branch of one screen now start lower, because the label of the first branch covered their line. Script 21 reports labels that cover other arrows.
- A second run of script 21 left one old arrow, because it took a feature arrow as the sample. Now the sample comes from `_service` first and all old arrows are removed.
- Rebuild mode checked: arrows stay attached and theme colors stay right.
- Script 22 checks the arrow style (line, weight, caps, font, token color, layer name).

## 1.4.0 — 2026-12-17
Goal: the plugin takes a feature from an idea to Figma screens with four skills (course task CSE5134).
- New skills in the plugin: **product-brainstorming** (Anthropic, Apache 2.0) and **grilling** (Matt Pocock, MIT), copied unchanged with LICENSE; **idea-to-flow** (ours): brief.md + FigJam flowchart + check-flowchart.js.
- This skill learned **flow to design**: new section in SKILL.md, `references/arrows.md`, scripts 20 (two sections, four copies of every screen in one call), 21 (arrows cloned from FigJam), 22 (audit brief = flowchart = Figma). The rules of the main project (M-xx, 390 × 844, Doc kit) stay for pages 00–05 only: iron rule 10.
- Library: new components Heading, Alert, Empty state, Skeleton; 13 icons. Progress bar got Value 0…100 and scales with width (old screens now show 40 % of any width instead of fixed 96 px). Input helper text is grey in Default/Focus. Scripts 02 and 04b use the new variant name.
- Rehearsal «Word notebook» found and fixed: a lane under a column taken by a branch, labels touching shapes in FigJam, old bend points of FigJam arrows, wide empty states on web, black background of dark screens after a rebuild (Theme mode is now cleared and set again; script 22 checks it).

## 1.3.0 — 2026-12-10
Goal: the project looked too small for a defense — show real product depth (errors, waiting, limits, retention) and one new feature, mobile only.
- New **scripts/04b-mobile-more-screens.js**: 32 mobile screens. M-29…M-52 extend flows 1–7 (log-in error, password recovery, reminder, streak, locked unit, lesson preview, leave lesson, review mistakes, reply in a dialogue, plan comparison, Kaspi, processing, card declined, my words, achievements, goal, language). M-53…M-60 = **flow 8 «Сөйлесу»**, speaking practice. One row added to Home (M-07) as the entry.
- 05: `ORDER` of screens, triggers `close`, `screen`, `text:…`, several triggers per link, delayed transition, staggered lanes, exit pills no longer overlap. 10: new branches (46 nodes / 58 arrows). 11: inventory generated from labels and notes. 05/06/10/11: `REBUILD` switch. 06: dark section background (arrow labels were unreadable on white).
- 12-audit.js: unique link pairs = arrows, broken links, unreachable screens, dead ends.
- SKILL.md: new agreed substitutes (Dialog → full screen, spinner → Progress bar, microphone → Speaker + Primary).
- Proven in Soile_Adilet_Maxim: 60 screens × 2 themes, 2350 layers per theme, 0 issues, 0 instances outside the library, 113 links = 113 arrows, 0 dead ends.

## 1.2.0 — 2026-12-10
Goal: the skill must repeat the whole UX project **from scratch** in any file or account, not only describe it.
- New folder **scripts/**: 01 pages + Doc kit, 02–04 mobile screens (28), 05 mobile docs + links, 06 Dark clone, 07 desktop screens (7), 08 desktop docs + links, 09 Dark clone, 10 block diagram, 11 Read me, 12 audit, export-keys. Every script starts with the `SOILE` prelude: it resolves assets by key locally (inside the library file) or by import (any file with the library enabled), creates missing pages by name, and is idempotent (`{skipped:true}` if built).
- New reference **ux-project-scripts.md**: run order, expected results, new-account setup (duplicate library → export-keys.js → replace keys), how to build a new flow with the same helpers, pitfalls (`loadAllPagesAsync` is forbidden in MCP → `page.loadAsync()`).
- SKILL.md: references table lists the scripts, workflow step 3 (new account) and step 6 (whole project = run scripts), description triggers «весь дизайн с нуля, повтори проект в новом файле».
- 12-audit.js: >1 Primary is an error, 0 Primary is info (lists, tabs, settings); arrows counted as vectors only.
- Proven by running the scripts in the library file **Soile_Adilet_Maxim** itself (pages `——— UX project` … `Doc kit`, placed before `——— Archive`): Mobile 28 × 2 themes (41 links, 7 starts), Desktop 7 × 2 (13 links, 2 starts), block diagram 28 nodes / 33 arrows, Read me. Audit on all four pages: 0 issues, 0 instances outside the library, 0 missing labels/notes.

## 1.1.0 — 2026-12-09
Teacher feedback: a UX project needs comments per screen, links between screens, transition arrows, a label per screen, flows, documentation and a block diagram. Added as rules:
- New reference **ux-documentation.md**: required parts (label, note, arrows, prototype links, Sections per flow, flowchart page, Read me with screen inventory), page structure, spacing, ID scheme (M-xx / D-xx), Dark page = clone of Light with re-linked reactions, pre-delivery checklist.
- SKILL.md: iron rule 10 (multi-screen flows ship only with UX documentation), workflow step 6, description triggers «флоу, user flow, прототип, блок-схема».
- Proven in **Prototype** `khfndUr7HJzqeHuNojoBl3`: 00 Read me, 01 User flow (28 blocks, 33 arrows), 02/03 Mobile Light/Dark (28 screens × 2, 7 flows, 3 lessons, 41 links each), 04/05 Desktop Light/Dark (7 screens × 2, 13 links each). Audit: 0 raw values, 0 local components.

## 1.0.2 — 2026-11-28
Skill test #3 with the **installed plugin** (from GitHub, `soile@soile-plugins` 1.0.1) in a fresh file **Prototype** `khfndUr7HJzqeHuNojoBl3`: page «Lessons — Unit 2 Greetings», 10 lesson screens (choose translation, reverse, listen, type, fill gap, true/false, dialogue, match pairs, build sentence, wrong result), Light theme, 100% library instances/styles/variables — audit 0 issues.
Errors found → rules (teacher guide §7):
- New section «Для уроков нет»: Word tile, Match pair, Dialogue bubble + agreed substitutes (Chip, card group).
- New section «Известные ограничения»: Progress bar value can't change inside Lesson header (resize override ignored, no Value property); Input helper text is always `text/error`.
- keys.md: Progress bar note corrected.

## 1.0.1 — 2026-11-28
- Library **published** (libraryKey `lk-443e1da7…`); verified from Mobile-Soile: components, variables (Theme, Dimensions, Platform) and text styles import by the keys in keys.md / tokens.md.
- Skill test #2: `Mobile / Lesson — wrong answer` (Mobile-Soile 12:284 + Light 12:338) built 100% from library instances/styles/variables — audit: 0 issues.
- Figma: `Legacy/*` text & paint styles → `_Legacy/*`, `Heading/Display XL` → `_Heading/Display XL (deprecated)` so they are no longer published (requires a re-publish).
- SKILL.md: libraryKey, check `remote === true`, rule 8 covers `_Legacy` styles.

## 1.0.0 — 2026-11-28
First release in the teacher's plugin format (`soile-plugins` marketplace → plugin `soile` → skill `soile-design-system`).
- references/keys.md, tokens.md, icons.md with component/variable/style/icon keys exported from Figma; layout.md and mobile-guidelines.md kept.
- Figma: variable descriptions filled; Primitives hidden from publishing; new `Platform` collection (Mobile/Desktop) bound into Heading/Display, H1, H2; `Heading/Display XL` deprecated.
- Figma: 10 stroke icons converted to single filled vectors bound to `icon/*` (one icon technique for all 16 icons).
- Figma: contrast fixes — `red/600` darkened to #B82C42; new `action/on-status` for text on Success/Danger fills (Light theme ≥ 4.5:1).
- Figma: `——— Archive` section (UX Research, old Design System draft as sandbox, original draft).
- Mobile-Soile test file: Input field 56 (= source), same token fixes, icons converted.

## Pre-1.0 (same day)
- Design system built mobile-first: Theme Dark/Light, Nunito ramp, 20 components, 8 mobile screens + 2 light copies, desktop Home.
- Skill test: Sign up screen in Mobile-Soile, audit → `space/safe-bottom` token, 44px icon tap area in Input.
