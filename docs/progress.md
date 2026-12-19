# Progress — Soile design system

File: https://www.figma.com/design/V0MurGqrHpKaJed3I56nNW/Soile_Adilet_Maxim (key `V0MurGqrHpKaJed3I56nNW`)
Last update: 2026-11-28 (session 1)

## Done
### Foundations
- [x] Audit → `docs/audit.md`
- [x] Primitives +12 (navy/25, 75, 100, 500, indigo/600, yellow/300, 500, amber/700, green/700, 50, red/600, 50)
- [x] Theme collection: modes **Dark + Light** (light mode id `135:0`), all tokens mapped; new: action/primary-hover, action/primary-pressed, action/on-primary, action/disabled, border/focus, surface/hover
- [x] Dimensions +: size/control-s 40, size/tap-min 44, size/top-bar 56, size/tab-bar 64, radius/xs 4, radius/xl 16, space/2; space/* scopes = GAP + WIDTH_HEIGHT
- [x] Legacy: `Soile colors` → `Legacy / Soile colors (do not use)`; 17 paint styles → `Legacy/Color/*`; Manrope/Inter text styles → `Legacy/*`
- [x] Text styles (Nunito): Heading/Display 40, Display XL 54 (desktop), H1 32, H2 24, H3 20, Body L/M/S, Label L/M/S, Caption 13
- [x] Icons +10 (IDs/keys in references/icons.md)

### Components
- [x] Button 110:204 → 29 variants + Show icon/Icon props; filled labels bound to action/on-primary
- [x] Navigation page 137:192: Icon button 139:168, Tab item 139:179, Tab bar 139:284, Top bar 139:306, Lesson header 139:307, Status bar 141:246, Sticker 141:250, Top nav (desktop) 143:998
- [x] Lesson & Feedback page 137:194: Progress bar 138:160, Feedback sheet 138:183
- [x] Cards & Lists page 137:193: Lesson card 140:156, Unit row 140:195, Stat card 140:212, List item 140:233, Plan card 140:252
- [x] Button docs frame moved below the enlarged Button set

### Screens
- [x] Mobile screens page 137:195: Log in 142:156, Onboarding 1/3 142:210, Home 142:242, Lesson question 143:302, Lesson correct 143:345, Lesson complete 143:394, Plans 143:455, Profile 143:574, Home (Light) 143:719, Lesson (Light) 143:738
- [x] Desktop / Home (new system) 143:1226 on Desktop screens (108:171)
- [x] Pages renamed: `Key screens` → `Desktop screens`, `draft` → `draft (original desktop — do not edit)`

### Skill & repo
- [x] SKILL.md + 5 references, CLAUDE.md, design-system.md
- [x] Plugin manifest `.claude-plugin/plugin.json` + `marketplace.json`, README, local git repo

## Session 2 (2026-11-28) — Skill test in Mobile-Soile (`5x8jwAUBX2DS5DtNuxfN70`)
- [x] Library not published → recreated foundations (Primitives 31, Theme Dark/Light 39, Dimensions 27, 12 Nunito styles) and components Button 4:148, Input 4:189, Logo 4:21, Status bar 4:24, 5 icons on page `Soile components` (4:2)
- [x] Page `Skill Test` (4:3): `Mobile / Sign up` 4:190 + Light copy 4:245
- [x] Audit: 1 Primary, Nunito only, all fills/strokes/paddings bound after fixes; added `space/safe-bottom` token; Input icon tap area 44
- Open: publish the Soile library so files share one source; Input paddingRight 4 also applies when the icon is hidden

## Session 3 (2026-11-28) — skill v1.0.0 in teacher's format (`docs/teacher-guide.md`)
- [x] Repo restructured: `.claude-plugin/marketplace.json` (soile-plugins) → `plugins/soile` (plugin.json 1.0.0) → `skills/soile-design-system` (SKILL.md + keys/tokens/icons/changelog/layout/mobile-guidelines)
- [x] Keys exported (components, variables, text styles, icons) into references
- [x] Figma: variable descriptions; Primitives hidden from publishing; Platform collection (Mobile/Desktop, id VariableCollectionId:148:157) bound to Display/H1/H2; Desktop/Home set to Platform=Desktop; Display XL deprecated
- [x] Figma: 10 stroke icons → single filled vectors (icon/* fill); nested icon colours restored on Navigation, Cards & Lists, Mobile screens, Desktop screens
- [x] Contrast: red/600 → #B82C42; new `action/on-status` (Success/Danger labels, feedback badges)
- [x] Archive section added; old `Design System` page renamed `sandbox (old Design System draft)`
- [x] Mobile-Soile: same token fixes, Platform, icons converted, Input field 56

## Next (in order)
0. [x] **User:** publish the library (done; verified by key import from Mobile-Soile). Re-publish after the `_Legacy` rename (Assets → Publish in Soile_Adilet_Maxim) — needs a paid/Education plan; then replace local copies in Mobile-Soile with library instances
0. [x] **User:** rename GitHub repo (done, verified) `soile-design-skill` → `soile-plugins` (Settings → Repository name), then `git remote set-url origin https://github.com/Adekeee/soile-plugins.git`
0. [ ] Add Eye + Alert icons to the main library; add Input states Filled/Disabled + icon slot there (exist only in Mobile-Soile)
0. [ ] Component doc frames (when to use / anatomy / do-don't) on Navigation, Cards & Lists, Lesson & Feedback pages (only Button has one)
0. [ ] Decide on 0-use variants: Top bar Type=Back, Feedback sheet Type=Wrong (needed for planned screens — keep), Plan card, Top nav (1 use)
1. [ ] Generic **Bottom sheet / Dialog** component (Quit lesson, Card declined) on Lesson & Feedback page
2. [ ] Mobile: Lesson — wrong (Feedback sheet Wrong + Answer Wrong), Type the answer (Input), Quit lesson sheet
3. [ ] Mobile: Sign up, Forgot password, Onboarding 2/3 and 3/3
4. [ ] Mobile: Checkout, Processing, Card declined, Payment success; Profile settings, Lessons tab
5. [ ] Redraw Foundations pages (Colors with Dark/Light columns, Typography with new ramp, Spacing with new sizes)
6. [ ] Migrate Desktop screens text from Legacy Manrope styles to the Nunito ramp
7. [x] Push repo to GitHub

## Issues / notes
- Home content (800px) is taller than the viewport (716) — intentional scroll; last unit row is under the Tab bar.
- Answer / Input / Chip / Toggle were made in an earlier pass; their states are fine but they don't have Pressed/Disabled yet.

## Session 5 (2026-12-05) — evidence for the defense
- [x] Installed plugin (soile@soile-plugins 1.0.1, from GitHub) used to build in **Prototype** `khfndUr7HJzqeHuNojoBl3`:
  - page «Lessons — Unit 2 Greetings» (3:2): 10 mobile lesson screens, Light (built earlier, session 4)
  - page «Desktop — built by skill» (9:2): Desktop / Home 9:335, Lesson 9:443, Plans 10:141, Profile 10:214 — 1440×1024, Theme=Dark + Platform=Desktop on root frames; audit 268 layers, 47 library instances, 0 issues
  - "About this page" proof plates on both pages (10:321, 10:527)
- [x] docs/DEFENSE.md — pitch, criteria mapping, demo script, Q&A

## Session 6 (2026-12-09) — full UX project (teacher notes) · skill 1.1.0
Prototype `khfndUr7HJzqeHuNojoBl3`:
- 00 · Read me (11:2, root 20:20): product, goals, legend, pages, flows, inventory of 35 screens, rules, how made
- 01 · User flow (11:3, root 19:2): block diagram, 28 blocks, 33 arrows, legend
- 02 · Mobile — Light (11:4): M-01…M-28 in 7 Sections, 28 labels + 28 notes, 41 arrows = 41 prototype links, 7 flow starts
- 03 · Mobile — Dark (11:5): clone, Theme=Dark, links re-mapped (0 leaks)
- 04 · Desktop — Light (11:6): D-01…D-07, 2 flows, 13 arrows/links; 05 · Desktop — Dark (11:7) clone
- Doc kit (11:9): Doc / Screen label 11:39, Doc / Note 11:44 (local)
- Earlier tests moved under «——— Archive (earlier skill tests)»
- Audit: mobile 1146 layers / desktop 413 layers, 0 raw values, 0 local components

## Session 7 (2026-12-10) — skill 1.2.0: build scripts + UX project in the library file
- Skill: new `scripts/` (01 pages + Doc kit … 11 Read me, 12 audit, export-keys) with the `SOILE` prelude (local-or-import by key, idempotent); new reference `ux-project-scripts.md`; SKILL.md references table + workflow steps 3 and 6.
- Ran the scripts in **Soile_Adilet_Maxim** (`V0MurGqrHpKaJed3I56nNW`). New pages placed before `——— Archive`, nothing existing touched:
  - ——— UX project 177:2 · 00 · Read me 177:3 (root 185:2) · 01 · User flow 177:4 (root 184:2) · 02 · Mobile — Light 177:5 · 03 · Mobile — Dark 177:6 · 04 · Desktop — Light 177:7 · 05 · Desktop — Dark 177:8 · Doc kit 177:9 (Doc / Screen label 177:10, Doc / Note 177:15)
  - Mobile Light sections: Flow 1 178:2 … Flow 7 180:842; Dark: 181:1585 … 181:2562; Desktop Light: D1 182:2, D2 182:337; Desktop Dark: D1 183:510
- Audit (all four pages): 0 issues, 0 instances outside the library, labels/notes complete; links 41 / 41 / 13 / 13; flow starts 7 / 7 / 2 / 2; Dark leaks 0.
- Note: Doc kit components are local in the library file — they will be published with the next library publish (useful: other files can import them).
- docs/Soile-defense-guide.pdf (9 pages): architecture, flow, block diagram, screenshots, scripts, teacher notes mapping, speech, demo, Q&A, checklist.

## Session 8 (2026-12-10) — skill 1.3.0: 32 more mobile screens + feature «Сөйлесу»
- **Soile_Adilet_Maxim**, mobile only (desktop not touched, on request):
  - 02 · Mobile — Light 177:5: 60 screens, 8 sections (Flow 1 178:2 … Flow 7 180:842, new Flow 8 197:2470). New screens M-29 197:1376 … M-60 197:2864. Home M-07 got the row `speaking entry`; M-19, M-23, M-25, M-26 moved right to keep the path order.
  - 03 · Mobile — Dark 177:6: rebuilt clone, sections 199:2744 … 199:4780, section background surface/raised.
  - 01 · User flow: new root 200:2 (46 nodes, 58 arrows). 00 · Read me: new root 201:1145 (67 screens, section 3 about the feature).
- Audit both themes: 2350 layers, 0 issues, 0 outside the library, 113 links = 113 arrows, 0 broken, 0 dead ends, 8 flow starts.
- docs/Soile-defense-guide.pdf updated (page about the feature, new numbers).
- Prototype file still holds the older version (28 + 7 screens).
- Next (then): library components, done in session 9.

## Session 9 (2026-12-17) — skill 1.4.0: from idea to screens, four skills (exam CSE5134)
- Plugin: product-brainstorming + grilling (unchanged, LICENSE), idea-to-flow (new), soile-design-system with «Flow to design» (scripts 20–22, references/arrows.md).
- **Soile_Adilet_Maxim** `V0MurGqrHpKaJed3I56nNW`:
  - Icons 108:163: 13 new icons (references/icons.md). New page «Heading, Alert & States» 212:2: Heading 212:9, Alert 212:34, Empty state 212:58, Skeleton 212:71.
  - Progress bar 138:160: Value 0…100 (22 variants), fill proportional: existing screens now show 40 % of the track. Input: grey helper in Default/Focus. Nested bar exposed in Lesson header, Lesson card, Stat card.
  - «Feature · Word notebook» 213:2: mobile section 213:3, web section 213:491, 8 screens × 2 themes each. «_service» 214:939: place for the FigJam arrow.
- FigJam «Soile — Feature flows» `JHTbcPDBHs6YK6F0lsQUdg`: flowchart, 14 arrows, all labelled.
- Checks: brief = flowchart = Figma for 8 of 8 codes; audit has no errors except the missing arrows; route dry run: 18 arrows, 0 crossings; builder tested on a second temporary feature (first build and rebuild).
- Bug found by the test: refilled dark frames turned black. Fixed (the Theme mode is cleared and set again), the audit now checks theme colors.
- Not checked: Kazakh phrases by a native speaker.

### Session 9, part 2 — skill 1.4.1
- [x] Library republished by the user: 7 new or changed assets CURRENT, import tested in the Prototype file.
- [x] FigJam arrow on «_service» (220:558). Never delete it.
- [x] Script 21: 9 + 9 arrows in Word notebook. Fixed: label font (text first, then font), starts of far branches. Script 22: 0 errors.
- [x] Refill of web A5 in place: both arrows stayed attached, colors right.
- **Next:** rehearse the exam with another feature in a fresh chat; check Kazakh phrases with a native speaker.

### Session 10 — skill 1.4.2: lesson logic + PDF guide
- [x] User comment on M-18 «Match pairs» (pairs unclear). M-18 light and dark: Answer tiles, found pair Correct and locked, current tap Selected, Check Disabled until all pairs; note updated. Prototype links kept.
- [x] All lessons showed bar 40 %. Now bar = answered / questions in the lesson on M-04…06, M-10…M-23, M-39…M-42, M-55…M-58, D-03, D-04; daily goal bars match the text; unit bars 30. Accuracy L3 67 %, L5 75 %; M-19 (100 %) hides Review mistakes; M-37 copy fits Q1 (Questions left 3). Light and dark, mobile and desktop.
- [x] Word notebook B1/B2 bars 20 → 0 (same rule).
- [x] Scripts 02, 03, 04b, 05, 07, 08, 20 build the same; the new BARS block ran on the file with no changes; syntax of all 17 scripts OK.
- [x] PDF guide `soile-product/Soile-guide.pdf` (15 pages): four skills, install, Word notebook example, the exam sheet.
- Not updated: the test copy file `khfndUr7HJzqeHuNojoBl3` (old build of the scripts).
- **Next:** rehearse the exam with another feature in a fresh chat; check Kazakh phrases with a native speaker.

### Session 11 — skill 1.4.3: full flow audit
- [x] All 4 screen pages audited (60 mobile + 8 desktop screens): dead ends, unreachable screens, broken links, visible controls without links.
- [x] Fixed in light and dark: tabs and Top nav, × in lessons (→ M-37, Keep learning = Back) and dialogues (→ M-54), onboarding back, Google / Apple, email link, Home unit card, Settings → Daily goal (M-51 returns with Back), free situations → M-60. Desktop: Lessons link, avatar, lesson row, ×.
- [x] New D-08 · Plus trial started (255:6349 light, 255:6415 dark) with label, note, arrows; D2 section 5300 wide. Desktop Edit profile removed, settings rows read-only. M-23 and D-05 Accuracy 100 %, no Review mistakes.
- [x] Notes Next lines updated; lane arrows moved under the taller notes; mobile sections restacked with 300 gap. Read me rebuilt (60 + 8 screens). All notes re-applied with fonts loaded (blank → text fixed).
- [x] Re-audit with the new 12-audit: 0 dead ends, 0 unreachable, 0 broken, 0 controls without link on all 4 pages. Syntax of all 17 scripts OK.
- Left on purpose: word rows 2–6 in My words (only one sample word screen), locked units / lessons, Apple Pay method, plan cards (selection only).
- **Next:** rehearse the exam with another feature in a fresh chat; check Kazakh phrases with a native speaker.


## Session 12 (2026-12-19) — feature №6 «Speaking practice with AI feedback» (exam sheet CSE5134), all four skills
- [x] product-brainstorming: 4 directions; author chose №3 «Answer + correction plan» + analysis stages from №4.
- [x] grilling, 3 rounds (Q1–Q16). Author's own answers: 5 sends per task per day (not 3), 0–3 mistakes (not always 3), progress opens from Home.
- [x] idea-to-flow: brief `soile-product/features/speaking-practice/brief.md` (version 3), FigJam «Soile — Speaking practice flow» `6QVTLvnyOLYl9Y5RFtSkug`: 8 screens, 4 diamonds, 8 arrows between screens, 8 ovals, errors 0. Codes A1 Speaking task · A2 Can't hear you · B1 Recording · B2 Check recording · C1 Analyzing · C2 Feedback · D1 Progress · D2 No attempts yet.
- [x] soile-design-system, flow to design, in Soile_Adilet_Maxim: page «Feature · Speaking practice» 261:59, mobile section 261:60, web section 261:671, 8 screens × 2 themes each. Arrows 8 + 8 (problems 0), audit 22: errors 0 (info: C1 and D1 have no Primary on purpose).
- Layout lessons: script 21 links only neighbouring columns, so far returns became ovals and «Can't hear you» moved from B3 to A2 (lane A, next to the microphone check). Check the column distance of every edge before drawing the flowchart.
- Manual after the script: mobile C2 light/dark (261:447, 261:497) — card padding space/16, content gap space/12 (otherwise 542/518 overflow). A rebuild of C2 loses this: re-apply.
- Not checked: Kazakh phrases by a native speaker.
- [x] Skill 1.5.0: idea-to-flow 1.1.0 — rule 10 «Сетка макета» (check column distance before drawing). Page «Feature · Speaking practice» moved above «——— Archive».

## Session 12b (2026-12-19) — Speaking task: 13 screens, separated from Сөйлесу, prototype links
- [x] Excel check: 4 flows, 6 diamonds, empty/loading/error ✅. Risk: overlap with Сөйлесу (flow 8, M-53…M-60) — author chose to separate: exam-style monologue on a topic, no dialogue partner. Tell the teacher.
- [x] Brief renamed to `soile-product/features/speaking-task/brief.md` (version 5), 13 screens: A1 Speaking task · A2 Allow microphone · A3 Microphone blocked · B1 Recording · B2 Check recording · B3 No sends left · B4 Too short or quiet · C1 Analyzing · C2 Feedback · C3 Full transcript · C4 Feedback failed · D1 Progress · D2 No attempts yet. 14 transitions. FigJam redrawn (page «Speaking task — flow»), check-flowchart errors 0. The FigJam file name still says «Speaking practice flow».
- [x] Figma page renamed «Feature · Speaking task» (261:59); sections mobile 273:1808, web 273:2656 rebuilt by script 20. A1 hints: one small card «Hints, if you get stuck … Not required». Mobile C2 (273:2300, 273:2348) manual tweak re-applied (498/518).
- [x] Arrows 14 + 14 (problems 0), new script 23 prototype links: 32 per platform and theme, unlinked 0, missing 0, 18 flow starting points. Audit 22: errors 0.
- [x] Skill 1.6.0: script 23; idea-to-flow 1.2.0 — rule 6 without the 8-screen cap.
- Not linked on purpose (leave the feature): Another task, Open settings, See Plus, Continue on C1.

## Session 12c (2026-12-19) — Speaking task in the main project
- [x] D2 had no arrow on the canvas: entry «From Home · My progress / Any attempts?» (col 3, row 8) with arrows to D1 and D2 in both sections (21 ENTRIES).
- [x] Copies on the project pages by script 24: 02 Flow 9 light 284:5981, 03 Flow 9 dark 284:6691, 04 Flow D3 light 284:7401, 05 Flow D3 dark 284:8267. 32 links each, 0 leave the section; flow starts «Flow 9 · Speaking task» and «… · My progress». Source stays on «Feature · Speaking task»: after any change run 23, then 24.
- [x] Block diagram on 01 · User flow: frame 283:449 «Speaking task — user flow (block diagram)» under the main diagram, same elements, 34 arrows, lanes A–D.
- [x] Defence notes: soile-product/features/speaking-task/speaking-task-defence.pdf.
- [x] Skill 1.7.0.

## Session 12d (2026-12-19) — Speaking task linked with Home and Plans
- [x] M-07 Home (02, 03): two rows under «Сөйлесу» in the card «speaking entry»: «Айтып бер · Speaking task · Exam» → A1, «My progress · Speaking» → D1 of Flow 9. D-01 Home (04, 05): card «speaking task entry» in the sidebar with the same two rows → Flow D3.
- [x] Back from the feature: C1 Continue → Home of the same page, B3 See Plus → Plans (M-24 / D-06). A1 and D1 back = Back action.
- Note: M-07 content was already taller than the screen (scroll); now 880/716, units below the fold.
- Careful: rerunning 24-flow-to-project.js recreates Flow 9 / D3 with new ids — the Home rows then point to deleted frames and Continue / See Plus lose their links. Relink after a rerun.

## Session 12e (2026-12-19) — Speaking task: missing states
- [x] C1 rebuilt without the player (alert «Your recording is saved»). New state screens, lane «S · States for the prototype»: A1b another task, B1a recording just started (0:00 → B1 after 3 s), B2b playing (Play ↔ playing), C1a analysis just started (→ C1 after 2 s → C2), C2b corrected version playing. Mobile C2b tweak applied (498/518).
- [x] Links 52 per platform × theme on the feature page; recopied to 02–05 (sections 294:3598, 294:4757, 294:5911, 294:7330, 18 frames, 54 links incl. Continue → Home and See Plus → Plans), Home rows relinked.
- Brief, flowchart and audit not updated for the state screens (user asked for screens only).

## Session 12f (2026-12-19) — state screens placed in their lanes
- [x] Feature page grid: A1(1,0) A2(2,0) A1b(0,1) A3(3,1) · B1a(2,2) B1(2,3) B2(3,3) B2b(4,4) B3(4,5) B4(4,6) · C1a(3,7) C1(3,8) C2(4,8) C3(5,8) C4(4,9) C2b(5,9) · D1(5,10) D2(6,11). Lane «S» removed.
- [x] 22 arrows per platform (states included) + Home entry; paired arrows (A1↔A1b, B2↔B2b, C2↔C2b) offset by hand positions.
- [x] Copies on 02–05: sections 297:8127, 297:9078, 297:10029, 297:11206; 54 links each, Home rows → A1/D1, Continue → Home, See Plus → Plans.
- Note: moving frames wiped part of the nested links on the feature page again, and cloning lost nested links in the copies. Links were set directly by the LINKS list (feature page 52 per theme, copies 54). After any move or recopy, recount and relink.
- Not updated: brief, FigJam flowchart, 01 block diagram, audit 22 (state screens are not in them).

## Session 12g (2026-12-19) — Speaking task starts with a topic choice
- [x] New first screen A0 «Choose a topic» (mobile 299:2712 / 299:2760, web 299:2781 / 299:2845), grid (0,0), lane A title moved above it. My family → A1, My day → A1b, Food & café locked until Unit 3 (no link on purpose).
- [x] Home row «Speaking task» → A0; C2 / C2b Back to tasks → A0; D2 Choose a task → A0; flow starts moved from A1 to A0. 24 arrows per platform + 2 entry arrows.
- [x] Copies on 02–05: sections 302:702, 302:1698, 302:2489, 302:3567; 19 screens, 57 links each; feature page 55 per theme.
- Not updated: brief, HANDOFF.md, defence PDF, FigJam flowchart, 01 block diagram, audit 22 (no A0 and no state screens there).
