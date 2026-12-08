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
const { CHAPTER_3_DIAGRAMS, renderChapter3Diagram } = await import('../revision-notes/chapter-03/diagrams/Chapter3Diagrams');
const Topic1And2Labs = await import('../revision-notes/chapter-03/visuals/Topic1And2Labs');
const Topic3And4Labs = await import('../revision-notes/chapter-03/visuals/Topic3And4Labs');
const Topic5Labs = await import('../revision-notes/chapter-03/visuals/Topic5Labs');

test('Chapter 3 NotesTab (UniversalChemRevisionEngine + CHEM_CH3_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 3 NotesTab');
  assert.ok(html.includes('Classification of Elements and Periodicity in Properties'), 'Expected Chapter 3 title');
  assert.ok(html.includes('Genesis of Periodic Classification'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 10 Chapter 3 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = Object.keys(CHAPTER_3_DIAGRAMS);
  assert.equal(keys.length, 10, `Expected 10 diagrams, found ${keys.length}`);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter3Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 12 Chapter 3 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['TriadMendeleevTester', Topic1And2Labs.TriadMendeleevTester],
    ['MoseleyLawExplorer', Topic1And2Labs.MoseleyLawExplorer],
    ['IupacSuperheavyNamer', Topic1And2Labs.IupacSuperheavyNamer],
    ['ConfigToPositionLab', Topic3And4Labs.ConfigToPositionLab],
    ['SpdfBlockExplorer', Topic3And4Labs.SpdfBlockExplorer],
    ['Interactive118TableProbe', Topic3And4Labs.Interactive118TableProbe],
    ['SlaterZeffCalculator', Topic5Labs.SlaterZeffCalculator],
    ['AtomicIsoelectronicRadiiLab', Topic5Labs.AtomicIsoelectronicRadiiLab],
    ['IonizationEnthalpyPlotter', Topic5Labs.IonizationEnthalpyPlotter],
    ['EgHSignAndEnLab', Topic5Labs.EgHSignAndEnLab],
    ['InertPairValencyChecker', Topic5Labs.InertPairValencyChecker],
    ['OxideCharacterClassifier', Topic5Labs.OxideCharacterClassifier],
  ];

  assert.equal(components.length, 12);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
