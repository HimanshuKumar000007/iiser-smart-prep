/**
 * Automated Question Bank Validator
 * Fails non-zero on:
 * - missing/blank/duplicate options
 * - placeholder options ("not fully visible", "different combination", "option showing", "option with", "[ ]")
 * - figure-referencing stems lacking `image`/`imageUrl` or `<img>`/`<svg>`
 * - raw ASCII '_' subscripts in PYQ text/options outside HTML tags/LaTeX
 * - local `/assets/diagrams/*.svg` references whose SVG file is missing or malformed
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

const FIGURE_STEM_RE = /\b(shown above|shown below|shown in|in the figure|adjacent figure|given figure|following figure|see figure|figure\s+[a-z0-9]|circuit shown|circuit diagram|graph shown|graph above|diagram below|diagram above|diagram shows|given graph|following graph|given diagram|above figure|figure shows|referred diagram|refer to the figure|in the diagram|diagram of|represented in the graph|below shows|image-based|provided below|curves?\s+a\b|shaded\s+(?:surface|region))\b/i;
const PLACEHOLDER_RE = /(not fully visible|not visible|\bdifferent combination\b(?!s)|option showing|option with|ratio involving logarithms|different logarithmic ratio|\[\s*\]|\btbd\b)/i;
const RAW_PYQ_SUB_RE = /[A-Za-z0-9]_[A-Za-z0-9]/;

function stripTagsAndLatex(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/\\\([^)]*\\\)/g, ' ');
}

function checkImageRef(bankName, qid, img) {
  if (!img) return;
  if (img.startsWith('/assets/diagrams/')) {
    const abs = path.join(ROOT, 'frontend', img.replace(/^\//, ''));
    if (!fs.existsSync(abs)) {
      errors.push(`[${bankName}] ${qid}: Missing local diagram file ${abs}`);
    } else {
      const content = fs.readFileSync(abs, 'utf8');
      if (!content.includes('<svg') || !content.includes('</svg>')) {
        errors.push(`[${bankName}] ${qid}: Malformed SVG at ${abs}`);
      }
    }
  }
}

function canonicalOptionKey(raw) {
  const s = String(raw || '').trim();
  if (/<img\b/i.test(s) || /<svg\b/i.test(s)) {
    return s.replace(/\s+/g, ' ');
  }
  const supMap = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' };
  const subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  let norm = s
    .replace(/<\/?(?:em|i)\b[^>]*>/gi, (m) => m.startsWith('</') ? '</em>' : '<em>')
    .replace(/<(?!\/?em>)[^>]+>/g, '')
    .replace(/\$/g, '')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (c) => supMap[c] ?? c)
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => subMap[c] ?? c)
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, '');

  // Extract explicit integer denominator multipliers like "(A/2d)*(K1+K2)" -> "(A/d)*(K1+K2)/2"
  norm = norm.replace(/\(([^()]+)\/(\d+)([A-Za-z]+)\)/g, '($1/$3)/$2');
  const factors = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < norm.length; i++) {
    if (norm[i] === '(') depth++;
    else if (norm[i] === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && norm[i] === '*') {
      factors.push(norm.slice(start, i));
      start = i + 1;
    }
  }
  if (factors.length > 0) {
    factors.push(norm.slice(start));
    const scalarDivs = [];
    const cleanedFactors = factors.map((f) =>
      f.replace(/\/(\d+)$/, (_, d) => {
        scalarDivs.push('/' + d);
        return '';
      })
    );
    norm = cleanedFactors.join('*') + scalarDivs.sort().join('');
  }
  return norm;
}

function checkQuestion(bankName, q, { checkRawSub = false, checkFigurePrompt = false } = {}) {
  const qid = q.id ?? 'unknown';
  const question = String(q.question || '');
  const opts = Array.isArray(q.options) ? q.options : [];

  if (!question.trim()) {
    errors.push(`[${bankName}] ${qid}: Empty question text`);
  }
  if (opts.length !== 4) {
    errors.push(`[${bankName}] ${qid}: Expected 4 options, found ${opts.length}`);
  }
  const normalizedOpts = opts.map((o) => String(o || '').trim());
  if (normalizedOpts.some((o) => !o)) {
    errors.push(`[${bankName}] ${qid}: Blank option found`);
  }
  const canonicalOpts = normalizedOpts.map(canonicalOptionKey);
  if (new Set(normalizedOpts).size !== normalizedOpts.length || new Set(canonicalOpts).size !== canonicalOpts.length) {
    errors.push(`[${bankName}] ${qid}: Duplicate options: ${JSON.stringify(normalizedOpts)}`);
  }
  if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= opts.length) {
    errors.push(`[${bankName}] ${qid}: Invalid correct index ${q.correct}`);
  }
  for (const field of [question, ...normalizedOpts]) {
    if (PLACEHOLDER_RE.test(field)) {
      errors.push(`[${bankName}] ${qid}: Placeholder text found in "${field.slice(0, 80)}"`);
    }
  }
  if (checkRawSub) {
    for (const field of [question, ...normalizedOpts, String(q.explanation || '')]) {
      const cleaned = stripTagsAndLatex(field);
      if (RAW_PYQ_SUB_RE.test(cleaned)) {
        errors.push(`[${bankName}] ${qid}: Raw underscore subscript in "${cleaned.match(RAW_PYQ_SUB_RE)[0]}"`);
      }
    }
  }

  const img = q.image || q.imageUrl || null;
  checkImageRef(bankName, qid, img);
  const inlineImgs = [...question.matchAll(/src=['"]([^'"]+)['"]/g)].map((m) => m[1]);
  inlineImgs.forEach((src) => checkImageRef(bankName, qid, src));

  const hasMedia = Boolean(
    img ||
    /<img\b/i.test(question) ||
    /<svg\b/i.test(question) ||
    normalizedOpts.some((o) => /<img\b|<svg\b/i.test(o))
  );
  if (!hasMedia && (FIGURE_STEM_RE.test(question) || (checkFigurePrompt && q.imagePrompt))) {
    errors.push(`[${bankName}] ${qid}: Figure-referencing question lacks media: "${question.slice(0, 90)}"`);
  }
}

// 1. Validate all 45 Full Mock Tests
const mockDir = path.join(ROOT, 'frontend', 'src', 'data', 'mockTests');
const mockFiles = fs.readdirSync(mockDir).filter((f) => /^iat_full_\d+\.json$/.test(f)).sort();
let fullCount = 0;
for (const file of mockFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(mockDir, file), 'utf8'));
  const qs = Array.isArray(data) ? data : (data.questions || []);
  if (qs.length !== 60) {
    errors.push(`[${file}] Expected 60 questions, found ${qs.length}`);
  }
  const seenStems = new Set();
  for (const q of qs) {
    fullCount++;
    const stemKey = String(q.question || '').trim().toLowerCase();
    if (seenStems.has(stemKey)) {
      errors.push(`[${file}] ${q.id}: Duplicate question stem within mock`);
    }
    seenStems.add(stemKey);
    checkQuestion(file, q);
  }
}

// 2. Validate Quick Mocks
const qmPath = path.join(ROOT, 'backend', 'data', 'quickMockQuestions.json');
const qmData = JSON.parse(fs.readFileSync(qmPath, 'utf8'));
let qmCount = 0;
for (const [setId, qs] of Object.entries(qmData)) {
  if (!Array.isArray(qs) || qs.length !== 16) {
    errors.push(`[QuickMock:${setId}] Expected 16 questions, found ${qs?.length}`);
    continue;
  }
  for (const q of qs) {
    qmCount++;
    checkQuestion(`QuickMock:${setId}`, q);
  }
}

// 3. Validate PYQs
const pyqPath = path.join(ROOT, 'backend', 'data', 'pyqQuestions.json');
const pyqs = JSON.parse(fs.readFileSync(pyqPath, 'utf8'));
for (const q of pyqs) {
  checkQuestion('PYQ', q, { checkRawSub: true });
}

if (errors.length > 0) {
  console.error(`❌ Question bank validation FAILED with ${errors.length} error(s):`);
  for (const err of errors.slice(0, 60)) {
    console.error('  -', err);
  }
  process.exit(1);
}

console.log(
  `✅ Question bank validation PASSED: ${fullCount} Full Mock Qs (${mockFiles.length} papers), ${qmCount} Quick Mock Qs (${Object.keys(qmData).length} sets), ${pyqs.length} PYQs.`
);
