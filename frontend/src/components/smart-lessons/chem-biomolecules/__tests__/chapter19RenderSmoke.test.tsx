import test from 'node:test';
import assert from 'node:assert/strict';
import module from 'node:module';
import React from 'react';
import { renderToString } from 'react-dom/server';

if (typeof (module as any).registerHooks === 'function') {
  (module as any).registerHooks({
    load(url: string, context: unknown, nextLoad: (u: string, c: unknown) => unknown) {
      if (url.endsWith('.css')) {
        return { format: 'module', shortCircuit: true, source: 'export default {};' };
      }
      return nextLoad(url, context);
    },
  });
} else {
  module.register(
    'data:text/javascript,export async function load(url, context, nextLoad){ if (url.endsWith(".css")) return { format: "module", shortCircuit: true, source: "export default {};" }; return nextLoad(url, context); }',
    import.meta.url
  );
}

const { NotesTab } = await import('../NotesTab');
const { renderChapter19Diagram } = await import('../revision-notes/chapter-19/diagrams/Chapter19Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-19/visuals/Topic1To3Labs');
const Topic4To6Labs = await import('../revision-notes/chapter-19/visuals/Topic4To6Labs');

test('Chapter 19 NotesTab (UniversalChemRevisionEngine + CHEM_CH19_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 19 NotesTab');
  assert.ok(html.includes('Biomolecules'), 'Expected Chapter 19 title');
  assert.ok(html.includes('Carbohydrates'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 19 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'bio-glucose-proofs-mutarotation',
    'bio-disaccharides-polysaccharides',
    'bio-amino-acid-zwitterion-pi',
    'bio-protein-levels-enzymes',
    'bio-vitamins-solubility-diseases',
    'bio-nucleic-acids-chargaff-helix',
    'bio-rna-central-dogma',
    'bio-hormones-endocrine-axes',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter19Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 19 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['SugarReducingMutaroLab', Topic1To3Labs.SugarReducingMutaroLab],
    ['AminoAcidZwitterionPiLab', Topic1To3Labs.AminoAcidZwitterionPiLab],
    ['EnzymeBiocatalysisLab', Topic1To3Labs.EnzymeBiocatalysisLab],
    ['VitaminDeficiencyMatrixLab', Topic4To6Labs.VitaminDeficiencyMatrixLab],
    ['DnaChargaffHelixLab', Topic4To6Labs.DnaChargaffHelixLab],
    ['EndocrineHormoneClassLab', Topic4To6Labs.EndocrineHormoneClassLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
