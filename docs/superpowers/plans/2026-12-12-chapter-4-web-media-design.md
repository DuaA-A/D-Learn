# Chapter 4: Web and Media Design Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build full Chapter 4 coverage (`4-1` to `4-4`) in D-Learn—combining Chapter 2's intuitive analogies, memory hooks, exam traps, and printable booklet with Chapter 3's modular bilingual architecture, Practice Bank, and Timed Real Quizzes—upgraded with `framer-motion` interactive labs, local visual diagrams, and Firestore/XP/TutorDashboard integration.

**Architecture:** Modular TypeScript data files per lesson (`4-1` to `4-4`) feed a unified `Chapter4ReviewBooklet` (with Slide, Printable Booklet, and Embedded Lab modes), `Chapter4Practice` (covering all official Ministry Assessments pp. 63–86 and Textbook exercises pp. 75–101), and `Chapter4RealQuiz` (persisting MCQ/written snapshots and XP to Firestore). `courseData.ts` holds concise `LESSONS` metadata (`unit: 4`) and `App.tsx` wires dashboard cards, routes, `LessonViewer` embedding, `/assessment/4-*` routing, and `TutorDashboard` inspection.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, `framer-motion`, `lucide-react`, `react-router-dom`, Firebase Firestore (`frontend/src/firebase.ts`), Node.js v26 verification script, `oxlint`, `tsc -b && vite build`.

**Spec:** [2026-12-12-chapter-4-web-media-design-design.md](file:///d:/Users/duaa.abdelazim/Desktop/D-Learn/docs/superpowers/specs/2026-12-12-chapter-4-web-media-design-design.md)

## Global Constraints

- **Ministry-Only Sources:** All definitions, classifications, step orders, rules, and questions MUST come strictly from `sources/Programming-ArtificialIntelligence-En-EB-part1_260819_201852.pdf` (pp. 75–101) and `sources/Programming-ArtificialIntelligence-Ar-EB-Assessments-1.pdf` (pp. 63–86). Exclude third-party guide content (`فائز_برمجه_2_بكالوريا_2027_المتميزون.pdf`).
- **Local Visual Assets Only:** Zero external Google Image hotlinks; store all diagrams/illustrations locally under `frontend/public/images/ch4/`.
- **Full Bilingual Parity & Directionality:** Every card, lab, table, practice item, quiz item, and UI label supports `en` (`ltr`) and `ar` (`rtl`) using exact Ministry Arabic terminology from `Ar-EB-Assessments-1.pdf` pp. 63–86.
- **Single Source of Truth:** `/lesson/4-1`..`4-4` in `LessonViewer` embeds `Chapter4ReviewBooklet` directly; `courseData.ts` stores concise metadata/summaries only (no duplicate full-lesson prose).
- **Existing Stack & Gates:** No new npm runtime dependencies; must pass `node frontend/scripts/verify_ch4.mjs`, `npm run lint` (`oxlint`), and `npm run build` (`tsc -b && vite build`) in `frontend/`.

## Review Focus

1. **Invalid `?lesson=` query param or missing lesson scope:** Navigating to `/chapter4-review?lesson=invalid`, `/chapter4-practice?lesson=4-9`, or `/chapter4-quiz` without params must safely fall back to `'ALL'` (review/practice) or `'4-1'` (quiz) without `undefined` crashes. *(Pinned in Tasks 7, 8, 9)*
2. **Broken local image paths or missing lightbox close:** Any `visualImage.src` referenced in `ch4_lesson*_review_data.ts` must resolve to an existing file under `frontend/public/`, and opening the preview modal must close cleanly via button or backdrop click. *(Pinned in Task 1 verification & Task 7)*
3. **RTL/LTR alignment trap in Lesson 4-2 & directional arrows:** In Arabic (`dir="rtl"`), `CrapUxPlaygroundLab`'s Alignment toggle must align Arabic text to the right (`text-right`) while English aligns left (`text-left`), matching the Ministry Arabic assessment rule (p. 70/74). *(Pinned in Task 4)*
4. **Double-submitting or timer race in `Chapter4RealQuiz`:** When the countdown reaches `00:00`, `executeSubmit` must fire once (`submitting` guard) and persist `questionSnapshot` + `writtenSnapshot` even if the student left some written fields empty; switching `selectedLesson` resets timer and answers cleanly. *(Pinned in Task 9)*
5. **`TutorDashboard` inspection compatibility for Chapter 4 submissions:** `TutorDashboard` in `App.tsx` checks `inspectSubmission.lessonId === 'ch2-real-quiz'` and reads `questionSnapshot`. Chapter 4 submissions (`ch4-l1-quiz`..`ch4-l4-quiz`, `ch4-unit-quiz`) must both populate `questionSnapshot` and update `TutorDashboard` so "Inspect Paper" and table titles render cleanly instead of falling back to empty `QUIZ_QUESTIONS` or `"Lesson ch4-unit-quiz"`. *(Pinned in Task 9 & Task 10)*

---

### Task 1: Shared Chapter 4 Types & Verification Script

**Files:**
- Create: `frontend/src/ch4_review_types.ts`
- Create: `frontend/src/ch4_practice_types.ts`
- Create: `frontend/src/ch4_quiz_types.ts`
- Create: `frontend/scripts/verify_ch4.mjs`

**Interfaces:**
- Produces in `ch4_review_types.ts`: `Ch4LessonId` (`'4-1' | '4-2' | '4-3' | '4-4'`), `InteractiveLabId` (`'media-mixer' | 'crap-playground' | 'analytics-detective' | 'pdca-ab-lab'`), `BlockColorVariant`, `Ch4MiniBlock`, `Ch4ComparisonRow`, `Ch4MultiComparisonTable`, `Ch4ReviewFlashcard`.
- Produces in `ch4_practice_types.ts`: `Ch4PracticeQuestion` (bilingual `MCQ` | `WRITTEN`, `difficulty`, `source_ar`/`source_en`, `options_ar`/`options_en`, `correct_option`, `ideal_answer_ar`/`en`, `explanation_ar`/`en`, `keywords`).
- Produces in `ch4_quiz_types.ts`: `Ch4QuizMcq`, `Ch4QuizWritten`, `Ch4QuizQuestion`.

- [ ] **Step 1: Write `frontend/scripts/verify_ch4.mjs` (failing verification harness)**

Write a Node.js ES module check script (using Node v26 built-in `fs`, `path`, and TypeScript/regex checks or stripping types / checking exports) that verifies:
1. All 8 SVG files exist in `frontend/public/images/ch4/`.
2. Each lesson's review data (`ch4_lesson1..4_review_data.ts`) exports non-empty flashcard arrays with unique IDs (`c4-l1-fc-01` etc.), non-empty `analogy_ar/en`, `memoryHook_ar/en`, `ifAsked_ar/en`, `goldenRule_ar/en`, and every `visualImage.src` maps to an existing file in `frontend/public/`.
3. Each lesson's practice data (`ch4_lesson1..4_practice_data.ts`) has unique IDs, valid `correct_option` in `['A','B','C','D']` for all `MCQ` items, and non-empty `ideal_answer_ar/en` for all items.
4. Each lesson's quiz data (`ch4_lesson1..4_quiz_data.ts`) has >= 6 MCQs and >= 3 Written questions with non-empty `grading_criteria_ar/en` and `marks > 0`.

- [ ] **Step 2: Run `node frontend/scripts/verify_ch4.mjs` to confirm it fails before files exist**

Run: `node frontend/scripts/verify_ch4.mjs`  
Expected: FAIL (exit code 1) listing missing `ch4_lesson*_review_data.ts`, missing `public/images/ch4/*.svg`, etc.

- [ ] **Step 3: Create `frontend/src/ch4_review_types.ts`, `frontend/src/ch4_practice_types.ts`, and `frontend/src/ch4_quiz_types.ts`**

Define exact bilingual interfaces matching `Chapter3ReviewBooklet.tsx`, `ch3_lesson1_practice_data.ts`, and `ch3_lesson1_quiz_data.ts`, extended in `Ch4ReviewFlashcard` with:
- `analogy_ar` / `analogy_en`
- `memoryHook_ar` / `memoryHook_en`
- `ifAsked_ar` / `ifAsked_en`
- `examTraps_ar?: string[]` / `examTraps_en?: string[]`
- `visualImage?: { src: string; caption_ar: string; caption_en: string }`
- `multiComparison?: { headers_ar: string[]; headers_en: string[]; rows: { cells_ar: string[]; cells_en: string[] }[] }`
- `interactiveLabId?: InteractiveLabId`

- [ ] **Step 4: Run `npx tsc --noEmit` inside `frontend/`**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0) for the type definition files.

---

### Task 2: Local Visual Diagrams & Memory Assets (`frontend/public/images/ch4/`)

**Files:**
- Create: `frontend/public/images/ch4/ch4_l1_media_comparison.svg`
- Create: `frontend/public/images/ch4/ch4_l1_media_mix.svg`
- Create: `frontend/public/images/ch4/ch4_l2_persona_wireframe.svg`
- Create: `frontend/public/images/ch4/ch4_l2_crap_principles.svg`
- Create: `frontend/public/images/ch4/ch4_l3_qual_vs_quant.svg`
- Create: `frontend/public/images/ch4/ch4_l3_heuristics.svg`
- Create: `frontend/public/images/ch4/ch4_l4_pdca_cycle.svg`
- Create: `frontend/public/images/ch4/ch4_l4_design_thinking_ab.svg`

- [ ] **Step 1: Author all 8 crisp SVG visual diagrams**

Follow the existing `frontend/public/images/*.svg` dark/high-contrast educational diagram style (`viewBox="0 0 900 460"`, clean typography, bilingual labels or clear visual icons/shapes, strictly depicting Ministry textbook concepts from pp. 76–98):
- `ch4_l1_media_comparison.svg`: 5 media cards (TV, Radio, Newspaper, Website, SNS) grouped by **One-Way** vs **Two-Way** & **Internet Needed vs Offline**.
- `ch4_l1_media_mix.svg`: Cross-media funnel (TV Commercial → Website for full details → SNS for word-of-mouth + Email for direct follow-up).
- `ch4_l2_persona_wireframe.svg`: 3-step visual flow: **Persona** (Age/Job/Goal/Challenge) → **Wireframe** (Grayscale structure boxes, zero colors) → **Final UI** (Styled page).
- `ch4_l2_crap_principles.svg`: 2-column "Bad vs Good" visual poster for **C**ontrast, **R**epetition, **A**lignment, **P**roximity (matching textbook p. 83 diagram).
- `ch4_l3_qual_vs_quant.svg`: Split brain/magnifying-glass vs bar-chart diagram: **Qualitative ("Why")** [Usability Testing, Interviews, Heuristic Evaluation] + **Quantitative ("How Much")** [Web Analytics: PV, Bounce Rate, CVR + A/B Testing].
- `ch4_l3_heuristics.svg`: 3 UI cards illustrating **Consistency**, **Error Prevention**, and **Visibility of System Status**.
- `ch4_l4_pdca_cycle.svg`: Circular 4-step **P → D → C → A** loop around "Continuous Improvement" (matching textbook p. 97).
- `ch4_l4_design_thinking_ab.svg`: Top row: 5-step **Empathize → Define → Ideate → Prototype → Test** with curved backward return arrows; Bottom row: **A/B Testing** (Option A Red Button vs Option B Blue Button — *change 1 element only*).

- [ ] **Step 2: Verify all 8 SVGs are valid XML and exist on disk**

Run: `Get-ChildItem frontend\public\images\ch4\*.svg | ForEach-Object { [xml](Get-Content $_.FullName) | Out-Null; $_.Name }`  
Expected: All 8 filenames printed with zero XML parse errors.

---

### Task 3: Lesson 4-1 Review Data & Interactive `MediaMixerLab`

**Files:**
- Create: `frontend/src/ch4_lesson1_review_data.ts`
- Create: `frontend/src/ch4/labs/MediaMixerLab.tsx`

**Interfaces:**
- Consumes: `Ch4ReviewFlashcard` from `../ch4_review_types`.
- Produces: `CHAPTER4_L1_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[]` (8 cards) and default export `MediaMixerLab`.

- [ ] **Step 1: Create `frontend/src/ch4_lesson1_review_data.ts` (8 cards strictly from Ministry Textbook pp. 75–80 & Assessments pp. 63–67)**

Include cards covering:
1. Why compare media before building a website? + One-way (`أحادي الاتجاه`) vs Two-way (`ثنائي الاتجاه`) communication.
2. Complete 5-Media Comparison (`multiComparison` table: TV, Radio, Newspaper, Website, SNS across Info Conveyed, Direction, Offline/Online, Key Trait).
3. Deep Dive: Traditional Media (TV vs Radio vs Newspaper — physical persistence, audio-while-multitasking, wide video reach).
4. Deep Dive: Digital Media (Website vs SNS — viral word-of-mouth sharing vs structured depth).
5. Website **5 Strengths** (diverse media, anytime updates, global access, two-way via forms/comments, browser-only/no install).
6. Website **3 Constraints** (needs Internet unless cached, passive—users must seek it unless notified, speed/display varies by device & network) — including the Ministry p. 64/66 "families without home Internet" scenario!
7. Choosing Media by Purpose (`multiComparison` table: Wide reach → TV/SNS ads; Detailed specs anytime → Website; Direct personal delivery → Email/DM; Word of mouth → SNS).
8. Combining Multiple Media in Practice (TV Ad → Website → SNS) + embeds `interactiveLabId: 'media-mixer'`.

Every card includes: bilingual `summary`, color-coded `blocks`, `analogy`, `memoryHook`, `ifAsked`, `examTraps`, `goldenRule`, `checkQuestion`/`checkAnswer`, and `visualImage` pointing to `/images/ch4/ch4_l1_media_comparison.svg` or `ch4_l1_media_mix.svg`.

- [ ] **Step 2: Create `frontend/src/ch4/labs/MediaMixerLab.tsx`**

Build an animated `framer-motion` interactive lab with two modes:
- **Media Explorer:** Select any of the 5 media pills (`TV`, `Radio`, `Newspaper`, `Website`, `SNS`) to animate an inspection card showing senses used, direction (`One-way` vs `Two-way`), offline capability, and exam keywords.
- **Purpose Matchmaker:** 5 realistic Ministry scenarios (e.g. *Send campaign directly to existing customers*, *Reach families with no home Internet*, *Publish full product specs*, *Spread news by word of mouth*, *Inform millions with video*). Clicking a scenario animates the recommended medium/mix and explains why alternatives fail.

- [ ] **Step 3: Type-check Lesson 4-1 files**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 4: Lesson 4-2 Review Data & Interactive `CrapUxPlaygroundLab`

**Files:**
- Create: `frontend/src/ch4_lesson2_review_data.ts`
- Create: `frontend/src/ch4/labs/CrapUxPlaygroundLab.tsx`

**Interfaces:**
- Consumes: `Ch4ReviewFlashcard` from `../ch4_review_types`.
- Produces: `CHAPTER4_L2_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[]` (9 cards) and default export `CrapUxPlaygroundLab`.

- [ ] **Step 1: Create `frontend/src/ch4_lesson2_review_data.ts` (9 cards strictly from Ministry Textbook pp. 81–87 & Assessments pp. 68–74)**

Include cards covering:
1. **Persona (`شخصية المستخدم`)**: concrete user image (age, occupation, purpose, challenges; e.g., 30s office worker comparing products on smartphone during commute) + **Exam Trap**: server performance/speed is NOT part of a persona!
2. **Wireframe (`المخطط الهيكلي`)**: rough layout blueprint with NO colors/fonts/decorations; why delaying visual decoration prevents personal taste debates and helps stakeholders agree on information placement & priority.
3. **CRAP Overview (`مبادئ التصميم الأربعة`)**: acronym memory hook + `multiComparison` table of all 4 principles.
4. **Contrast (`التباين`)**: highlighting priority (large bold headings, accent purchase/action buttons) + readability without relying on color alone.
5. **Repetition (`التكرار`)**: unifying headings (font, color, size), consistent bullet icons across pages so users navigate without getting lost.
6. **Alignment (`المحاذاة`)**: common baseline for order + **Critical Arabic Rule (Assessments p. 70/74)**: align Arabic primary text RTL (`من اليمين إلى اليسار`) consistently with grid rules.
7. **Proximity (`التقارب`)**: grouping related items (product photo + name + price) with purposeful margins between distinct groups.
8. **User-Centered Design (`UCD`)**: user's perspective ("what user needs & in what situation") vs creator's convenience, Persona → Wireframe → CRAP workflow.
9. **Usability (`قابلية الاستخدام`) vs Accessibility (`إمكانية الوصول`)**: efficiency/ease of completing tasks vs usability by a wide range of people including people with disabilities/low vision + embeds `interactiveLabId: 'crap-playground'`.

- [ ] **Step 2: Create `frontend/src/ch4/labs/CrapUxPlaygroundLab.tsx`**

Build an animated `framer-motion` interactive playground with:
- **Stage Stepper:** Toggle `1. Persona Card` → `2. Grayscale Wireframe` → `3. Styled UI` (visually proving why colors/fonts come *after* layout agreement).
- **Live CRAP Switches:** 4 interactive toggles (`Contrast`, `Repetition`, `Alignment`, `Proximity`). Each toggle smoothly animates a live mini e-commerce/school-portal preview card from messy (equal-sized text, mismatched headings, jagged edges, scattered prices) to structured (`Contrast` enlarges headline & CTA, `Repetition` unifies badges, `Alignment` snaps to RTL/LTR baseline—explicitly enforcing `text-right` in Arabic and `text-left` in English—`Proximity` groups product image+title+price).

- [ ] **Step 3: Type-check Lesson 4-2 files**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 5: Lesson 4-3 Review Data & Interactive `AnalyticsEvaluationLab`

**Files:**
- Create: `frontend/src/ch4_lesson3_review_data.ts`
- Create: `frontend/src/ch4/labs/AnalyticsEvaluationLab.tsx`

**Interfaces:**
- Consumes: `Ch4ReviewFlashcard` from `../ch4_review_types`.
- Produces: `CHAPTER4_L3_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[]` (9 cards) and default export `AnalyticsEvaluationLab`.

- [ ] **Step 1: Create `frontend/src/ch4_lesson3_review_data.ts` (9 cards strictly from Ministry Textbook pp. 88–94 & Assessments pp. 75–80)**

Include cards covering:
1. **Qualitative vs Quantitative Evaluation (`التقييم النوعي مقابل التقييم الكمي`)**: "Why" (user psychology, voices, behavior) vs "How much" (objective numerical data) + `comparison` table.
2. **Qualitative Tools**: Usability Testing (`اختبار قابلية الاستخدام` — observing real operations to find friction) & Interviews (`المقابلات` — direct user voices/dissatisfactions).
3. **Quantitative Tools**: Web Analytics (`تحليلات الويب`) & A/B Testing (`اختبار A/B`).
4. **Web Analytics Indicator 1 — PV (`مشاهدات الصفحة / Page View`)**: total page views (exposure/reach) + trap: PV alone ≠ purchases/success or unique users.
5. **Web Analytics Indicator 2 — Bounce Rate (`معدل الارتداد`)**: share of visits ending after viewing only the first page + **Assessments p. 78/79 point**: interpreting Bounce Rate requires checking the analytics tool's exact definition.
6. **Web Analytics Indicator 3 — CVR (`معدل التحويل / Conversion Rate`)**: share of visits achieving target action (purchase, registration) measuring business results + **Case Diagnosis**: High PV + Low CVR = visitors arrive but don't complete the goal.
7. **Heuristic Evaluation (`التقييم الإرشادي`)**: experts reviewing UI using practical rules of thumb (heuristics) — a **qualitative** method!
8. **Three Official Heuristic Perspectives (`القواعد الإرشادية الثلاث`)**: Consistency (`الاتساق`), Error Prevention (`منع الأخطاء`), Visibility of System Status (`وضوح حالة النظام` — loading indicators, input error messages).
9. **Combining Both Approaches (`الدمج بين الكم واللماذا`)**: numbers show *where/how much*, qualitative voices/heuristics reveal *why* + embeds `interactiveLabId: 'analytics-detective'`.

- [ ] **Step 2: Create `frontend/src/ch4/labs/AnalyticsEvaluationLab.tsx`**

Build an animated `framer-motion` interactive lab with:
- **Diagnostic Detective:** 3 Ministry case cards (*High PV + Low CVR*, *High Bounce Rate on Landing Page*, *Unclear Drop-off in Checkout*). Clicking each animates PV/Bounce/CVR gauges and prompts the student to select the matching Qualitative investigation method (*Usability Test*, *Interview*, or *Heuristic Check*) for instant animated feedback.
- **Heuristic 3-Rule Inspector:** Toggle between `Bad UI` and `Good UI` for each of the 3 official heuristics (`Consistency`, `Error Prevention`, `Visibility of System Status`) with animated visual previews (e.g., disabled vs active loading spinner + inline error cue).

- [ ] **Step 3: Type-check Lesson 4-3 files**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 6: Lesson 4-4 Review Data & Interactive `IterativeImprovementLab`

**Files:**
- Create: `frontend/src/ch4_lesson4_review_data.ts`
- Create: `frontend/src/ch4/labs/IterativeImprovementLab.tsx`

**Interfaces:**
- Consumes: `Ch4ReviewFlashcard` from `../ch4_review_types`.
- Produces: `CHAPTER4_L4_REVIEW_FLASHCARDS: Ch4ReviewFlashcard[]` (9 cards) and default export `IterativeImprovementLab`.

- [ ] **Step 1: Create `frontend/src/ch4_lesson4_review_data.ts` (9 cards strictly from Ministry Textbook pp. 95–101 & Assessments pp. 81–86)**

Include cards covering:
1. **Continuous Improvement (`التحسين المستمر`)**: why a website's first version is only a best guess and improves gradually in loops rather than one-time launch.
2. **PDCA Cycle Overview (`دورة PDCA`)**: Plan → Do → Check → Act (`خطط ← نفذ ← تحقق ← تصرف`) + why repetition matters more than one round.
3. **PDCA Step-by-Step in Website Practice**: Concrete examples from Textbook p. 96 (10% bounce-rate reduction) & Assessments p. 84 (raising registration form completion from 40% to 50%), including **Act** decision logic (adopt/expand if goal met; revise next change if not).
4. **Design Thinking (`التفكير التصميمي`) Overview**: user-perspective problem discovery & solution generation.
5. **The 5 Design Thinking Modes (`المراحل الخمس`)**: ① Empathize (`التعاطف`), ② Define (`التعريف`), ③ Ideate (`توليد الأفكار`), ④ Prototype (`النموذج الأولي`), ⑤ Test (`الاختبار`).
6. **Non-Linear Flexibility of Design Thinking**: moving back and forth (e.g., Test results send you back to Empathize or Define) rather than a strict one-way line.
7. **A/B Testing (`اختبار A/B`)**: preparing Option A & Option B, randomly splitting real traffic, comparing against a pre-defined metric (e.g., red vs blue purchase button).
8. **Two Golden Rules of A/B Testing**: ① Change **only ONE element at a time** (changing multiple measures only the bundle, hiding which element caused the effect), ② Decide **only after sufficient data**.
9. **Comparing PDCA, Design Thinking, and A/B Testing (`multiComparison` table)** + embeds `interactiveLabId: 'pdca-ab-lab'`.

- [ ] **Step 2: Create `frontend/src/ch4/labs/IterativeImprovementLab.tsx`**

Build an animated `framer-motion` lab with 3 interactive tabs:
- **PDCA Loop Stepper:** Clickable 4-node cycle (`Plan`, `Do`, `Check`, `Act`) with animated progress ring and concrete "40% → 50% Registration" walkthrough.
- **Design Thinking Non-Linear Map:** 5 interactive stage nodes (`Empathize`..`Test`) including a "Test revealed a wrong assumption!" button that animates a backward loop from `Test` → `Define`/`Empathize`.
- **Single-Variable A/B Simulator:** Let the student run a simulated split test comparing **1 change** (Red vs Blue Buy button) vs **Multi-change trap** (changing button color + headline + layout at once, triggering an educational warning), and toggle **Small Sample (5 clicks)** vs **Sufficient Sample (200 clicks)** before making a decision.

- [ ] **Step 3: Type-check Lesson 4-4 files**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 7: Unified Explaining Studio (`frontend/src/Chapter4ReviewBooklet.tsx`)

**Files:**
- Create: `frontend/src/Chapter4ReviewBooklet.tsx`

**Interfaces:**
- Consumes: `CHAPTER4_L1..L4_REVIEW_FLASHCARDS`, `Ch4ReviewFlashcard`, `Ch4LessonId` (`ch4_review_types.ts`), and the 4 labs in `ch4/labs/`.
- Produces: Default export `Chapter4ReviewBooklet({ embedded?: boolean; initialLesson?: 'ALL' | '4-1' | '4-2' | '4-3' | '4-4' })`.

- [ ] **Step 1: Build `Chapter4ReviewBooklet.tsx`**

Implement:
- URL query param sync (`?lesson=4-1..4-4`) with safe fallback to `'ALL'` for invalid/missing params (`embedded` mode respects `initialLesson` without overriding parent sticky header).
- Three view modes: **`SLIDES`** (one animated `framer-motion` card at a time + keyboard Left/Right RTL-aware nav + thumbnail strip), **`BOOKLET`** (continuous printable study booklet with `print:hidden` controls & `window.print()` button), and **`LAB`** (focused view of the lesson's interactive animated lab, or selector for all 4 labs when `'ALL'` is active).
- Card layout rendering:
  1. Title + Bilingual Summary + Mastery Toggle (`localStorage` key `'DLEARN_CH4_FLASHCARDS_MASTERED'`).
  2. Color-coded `Ch4MiniBlock` grid (1–6 columns dynamically).
  3. Optional `visualImage` card with click-to-expand animated lightbox modal.
  4. Optional `comparison` (2-column) OR `multiComparison` (N-column) styled table.
  5. Ch2-inspired memorization & exam-prep grid: **Everyday Analogy**, **Memory Hook / Acronym**, **If Asked X → Answer Y**, and **Common Exam Traps** (collapsible or color-badged cards).
  6. **Golden Exam Rule** banner + **Interactive Quick Self-Check** reveal + inline **Interactive Lab** when `card.interactiveLabId` is present.
- Footer CTA linking to `/chapter4-practice` and `/chapter4-quiz` (preserving active lesson filter).

- [ ] **Step 2: Type-check `Chapter4ReviewBooklet.tsx`**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 8: Ministry Practice Bank (`ch4_lesson1..4_practice_data.ts` + `Chapter4Practice.tsx`)

**Files:**
- Create: `frontend/src/ch4_lesson1_practice_data.ts`
- Create: `frontend/src/ch4_lesson2_practice_data.ts`
- Create: `frontend/src/ch4_lesson3_practice_data.ts`
- Create: `frontend/src/ch4_lesson4_practice_data.ts`
- Create: `frontend/src/Chapter4Practice.tsx`

**Interfaces:**
- Consumes: `Ch4PracticeQuestion` from `./ch4_practice_types`.
- Produces: `CH4_L1_PRACTICE_QUESTIONS`, `CH4_L2_PRACTICE_QUESTIONS`, `CH4_L3_PRACTICE_QUESTIONS`, `CH4_L4_PRACTICE_QUESTIONS`, and default export `Chapter4Practice`.

- [ ] **Step 1: Author `ch4_lesson1..4_practice_data.ts` covering 100% of Ministry Assessments (pp. 63–86) & Textbook Worked Examples / Try / Exercises (pp. 75–101)**

Each file includes bilingual (`ar` + `en`) items with source tags (`المهام الأدائية`, `الواجبات/الأداءات المنزلية`, `النموذج A/B/C`, `Textbook Worked Example / Try / Exercise`), `MCQ` options + `correct_option`, and detailed `ideal_answer_ar/en` + `explanation_ar/en` + exam `keywords` verified directly against the English textbook:
- `ch4_lesson1_practice_data.ts`: ~24–28 questions (pp. 63–67 + textbook pp. 77–80).
- `ch4_lesson2_practice_data.ts`: ~24–28 questions (pp. 68–74 + textbook pp. 84–87).
- `ch4_lesson3_practice_data.ts`: ~24–28 questions (pp. 75–80 + textbook pp. 90–94).
- `ch4_lesson4_practice_data.ts`: ~24–28 questions (pp. 81–86 + textbook pp. 98–101).

- [ ] **Step 2: Create `frontend/src/Chapter4Practice.tsx`**

Mirror `Chapter3Practice.tsx` with `framer-motion` card reveal animations, safe `?lesson=` param validation (`'ALL' | '4-1' | '4-2' | '4-3' | '4-4'`), Type filter (`ALL | MCQ | WRITTEN`), Difficulty filter (`ALL | EASY | MEDIUM | HARD`), bilingual search, instant MCQ grading feedback, and revealable written model answers + keywords.

- [ ] **Step 3: Type-check Practice Bank**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 9: Timed Real Quizzes & Firestore Persistence (`ch4_lesson1..4_quiz_data.ts` + `Chapter4RealQuiz.tsx`)

**Files:**
- Create: `frontend/src/ch4_lesson1_quiz_data.ts`
- Create: `frontend/src/ch4_lesson2_quiz_data.ts`
- Create: `frontend/src/ch4_lesson3_quiz_data.ts`
- Create: `frontend/src/ch4_lesson4_quiz_data.ts`
- Create: `frontend/src/Chapter4RealQuiz.tsx`

**Interfaces:**
- Consumes: `Ch4QuizMcq`, `Ch4QuizWritten` from `./ch4_quiz_types`, `db` (`firebase.ts`), `AppContext` (`App.tsx`).
- Produces: `CH4_L1..L4_QUIZ_MCQS`, `CH4_L1..L4_QUIZ_WRITTEN`, and default export `Chapter4RealQuiz`.

- [ ] **Step 1: Author `ch4_lesson1..4_quiz_data.ts`**

Each lesson file contains **10 applied exam-style questions** (6 `MCQ` + 4 `WRITTEN`) freshly authored strictly within the Ministry syllabus (scenario-based application rather than verbatim repetition of practice wording), with `ideal_answer_ar/en`, `grading_criteria_ar/en`, and `marks`. Combined `'ALL'` mode produces **40 questions** (24 MCQ + 16 Written, 45 min timer; per-lesson mode 20 min timer).

- [ ] **Step 2: Create `frontend/src/Chapter4RealQuiz.tsx`**

Combine `Chapter3RealQuiz.tsx`'s per-lesson/`ALL` scope switcher, countdown timer, question navigator, and written rubric reveal with **`Chapter2RealQuiz.tsx`'s Firestore submission**:
- Guard timer auto-submit and manual submit with `submitting` / `hasSubmittedRef` so it fires once.
- Compute `lessonId`: `'4-1' -> 'ch4-l1-quiz'`, `'4-2' -> 'ch4-l2-quiz'`, `'4-3' -> 'ch4-l3-quiz'`, `'4-4' -> 'ch4-l4-quiz'`, `'ALL' -> 'ch4-unit-quiz'`.
- Write to `collection(db, 'assessment_results')` with `userId`, `userName`, `userEmail`, `lessonId`, `quizTitle_ar`, `quizTitle_en`, `score`, `totalMCQ`, `correctMCQ`, `answers: selectedMcqAnswers`, `writtenAnswers`, `questionSnapshot` (formatted for `TutorDashboard` inspection!), `mcqSnapshot`, `writtenSnapshot`, `submittedAt: serverTimestamp()`.
- Update `users/{uid}` in Firestore: award `+100 XP` on first completion (`+30 XP` on retry) and add `lessonId` to `completedAssessments`.
- Reset timer, `currentQuestionIndex`, `selectedMcqAnswers`, `writtenAnswers`, and `isSubmitted` cleanly whenever the user switches lesson scope.

- [ ] **Step 3: Type-check Real Quiz files**

Run: `Push-Location frontend; npx tsc --noEmit; Pop-Location`  
Expected: PASS (exit code 0).

---

### Task 10: `courseData.ts` & `App.tsx` Full Integration + End-to-End Verification

**Files:**
- Modify: `frontend/src/courseData.ts` (append Lessons `4-1`..`4-4` to `LESSONS`)
- Modify: `frontend/src/App.tsx` (imports, `StudentDashboard` Ch4 section, `LessonViewer` unit 4 embed, `Assessment` redirect/fallback for `4-*`, `TutorDashboard` `ch4-*` support, `<Routes>`)

- [ ] **Step 1: Add Lessons `4-1`, `4-2`, `4-3`, and `4-4` (`unit: 4`) to `LESSONS` in `frontend/src/courseData.ts`**

Populate official `learning_objectives_en/ar`, `key_terms`, concise summary `sections`, `pause_and_think`, and `exam_style_questions` for all 4 lessons so dashboard progress (`LESSONS.length`), search, and `TutorDashboard` `lessonLookup` work accurately.

- [ ] **Step 2: Wire Chapter 4 into `frontend/src/App.tsx`**

1. Import `Chapter4ReviewBooklet`, `Chapter4Practice`, and `Chapter4RealQuiz`.
2. In `StudentDashboard`:
   - Add `const chapter4Lessons = filteredLessons.filter(l => l.unit === 4);`
   - Add the **Chapter 4: Web and Media Design / الفصل الرابع: تصميم الويب والوسائط** section below Chapter 3 with top quick-action pills (`/chapter4-review`, `/chapter4-practice`, `/chapter4-quiz?lesson=ALL`) and 4 animated lesson cards (`Notes & Interactive Lab`, `Practice`, `Quiz`).
3. In `LessonViewer`:
   - When `lesson.unit === 4`, render the sticky action bar (`Back to Dashboard`, `Mark Completed (+50 XP)` calling `markComplete()`, and `Practice` / `Quiz` buttons) above `<Chapter4ReviewBooklet embedded initialLesson={lesson.lesson_number as '4-1' | '4-2' | '4-3' | '4-4'} />`.
4. In `Assessment` (or route wrapper for `/assessment/:lessonId`):
   - If `lessonId` matches `'4-1' | '4-2' | '4-3' | '4-4'` (via `matchLessonId`), render `<Chapter4RealQuiz initialLesson={...} />` so no empty `QUIZ_QUESTIONS` screen can occur.
5. In `TutorDashboard`:
   - Update `isRealQuiz` check (line ~3089) to `inspectSubmission.lessonId === 'ch2-real-quiz' || inspectSubmission.lessonId.startsWith('ch4-')`.
   - Update submission title display (lines ~2896, ~3122) to prefer `l` from `lessonLookup`, then `(res as any).quizTitle_ar / quizTitle_en`, before falling back to `res.lessonId`.
6. Add protected `<Route>` entries for `/chapter4-review`, `/chapter4-practice`, and `/chapter4-quiz`.

- [ ] **Step 3: Run verification script, linter, and full production build**

1. Run: `node frontend/scripts/verify_ch4.mjs`  
   Expected: PASS — all 8 SVGs present, all 4 review/practice/quiz data modules valid with zero duplicate IDs or broken image paths.
2. Run: `Push-Location frontend; npm run lint; Pop-Location`  
   Expected: PASS (`oxlint` exits 0 with 0 errors).
3. Run: `Push-Location frontend; npm run build; Pop-Location`  
   Expected: PASS (`tsc -b && vite build` exits 0 and emits production `dist/`).

- [ ] **Step 4: Browser smoke check (if user requests live preview)**

Launch `npm run dev` in `frontend/` and verify `/dashboard`, `/chapter4-review` (all 4 interactive labs, RTL/LTR toggle, printable booklet mode, image lightbox), `/chapter4-practice`, `/chapter4-quiz`, and `/lesson/4-1` render without console errors.
