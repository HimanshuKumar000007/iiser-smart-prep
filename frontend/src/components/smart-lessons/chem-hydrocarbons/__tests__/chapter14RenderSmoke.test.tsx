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
const { renderChapter14Diagram } = await import('../revision-notes/chapter-14/diagrams/Chapter14Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-14/visuals/Topic1To3Labs');
const Topic4To6Labs = await import('../revision-notes/chapter-14/visuals/Topic4To6Labs');

test('Chapter 14 NotesTab (UniversalChemRevisionEngine + CHEM_CH14_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 14 NotesTab');
  assert.ok(html.includes('Hydrocarbons'), 'Expected Chapter 14 title');
  assert.ok(html.includes('Classification'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 14 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'hc-classification-map',
    'hc-ethane-butane-conformers',
    'hc-alkene-prep-lindlar-birch',
    'hc-alkene-markovnikov-peroxide-ozonolysis',
    'hc-alkyne-acidity-kucherov-ring',
    'hc-aromatic-huckel-matrix',
    'hc-eas-mechanism-directing',
    'hc-pah-carcinogenicity-bioactivation',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter14Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 14 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['HalogenationSelectivityLab', Topic1To3Labs.HalogenationSelectivityLab],
    ['NewmanConformationExplorerLab', Topic1To3Labs.NewmanConformationExplorerLab],
    ['AlkeneOzonolysisMarkovnikovLab', Topic1To3Labs.AlkeneOzonolysisMarkovnikovLab],
    ['AlkyneReagentPathwayLab', Topic4To6Labs.AlkyneReagentPathwayLab],
    ['HuckelEasDirectingStudio', Topic4To6Labs.HuckelEasDirectingStudio],
    ['PahBioactivationToxicityLab', Topic4To6Labs.PahBioactivationToxicityLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
