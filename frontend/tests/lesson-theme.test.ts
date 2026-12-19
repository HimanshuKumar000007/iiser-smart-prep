// From frontend, run node --import tsx --test tests/lesson-theme.test.ts
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const frontendDir = path.resolve(import.meta.dirname, '..');
const mainTsx = fs.readFileSync(path.join(frontendDir, 'src', 'main.tsx'), 'utf8');
const lightCss = fs.readFileSync(path.join(frontendDir, 'src', 'styles', 'lessonLightMode.css'), 'utf8');
const indexCss = fs.readFileSync(path.join(frontendDir, 'src', 'index.css'), 'utf8');
const appTsx = fs.readFileSync(path.join(frontendDir, 'src', 'App.tsx'), 'utf8');

test('main.tsx imports lessonLightMode.css after index.css', () => {
  const indexImport = mainTsx.indexOf("import './index.css'");
  const lightImport = mainTsx.indexOf("import './styles/lessonLightMode.css'");
  assert(indexImport !== -1, 'index.css import missing');
  assert(lightImport !== -1, 'lessonLightMode.css import missing');
  assert(lightImport > indexImport, 'lessonLightMode.css must load after index.css');
});

test('lessonLightMode.css covers core dark surfaces, pale text, and ReactFlow utilities without polluting dark mode', () => {
  for (const needle of [
    '.light .lesson-reader-container',
    'bg-\\[\\#060916\\]',
    'bg-\\[\\#050816\\]',
    'bg-\\[\\#050814\\]',
    'bg-\\[\\#080C1F\\]',
    'bg-\\[\\#090D22\\]',
    'text-\\[\\#F1F5FF\\]',
    'text-\\[\\#CBD5E1\\]',
    '.react-flow',
    '.react-flow__controls',
    '.react-flow__minimap',
    '@layer utilities',
    '\\!bg-\\[\\#141824\\]',
  ]) {
    assert(lightCss.includes(needle), `Missing Light Mode coverage for ${needle}`);
  }

  // Ensure every style block inside lessonLightMode.css is scoped under .light so Dark Mode stays untouched.
  const splitTopLevelCommas = (selectorList: string): string[] => {
    const parts: string[] = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < selectorList.length; i++) {
      const ch = selectorList[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        parts.push(selectorList.slice(start, i));
        start = i + 1;
      }
    }
    parts.push(selectorList.slice(start));
    return parts;
  };

  const stripped = lightCss.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@[^{]+\{/g, '{');
  const selectors = [...stripped.matchAll(/([^{}@]+)\{/g)].map(m => m[1].trim()).filter(Boolean);
  assert(selectors.length > 0, 'Expected CSS rule blocks');
  for (const selectorList of selectors) {
    for (const part of splitTopLevelCommas(selectorList)) {
      const s = part.trim();
      if (!s) continue;
      assert(s.includes('.light'), `Selector outside .light scope found: ${s}`);
    }
  }

  assert(!indexCss.includes('LESSON READER — LIGHT MODE PREMIUM OVERRIDES'), 'Legacy partial override block should stay removed from index.css');
});

test('App.tsx treats redesigned Biology chapters 1-4 as full-bleed inside lesson reader', () => {
  for (const bioId of ['bio_diversity', 'bio_struct_org', 'bio_cell', 'bio_plant_physio']) {
    assert(appTsx.includes(`'${bioId}'`), `Missing full-bleed layout inclusion for ${bioId}`);
  }
});
