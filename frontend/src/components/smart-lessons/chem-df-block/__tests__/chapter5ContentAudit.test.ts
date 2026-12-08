import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { CHEM_CH5_REVISION_DATA } from '../revision-notes/chapter-05';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CH5_DIR = path.resolve(__dirname, '../revision-notes/chapter-05');

const DIAGRAM_KEYS = new Set([
  'transition-block-map',
  'electronic-anomaly-diagram',
  'radii-lanthanoid-twin-plot',
  'melting-atomization-curve',
  'oxidation-state-pyramid',
  'magnetism-colour-lmct',
  'chromate-dichromate-eq',
  'kmno4-redox-pathways',
  'lanthanoid-contraction-curve',
  'actinoid-vs-lanthanoid-catalysis',
]);

const TOOL_KEYS = new Set([
  'd-block-classifier-lab',
  'd-ion-config-lab',
  'physical-electrode-trend-lab',
  'spin-magnetism-colour-lab',
  'chromate-ph-3d-studio',
  'kmno4-equivalent-redox-lab',
  'lanthanoid-contraction-lab',
  'actinoid-comparator-lab',
  'applications-catalyst-lab',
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

test('Chemistry Chapter 5 matches 7-topic, 35-module allocation + 10 diagrams + 9 tools', () => {
  const expectedCounts = [4, 5, 9, 5, 4, 4, 4];
  assert.equal(CHEM_CH5_REVISION_DATA.topics.length, 7);
  const usedTools = new Set<string>();
  const usedDiagrams = new Set<string>();

  CHEM_CH5_REVISION_DATA.topics.forEach((topic, idx) => {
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

  assert.equal(usedDiagrams.size, DIAGRAM_KEYS.size, 'All 10 Chapter 5 diagrams must be referenced in modules');
  assert.equal(usedTools.size, TOOL_KEYS.size, 'All 9 interactive Chapter 5 tools must be wired in modules');
});

test('All stable IDs, KaTeX delimiters, and mhchem strings validate strictly across Chapter 5', () => {
  const seenModuleIds = new Set<string>();

  CHEM_CH5_REVISION_DATA.topics.forEach((topic) => {
    topic.modules.forEach((m) => {
      assert.equal(seenModuleIds.has(m.id), false, `Duplicate module ID ${m.id}`);
      seenModuleIds.add(m.id);

      scanFormattedProse(m.conceptSnapshot, `${m.id}.conceptSnapshot`);
      m.definitions?.forEach((d) => scanFormattedProse(d.definition, `${m.id}.def.${d.term}`));
      m.keyPoints?.forEach((kp) => scanFormattedProse(kp.text, `${m.id}.kp.${kp.id}`));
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

  const mr = CHEM_CH5_REVISION_DATA.masterRevision;
  assert.ok(mr.majorTraps.length >= 35, 'Master revision must hold at least 35 traps');
  assert.ok(mr.activeRecallPrompts.length >= 20, 'Expected at least 20 Active Recall drills');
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
  });
});

test('Chapter 5 SVG diagrams and lazy interactive labs enforce mobile viewBoxes & React.lazy', () => {
  const diagramSrc = fs.readFileSync(path.join(CH5_DIR, 'diagrams', 'Chapter5Diagrams.tsx'), 'utf8');
  assert.equal(/<svg[^>]*\bwidth=["']?[0-9]+(?:px)?["']?/i.test(diagramSrc), false, 'Root <svg> elements must avoid fixed pixel width attributes');
  assert.ok(diagramSrc.includes('viewBox='), 'Diagrams must define responsive viewBox');

  const visualsIdx = fs.readFileSync(path.join(CH5_DIR, 'visuals', 'index.tsx'), 'utf8');
  assert.ok(visualsIdx.includes('React.lazy'), 'Chapter 5 visuals index must use React.lazy code splitting');
});
