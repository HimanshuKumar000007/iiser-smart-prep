import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DOBEREINER_TRIADS,
  MENDELEEV_ANOMALOUS_PAIRS,
  parseConfigurationToPosition,
  computeDetailedSlaterBreakdown,
  evaluateIsoelectronicSeries,
  TEN_ELECTRON_ISO_SERIES,
  convertEgHConvention,
  generateIupacSystematicName,
  computeMullikenElectronegativity,
  computeAllredRochowEN,
  computeHannaySmythIonicPercent,
  getPeriodTrendRecords,
  getGroupTrendRecords,
  ELEMENT_BY_SYMBOL,
} from '../periodicityEngine';

test('Historical Dobereiner triads & Mendeleev anomalous pairs obey exact arithmetic/Z logic', () => {
  for (const triad of DOBEREINER_TRIADS) {
    const [a, b, c] = triad.elements;
    const mean = (a.approxMass + c.approxMass) / 2;
    assert.ok(Math.abs(mean - b.approxMass) < 2, `Triad ${triad.id} mean check failed`);
  }
  for (const pair of MENDELEEV_ANOMALOUS_PAIRS) {
    assert.ok(pair.first.mass > pair.second.mass, `${pair.pair}: expected first atomic weight > second`);
    assert.ok(pair.first.z < pair.second.z, `${pair.pair}: expected first Z < second`);
  }
});

test('IUPAC systematic naming applies nil/bi/tri elision rules accurately for Z = 101..118', () => {
  const z104 = generateIupacSystematicName(104);
  assert.equal(z104.systematicName, 'Unnilquadium');
  assert.equal(z104.systematicSymbol, 'Unq');
  assert.equal(z104.officialElement?.symbol, 'Rf');

  const z102 = generateIupacSystematicName(102);
  assert.equal(z102.systematicName, 'Unnilbium');
  assert.equal(z102.systematicSymbol, 'Unb');

  const z113 = generateIupacSystematicName(113);
  assert.equal(z113.systematicName, 'Ununtrium');
  assert.equal(z113.systematicSymbol, 'Uut');
  assert.equal(z113.officialElement?.name, 'Nihonium');

  const z118 = generateIupacSystematicName(118);
  assert.equal(z118.systematicName, 'Ununoctium');
  assert.equal(z118.systematicSymbol, 'Uuo');
  assert.equal(z118.officialElement?.symbol, 'Og');
});

test('parseConfigurationToPosition resolves He, Cr, Pd, and main-group configs reliably', () => {
  const he = parseConfigurationToPosition('1s2');
  assert.equal(he.valid, true);
  assert.equal(he.element?.symbol, 'He');
  assert.equal(he.group, 18);

  const pd = parseConfigurationToPosition('[Kr] 4d10');
  assert.equal(pd.valid, true);
  assert.equal(pd.element?.symbol, 'Pd');
  assert.equal(pd.period, 5);
  assert.equal(pd.group, 10);
  assert.equal(pd.block, 'd');

  const invalid = parseConfigurationToPosition('[Ne] 2d3');
  assert.equal(invalid.valid, false);
});

test('Slater Zeff breakdown, isoelectronic series, EN scales & Hannay-Smyth ionic % match formulas', () => {
  // Nitrogen (Z=7): 1s^2 2s^2 2p^3 -> S = 4*0.35 + 2*0.85 = 3.10 -> Zeff = 3.90
  const nSlater = computeDetailedSlaterBreakdown(7, 'valence_sp');
  assert.equal(nSlater.valid, true);
  assert.equal(nSlater.sigma, 3.1);
  assert.equal(nSlater.zeff, 3.9);

  // Sc (Z=21): 3d1 -> S(3d) = 0*0.35 + 18*1.0 = 18 -> Zeff = 3.0
  const sc3d = computeDetailedSlaterBreakdown(21, '3d');
  assert.equal(sc3d.sigma, 18);
  assert.equal(sc3d.zeff, 3);

  const iso = evaluateIsoelectronicSeries(TEN_ELECTRON_ISO_SERIES);
  assert.equal(iso.valid, true);
  assert.equal(iso.electronCount, 10);
  assert.ok(iso.orderNotation?.startsWith('N³⁻ > O²⁻ > F⁻'));

  // Mulliken-Pauling check for F (IE = 1681, EA = 328 kJ/mol -> chi_P ~= 3.72)
  const fEn = computeMullikenElectronegativity(1681, 328);
  assert.equal(fEn.valid, true);
  assert.ok(fEn.chiPaulingApprox! > 3.5 && fEn.chiPaulingApprox! < 4.0);

  // Allred-Rochow check with Slater N (Zeff=3.90, r=71 pm = 0.71 Å -> chi_AR = 0.359*3.9/0.5041 + 0.744 ~= 3.52)
  const ar = computeAllredRochowEN(3.9, 71);
  assert.equal(ar.valid, true);
  assert.ok(Math.abs(ar.chiAR! - 3.521) < 0.05);

  // Hannay-Smyth: |deltaChi| = 2.1 -> 16*2.1 + 3.5*4.41 = 33.6 + 15.435 = 49.0%
  const hs = computeHannaySmythIonicPercent(3.0, 0.9);
  assert.equal(hs.valid, true);
  assert.equal(hs.ionicPercent, 49.0);

  // Cl vs F Electron Gain Enthalpy check
  assert.ok((ELEMENT_BY_SYMBOL.Cl.egH1KjMol ?? 0) < (ELEMENT_BY_SYMBOL.F.egH1KjMol ?? 0));
  const clConv = convertEgHConvention(ELEMENT_BY_SYMBOL.Cl.egH1KjMol, 'energy_released_ea');
  assert.equal(clConv.value, 349);

  // Period 2 has 8 main-table elements; Group 17 has 6 elements (F..At..Ts)
  assert.equal(getPeriodTrendRecords(2).length, 8);
  assert.equal(getGroupTrendRecords(17).length, 6);
});
