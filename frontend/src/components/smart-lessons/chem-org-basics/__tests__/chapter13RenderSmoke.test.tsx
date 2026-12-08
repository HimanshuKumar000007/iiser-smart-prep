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
const { renderChapter13Diagram } = await import('../revision-notes/chapter-13/diagrams/Chapter13Diagrams');
const Topic1To4Labs = await import('../revision-notes/chapter-13/visuals/Topic1To4Labs');
const Topic5To7Labs = await import('../revision-notes/chapter-13/visuals/Topic5To7Labs');
const Topic8To10Labs = await import('../revision-notes/chapter-13/visuals/Topic8To10Labs');

test('Chapter 13 NotesTab (UniversalChemRevisionEngine + CHEM_CH13_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 13 NotesTab');
  assert.ok(html.includes('Organic Chemistry'), 'Expected Chapter 13 title');
  assert.ok(html.includes('Tetravalence'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 13 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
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
  ];
  assert.equal(keys.length, 10);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter13Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 8 Chapter 13 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['HybridisationSigmaPiLab', Topic1To4Labs.HybridisationSigmaPiLab],
    ['IhdStructureCalculatorLab', Topic1To4Labs.IhdStructureCalculatorLab],
    ['IupacPolyfunctionalBuilderLab', Topic1To4Labs.IupacPolyfunctionalBuilderLab],
    ['IsomerismCipClassifierLab', Topic5To7Labs.IsomerismCipClassifierLab],
    ['ElectronicHyperconjugationLab', Topic5To7Labs.ElectronicHyperconjugationLab],
    ['PurificationTlcRfLab', Topic8To10Labs.PurificationTlcRfLab],
    ['LassaigneQualitativeLab', Topic8To10Labs.LassaigneQualitativeLab],
    ['ElementalQuantitativeLab', Topic8To10Labs.ElementalQuantitativeLab],
  ];

  assert.equal(components.length, 8);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
