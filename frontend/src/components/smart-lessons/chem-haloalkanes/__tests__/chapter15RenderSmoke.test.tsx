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
const { renderChapter15Diagram } = await import('../revision-notes/chapter-15/diagrams/Chapter15Diagrams');
const Topic1To4Labs = await import('../revision-notes/chapter-15/visuals/Topic1To4Labs');
const Topic5To8Labs = await import('../revision-notes/chapter-15/visuals/Topic5To8Labs');

test('Chapter 15 NotesTab (UniversalChemRevisionEngine + CHEM_CH15_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 15 NotesTab');
  assert.ok(html.includes('Haloalkanes and Haloarenes'), 'Expected Chapter 15 title');
  assert.ok(html.includes('Classification'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 15 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'hx-classification-hybridisation',
    'hx-cx-bond-dipole-profile',
    'hx-haloalkane-haloarene-preps',
    'hx-para-melting-crystal',
    'hx-sn2-vs-sn1-coordinates',
    'hx-elimination-grignard-couplings',
    'hx-haloarene-snar-directing',
    'hx-polyhalogens-phosgene-ozone-ddt',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter15Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 15 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['CxBondDipoleMetricsLab', Topic1To4Labs.CxBondDipoleMetricsLab],
    ['HaloSynthesisRouterLab', Topic1To4Labs.HaloSynthesisRouterLab],
    ['Sn1Sn2AmbidentPredictorLab', Topic5To8Labs.Sn1Sn2AmbidentPredictorLab],
    ['PolarimetryEnantiomericLab', Topic5To8Labs.PolarimetryEnantiomericLab],
    ['SnArNitroActivatorLab', Topic5To8Labs.SnArNitroActivatorLab],
    ['PolyhalogenHazardsLab', Topic5To8Labs.PolyhalogenHazardsLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
