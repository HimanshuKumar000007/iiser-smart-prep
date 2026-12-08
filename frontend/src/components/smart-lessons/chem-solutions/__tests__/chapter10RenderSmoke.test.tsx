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
const { renderChapter10Diagram } = await import('../revision-notes/chapter-10/diagrams/Chapter10Diagrams');
const Topic1To4Labs = await import('../revision-notes/chapter-10/visuals/Topic1To4Labs');
const Topic5To7Labs = await import('../revision-notes/chapter-10/visuals/Topic5To7Labs');

test('Chapter 10 NotesTab (UniversalChemRevisionEngine + CHEM_CH10_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 10 NotesTab');
  assert.ok(html.includes('Solutions'), 'Expected Chapter 10 title');
  assert.ok(html.includes('Types of Solutions'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 9 Chapter 10 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'solutions-9types-thermo-map',
    'concentration-conversion-wheel',
    'henrys-law-solubility-map',
    'raoult-ideal-vle-curves',
    'vapour-enrichment-bubble-dew',
    'ideal-pos-neg-azeotrope-curves',
    'colligative-phase-shift-map',
    'osmosis-reverse-osmosis-cell',
    'vant-hoff-dissociation-association',
  ];
  assert.equal(keys.length, 9);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter10Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 7 Chapter 10 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['ConcentrationConverterLab', Topic1To4Labs.ConcentrationConverterLab],
    ['HenrysLawSolubilityLab', Topic1To4Labs.HenrysLawSolubilityLab],
    ['RaoultVleStudioLab', Topic1To4Labs.RaoultVleStudioLab],
    ['AzeotropeMargulesLab', Topic5To7Labs.AzeotropeMargulesLab],
    ['ColligativeMolarMassLab', Topic5To7Labs.ColligativeMolarMassLab],
    ['OsmoticReverseOsmosisLab', Topic5To7Labs.OsmoticReverseOsmosisLab],
    ['VantHoffAbnormalLab', Topic5To7Labs.VantHoffAbnormalLab],
  ];

  assert.equal(components.length, 7);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
