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
const { renderChapter11Diagram } = await import('../revision-notes/chapter-11/diagrams/Chapter11Diagrams');
const Topic1To4Labs = await import('../revision-notes/chapter-11/visuals/Topic1To4Labs');
const Topic5To8Labs = await import('../revision-notes/chapter-11/visuals/Topic5To8Labs');

test('Chapter 11 NotesTab (UniversalChemRevisionEngine + CHEM_CH11_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 11 NotesTab');
  assert.ok(html.includes('Electrochemistry'), 'Expected Chapter 11 title');
  assert.ok(html.includes('Electrochemical Cells'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 11 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'echem-daniell-opposition-regimes',
    'galvanic-daniell-salt-bridge',
    'she-electrochemical-series-ladder',
    'nernst-gibbs-k-triangle',
    'conductance-wheatstone-dilution-curves',
    'debye-huckel-vs-ostwald-curves',
    'electrolysis-discharge-faraday-flow',
    'batteries-primary-secondary-map',
    'h2-o2-fuel-cell-schematic',
    'iron-corrosion-sacrificial-anode',
  ];
  assert.equal(keys.length, 10);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter11Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 8 Chapter 11 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['GalvanicCellStudioLab', Topic1To4Labs.GalvanicCellStudioLab],
    ['NernstConcentrationCellLab', Topic1To4Labs.NernstConcentrationCellLab],
    ['ConductanceKappaConverterLab', Topic1To4Labs.ConductanceKappaConverterLab],
    ['KohlrauschWeakKspLab', Topic1To4Labs.KohlrauschWeakKspLab],
    ['ElectrolysisProductPredictorLab', Topic5To8Labs.ElectrolysisProductPredictorLab],
    ['FaradayElectrolysisLab', Topic5To8Labs.FaradayElectrolysisLab],
    ['BatteryFuelCellExplorerLab', Topic5To8Labs.BatteryFuelCellExplorerLab],
    ['IronCorrosionNernstLab', Topic5To8Labs.IronCorrosionNernstLab],
  ];

  assert.equal(components.length, 8);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
