import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, '..');
const srcDir = path.join(frontendDir, 'src');
const publicDir = path.join(frontendDir, 'public');

const errors = [];
const warnings = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Verify all 8 SVG assets exist and are valid XML-like SVG
const expectedSvgs = [
  'ch4_l1_media_comparison.svg',
  'ch4_l1_media_mix.svg',
  'ch4_l2_persona_wireframe.svg',
  'ch4_l2_crap_principles.svg',
  'ch4_l3_qual_vs_quant.svg',
  'ch4_l3_heuristics.svg',
  'ch4_l4_pdca_cycle.svg',
  'ch4_l4_design_thinking_ab.svg',
];

for (const svg of expectedSvgs) {
  const fullPath = path.join(publicDir, 'images', 'ch4', svg);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing SVG asset: public/images/ch4/${svg}`);
  } else {
    const content = fs.readFileSync(fullPath, 'utf8');
    check(content.includes('<svg') && content.includes('</svg>'), `Invalid SVG markup in ${svg}`);
  }
}

// 2. Verify TypeScript data files exist and pass structural checks
const reviewFiles = [
  { file: 'ch4_lesson1_review_data.ts', minCards: 8, lesson: '4-1' },
  { file: 'ch4_lesson2_review_data.ts', minCards: 9, lesson: '4-2' },
  { file: 'ch4_lesson3_review_data.ts', minCards: 9, lesson: '4-3' },
  { file: 'ch4_lesson4_review_data.ts', minCards: 9, lesson: '4-4' },
];

const seenIds = new Set();

for (const rf of reviewFiles) {
  const fullPath = path.join(srcDir, rf.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing review data file: src/${rf.file}`);
    continue;
  }
  const text = fs.readFileSync(fullPath, 'utf8');
  const idMatches = [...text.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  check(idMatches.length >= rf.minCards, `${rf.file}: expected >= ${rf.minCards} cards, found ${idMatches.length}`);
  for (const id of idMatches) {
    if (seenIds.has(id)) errors.push(`Duplicate ID across Ch4: ${id}`);
    seenIds.add(id);
  }
  check(text.includes('analogy_ar:') && text.includes('analogy_en:'), `${rf.file}: missing analogy_ar/en fields`);
  check(text.includes('memoryHook_ar:') && text.includes('memoryHook_en:'), `${rf.file}: missing memoryHook_ar/en fields`);
  check(text.includes('ifAsked_ar:') && text.includes('ifAsked_en:'), `${rf.file}: missing ifAsked_ar/en fields`);
  check(text.includes('goldenRule_ar:') && text.includes('goldenRule_en:'), `${rf.file}: missing goldenRule_ar/en fields`);

  // Verify every visualImage src points to an existing local asset
  const imgMatches = [...text.matchAll(/src:\s*['"](\/images\/[^'"]+)['"]/g)].map(m => m[1]);
  for (const imgSrc of imgMatches) {
    const assetPath = path.join(publicDir, imgSrc.replace(/^\//, ''));
    check(fs.existsSync(assetPath), `${rf.file}: broken visualImage src "${imgSrc}"`);
  }
}

const practiceFiles = [
  { file: 'ch4_lesson1_practice_data.ts', minQ: 20 },
  { file: 'ch4_lesson2_practice_data.ts', minQ: 20 },
  { file: 'ch4_lesson3_practice_data.ts', minQ: 20 },
  { file: 'ch4_lesson4_practice_data.ts', minQ: 20 },
];

for (const pf of practiceFiles) {
  const fullPath = path.join(srcDir, pf.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing practice data file: src/${pf.file}`);
    continue;
  }
  const text = fs.readFileSync(fullPath, 'utf8');
  const idMatches = [...text.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  check(idMatches.length >= pf.minQ, `${pf.file}: expected >= ${pf.minQ} questions, found ${idMatches.length}`);
  for (const id of idMatches) {
    if (seenIds.has(id)) errors.push(`Duplicate ID across Ch4: ${id}`);
    seenIds.add(id);
  }
  check(text.includes('ideal_answer_ar:') && text.includes('ideal_answer_en:'), `${pf.file}: missing ideal_answer_ar/en`);
}

const quizFiles = [
  { file: 'ch4_lesson1_quiz_data.ts', minMcq: 6, minWritten: 3 },
  { file: 'ch4_lesson2_quiz_data.ts', minMcq: 6, minWritten: 3 },
  { file: 'ch4_lesson3_quiz_data.ts', minMcq: 6, minWritten: 3 },
  { file: 'ch4_lesson4_quiz_data.ts', minMcq: 6, minWritten: 3 },
];

for (const qf of quizFiles) {
  const fullPath = path.join(srcDir, qf.file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing quiz data file: src/${qf.file}`);
    continue;
  }
  const text = fs.readFileSync(fullPath, 'utf8');
  const mcqCount = (text.match(/type:\s*['"]MCQ['"]/g) || []).length;
  const writtenCount = (text.match(/type:\s*['"]WRITTEN['"]/g) || []).length;
  check(mcqCount >= qf.minMcq, `${qf.file}: expected >= ${qf.minMcq} MCQs, found ${mcqCount}`);
  check(writtenCount >= qf.minWritten, `${qf.file}: expected >= ${qf.minWritten} Written, found ${writtenCount}`);
  check(text.includes('grading_criteria_ar:') && text.includes('grading_criteria_en:'), `${qf.file}: missing grading_criteria_ar/en`);
}

// 3. Verify UI components & wiring exist
const uiFiles = [
  'Chapter4ReviewBooklet.tsx',
  'Chapter4Practice.tsx',
  'Chapter4RealQuiz.tsx',
  'ch4/labs/MediaMixerLab.tsx',
  'ch4/labs/CrapUxPlaygroundLab.tsx',
  'ch4/labs/AnalyticsEvaluationLab.tsx',
  'ch4/labs/IterativeImprovementLab.tsx',
];
for (const uf of uiFiles) {
  check(fs.existsSync(path.join(srcDir, uf)), `Missing UI component: src/${uf}`);
}

const appPath = path.join(srcDir, 'App.tsx');
if (fs.existsSync(appPath)) {
  const appText = fs.readFileSync(appPath, 'utf8');
  check(appText.includes('/chapter4-review'), 'App.tsx missing /chapter4-review route');
  check(appText.includes('/chapter4-practice'), 'App.tsx missing /chapter4-practice route');
  check(appText.includes('/chapter4-quiz'), 'App.tsx missing /chapter4-quiz route');
  check(appText.includes("startsWith('ch4-')"), 'App.tsx TutorDashboard missing ch4-* inspection support');
}

const courseDataPath = path.join(srcDir, 'courseData.ts');
if (fs.existsSync(courseDataPath)) {
  const cdText = fs.readFileSync(courseDataPath, 'utf8');
  for (const lid of ['4-1', '4-2', '4-3', '4-4']) {
    check(cdText.includes(`lesson_number: "${lid}"`) || cdText.includes(`lesson_number: '${lid}'`), `courseData.ts missing lesson ${lid}`);
  }
}

if (warnings.length > 0) {
  console.log('WARNINGS:\n' + warnings.map(w => '  - ' + w).join('\n'));
}

if (errors.length > 0) {
  console.error(`CH4 VERIFICATION FAILED (${errors.length} errors):\n` + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}

console.log(`CH4 VERIFICATION PASSED: All 8 SVGs, 4 review modules, 4 practice modules, 4 quiz modules, 4 interactive labs, and App.tsx/courseData.ts wiring verified (${seenIds.size} unique IDs).`);
