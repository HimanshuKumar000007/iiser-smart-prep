import React, { useMemo, useState } from 'react';
import {
  ELEMENT_BY_Z,
  OXIDE_CLASSIFICATION_DATA,
  SUCCESSIVE_IE_DATA,
  SUPPORTED_OX_COMPOUNDS,
  TEN_ELECTRON_ISO_SERIES,
  computeAllredRochowEN,
  computeDetailedSlaterBreakdown,
  computeHannaySmythIonicPercent,
  computeMullikenElectronegativity,
  convertEgHConvention,
  evaluateIsoelectronicSeries,
  getGroupTrendRecords,
  getPeriodTrendRecords,
} from '../../../periodicityEngine';
import { BlockMath } from '../../../../shared/chem-revision/ChemMathView';
import { useCh3LabStyles } from './labTheme';

// ============================================================================
// 7. SLATER SHIELDING (σ) & EFFECTIVE NUCLEAR CHARGE (Z_eff) CALCULATOR
// ============================================================================
export const SlaterZeffCalculator: React.FC = () => {
  const st = useCh3LabStyles();
  const [z, setZ] = useState(7); // Nitrogen
  const [target, setTarget] = useState<'valence_sp' | '3d'>('valence_sp');

  const slater = useMemo(() => computeDetailedSlaterBreakdown(z, target), [z, target]);
  const el = ELEMENT_BY_Z[z];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 07 · Shielding &amp; Penetration
          </span>
          <h4 className="text-base font-bold font-heading">Slater Screening Constant (σ) &amp; Z_eff Analyzer</h4>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-400 font-bold">
          {el?.symbol} (Z={z})
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-sm">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2.5 ${st.inset}`}>
          {slater.valid ? (
            <>
              <BlockMath
                math={`Z_{\\text{eff}} = Z - \\sigma = ${slater.z} - ${slater.sigma?.toFixed(2)} = \\mathbf{${slater.zeff?.toFixed(2)}}`}
                bare
              />
              <div className="space-y-1 text-xs font-mono">
                <div>Target Group: <strong className="text-amber-400">{slater.targetLabel}</strong> · {slater.configText}</div>
                <div>Same group contribution: {slater.sameGroupElectrons} × {slater.sameGroupWeight} = {((slater.sameGroupElectrons ?? 0) * (slater.sameGroupWeight ?? 0)).toFixed(2)}</div>
                <div>(n−1) shell contribution: {slater.nMinus1Electrons} × {slater.nMinus1Weight} = {((slater.nMinus1Electrons ?? 0) * (slater.nMinus1Weight ?? 0)).toFixed(2)}</div>
                <div>Inner core contribution: {slater.innerCoreElectrons} × {slater.innerCoreWeight} = {((slater.innerCoreElectrons ?? 0) * (slater.innerCoreWeight ?? 0)).toFixed(2)}</div>
              </div>
            </>
          ) : (
            <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-xs font-mono text-rose-400">
              {slater.error}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 order-2 space-y-2.5 text-xs font-mono">
          <div className="flex justify-between">
            <span>Atomic Number Z (1 → 36)</span>
            <span className="font-bold text-amber-400">Z = {z} ({el?.symbol})</span>
          </div>
          <input type="range" min={1} max={36} step={1} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-amber-400" />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTarget('valence_sp')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                target === 'valence_sp' ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
              }`}
            >
              Outermost (ns, np)
            </button>
            <button
              type="button"
              onClick={() => setTarget('3d')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                target === '3d' ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
              }`}
            >
              3d Electron (Z=21–36)
            </button>
            {[3, 7, 9, 21, 26, 31].map((pz) => (
              <button key={pz} type="button" onClick={() => setZ(pz)} className={`px-2 py-1 rounded-lg cursor-pointer ${st.btnNeutral}`}>
                {ELEMENT_BY_Z[pz].symbol} ({pz})
              </button>
            ))}
          </div>
          <p className="font-sans opacity-80 leading-relaxed">
            Across Period 2 (Li→F), adding a valence proton raises Z by +1 while same-shell screening rises only by +0.35, so <strong>Z_eff jumps +0.65 per step</strong>!
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. ATOMIC & ISOELECTRONIC RADII EXPLORER
// ============================================================================
export const AtomicIsoelectronicRadiiLab: React.FC = () => {
  const st = useCh3LabStyles();
  const [seriesMode, setSeriesMode] = useState<'p2' | 'p3' | 'g13' | 'iso10' | 'iso18'>('p2');

  const records = useMemo(() => {
    if (seriesMode === 'p2') return getPeriodTrendRecords(2);
    if (seriesMode === 'p3') return getPeriodTrendRecords(3);
    if (seriesMode === 'g13') return getGroupTrendRecords(13).slice(0, 5);
    return [];
  }, [seriesMode]);

  const isoResult = useMemo(() => {
    if (seriesMode === 'iso10') return evaluateIsoelectronicSeries(TEN_ELECTRON_ISO_SERIES);
    return evaluateIsoelectronicSeries([
      { label: 'P³⁻', z: 15, charge: -3 },
      { label: 'S²⁻', z: 16, charge: -2 },
      { label: 'Cl⁻', z: 17, charge: -1 },
      { label: 'K⁺', z: 19, charge: 1 },
      { label: 'Ca²⁺', z: 20, charge: 2 },
    ]);
  }, [seriesMode]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 08 · Atomic &amp; Ionic Radii
          </span>
          <h4 className="text-base font-bold font-heading">Covalent Radius Trends &amp; Isoelectronic Ranker</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {[
            { id: 'p2', lbl: 'Period 2' },
            { id: 'p3', lbl: 'Period 3' },
            { id: 'g13', lbl: 'Group 13 (Ga < Al!)' },
            { id: 'iso10', lbl: '10 e⁻ Iso-Series' },
            { id: 'iso18', lbl: '18 e⁻ Iso-Series' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSeriesMode(b.id as typeof seriesMode)}
              className={`px-2 py-1 rounded-lg cursor-pointer ${
                seriesMode === b.id ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
              }`}
            >
              {b.lbl}
            </button>
          ))}
        </div>
      </div>

      {records.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-xs">
          <div className="lg:col-span-7 order-1">
            <svg viewBox="0 0 380 175" className="w-full h-auto block rounded-xl border border-white/10" role="img" aria-label="Covalent radius bar trend chart">
              <rect x="0" y="0" width="380" height="175" fill={st.svgBg} />
              {records.map((el, i) => {
                const r = el.covRadiusPm ?? 100;
                const w = 380 / records.length;
                const bh = (r / 180) * 115;
                const highlightAnomaly = seriesMode === 'g13' && (el.symbol === 'Al' || el.symbol === 'Ga');
                return (
                  <g key={el.symbol}>
                    <rect
                      x={i * w + 8}
                      y={142 - bh}
                      width={w - 16}
                      height={bh}
                      rx="4"
                      fill={highlightAnomaly ? '#fbbf24' : '#22d3ee'}
                      fillOpacity="0.8"
                    />
                    <text x={i * w + w / 2} y={136 - bh} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={st.textMain}>{r}</text>
                    <text x={i * w + w / 2} y={160} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={st.textMain}>{el.symbol}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className={`lg:col-span-5 order-2 p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-mono font-bold text-amber-400">
              {seriesMode === 'g13' ? 'd-Contraction Anomaly: Ga (122 pm) ≈ Al (121 pm)' : 'Covalent Radius Trend (pm)'}
            </div>
            <p className="opacity-85 leading-relaxed">
              {seriesMode === 'g13'
                ? 'Ten poor-shielding 3d electrons precede Ga (Z=31), increasing nuclear attraction and keeping Ga nearly identical to or slightly smaller than Al across empirical radii scales.'
                : 'Covalent radius drops cleanly left-to-right due to higher Z_eff. Note that van der Waals noble-gas radius (Ne/Ar) jumps dramatically because of closed-shell interatomic spacing rather than covalent bond overlap.'}
            </p>
          </div>
        </div>
      ) : (
        <div className={`p-3.5 space-y-2.5 text-xs ${st.inset}`}>
          <div className="font-mono font-bold text-cyan-400">
            Verified Isoelectronic Order (Total = {isoResult.electronCount} electrons, r ∝ 1 / Z):
          </div>
          <div className="text-sm font-mono font-extrabold text-amber-400">{isoResult.orderNotation}</div>
          <div className="grid grid-cols-3 sm:grid-cols-7 gap-2 font-mono">
            {isoResult.orderedLargestToSmallest?.map((sp) => (
              <div key={sp.label} className="p-2 rounded-lg border border-white/10 text-center">
                <div className="font-bold text-sm text-cyan-400">{sp.label}</div>
                <div className="opacity-75 text-[11px]">Z = {sp.z}</div>
                <div className="text-[10.5px] text-emerald-400">{sp.electrons} e⁻</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 9. IONIZATION ENTHALPY ANOMALIES & SUCCESSIVE IE DETECTOR
// ============================================================================
export const IonizationEnthalpyPlotter: React.FC = () => {
  const st = useCh3LabStyles();
  const [mode, setMode] = useState<'p2' | 'p3' | 'succ'>('p2');
  const [succZ, setSuccZ] = useState<number>(12); // Mg -> jump after IE2

  const periodEls = useMemo(
    () => (mode === 'p2' ? getPeriodTrendRecords(2) : getPeriodTrendRecords(3)),
    [mode]
  );

  const succList = SUCCESSIVE_IE_DATA[succZ] ?? SUCCESSIVE_IE_DATA[12];
  const jumpIdx = useMemo(() => {
    let bestI = 1;
    let bestRatio = 0;
    for (let i = 1; i < succList.length; i++) {
      const r = succList[i] / succList[i - 1];
      if (r > bestRatio) {
        bestRatio = r;
        bestI = i;
      }
    }
    return bestI;
  }, [succList]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 09 · Ionization Enthalpy (ΔᵢH)
          </span>
          <h4 className="text-base font-bold font-heading">Sawtooth IE₁ Anomalies &amp; Successive Core Jump</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          {[
            { id: 'p2', lbl: 'Period 2 (Be>B, N>O)' },
            { id: 'p3', lbl: 'Period 3 (Mg>Al, P>S)' },
            { id: 'succ', lbl: 'Successive ΔᵢH Jump' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as typeof mode)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                mode === t.id ? 'bg-amber-500 text-black font-bold border border-amber-400' : st.btnNeutral
              }`}
            >
              {t.lbl}
            </button>
          ))}
        </div>
      </div>

      {mode !== 'succ' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-xs">
          <div className="lg:col-span-7 order-1">
            <svg viewBox="0 0 380 175" className="w-full h-auto block rounded-xl border border-white/10" role="img" aria-label="First ionization enthalpy sawtooth graph">
              <rect x="0" y="0" width="380" height="175" fill={st.svgBg} />
              {(() => {
                const maxVal = 2200;
                const coords = periodEls.map((el, i) => ({
                  x: 28 + i * 46,
                  y: 145 - (((el.ie1KjMol ?? 500) / maxVal) * 118),
                  el,
                }));
                const poly = coords.map((c) => `${c.x},${c.y.toFixed(1)}`).join(' ');
                return (
                  <>
                    <polyline points={poly} fill="none" stroke="#22d3ee" strokeWidth="2.5" />
                    {coords.map((c, idx) => {
                      const prevDip = idx > 0 && (c.el.ie1KjMol ?? 0) < (coords[idx - 1].el.ie1KjMol ?? 0);
                      return (
                        <g key={c.el.symbol}>
                          <circle cx={c.x} cy={c.y} r="4.5" fill={prevDip ? '#fb7185' : '#fbbf24'} />
                          <text x={c.x} y={c.y - 7} textAnchor="middle" fontSize="8.5" fill={prevDip ? '#fb7185' : st.textMain}>{c.el.ie1KjMol}</text>
                          <text x={c.x} y={162} textAnchor="middle" fontSize="10" fontWeight="bold" fill={st.textMain}>{c.el.symbol}</text>
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>
          </div>
          <div className={`lg:col-span-5 order-2 p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-mono font-bold text-rose-400">
              {mode === 'p2' ? 'Anomalies: Be > B & N > O' : 'Anomalies: Mg > Al & P > S'}
            </div>
            <p className="opacity-85 leading-relaxed">
              1. <strong>ns² vs ns² np¹</strong> ({mode === 'p2' ? 'Be vs B' : 'Mg vs Al'}): Removing the p-electron requires less energy because s penetrates closer to the nucleus and filled ns² shields np¹ effectively.
            </p>
            <p className="opacity-85 leading-relaxed">
              2. <strong>np³ vs np⁴</strong> ({mode === 'p2' ? 'N vs O' : 'P vs S'}): Half-filled symmetry + spin-pairing repulsion in one np⁴ orbital lowers IE₁ for {mode === 'p2' ? 'O (1314)' : 'S (1000)'} vs {mode === 'p2' ? 'N (1402)' : 'P (1012)'}.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-xs font-mono">
          <div className="flex flex-wrap gap-1.5">
            {[3, 4, 6, 11, 12, 13, 19, 20].map((valZ) => (
              <button
                key={valZ}
                type="button"
                onClick={() => setSuccZ(valZ)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  succZ === valZ ? 'bg-amber-500 text-black font-bold border border-amber-400' : st.btnNeutral
                }`}
              >
                {ELEMENT_BY_Z[valZ].symbol} (Z={valZ})
              </button>
            ))}
          </div>
          <div className={`p-3 grid grid-cols-2 sm:grid-cols-5 gap-2 ${st.inset}`}>
            {succList.map((val, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-lg border text-center ${
                  idx === jumpIdx ? 'border-rose-500/60 bg-rose-500/15' : 'border-white/10'
                }`}
              >
                <div className="opacity-70 text-[10.5px]">ΔᵢH_{idx + 1}</div>
                <div className={`font-bold text-sm ${idx === jumpIdx ? 'text-rose-400' : 'text-cyan-400'}`}>{val}</div>
                {idx === jumpIdx && <div className="text-[10px] text-rose-400 font-bold">Core Jump!</div>}
              </div>
            ))}
          </div>
          <div className="text-emerald-400 font-bold">
            Diagnostic Conclusion: Sharp surge at ΔᵢH_{jumpIdx + 1} indicates {jumpIdx} valence electron(s) → Group {jumpIdx <= 2 ? jumpIdx : jumpIdx + 10}!
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 10. Δ_egH SIGN CONVENTION & ELECTRONEGATIVITY SCALES LAB
// ============================================================================
export const EgHSignAndEnLab: React.FC = () => {
  const st = useCh3LabStyles();
  const [subTab, setSubTab] = useState<'egh' | 'en'>('egh');
  const [egVal, setEgVal] = useState(-349);
  const [convMode, setConvMode] = useState<'signed_enthalpy' | 'energy_released_ea'>('signed_enthalpy');

  const [ieKj, setIeKj] = useState(1681);
  const [eaKj, setEaKj] = useState(328);
  const [zeffAr, setZeffAr] = useState(5.2);
  const [rCovPm, setRCovPm] = useState(57);
  const [chiA, setChiA] = useState(3.98);
  const [chiB, setChiB] = useState(0.93);

  const conv = useMemo(() => convertEgHConvention(egVal, convMode), [egVal, convMode]);
  const mul = useMemo(() => computeMullikenElectronegativity(ieKj, eaKj), [ieKj, eaKj]);
  const ar = useMemo(() => computeAllredRochowEN(zeffAr, rCovPm), [zeffAr, rCovPm]);
  const ionic = useMemo(() => computeHannaySmythIonicPercent(chiA, chiB), [chiA, chiB]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 10 · Δ_egH &amp; Electronegativity
          </span>
          <h4 className="text-base font-bold font-heading">Electron Gain Enthalpy &amp; Electronegativity Scales</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setSubTab('egh')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer ${
              subTab === 'egh' ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
            }`}
          >
            Δ_egH Convention
          </button>
          <button
            type="button"
            onClick={() => setSubTab('en')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer ${
              subTab === 'en' ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
            }`}
          >
            EN Scales &amp; % Ionic
          </button>
        </div>
      </div>

      {subTab === 'egh' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs font-mono">
          <div className={`lg:col-span-6 order-1 p-3.5 space-y-2 ${st.inset}`}>
            <div className="text-lg font-extrabold text-emerald-400">{conv.display}</div>
            <div className="opacity-85 font-sans">{conv.interpretation}</div>
            <div className="pt-1 border-t border-white/10 space-y-0.5 text-[11.5px]">
              <div>Halogens Exothermic Order: <strong className="text-amber-400">Cl (−349) &gt; F (−328) &gt; Br (−325) &gt; I (−295)</strong></div>
              <div>Chalcogens Exothermic Order: <strong className="text-amber-400">S (−200) &gt; Se &gt; Te &gt; Po &gt; O (−141)</strong></div>
            </div>
          </div>
          <div className="lg:col-span-6 order-2 space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { lbl: 'Cl (−349)', v: -349 },
                { lbl: 'F (−328)', v: -328 },
                { lbl: 'S (−200)', v: -200 },
                { lbl: 'O (−141)', v: -141 },
                { lbl: 'N (+31)', v: 31 },
                { lbl: 'Ne (+116)', v: 116 },
              ].map((p) => (
                <button key={p.lbl} type="button" onClick={() => setEgVal(p.v)} className={`px-2 py-1 rounded-lg cursor-pointer ${st.btnNeutral}`}>
                  {p.lbl}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConvMode('signed_enthalpy')}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${convMode === 'signed_enthalpy' ? 'bg-emerald-500 text-black font-bold' : st.btnNeutral}`}
              >
                IUPAC Signed Δ_egH
              </button>
              <button
                type="button"
                onClick={() => setConvMode('energy_released_ea')}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${convMode === 'energy_released_ea' ? 'bg-emerald-500 text-black font-bold' : st.btnNeutral}`}
              >
                Positive Release (EA = −Δ_egH)
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-mono">
          <div className={`p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-bold text-amber-400">Mulliken → Pauling</div>
            <label className="block">IE (kJ/mol): <input type="number" value={ieKj} onChange={(e) => setIeKj(Number(e.target.value) || 1)} className={st.input} /></label>
            <label className="block">EA (kJ/mol): <input type="number" value={eaKj} onChange={(e) => setEaKj(Number(e.target.value) || 0)} className={st.input} /></label>
            <div className="text-cyan-400 font-bold">χ_P ≈ {mul.valid ? mul.chiPaulingApprox : '—'} (χ_M = {mul.valid ? mul.chiMullikenEv : '—'} eV)</div>
          </div>
          <div className={`p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-bold text-emerald-400">Allred–Rochow Scale</div>
            <label className="block">Z_eff: <input type="number" step="0.1" value={zeffAr} onChange={(e) => setZeffAr(Number(e.target.value) || 0.5)} className={st.input} /></label>
            <label className="block">r_cov (pm): <input type="number" value={rCovPm} onChange={(e) => setRCovPm(Number(e.target.value) || 20)} className={st.input} /></label>
            <div className="text-emerald-400 font-bold">χ_AR = {ar.valid ? ar.chiAR : '—'}</div>
          </div>
          <div className={`p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-bold text-rose-400">Hannay–Smyth % Ionic</div>
            <label className="block">χ_A: <input type="number" step="0.05" value={chiA} onChange={(e) => setChiA(Number(e.target.value) || 0)} className={st.input} /></label>
            <label className="block">χ_B: <input type="number" step="0.05" value={chiB} onChange={(e) => setChiB(Number(e.target.value) || 0)} className={st.input} /></label>
            <div className="text-rose-400 font-bold">Δχ = {ionic.deltaChi} → {ionic.ionicPercent}% Ionic</div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 11. INERT PAIR EFFECT & OXIDATION STATE CALCULATOR
// ============================================================================
export const InertPairValencyChecker: React.FC = () => {
  const st = useCh3LabStyles();
  const [selectedFormula, setSelectedFormula] = useState('OF₂');
  const active = SUPPORTED_OX_COMPOUNDS.find((c) => c.formula === selectedFormula) ?? SUPPORTED_OX_COMPOUNDS[0];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 11 · Valency &amp; Inert Pair Effect
          </span>
          <h4 className="text-base font-bold font-heading">Oxidation State Rule &amp; Inert Pair Explorer</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs font-mono">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2 ${st.inset}`}>
          <div className="text-base font-extrabold text-cyan-400">
            {active.formula} → {active.elementSymbol} = {active.targetOxState >= 0 ? `+${active.targetOxState}` : active.targetOxState}
          </div>
          <div>Known partners: <strong>{active.otherAtomsDesc}</strong></div>
          <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/30 text-amber-400 font-bold">
            {active.equationCheck}
          </div>
          <div className="pt-1 border-t border-white/10 font-sans opacity-85 space-y-0.5">
            <div>• Group 13 stability: <strong>Tl⁺ &gt; Tl³⁺</strong> (Inert pair stabilizes ns²)</div>
            <div>• Group 14 stability: <strong>Pb²⁺ &gt; Pb⁴⁺</strong> (PbO₂ is strong oxidizing agent)</div>
            <div>• Group 15 stability: <strong>Bi³⁺ &gt; Bi⁵⁺</strong> (NaBiO₃/BiF₅ strongly oxidizing)</div>
          </div>
        </div>

        <div className="lg:col-span-6 order-2 space-y-2">
          <div className="opacity-80">Select Benchmark Compound (Including Exceptions OF₂ &amp; H₂O₂):</div>
          <div className="flex flex-wrap gap-1.5">
            {SUPPORTED_OX_COMPOUNDS.map((c) => (
              <button
                key={c.formula}
                type="button"
                onClick={() => setSelectedFormula(c.formula)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  selectedFormula === c.formula ? 'bg-amber-500 text-black font-bold border border-amber-400' : st.btnNeutral
                }`}
              >
                {c.formula}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 12. OXIDE ACID-BASE-AMPHOTERIC-NEUTRAL CLASSIFIER
// ============================================================================
export const OxideCharacterClassifier: React.FC = () => {
  const st = useCh3LabStyles();
  const [filter, setFilter] = useState<'All' | 'Basic' | 'Amphoteric' | 'Acidic' | 'Neutral'>('All');

  const items = OXIDE_CLASSIFICATION_DATA.filter((o) => filter === 'All' || o.nature === filter);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 12 · Chemical Reactivity Trends
          </span>
          <h4 className="text-base font-bold font-heading">Oxide Nature Classifier &amp; Diagonal Highlights</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {(['All', 'Basic', 'Amphoteric', 'Acidic', 'Neutral'] as const).map((nat) => (
            <button
              key={nat}
              type="button"
              onClick={() => setFilter(nat)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                filter === nat ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
              }`}
            >
              {nat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
        {items.map((o) => (
          <div key={o.formula} className={`p-3 space-y-1 ${st.inset}`}>
            <div className="flex items-center justify-between font-mono">
              <span className="text-sm font-extrabold text-amber-400">{o.formula}</span>
              <span
                className={`px-2 py-0.5 rounded font-bold ${
                  o.nature === 'Basic'
                    ? 'bg-cyan-500/15 text-cyan-400'
                    : o.nature === 'Amphoteric'
                    ? 'bg-amber-500/15 text-amber-400'
                    : o.nature === 'Acidic'
                    ? 'bg-rose-500/15 text-rose-400'
                    : 'bg-slate-500/20 opacity-85'
                }`}
              >
                {o.nature} (+{o.elementOxState})
              </span>
            </div>
            <p className="opacity-85 leading-snug">{o.reactionHint}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
