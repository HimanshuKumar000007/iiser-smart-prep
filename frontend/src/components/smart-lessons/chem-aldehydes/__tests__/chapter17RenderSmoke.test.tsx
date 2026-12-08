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
const { renderChapter17Diagram } = await import('../revision-notes/chapter-17/diagrams/Chapter17Diagrams');
const Topic1To5Labs = await import('../revision-notes/chapter-17/visuals/Topic1To5Labs');
const Topic6To10Labs = await import('../revision-notes/chapter-17/visuals/Topic6To10Labs');

test('Chapter 17 NotesTab (UniversalChemRevisionEngine + CHEM_CH17_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 17 NotesTab');
  assert.ok(html.includes('Aldehydes, Ketones and Carboxylic Acids'), 'Expected Chapter 17 title');
  assert.ok(html.includes('Carbonyl'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 17 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'co-carbonyl-structure-dipole',
    'co-named-carbonyl-preparations',
    'co-nucleophilic-addition-ph',
    'co-clemmensen-wolff-diagnostics',
    'co-aldol-vs-cannizzaro',
    'cooh-dimer-and-preparations',
    'cooh-equivalent-resonance-acidity',
    'cooh-reactions-hvz-decarboxylation',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter17Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 17 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['CarbonylPrepRouterLab', Topic1To5Labs.CarbonylPrepRouterLab],
    ['CarbonylAdductPhLab', Topic1To5Labs.CarbonylAdductPhLab],
    ['CarbonylDiagnosticsLab', Topic1To5Labs.CarbonylDiagnosticsLab],
    ['AldolCannizzaroStudio', Topic1To5Labs.AldolCannizzaroStudio],
    ['CarboxylicPkaAcidityLab', Topic6To10Labs.CarboxylicPkaAcidityLab],
    ['CarboxylicAcylHvzLab', Topic6To10Labs.CarboxylicAcylHvzLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
