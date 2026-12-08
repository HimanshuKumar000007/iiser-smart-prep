'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  Atom,
  FlaskConical,
  TrendingUp,
  Layers,
  Magnet,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  ACTINOID_SERIES,
  CONGENERS_4D_5D_COMPARE,
  FIRST_SERIES_PHYSICAL_DATA,
  INDUSTRIAL_APPLICATIONS_CATALOG,
  LANTHANOID_SERIES,
  type PermanganateMedium,
  TRANSITION_COLOUR_CATALOG,
  classifyDOrFElement,
  evaluateChromateDichromatePh,
  evaluateKMnO4MediumEquivalent,
  fillDOrbitals,
  getTransitionIonConfiguration,
} from './dAndFBlockEngine';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <span
      className="inline-block align-baseline px-0.5 font-serif text-inherit"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathExpression({
  latex,
  display = false,
  className = '',
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// =============================================================================
// 1. d-Block Ion Configuration, Spin Magnetism & Colour (d-d vs LMCT) Studio
// =============================================================================

const FEATURED_D_METALS = [
  { z: 21, sym: 'Sc' },
  { z: 22, sym: 'Ti' },
  { z: 23, sym: 'V' },
  { z: 24, sym: 'Cr' },
  { z: 25, sym: 'Mn' },
  { z: 26, sym: 'Fe' },
  { z: 27, sym: 'Co' },
  { z: 28, sym: 'Ni' },
  { z: 29, sym: 'Cu' },
  { z: 30, sym: 'Zn' },
];

export function DBlockConfigAndMagneticVisualizer() {
  const [subTab, setSubTab] = useState<'config_mag' | 'colour'>('config_mag');
  const [selectedZ, setSelectedZ] = useState<number>(25);
  const [oxState, setOxState] = useState<number>(2);
  const [selectedColourId, setSelectedColourId] = useState<string>('MnO4_-');

  const selectedMeta = FEATURED_D_METALS.find((m) => m.z === selectedZ) ?? FEATURED_D_METALS[4];
  const classRes = useMemo(() => classifyDOrFElement(selectedMeta.z), [selectedMeta.z]);
  const ionRes = useMemo(
    () => getTransitionIonConfiguration(selectedMeta.sym, oxState),
    [selectedMeta.sym, oxState]
  );
  const orbitalBoxes = useMemo(
    () => fillDOrbitals(ionRes.valid && ionRes.dElectrons !== null ? ionRes.dElectrons : 0, 'max-spin'),
    [ionRes]
  );

  const colourRecord =
    TRANSITION_COLOUR_CATALOG.find((c) => c.id === selectedColourId) ?? TRANSITION_COLOUR_CATALOG[0];

  return (
    <div className="bg-[#080C1F] border border-cyan-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
            <Magnet className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Transition Ion Configuration, Spin Magnetism &amp; Colour Origin Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Strip 4s first across Sc–Zn, inspect 3d orbital boxes &amp; μ_so BM, or test d–d vs d⁰ LMCT colour
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('config_mag')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'config_mag'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            d-Orbitals &amp; Magnetism
          </button>
          <button
            onClick={() => setSubTab('colour')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'colour'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            d–d vs LMCT Colour
          </button>
        </div>
      </div>

      {subTab === 'config_mag' ? (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {FEATURED_D_METALS.map((m) => (
              <button
                key={m.z}
                onClick={() => setSelectedZ(m.z)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                  selectedZ === m.z
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {m.sym} ({m.z})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3 font-mono">
              <div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-amber-300">Oxidation State</span>
                  <strong className="text-white">{oxState === 0 ? 'Neutral (0)' : `+${oxState}`}</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={oxState}
                  onChange={(e) => setOxState(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 space-y-1">
                <div className="flex justify-between">
                  <span className="text-white/50">Series:</span>
                  <strong className="text-cyan-300">{classRes.seriesLabel}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Transition Metal?</span>
                  <strong className={classRes.isConventionalTransition ? 'text-emerald-300' : 'text-amber-300'}>
                    {classRes.isConventionalTransition ? 'Yes' : 'No (d¹⁰ core)'}
                  </strong>
                </div>
              </div>
              <p className="text-[11px] text-white/60 leading-snug font-sans">{classRes.reason}</p>
            </div>

            <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              {ionRes.valid ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                    <span className="text-sm font-bold text-white">
                      {ionRes.ionFormula} : {ionRes.configuration}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                      μ = {orbitalBoxes.muSpinOnlyBM.toFixed(2)} BM ({orbitalBoxes.magnetism})
                    </span>
                  </div>

                  {/* 5 d-orbital boxes */}
                  <div className="grid grid-cols-5 gap-2 pt-1 font-mono text-center">
                    {orbitalBoxes.boxes.map((count, i) => (
                      <div key={i} className="p-2 rounded-lg bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[9px] text-white/40 block">d{i + 1}</span>
                        <div className="text-base font-bold text-amber-300">
                          {count === 2 ? '↑↓' : count === 1 ? '↑' : '·'}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] font-mono text-white/65">
                    Unpaired 3d e⁻ = {orbitalBoxes.unpaired} · {ionRes.assumptionNote}
                  </div>
                </>
              ) : (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 font-mono">
                  {ionRes.error}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {TRANSITION_COLOUR_CATALOG.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedColourId(item.id)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer flex items-center gap-1.5 ${
                  selectedColourId === item.id
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: item.swatchHex }} />
                <span>{item.species}</span>
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 flex items-center gap-3">
              <div
                className="w-14 h-14 rounded-2xl border-2 border-white/25 shadow-lg shrink-0"
                style={{ backgroundColor: colourRecord.swatchHex }}
              />
              <div>
                <div className="font-bold text-white font-mono text-sm">{colourRecord.species}</div>
                <div className="text-amber-300 font-bold text-xs">{colourRecord.representativeColour}</div>
                <span className="text-[10px] font-mono text-white/50">
                  Formal d{colourRecord.dCount} · {colourRecord.mechanism}
                </span>
              </div>
            </div>
            <div className="md:col-span-8 text-[11px] text-white/75 leading-relaxed">
              {colourRecord.explanation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 2. 3d Physical Properties Curve & Applications Showcase
// =============================================================================

type MetricKey = 'atomizationKjMol' | 'meltingPointK' | 'metallicRadiusPm' | 'e0M2ToMV';

export function DBlockPhysicalAndColourVisualizer() {
  const [subTab, setSubTab] = useState<'physical' | 'apps'>('physical');
  const [metric, setMetric] = useState<MetricKey>('atomizationKjMol');
  const [appCat, setAppCat] = useState<'all' | 'Catalyst' | 'Alloys & Interstitials' | 'f-Block & High-Tech'>('all');

  const plotPts = useMemo(() => {
    const validRows = FIRST_SERIES_PHYSICAL_DATA.filter((r) => r[metric] !== null);
    const vals = validRows.map((r) => Number(r[metric]));
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(0.1, maxV - minV);
    return validRows.map((el, idx) => {
      const x = 26 + (idx / Math.max(1, validRows.length - 1)) * 272;
      const val = Number(el[metric]);
      const y = 118 - ((val - minV) / span) * 88;
      return { el, val, x, y };
    });
  }, [metric]);

  const apps = useMemo(
    () => INDUSTRIAL_APPLICATIONS_CATALOG.filter((a) => (appCat === 'all' ? true : a.category === appCat)),
    [appCat]
  );

  return (
    <div className="bg-[#080C1F] border border-emerald-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
            <TrendingUp className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              3d Physical Trends, 4d/5d Parity &amp; Industrial Applications Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Visualize Mn/Zn atomization &amp; Cu E° anomalies across Sc–Zn, Zr–Hf radius parity, and d/f catalysis
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('physical')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'physical'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            3d Trends &amp; Zr–Hf
          </button>
          <button
            onClick={() => setSubTab('apps')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'apps'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            d/f Applications
          </button>
        </div>
      </div>

      {subTab === 'physical' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs items-center">
          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { k: 'atomizationKjMol', label: 'Atomization ΔaH (kJ/mol)' },
                  { k: 'meltingPointK', label: 'Melting Point (K)' },
                  { k: 'metallicRadiusPm', label: 'Metallic Radius (pm)' },
                  { k: 'e0M2ToMV', label: 'E° M²⁺/M (V)' },
                ] as const
              ).map((m) => (
                <button
                  key={m.k}
                  onClick={() => setMetric(m.k)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[10px] border cursor-pointer ${
                    metric === m.k
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 325 145" className="w-full h-auto">
              <polyline
                fill="none"
                stroke="#10B981"
                strokeWidth="2.2"
                points={plotPts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
              />
              {plotPts.map((pt) => (
                <g key={pt.el.z}>
                  <circle cx={pt.x} cy={pt.y} r="4.2" fill="#38BDF8" />
                  <text x={pt.x} y={pt.y - 9} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
                    {pt.el.symbol}
                  </text>
                  <text x={pt.x} y="139" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                    {pt.val}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2">
            {CONGENERS_4D_5D_COMPARE.map((pair) => (
              <div key={pair.label} className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
                <div className="flex justify-between font-mono font-bold text-amber-300">
                  <span>{pair.label}</span>
                  <span>
                    {pair.r4dPm} pm ≈ {pair.r5dPm} pm
                  </span>
                </div>
                <p className="text-[11px] text-white/65 leading-snug">{pair.note}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'Catalyst', 'Alloys & Interstitials', 'f-Block & High-Tech'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setAppCat(c)}
                className={`px-3 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                  appCat === c
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {apps.slice(0, 6).map((a) => (
              <div key={a.id} className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-white text-xs">{a.systemName}</strong>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300">
                    {a.activeSpecies}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-300 font-mono">{a.processOrUse}</p>
                <p className="text-[10px] text-white/65 leading-snug">{a.mechanismKey}</p>
                <div className="text-[10px] text-amber-300 pt-1 border-t border-white/5">
                  Trap: {a.iatTrap}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 3. Dichromate pH Switch & KMnO4 Medium n-Factor Simulator
// =============================================================================

export function ChromatePermanganateVisualizer() {
  const [subTab, setSubTab] = useState<'kmno4' | 'chromate'>('kmno4');
  const [medium, setMedium] = useState<PermanganateMedium>('acidic');
  const [pH, setPH] = useState<number>(3.0);

  const kmno4Res = useMemo(() => evaluateKMnO4MediumEquivalent(medium, 15.8034), [medium]);
  const chromateRes = useMemo(() => evaluateChromateDichromatePh(pH, 0.1), [pH]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
            <FlaskConical className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              K₂Cr₂O₇ pH Equilibrium &amp; KMnO₄ Medium n-Factor Laboratory
            </h4>
            <p className="text-[11px] text-white/50">
              Track CrO₄²⁻ ↔ Cr₂O₇²⁻ shifts across pH 0–14 and switch KMnO₄ between 5e⁻, 3e⁻, and 1e⁻ pathways
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('kmno4')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'kmno4'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            KMnO₄ Mediums
          </button>
          <button
            onClick={() => setSubTab('chromate')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'chromate'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Chromate ↔ Dichromate pH
          </button>
        </div>
      </div>

      {subTab === 'kmno4' ? (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { k: 'acidic', label: 'Acidic (n = 5)' },
                { k: 'neutral', label: 'Neutral / Faint Alkali (n = 3)' },
                { k: 'alkaline', label: 'Strongly Alkaline (n = 1)' },
              ] as const
            ).map((m) => (
              <button
                key={m.k}
                onClick={() => setMedium(m.k)}
                className={`px-3 py-1.5 rounded-xl font-mono border cursor-pointer ${
                  medium === m.k
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
              <div className="p-2.5 rounded-lg bg-black/30 font-mono text-amber-200 overflow-x-auto text-center">
                <InlineMath math={kmno4Res.halfReactionLatex} />
              </div>
              <div className="flex justify-between font-mono text-[11px] text-white/75">
                <span>Product Ion/Solid: <strong className="text-cyan-300">{kmno4Res.productFormula} (+{kmno4Res.productOxState})</strong></span>
                <span>{kmno4Res.colourShift}</span>
              </div>
            </div>

            <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 grid grid-cols-2 gap-2 font-mono text-center items-center">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-[10px] text-white/50 block">n-Factor</span>
                <strong className="text-lg text-amber-300">{kmno4Res.nFactor}</strong>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-emerald-500/25">
                <span className="text-[10px] text-emerald-400 block">Equivalent Mass (M/n)</span>
                <strong className="text-base text-emerald-300">
                  {kmno4Res.equivalentMassGeq.toFixed(1)} g eq⁻¹
                </strong>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-xs">
          <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-amber-300">Solution pH</span>
              <strong className="text-white">{chromateRes.pH.toFixed(1)}</strong>
            </div>
            <input
              type="range"
              min={0}
              max={14}
              step={0.5}
              value={pH}
              onChange={(e) => setPH(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
            <div className="flex items-center gap-2 font-mono">
              <span className="w-5 h-5 rounded-full border border-white/25" style={{ backgroundColor: chromateRes.swatchHex }} />
              <strong className="text-white">{chromateRes.dominantSpecies}</strong>
            </div>
          </div>

          <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-orange-300">
                <span>Orange Dichromate Cr₂O₇²⁻</span>
                <strong>{chromateRes.dichromateFractionPct}%</strong>
              </div>
              <div className="flex justify-between text-yellow-300">
                <span>Yellow Chromate CrO₄²⁻</span>
                <strong>{chromateRes.chromateFractionPct}%</strong>
              </div>
            </div>
            <p className="text-[11px] text-white/75">{chromateRes.summary}</p>
            <div className="text-[10px] text-emerald-300 font-mono flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Not a redox equilibrium: Chromium oxidation state stays +6 on both sides!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 4. Lanthanoid Contraction & 4f vs 5f Actinoid Comparison Visualizer
// =============================================================================

export function LanthanoidActinoidVisualizer() {
  const [subTab, setSubTab] = useState<'lanthanoid' | 'actinoid'>('lanthanoid');
  const [lnZ, setLnZ] = useState<number>(64);
  const [anZ, setAnZ] = useState<number>(92);

  const selectedLn = LANTHANOID_SERIES.find((l) => l.z === lnZ) ?? LANTHANOID_SERIES[0];
  const selectedAn = ACTINOID_SERIES.find((a) => a.z === anZ) ?? ACTINOID_SERIES[3];

  const lnPts = useMemo(() => {
    const minR = 85;
    const maxR = 104;
    return LANTHANOID_SERIES.map((el, idx) => {
      const x = 18 + (idx / (LANTHANOID_SERIES.length - 1)) * 284;
      const y = 115 - ((el.ln3RadiusPmCN6 - minR) / (maxR - minR)) * 88;
      return { el, x, y };
    });
  }, []);

  return (
    <div className="bg-[#080C1F] border border-purple-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <Atom className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Lanthanoid Contraction (4f) &amp; Actinoid (5f) Oxidation Explorer
            </h4>
            <p className="text-[11px] text-white/50">
              Inspect Ln³⁺ monotonic radius shrinkage (103.2 → 86.1 pm), Ce⁴⁺/Eu²⁺ states, and +3 to +7 actinoids
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('lanthanoid')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'lanthanoid'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            4f Lanthanoids
          </button>
          <button
            onClick={() => setSubTab('actinoid')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'actinoid'
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            5f Actinoids
          </button>
        </div>
      </div>

      {subTab === 'lanthanoid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-1">
            <span className="text-[10px] font-mono text-white/50">
              Click any Ln³⁺ node (r CN=6 in pm): steady lanthanoid contraction across 4f⁰ → 4f¹⁴
            </span>
            <svg viewBox="0 0 325 135" className="w-full h-auto">
              <polyline
                fill="none"
                stroke="#A855F7"
                strokeWidth="2.2"
                points={lnPts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
              />
              {lnPts.map((pt) => {
                const isSel = pt.el.z === lnZ;
                return (
                  <g key={pt.el.z} onClick={() => setLnZ(pt.el.z)} className="cursor-pointer">
                    <circle cx={pt.x} cy={pt.y} r={isSel ? 6 : 4} fill={isSel ? '#F59E0B' : '#38BDF8'} />
                    <text x={pt.x} y={pt.y - 9} textAnchor="middle" fill={isSel ? '#FCD34D' : '#CBD5E1'} fontSize="8" fontFamily="monospace">
                      {pt.el.symbol}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <div className="flex justify-between font-mono font-bold text-white">
              <span>{selectedLn.name} ({selectedLn.symbol}, Z={selectedLn.z})</span>
              <span className="text-amber-300">r(Ln³⁺) = {selectedLn.ln3RadiusPmCN6} pm</span>
            </div>
            <div className="p-2 rounded-lg bg-white/5 font-mono text-[11px] text-cyan-300 space-y-0.5">
              <div>Neutral: {selectedLn.neutralConfig}</div>
              <div>Ln³⁺ ion: {selectedLn.ln3Config}</div>
              <div>States: {selectedLn.commonOxStates.map((s) => `+${s}`).join(', ')}</div>
            </div>
            <p className="text-[11px] text-white/70 leading-snug">{selectedLn.specialNote}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {ACTINOID_SERIES.map((a) => (
              <button
                key={a.z}
                onClick={() => setAnZ(a.z)}
                className={`px-2 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                  anZ === a.z
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {a.symbol}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
              <strong className="text-white text-sm">
                {selectedAn.name} ({selectedAn.symbol}, Z={selectedAn.z})
              </strong>
              <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 text-[10px] font-bold">
                Radioactive · Max Established O.S.: +{selectedAn.maxEstablishedOx}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-2 rounded bg-white/5 text-cyan-300">Config: {selectedAn.neutralConfig}</div>
              <div className="p-2 rounded bg-white/5 text-amber-300">
                Common States: {selectedAn.commonOxStates.map((s) => `+${s}`).join(', ')}
              </div>
            </div>
            <p className="text-[11px] text-white/70">{selectedAn.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
