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
const { renderChapter12Diagram } = await import('../revision-notes/chapter-12/diagrams/Chapter12Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-12/visuals/Topic1To3Labs');
const Topic4And5Labs = await import('../revision-notes/chapter-12/visuals/Topic4And5Labs');

test('Chapter 12 NotesTab (UniversalChemRevisionEngine + CHEM_CH12_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 12 NotesTab');
  assert.ok(html.includes('Chemical Kinetics'), 'Expected Chapter 12 title');
  assert.ok(html.includes('Rate of a Chemical Reaction'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 12 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'kinetics-avg-instantaneous-slope',
    'kinetics-order-vs-molecularity-rds',
    'kinetics-zero-first-second-graphs',
    'maxwell-boltzmann-temp-shift',
    'arrhenius-ln-k-linear-plot',
    'catalyst-reaction-coordinate-profile',
    'collision-steric-orientation',
    'kinetics-parallel-pseudo-summary',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter12Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 12 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['InitialRatesOrderLab', Topic1To3Labs.InitialRatesOrderLab],
    ['IntegratedFirstGasLab', Topic1To3Labs.IntegratedFirstGasLab],
    ['NthOrderHalflifeLab', Topic1To3Labs.NthOrderHalflifeLab],
    ['ArrheniusBoltzmannLab', Topic4And5Labs.ArrheniusBoltzmannLab],
    ['CatalystProfileLab', Topic4And5Labs.CatalystProfileLab],
    ['CollisionStericTheoryLab', Topic4And5Labs.CollisionStericTheoryLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
