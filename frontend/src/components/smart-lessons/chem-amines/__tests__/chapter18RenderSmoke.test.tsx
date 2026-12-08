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
const { renderChapter18Diagram } = await import('../revision-notes/chapter-18/diagrams/Chapter18Diagrams');
const Topic1To5Labs = await import('../revision-notes/chapter-18/visuals/Topic1To5Labs');
const Topic6To10Labs = await import('../revision-notes/chapter-18/visuals/Topic6To10Labs');

test('Chapter 18 NotesTab (UniversalChemRevisionEngine + CHEM_CH18_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 18 NotesTab');
  assert.ok(html.includes('Organic Compounds Containing Nitrogen'), 'Expected Chapter 18 title');
  assert.ok(html.includes('Structure of Amines'), 'Expected Topic 1 title');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output');
});

test('All 8 Chapter 18 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = [
    'amn-structure-classification',
    'amn-gabriel-vs-hoffmann-preps',
    'amn-basicity-solvation-bp',
    'amn-carbylamine-hinsberg-hno2',
    'amn-aniline-eas-traps',
    'amn-diazonium-prep-reactions',
    'amn-azo-coupling-ph',
    'amn-diazonium-aromatic-routes',
  ];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter18Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 6 Chapter 18 interactive lab components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['AminePrepStrategyLab', Topic1To5Labs.AminePrepStrategyLab],
    ['AmineBasicityPkbLab', Topic1To5Labs.AmineBasicityPkbLab],
    ['AmineHinsbergDiagnosticLab', Topic6To10Labs.AmineHinsbergDiagnosticLab],
    ['AnilineEasControllerLab', Topic6To10Labs.AnilineEasControllerLab],
    ['DiazoniumConverterWheelLab', Topic6To10Labs.DiazoniumConverterWheelLab],
    ['AromaticRetrosynthesisBuilderLab', Topic6To10Labs.AromaticRetrosynthesisBuilderLab],
  ];

  assert.equal(components.length, 6);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});
