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
const { renderChapter8Diagram } = await import('../revision-notes/chapter-08/diagrams/Chapter8Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-08/visuals/Topic1To3Labs');
const Topic4And5Labs = await import('../revision-notes/chapter-08/visuals/Topic4And5Labs');
const Topic6And7Labs = await import('../revision-notes/chapter-08/visuals/Topic6And7Labs');

test('Chapter 8 NotesTab (UniversalChemRevisionEngine + CHEM_CH8_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 8 NotesTab');
  assert.ok(html.includes('Equilibrium'), 'Expected Chapter 8 title');
  assert.ok(html.includes('Physical &amp; Dynamic Chemical Equilibrium'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 8 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'physical-phase-equilibrium',
    'dynamic-rate-conc-profiles',
    'kc-kp-heterogeneous-units',
    'q-vs-k-gibbs-basin',
    'le-chatelier-inert-matrix',
    'water-kw-acid-base-theories',
    'ostwald-dilution-ultra-acid',
    'salt-hydrolysis-four-classes',
    'buffer-titration-capacity',
    'ksp-common-ion-precip-map',
  ];
  assert.equal(keys.length, 10);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter8Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 10 Chapter 8 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['PhysicalVapourHenryLab', Topic1To3Labs.PhysicalVapourHenryLab],
    ['DynamicKcKpAlgebraLab', Topic1To3Labs.DynamicKcKpAlgebraLab],
    ['IceGibbsLeChatelierLab', Topic1To3Labs.IceGibbsLeChatelierLab],
    ['WaterKwAcidBaseExplorer', Topic4And5Labs.WaterKwAcidBaseExplorer],
    ['WeakUltraDilutePHLab', Topic4And5Labs.WeakUltraDilutePHLab],
    ['SaltHydrolysisStudio', Topic4And5Labs.SaltHydrolysisStudio],
    ['BufferHendersonCapacityLab', Topic6And7Labs.BufferHendersonCapacityLab],
    ['TitrationCurveIndicatorLab', Topic6And7Labs.TitrationCurveIndicatorLab],
    ['KspCommonIonLab', Topic6And7Labs.KspCommonIonLab],
    ['PrecipitationQspSelectiveLab', Topic6And7Labs.PrecipitationQspSelectiveLab],
  ];

  assert.equal(components.length, 10);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
