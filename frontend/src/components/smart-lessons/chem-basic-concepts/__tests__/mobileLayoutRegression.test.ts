import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHARED_DIR = path.resolve(__dirname, '../../shared/chem-revision');
const LABS_DIR = path.resolve(__dirname, '../revision-notes/chapter-01/visuals');
const DIAGRAMS_FILE = path.resolve(__dirname, '../revision-notes/chapter-01/diagrams/TopicDiagrams.tsx');

test('Universal revision engine components enforce mobile-first width rules and zero desktop lock-ins', () => {
  const sharedFiles = fs.readdirSync(SHARED_DIR).filter((f) => f.endsWith('.tsx'));
  for (const file of sharedFiles) {
    const src = fs.readFileSync(path.join(SHARED_DIR, file), 'utf8');
    // Never use w-screen inside dashboard containers (causes horizontal overflow)
    assert.equal(/\bw-screen\b/.test(src), false, `Forbidden w-screen in shared/${file}`);
    // Never assign hardcoded large min-w-[4xx/5xx/6xx] globally to tables
    assert.equal(
      /min-w-\[(4[5-9]\d|[5-9]\d\d|\d{4,})px\]/.test(src),
      false,
      `Hardcoded wide table min-width found in shared/${file}`
    );
  }

  const engineSrc = fs.readFileSync(path.join(SHARED_DIR, 'UniversalChemRevisionEngine.tsx'), 'utf8');
  assert.ok(
    engineSrc.includes('px-2 min-[360px]:px-3 min-[480px]:px-4 md:px-6 lg:px-8'),
    'UniversalChemRevisionEngine must use the 8/12/16/24/32px mobile-first padding ladder'
  );
  assert.ok(engineSrc.includes('min-w-0'), 'UniversalChemRevisionEngine must permit flex/grid shrinking via min-w-0');

  const cardSrc = fs.readFileSync(path.join(SHARED_DIR, 'ModuleCard.tsx'), 'utf8');
  assert.ok(
    cardSrc.includes('py-4 px-0 border-b rounded-none md:p-6 md:rounded-2xl md:border'),
    'ModuleCard must flatten outer card padding on mobile (<768px) to avoid card-inside-card squeeze'
  );
  assert.ok(
    cardSrc.includes('ResponsiveDiagramFrame') && cardSrc.includes('ResponsiveTable'),
    'ModuleCard must delegate diagrams and tables to ResponsiveDiagramFrame and ResponsiveTable'
  );

  const headerSrc = fs.readFileSync(path.join(SHARED_DIR, 'ChemRevisionHeader.tsx'), 'utf8');
  assert.ok(
    headerSrc.includes('grid grid-cols-3') && headerSrc.includes('Quick') && headerSrc.includes('Complete') && headerSrc.includes('Recall'),
    'ChemRevisionHeader must provide equal-width 3-column Quick | Complete | Recall segmented control on mobile'
  );

  const recallSrc = fs.readFileSync(path.join(SHARED_DIR, 'ActiveRecallView.tsx'), 'utf8');
  assert.ok(
    recallSrc.includes('w-full sm:w-auto'),
    'ActiveRecallView reveal button must span full width on narrow mobile viewports'
  );
});

test('SVG scientific diagrams and interactive labs enforce responsive viewBoxes and lazy loading', () => {
  const diagSrc = fs.readFileSync(DIAGRAMS_FILE, 'utf8');
  const svgTags = diagSrc.match(/<svg[^>]*>/g) || [];
  assert.ok(svgTags.length >= 12, 'Expected responsive SVG elements across TopicDiagrams');
  for (const tag of svgTags) {
    assert.ok(tag.includes('viewBox='), `SVG missing responsive viewBox: ${tag}`);
    assert.ok(tag.includes('w-full'), `SVG missing w-full sizing: ${tag}`);
    assert.equal(/\swidth="\d+/.test(tag), false, `SVG has fixed pixel width attribute: ${tag}`);
  }

  const indexSrc = fs.readFileSync(path.join(LABS_DIR, 'index.tsx'), 'utf8');
  assert.ok(indexSrc.includes('React.lazy('), 'Interactive labs should be lazy-loaded for mobile performance');

  const lab1Src = fs.readFileSync(path.join(LABS_DIR, 'Topic1And2Labs.tsx'), 'utf8');
  assert.ok(
    lab1Src.includes('IntersectionObserver'),
    'Animated particle simulator should pause off-screen animations via IntersectionObserver'
  );
  assert.ok(
    lab1Src.includes('order-1 lg:order-2'),
    'Interactive simulators should prioritize visualization above controls on mobile'
  );
});
