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
const { renderChapter6Diagram } = await import('../revision-notes/chapter-06/diagrams/Chapter6Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-06/visuals/Topic1To3Labs');
const Topic4And5Labs = await import('../revision-notes/chapter-06/visuals/Topic4And5Labs');
const Topic6And7Labs = await import('../revision-notes/chapter-06/visuals/Topic6And7Labs');

test('Chapter 6 NotesTab (UniversalChemRevisionEngine + CHEM_CH6_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 6 NotesTab');
  assert.ok(html.includes('Coordination Compounds'), 'Expected Chapter 6 title');
  assert.ok(html.includes('Werner'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 6 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'werner-primary-secondary',
    'ligand-denticity-chelate',
    'iupac-naming-blueprint',
    'structural-isomerism-map',
    'cis-trans-fac-mer',
    'optical-enantiomers-mirror',
    'vbt-inner-outer-hybrid',
    'cft-oct-tet-sqplanar',
    'carbonyl-synergic-pi',
    'applications-bio-chelate',
  ];
  assert.equal(keys.length, 10);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter6Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 10 Chapter 6 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['WernerAgclLab', Topic1To3Labs.WernerAgclLab],
    ['LigandCnSolverLab', Topic1To3Labs.LigandCnSolverLab],
    ['IupacFormulaNamerLab', Topic1To3Labs.IupacFormulaNamerLab],
    ['StructuralAmbidentateLab', Topic4And5Labs.StructuralAmbidentateLab],
    ['Stereo3DIsomerLab', Topic4And5Labs.Stereo3DIsomerLab],
    ['SpectrochemicalVbtLab', Topic4And5Labs.SpectrochemicalVbtLab],
    ['CftSplittingCfseLab', Topic4And5Labs.CftSplittingCfseLab],
    ['CarbonylSynergicLab', Topic6And7Labs.CarbonylSynergicLab],
    ['ChelateBetaStabilityLab', Topic6And7Labs.ChelateBetaStabilityLab],
    ['CoordApplicationsLab', Topic6And7Labs.CoordApplicationsLab],
  ];

  assert.equal(components.length, 10);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
