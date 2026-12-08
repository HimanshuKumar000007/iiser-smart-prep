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
const { renderChapter5Diagram } = await import('../revision-notes/chapter-05/diagrams/Chapter5Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-05/visuals/Topic1To3Labs');
const Topic4Labs = await import('../revision-notes/chapter-05/visuals/Topic4Labs');
const Topic5To7Labs = await import('../revision-notes/chapter-05/visuals/Topic5To7Labs');

test('Chapter 5 NotesTab (UniversalChemRevisionEngine + CHEM_CH5_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 5 NotesTab');
  assert.ok(html.includes('The d- &amp; f-Block Elements'), 'Expected Chapter 5 title');
  assert.ok(html.includes('Position in the Periodic Table'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 5 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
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
  ];
  assert.equal(keys.length, 10);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter5Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 9 Chapter 5 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['DBlockClassifierLab', Topic1To3Labs.DBlockClassifierLab],
    ['DIonConfigLab', Topic1To3Labs.DIonConfigLab],
    ['PhysicalElectrodeTrendLab', Topic1To3Labs.PhysicalElectrodeTrendLab],
    ['SpinMagnetismColourLab', Topic1To3Labs.SpinMagnetismColourLab],
    ['ChromatePh3DStudio', Topic4Labs.ChromatePh3DStudio],
    ['KMnO4EquivalentRedoxLab', Topic4Labs.KMnO4EquivalentRedoxLab],
    ['LanthanoidContractionLab', Topic5To7Labs.LanthanoidContractionLab],
    ['ActinoidComparatorLab', Topic5To7Labs.ActinoidComparatorLab],
    ['ApplicationsCatalystLab', Topic5To7Labs.ApplicationsCatalystLab],
  ];

  assert.equal(components.length, 9);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
