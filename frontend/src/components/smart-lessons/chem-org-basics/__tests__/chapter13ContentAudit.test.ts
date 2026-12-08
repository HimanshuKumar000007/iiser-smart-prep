import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { CHEM_CH13_REVISION_DATA } from '../revision-notes/chapter-13';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CH13_DIR = path.resolve(__dirname, '../revision-notes/chapter-13');

const DIAGRAM_KEYS = new Set([
  'org-hybridisation-orbitals-shapes',
  'org-structural-wedge-projections',
  'org-classification-taxonomy',
  'org-iupac-priority-locants',
  'org-isomerism-tautomerism-cip',
  'org-fission-intermediates-stability',
  'org-electronic-effects-hyperconj',
  'org-purification-distillation-tlc',
  'org-lassaigne-qualitative-flow',
  'org-quantitative-analysis-pipeline',
]);

const TOOL_KEYS = new Set([
  'hybridisation-sigma-pi-lab',
  'ihd-structure-calculator-lab',
  'iupac-polyfunctional-builder-lab',
  'isomerism-cip-classifier-lab',
  'electronic-hyperconjugation-lab',
  'purification-tlc-rf-lab',
  'lassaigne-qualitative-lab',
  'elemental-quantitative-lab',
]);

function assertLatexValid(expr: string, context: string) {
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

test('Chemistry Chapter 13 matches 10-topic, 41-module allocation + 10 diagrams + 8 tools', () => {
  const expectedCounts = [4, 3, 3, 5, 5, 4, 5, 5, 3, 4];
  assert.equal(CHEM_CH13_REVISION_DATA.topics.length, 10);
  const usedTools = new Set<string>();
  const usedDiagrams = new Set<string>();

  CHEM_CH13_REVISION_DATA.topics.forEach((topic, idx) => {
    assert.equal(
      topic.modules.length,
      expectedCounts[idx],
      `Topic ${topic.number} module count mismatch`
    );
    topic.modules.forEach((m) => {
      if (m.interactiveTool) {
        assert.ok(TOOL_KEYS.has(m.interactiveTool), `Unknown tool key ${m.interactiveTool}`);
        usedTools.add(m.interactiveTool);
      }
      (m.diagrams || []).forEach((d) => {
        assert.ok(DIAGRAM_KEYS.has(d), `Unknown diagram key ${d}`);
        usedDiagrams.add(d);
      });
    });
  });

  const mr = CHEM_CH13_REVISION_DATA.masterRevision;
  if (mr.moleMapDiagramKey) {
    assert.ok(DIAGRAM_KEYS.has(mr.moleMapDiagramKey));
    usedDiagrams.add(mr.moleMapDiagramKey);
  }
  if (mr.empiricalFlowDiagramKey) {
    assert.ok(DIAGRAM_KEYS.has(mr.empiricalFlowDiagramKey));
    usedDiagrams.add(mr.empiricalFlowDiagramKey);
  }

  assert.equal(usedDiagrams.size, DIAGRAM_KEYS.size, 'All 10 Chapter 13 diagrams must be referenced');
  assert.equal(usedTools.size, TOOL_KEYS.size, 'All 8 interactive Chapter 13 tools must be wired in modules');
});

test('All stable IDs, KaTeX delimiters, and mhchem strings validate strictly across Chapter 13', () => {
  const seenModuleIds = new Set<string>();

  CHEM_CH13_REVISION_DATA.topics.forEach((topic) => {
    topic.modules.forEach((m) => {
      assert.equal(seenModuleIds.has(m.id), false, `Duplicate module ID ${m.id}`);
      seenModuleIds.add(m.id);

      assert.ok(m.conceptSnapshot && m.conceptSnapshot.trim().length > 0, `${m.id} missing conceptSnapshot`);
      scanFormattedProse(m.conceptSnapshot, `${m.id}.conceptSnapshot`);
      m.definitions?.forEach((d) => scanFormattedProse(d.definition, `${m.id}.def.${d.term}`));
      m.keyPoints?.forEach((kp) => scanFormattedProse(kp.text, `${m.id}.kp.${kp.id}`));
      m.chemicalEquations?.forEach((eq) => {
        assertLatexValid(`\\ce{${eq.ce}}`, `${m.id}.eq.${eq.id}`);
        if (eq.note) scanFormattedProse(eq.note, `${m.id}.eqnote.${eq.id}`);
      });
      m.formulas?.forEach((f) => {
        assertLatexValid(f.latex, `${m.id}.formula.${f.id}`);
        if (f.symbols) scanFormattedProse(f.symbols, `${m.id}.symbols.${f.id}`);
        if (f.units) scanFormattedProse(f.units, `${m.id}.units.${f.id}`);
        if (f.condition) scanFormattedProse(f.condition, `${m.id}.cond.${f.id}`);
        if (f.commonMistake) scanFormattedProse(f.commonMistake, `${m.id}.mistake.${f.id}`);
      });
      m.derivations?.forEach((d) => {
        d.steps.forEach((s, si) => scanFormattedProse(s, `${m.id}.deriv.${d.id}.${si}`));
        assertLatexValid(d.conclusionLatex, `${m.id}.deriv.${d.id}.conclusion`);
      });
      m.workedExamples?.forEach((ex) => {
        scanFormattedProse(ex.prompt, `${m.id}.ex.${ex.id}.prompt`);
        ex.steps.forEach((s, si) => scanFormattedProse(s, `${m.id}.ex.${ex.id}.step.${si}`));
        assertLatexValid(ex.finalAnswerLatex, `${m.id}.ex.${ex.id}.ans`);
        scanFormattedProse(ex.takeaway, `${m.id}.ex.${ex.id}.takeaway`);
      });
      m.shortcuts?.forEach((sc) => {
        scanFormattedProse(sc.technique, `${m.id}.sc.${sc.id}`);
        if (sc.latex) assertLatexValid(sc.latex, `${m.id}.sc.${sc.id}.latex`);
      });
      m.traps?.forEach((tr) => {
        scanFormattedProse(tr.trap, `${m.id}.trap.${tr.id}`);
        scanFormattedProse(tr.correction, `${m.id}.trap.${tr.id}.corr`);
        if (tr.latex) assertLatexValid(tr.latex, `${m.id}.trap.${tr.id}.latex`);
      });
      m.tables?.forEach((tb, ti) => {
        tb.rows.forEach((r, ri) =>
          r.cells.forEach((c, ci) => {
            scanFormattedProse(c, `${m.id}.table.${ti}.r${ri}.c${ci}`);
          })
        );
      });
    });
  });

  const mr = CHEM_CH13_REVISION_DATA.masterRevision;
  assert.ok(mr.majorTraps.length >= 25, 'Master revision must hold at least 25 traps');
  assert.ok(mr.activeRecallPrompts.length >= 25, 'Expected at least 25 Active Recall drills');
  mr.formulaVault.forEach((fv) => {
    assertLatexValid(fv.latex, `fv.${fv.id}`);
    scanFormattedProse(fv.symbols, `fv.${fv.id}.sym`);
    scanFormattedProse(fv.units, `fv.${fv.id}.units`);
    scanFormattedProse(fv.condition, `fv.${fv.id}.cond`);
  });
  mr.stoichiometryDecisionTree.forEach((dt) => {
    if (dt.formulaLatex) assertLatexValid(dt.formulaLatex, `dt.${dt.id}`);
    scanFormattedProse(dt.actionSummary, `dt.${dt.id}.action`);
    if (dt.example) scanFormattedProse(dt.example, `dt.${dt.id}.ex`);
  });
  mr.majorTraps.forEach((mt) => {
    scanFormattedProse(mt.trap, `mt.${mt.id}`);
    scanFormattedProse(mt.correction, `mt.${mt.id}.corr`);
  });
  mr.activeRecallPrompts.forEach((ar) => {
    if (ar.answerLatex) assertLatexValid(ar.answerLatex, `ar.${ar.id}`);
    scanFormattedProse(ar.prompt, `ar.${ar.id}.prompt`);
    scanFormattedProse(ar.answer, `ar.${ar.id}.ans`);
  });
});

test('Chapter 13 SVG diagrams and lazy interactive labs enforce mobile viewBoxes & React.lazy', () => {
  const diagramSrc = fs.readFileSync(path.join(CH13_DIR, 'diagrams', 'Chapter13Diagrams.tsx'), 'utf8');
  assert.equal(/<svg[^>]*\bwidth=["']?[0-9]+(?:px)?["']?/i.test(diagramSrc), false, 'Root <svg> elements must avoid fixed pixel width attributes');
  assert.ok(diagramSrc.includes('viewBox='), 'Diagrams must define responsive viewBox');

  const visualsIdx = fs.readFileSync(path.join(CH13_DIR, 'visuals', 'index.tsx'), 'utf8');
  assert.ok(visualsIdx.includes('React.lazy'), 'Chapter 13 visuals index must use React.lazy code splitting');
});
