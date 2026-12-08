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
const { CHAPTER_4_DIAGRAMS, renderChapter4Diagram } = await import('../revision-notes/chapter-04/diagrams/Chapter4Diagrams');
const Topic1To3Labs = await import('../revision-notes/chapter-04/visuals/Topic1To3Labs');
const Topic4To6Labs = await import('../revision-notes/chapter-04/visuals/Topic4To6Labs');
const Topic7To9Labs = await import('../revision-notes/chapter-04/visuals/Topic7To9Labs');

test('Chapter 4 NotesTab (UniversalChemRevisionEngine + CHEM_CH4_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 4 NotesTab');
  assert.ok(html.includes('Chemical Bonding and Molecular Structure'), 'Expected Chapter 4 title');
  assert.ok(html.includes('Kössel–Lewis'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 4 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = Object.keys(CHAPTER_4_DIAGRAMS);
  assert.equal(keys.length, 10, `Expected 10 diagrams, found ${keys.length}`);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter4Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 12 Chapter 4 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['LewisResonanceExplorer', Topic1To3Labs.LewisResonanceExplorer],
    ['FormalChargeOctetChecker', Topic1To3Labs.FormalChargeOctetChecker],
    ['BornHaberFajansLab', Topic1To3Labs.BornHaberFajansLab],
    ['DipoleMorseExplorer', Topic1To3Labs.DipoleMorseExplorer],
    ['StericVsepr3DStudio', Topic4To6Labs.StericVsepr3DStudio],
    ['TbpApicalEquatorialLab', Topic4To6Labs.TbpApicalEquatorialLab],
    ['VbtOverlapChecker', Topic4To6Labs.VbtOverlapChecker],
    ['HybridisationSCharacterLab', Topic4To6Labs.HybridisationSCharacterLab],
    ['SelfIonizationHybridChecker', Topic4To6Labs.SelfIonizationHybridChecker],
    ['MoDiagramBuilder', Topic7To9Labs.MoDiagramBuilder],
    ['O2SeriesBondComparator', Topic7To9Labs.O2SeriesBondComparator],
    ['HydrogenBondBoilingLab', Topic7To9Labs.HydrogenBondBoilingLab],
  ];

  assert.equal(components.length, 12);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
