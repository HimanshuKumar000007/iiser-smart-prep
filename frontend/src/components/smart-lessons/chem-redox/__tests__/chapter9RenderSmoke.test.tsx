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
const { renderChapter9Diagram } = await import('../revision-notes/chapter-09/diagrams/Chapter9Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-09/visuals/Topic1To3Labs');
const Topic4And5Labs = await import('../revision-notes/chapter-09/visuals/Topic4And5Labs');

test('Chapter 9 NotesTab (UniversalChemRevisionEngine + CHEM_CH9_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 9 NotesTab');
  assert.ok(html.includes('Redox Reactions'), 'Expected Chapter 9 title');
  assert.ok(html.includes('Classical Idea of Redox Reactions'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 9 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'classical-redox-compass',
    'electron-transfer-oilrig',
    'oxidation-number-priority-ladder',
    'structural-peroxide-exceptions',
    'redox-types-disproportionation',
    'balancing-half-reaction-flow',
    'redox-nfactor-titration-map',
    'daniell-cell-electrode-map',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter9Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 9 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['ClassicalElectronAgentLab', Topic1To3Labs.ClassicalElectronAgentLab],
    ['OxidationNumberSolverLab', Topic1To3Labs.OxidationNumberSolverLab],
    ['DisproportionationClassifierLab', Topic1To3Labs.DisproportionationClassifierLab],
    ['IonElectronBalancerLab', Topic4And5Labs.IonElectronBalancerLab],
    ['RedoxTitrationNfactorLab', Topic4And5Labs.RedoxTitrationNfactorLab],
    ['DaniellElectrodeEmfLab', Topic4And5Labs.DaniellElectrodeEmfLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
