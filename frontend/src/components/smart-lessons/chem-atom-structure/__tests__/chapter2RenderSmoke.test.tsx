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
const { CHAPTER_2_DIAGRAMS, renderChapter2Diagram } = await import('../revision-notes/chapter-02/diagrams/Chapter2Diagrams');
const Topic1And2Labs = await import('../revision-notes/chapter-02/visuals/Topic1And2Labs');
const Topic3Labs = await import('../revision-notes/chapter-02/visuals/Topic3Labs');
const Topic4And5Labs = await import('../revision-notes/chapter-02/visuals/Topic4And5Labs');
const Topic6Labs = await import('../revision-notes/chapter-02/visuals/Topic6Labs');
const { ORBITAL_CATALOG, generateProbabilityCloud } = await import('../orbitalMathEngine');

test('NotesTab (UniversalChemRevisionEngine + CHEM_CH2_REVISION_DATA) SSR renders cleanly', () => {
  const html = renderToString(React.createElement(NotesTab));
  assert.ok(html.length > 5000, 'Expected substantial rendered HTML for Chapter 2 NotesTab');
  assert.ok(html.includes('Structure of the Atom'), 'Expected Chapter 2 title in rendered output');
  assert.ok(html.includes('Discovery of Subatomic Particles'), 'Expected Topic 1 title in rendered output');
  assert.ok(html.includes('katex'), 'Expected rendered KaTeX output in Topic 1');
});

test('All 12 Chapter 2 SVG diagrams render valid responsive viewBox SVGs', () => {
  const keys = Object.keys(CHAPTER_2_DIAGRAMS);
  assert.equal(keys.length, 12, `Expected 12 diagrams, found ${keys.length}`);
  for (const key of keys) {
    const html = renderToString(React.createElement(React.Fragment, null, renderChapter2Diagram(key)));
    assert.ok(html.includes('<svg'), `Diagram ${key} did not render <svg>`);
    assert.ok(html.includes('viewBox='), `Diagram ${key} missing responsive viewBox`);
  }
});

test('All 18 Chapter 2 interactive simulation components render cleanly without runtime errors', () => {
  const components: Array<[string, React.ComponentType<any>]> = [
    ['CathodeRayDeflectionSimulator', Topic1And2Labs.CathodeRayDeflectionSimulator],
    ['OilDropEquilibriumSimulator', Topic1And2Labs.OilDropEquilibriumSimulator],
    ['AtomicSpeciesExplorer', Topic1And2Labs.AtomicSpeciesExplorer],
    ['RutherfordScatteringSimulator', Topic1And2Labs.RutherfordScatteringSimulator],
    ['EmWaveExplorer', Topic3Labs.EmWaveExplorer],
    ['EmSpectrumNavigator', Topic3Labs.EmSpectrumNavigator],
    ['BlackbodyRadiationGraph', Topic3Labs.BlackbodyRadiationGraph],
    ['PhotonEnergyConverter', Topic3Labs.PhotonEnergyConverter],
    ['PhotoelectricEffectSimulator', Topic3Labs.PhotoelectricEffectSimulator],
    ['HydrogenSpectrumExplorer', Topic3Labs.HydrogenSpectrumExplorer],
    ['BohrAtomSimulator', Topic4And5Labs.BohrAtomSimulator],
    ['DeBroglieWavelengthCalculator', Topic4And5Labs.DeBroglieWavelengthCalculator],
    ['UncertaintyWavePacketExplorer', Topic4And5Labs.UncertaintyWavePacketExplorer],
    ['QuantumNumberValidator', Topic6Labs.QuantumNumberValidator],
    ['AtomicOrbitalExplorer', Topic6Labs.AtomicOrbitalExplorer],
    ['RadialProbabilityExplorer', Topic6Labs.RadialProbabilityExplorer],
    ['OrbitalFillingOrderExplorer', Topic6Labs.OrbitalFillingOrderExplorer],
    ['ElectronicConfigBuilder', Topic6Labs.ElectronicConfigBuilder],
  ];

  assert.equal(components.length, 18);
  for (const [name, Comp] of components) {
    const html = renderToString(React.createElement(Comp));
    assert.ok(html.length > 100, `Interactive tool ${name} rendered empty output`);
  }
});

test('generateProbabilityCloud produces valid weighted points across every orbital in ORBITAL_CATALOG', () => {
  for (const orb of ORBITAL_CATALOG) {
    const cloud = generateProbabilityCloud(orb.id, 1, 200);
    assert.ok(Array.isArray(cloud.points), `Cloud points must be array for ${orb.id}`);
    assert.ok(cloud.points.length > 0, `Cloud points must be non-empty for ${orb.id}`);
    assert.ok(cloud.boxHalfA0 > 0, `boxHalfA0 must be positive for ${orb.id}`);
    for (const pt of cloud.points) {
      assert.ok(Number.isFinite(pt.x) && Number.isFinite(pt.y) && Number.isFinite(pt.z));
      assert.ok(pt.sign === 1 || pt.sign === -1);
      assert.ok(pt.weight >= 0 && pt.weight <= 1.0001);
    }
  }
});
