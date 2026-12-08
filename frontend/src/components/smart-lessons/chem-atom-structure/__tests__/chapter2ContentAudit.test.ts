import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { CHEM_CH2_REVISION_DATA } from '../revision-notes/chapter-02';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CH2_DIR = path.resolve(__dirname, '../revision-notes/chapter-02');

const DIAGRAM_KEYS = new Set([
  'cathode-ray-tube',
  'thomson-crossed-fields',
  'canal-ray-and-neutron',
  'rutherford-vs-thomson',
  'atomic-nuclear-scale',
  'em-wave-and-spectrum',
  'spectra-emission-absorption',
  'hydrogen-energy-levels',
  'bohr-orbits-and-standing-wave',
  'davisson-germer-setup',
  'probability-density-vs-radial',
  'orbital-shapes-and-aufbau',
]);

const TOOL_KEYS = new Set([
  'cathode-ray-deflection-sim',
  'oil-drop-equilibrium-sim',
  'atomic-species-explorer',
  'rutherford-scattering-sim',
  'em-wave-explorer',
  'em-spectrum-navigator',
  'blackbody-radiation-graph',
  'photon-energy-converter',
  'photoelectric-effect-sim',
  'hydrogen-spectrum-explorer',
  'bohr-atom-simulator',
  'de-broglie-calculator',
  'uncertainty-wavepacket-explorer',
  'quantum-number-validator',
  'atomic-orbital-explorer',
  'radial-probability-explorer',
  'orbital-filling-order-explorer',
  'electronic-configuration-builder',
]);

function assertLatexValid(expr: string, context: string) {
  assert.equal(
    /[\x08\f\v\r\t]/.test(expr),
    false,
    `Control character (unescaped TeX escape) in ${context}: ${expr}`
  );
  const noText = expr.replace(/\\text\{[^}]*\}/g, '').replace(/\\ce\{[^}]*\}/g, '');
  assert.equal(
    /(?:^|[^\\a-zA-Z])(?:alpha|beta|gamma|sigma|Delta|theta|phi|psi|omega|propto|equiv|approx|implies|cdot|times|sim|neq|mu|pi)(?:[^a-zA-Z]|$)/.test(noText),
    false,
    `Unescaped TeX symbol in ${context}: ${expr}`
  );
  assert.doesNotThrow(
    () =>
      katex.renderToString(expr, {
        displayMode: false,
        throwOnError: true,
        strict: false,
      }),
    `KaTeX error in ${context}: ${expr}`
  );
}

function scanFormattedProse(text: string, context: string) {
  assert.equal(
    /[\x08\f\v\r\t]/.test(text),
    false,
    `Control character (unescaped TeX escape) in ${context}: ${text}`
  );
  assert.equal(
    /(^|[^\\])ce\{/.test(text),
    false,
    `Missing backslash before ce{ in ${context}: ${text}`
  );
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$' && text[i + 1] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      const end = text.indexOf('$$', i + 2);
      assert.ok(end !== -1, `Unclosed $$ in ${context}: ${text}`);
      assertLatexValid(text.slice(i + 2, end), context);
      i = end + 2;
      continue;
    }
    if (text[i] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      let end = i + 1;
      while (end < text.length && !(text[end] === '$' && text[end - 1] !== '\\')) {
        end++;
      }
      assert.ok(end < text.length, `Unclosed $ in ${context}: ${text}`);
      assertLatexValid(text.slice(i + 1, end), context);
      i = end + 1;
      continue;
    }
    i++;
  }
}

test('Chemistry Chapter 2 matches 6-topic and 50-module allocation + 18 interactive tools', () => {
  const expectedCounts = [6, 6, 9, 10, 7, 12];
  assert.equal(CHEM_CH2_REVISION_DATA.topics.length, 6);
  const usedTools = new Set<string>();
  CHEM_CH2_REVISION_DATA.topics.forEach((topic, idx) => {
    assert.equal(
      topic.modules.length,
      expectedCounts[idx],
      `Topic ${topic.number} module count mismatch`
    );
    topic.modules.forEach((m) => {
      if (m.interactiveTool) usedTools.add(m.interactiveTool);
    });
  });
  const totalModules = CHEM_CH2_REVISION_DATA.topics.reduce((s, t) => s + t.modules.length, 0);
  assert.equal(totalModules, 50);
  assert.equal(usedTools.size, 18, 'Expected all 18 interactive tools referenced across Chapter 2 topics');
});

test('All diagram keys, tool keys, stable IDs, and KaTeX/mhchem formulas validate strictly across Chapter 2', () => {
  const seenModuleIds = new Set<string>();
  const seenTrapIds = new Set<string>();

  for (const topic of CHEM_CH2_REVISION_DATA.topics) {
    scanFormattedProse(topic.overviewSummary, `Topic ${topic.number} overview`);
    topic.masterSummary.forEach((s, i) => scanFormattedProse(s, `T${topic.number} summary[${i}]`));
    topic.revisionChecklist.forEach((s, i) => scanFormattedProse(s, `T${topic.number} checklist[${i}]`));

    for (const mod of topic.modules) {
      assert.ok(mod.id && !seenModuleIds.has(mod.id), `Duplicate or missing module ID: ${mod.id}`);
      seenModuleIds.add(mod.id);
      scanFormattedProse(mod.conceptSnapshot, `${mod.id} snapshot`);

      mod.definitions?.forEach((d, i) => scanFormattedProse(d.definition, `${mod.id} def[${i}]`));
      mod.keyPoints?.forEach((k) => scanFormattedProse(k.text, `${mod.id} kp[${k.id}]`));
      mod.formulas?.forEach((f) => assertLatexValid(f.latex, `${mod.id} formula ${f.id}`));
      mod.chemicalEquations?.forEach((eq) => assertLatexValid(eq.ce, `${mod.id} eq ${eq.id}`));
      mod.derivations?.forEach((der) => {
        der.steps.forEach((st, i) => assertLatexValid(st, `${mod.id} deriv ${der.id}[${i}]`));
        assertLatexValid(der.conclusionLatex, `${mod.id} deriv conclusion ${der.id}`);
      });
      mod.diagrams?.forEach((dk) => {
        assert.ok(DIAGRAM_KEYS.has(dk), `Unknown diagram key ${dk} in ${mod.id}`);
      });
      if (mod.interactiveTool) {
        assert.ok(TOOL_KEYS.has(mod.interactiveTool), `Unknown tool key ${mod.interactiveTool} in ${mod.id}`);
      }
      mod.workedExamples?.forEach((ex) => {
        scanFormattedProse(ex.prompt, `${mod.id} ex ${ex.id} prompt`);
        ex.steps.forEach((st, i) => assertLatexValid(st, `${mod.id} ex ${ex.id}[${i}]`));
        assertLatexValid(ex.finalAnswerLatex, `${mod.id} ex ${ex.id} answer`);
      });
      mod.shortcuts?.forEach((sc) => {
        scanFormattedProse(sc.technique, `${mod.id} shortcut ${sc.id}`);
        if (sc.latex) assertLatexValid(sc.latex, `${mod.id} shortcut ${sc.id}`);
      });
      mod.traps?.forEach((tr) => {
        assert.ok(!seenTrapIds.has(tr.id), `Duplicate trap ID ${tr.id}`);
        seenTrapIds.add(tr.id);
        scanFormattedProse(tr.correction, `${mod.id} trap ${tr.id}`);
        if (tr.latex) assertLatexValid(tr.latex, `${mod.id} trap ${tr.id} latex`);
      });
      mod.rapidSummary?.forEach((rs, i) => scanFormattedProse(rs, `${mod.id} rapid[${i}]`));
    }
  }

  const m = CHEM_CH2_REVISION_DATA.masterRevision;
  assert.ok(m.majorTraps.length >= 40, `Expected >= 40 master traps, got ${m.majorTraps.length}`);
  assert.ok(m.atomicMassTable.length === 13, `Expected 13 physical constants, got ${m.atomicMassTable.length}`);
  m.formulaVault.forEach((fv) => assertLatexValid(fv.latex, `FormulaVault ${fv.id}`));
  m.stoichiometryDecisionTree.forEach((dn) => {
    if (dn.formulaLatex) assertLatexValid(dn.formulaLatex, `DecisionTree ${dn.id}`);
  });
  m.activeRecallPrompts.forEach((rp) => {
    if (rp.answerLatex) assertLatexValid(rp.answerLatex, `Recall ${rp.id}`);
  });
});

test('Chapter 2 diagrams and lazy interactive labs follow responsive mobile SVG and performance rules', () => {
  const diagSrc = fs.readFileSync(path.join(CH2_DIR, 'diagrams/Chapter2Diagrams.tsx'), 'utf8');
  const svgTags = diagSrc.match(/<svg[^>]*>/g) || [];
  assert.ok(svgTags.length >= 12, 'Expected responsive SVG elements in Chapter2Diagrams.tsx');
  for (const tag of svgTags) {
    assert.ok(tag.includes('viewBox='), `SVG missing responsive viewBox: ${tag}`);
    assert.ok(tag.includes('w-full'), `SVG missing w-full class: ${tag}`);
    assert.equal(/\swidth="\d+/.test(tag), false, `Fixed pixel width found on diagram SVG: ${tag}`);
  }

  const indexSrc = fs.readFileSync(path.join(CH2_DIR, 'visuals/index.tsx'), 'utf8');
  assert.ok(indexSrc.includes('React.lazy('), 'Chapter 2 interactive tools must use React.lazy');

  const lab3Src = fs.readFileSync(path.join(CH2_DIR, 'visuals/Topic3Labs.tsx'), 'utf8');
  assert.ok(lab3Src.includes('IntersectionObserver'), 'EmWaveExplorer should pause animation when off-screen');
  assert.ok(lab3Src.includes('order-1 lg:order-2'), 'Labs should stack graph/visuals above controls on mobile');
});
