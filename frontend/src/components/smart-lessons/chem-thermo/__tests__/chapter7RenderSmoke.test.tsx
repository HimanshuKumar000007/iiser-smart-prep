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
const { renderChapter7Diagram } = await import('../revision-notes/chapter-07/diagrams/Chapter7Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-07/visuals/Topic1To3Labs');
const Topic4And5Labs = await import('../revision-notes/chapter-07/visuals/Topic4And5Labs');
const Topic6And7Labs = await import('../revision-notes/chapter-07/visuals/Topic6And7Labs');

test('Chapter 7 NotesTab (UniversalChemRevisionEngine + CHEM_CH7_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 7 NotesTab');
  assert.ok(html.includes('Chemical Thermodynamics'), 'Expected Chapter 7 title');
  assert.ok(html.includes('Thermodynamic Terms'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 7 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'system-types-and-properties',
    'pv-work-isothermal-adiabatic',
    'bomb-vs-cup-calorimeters',
    'enthalpy-reaction-profile',
    'hess-law-cycle',
    'bond-enthalpy-neutralization',
    'phase-entropy-third-law',
    'universe-entropy-spontaneity',
    'gibbs-four-quadrant-map',
    'gibbs-equilibrium-well',
  ];
  assert.equal(keys.length, 10);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter7Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 10 Chapter 7 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['ThermoPropertyClassifierLab', Topic1To3Labs.ThermoPropertyClassifierLab],
    ['PvWorkIupacLab', Topic1To3Labs.PvWorkIupacLab],
    ['DeltaHUCalorimeterLab', Topic1To3Labs.DeltaHUCalorimeterLab],
    ['KirchhoffTempLab', Topic4And5Labs.KirchhoffTempLab],
    ['HessCycleCombinerLab', Topic4And5Labs.HessCycleCombinerLab],
    ['BondBornhaberNeutLab', Topic4And5Labs.BondBornhaberNeutLab],
    ['EntropySecondLawLab', Topic6And7Labs.EntropySecondLawLab],
    ['MicrostateBoltzmannLab', Topic6And7Labs.MicrostateBoltzmannLab],
    ['Gibbs4QuadrantStudio', Topic6And7Labs.Gibbs4QuadrantStudio],
    ['EquilibriumFreeEnergyLab', Topic6And7Labs.EquilibriumFreeEnergyLab],
  ];

  assert.equal(components.length, 10);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
