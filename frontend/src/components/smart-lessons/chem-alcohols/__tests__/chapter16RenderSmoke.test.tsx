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
const { renderChapter16Diagram } = await import('../revision-notes/chapter-16/diagrams/Chapter16Diagrams');
const Topic1To4Labs = await import('../revision-notes/chapter-16/visuals/Topic1To4Labs');
const Topic5To6Labs = await import('../revision-notes/chapter-16/visuals/Topic5To6Labs');

test('Chapter 16 NotesTab (UniversalChemRevisionEngine + CHEM_CH16_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 16 NotesTab');
  assert.ok(html.includes('Alcohols, Phenols and Ethers'), 'Expected Chapter 16 title');
  assert.ok(html.includes('Classification'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 16 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'alc-classification-nomenclature',
    'alc-functional-group-geometries',
    'alc-hydration-hydroboration-grignard',
    'alc-cumene-hbond-nitrophenols',
    'alc-lucas-dehydration-cu573',
    'alc-phenol-kolbe-rt-bromination',
    'alc-methanol-ethanol-industry',
    'alc-williamson-hi-anisole-eas',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter16Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 16 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['FunctionalGeometryLab', Topic1To4Labs.FunctionalGeometryLab],
    ['AcidityPkaComparatorLab', Topic1To4Labs.AcidityPkaComparatorLab],
    ['AlcoholReagentOxidiserLab', Topic1To4Labs.AlcoholReagentOxidiserLab],
    ['PhenolReactionRouterLab', Topic1To4Labs.PhenolReactionRouterLab],
    ['WilliamsonEtherValidatorLab', Topic5To6Labs.WilliamsonEtherValidatorLab],
    ['EtherHICleavageLab', Topic5To6Labs.EtherHICleavageLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
