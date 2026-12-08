import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { CHEM_CH1_REVISION_DATA } from '../revision-notes/chapter-01';

const DIAGRAM_KEYS = new Set([
  'states-particle-arrangement',
  'diffusion-dye-and-gas',
  'piston-gas-compression',
  'phase-transitions-diagram',
  'separation-techniques-grid',
  'nuclear-notation-isotopes',
  'molecular-vs-ionic-lattice',
  'atomicity-gallery',
  'law-conservation-proportions',
  'carbon12-amu-scale',
  'universal-mole-triangle',
  'empirical-algorithm-flowchart',
  'coeff-vs-subscript-stoich',
]);

const TOOL_KEYS = new Set([
  'particle-diffusion-simulator',
  'states-of-matter-explorer',
  'matter-classification-tree',
  'atomic-identity-explorer',
  'conservation-mass-simulator',
  'gas-volume-explorer',
  'isotopic-abundance-calculator',
  'formula-mass-calculator',
  'mole-conversion-calculator',
  'ideal-gas-volume-calculator',
  'elemental-composition-analyzer',
  'empirical-formula-solver',
  'chemical-equation-balancer',
  'limiting-reagent-simulator',
  'reaction-extent-calculator',
  'stoichiometry-calculator',
  'solution-stoichiometry-calculator',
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
  // Catch any accidentally unescaped ce{ without leading \
  assert.equal(
    /(^|[^\\])ce\{/.test(text),
    false,
    `Missing backslash before ce{ in ${context}: ${text}`
  );
  // Validate every $...$ and $$...$$ block inside text
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$' && text[i + 1] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      const end = text.indexOf('$$', i + 2);
      assert.ok(end !== -1, `Unclosed $$ in ${context}`);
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

test('Chemistry Chapter 1 matches 9-topic and 71-module specification', () => {
  const expectedCounts = [5, 6, 7, 6, 11, 6, 8, 7, 15];
  assert.equal(CHEM_CH1_REVISION_DATA.topics.length, 9);
  CHEM_CH1_REVISION_DATA.topics.forEach((topic, idx) => {
    assert.equal(
      topic.modules.length,
      expectedCounts[idx],
      `Topic ${topic.number} module count mismatch`
    );
  });
  const totalModules = CHEM_CH1_REVISION_DATA.topics.reduce((s, t) => s + t.modules.length, 0);
  assert.equal(totalModules, 71);
});

test('All diagram keys, tool keys, stable IDs, and KaTeX/mhchem formulas validate strictly', () => {
  const seenModuleIds = new Set<string>();
  const usedTools = new Set<string>();

  for (const topic of CHEM_CH1_REVISION_DATA.topics) {
    scanFormattedProse(topic.overviewSummary, `Topic ${topic.number} summary`);
    for (const mod of topic.modules) {
      assert.equal(seenModuleIds.has(mod.id), false, `Duplicate module id: ${mod.id}`);
      seenModuleIds.add(mod.id);
      scanFormattedProse(mod.conceptSnapshot, `Mod ${mod.code} snapshot`);

      mod.definitions?.forEach((d, i) => {
        scanFormattedProse(d.definition, `Mod ${mod.code} def ${i}`);
        if (d.symbol) assertLatexValid(d.symbol, `Mod ${mod.code} def ${i} symbol`);
        if (d.condition) scanFormattedProse(d.condition, `Mod ${mod.code} def ${i} cond`);
      });

      mod.keyPoints?.forEach((kp) => scanFormattedProse(kp.text, `Mod ${mod.code} kp ${kp.id}`));
      mod.formulas?.forEach((f) => {
        assertLatexValid(f.latex, `Mod ${mod.code} formula ${f.id}`);
        if (f.symbols) scanFormattedProse(f.symbols, `Mod ${mod.code} formula ${f.id} symbols`);
        if (f.units) scanFormattedProse(f.units, `Mod ${mod.code} formula ${f.id} units`);
        if (f.condition) scanFormattedProse(f.condition, `Mod ${mod.code} formula ${f.id} cond`);
        if (f.commonMistake) scanFormattedProse(f.commonMistake, `Mod ${mod.code} formula ${f.id} mistake`);
      });
      mod.chemicalEquations?.forEach((eq) => {
        assertLatexValid(eq.ce, `Mod ${mod.code} eq ${eq.id}`);
        if (eq.note) scanFormattedProse(eq.note, `Mod ${mod.code} eq ${eq.id} note`);
      });
      mod.workedExamples?.forEach((ex) => {
        scanFormattedProse(ex.prompt, `Mod ${mod.code} ex ${ex.id} prompt`);
        ex.steps.forEach((s, si) => scanFormattedProse(s, `Mod ${mod.code} ex ${ex.id} step ${si}`));
        assertLatexValid(ex.finalAnswerLatex, `Mod ${mod.code} ex ${ex.id} ans`);
        scanFormattedProse(ex.takeaway, `Mod ${mod.code} ex ${ex.id} takeaway`);
      });
      mod.traps?.forEach((tr) => {
        scanFormattedProse(tr.trap, `Mod ${mod.code} trap ${tr.id}`);
        scanFormattedProse(tr.correction, `Mod ${mod.code} trap ${tr.id} corr`);
      });
      mod.diagrams?.forEach((dk) => assert.ok(DIAGRAM_KEYS.has(dk), `Unknown diagram key: ${dk}`));
      if (mod.interactiveTool) {
        assert.ok(TOOL_KEYS.has(mod.interactiveTool), `Unknown tool key: ${mod.interactiveTool}`);
        usedTools.add(mod.interactiveTool);
      }
    }
  }

  // Verify all 17 interactive tools are referenced in chapter modules
  assert.equal(usedTools.size, 17, `Expected all 17 interactive tools to be wired, found ${usedTools.size}`);

  // Verify Master Revision Vault (19 formulas + 30+ traps)
  const mr = CHEM_CH1_REVISION_DATA.masterRevision;
  assert.equal(mr.formulaVault.length, 19);
  assert.ok(mr.majorTraps.length >= 30);
  mr.formulaVault.forEach((f) => assertLatexValid(f.latex, `Vault ${f.id}`));
  mr.majorTraps.forEach((t) => {
    scanFormattedProse(t.trap, `MasterTrap ${t.id}`);
    scanFormattedProse(t.correction, `MasterTrap ${t.id} corr`);
    if (t.latex) assertLatexValid(t.latex, `MasterTrap ${t.id} latex`);
  });
});
