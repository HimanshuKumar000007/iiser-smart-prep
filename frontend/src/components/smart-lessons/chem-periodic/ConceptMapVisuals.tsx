'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  Grid,
  Sparkles,
  TrendingUp,
  Layers,
  Activity,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { ELEMENT_BY_Z } from './elements118Data';
import {
  DOBEREINER_TRIADS,
  MENDELEEV_ANOMALOUS_PAIRS,
  MENDELEEV_PREDICTIONS,
  OXIDE_CLASSIFICATION_DATA,
  TEN_ELECTRON_ISO_SERIES,
  computeHannaySmythIonicPercent,
  computeSlaterValenceEstimate,
  convertEgHConvention,
  evaluateIsoelectronicSeries,
  generateIupacSystematicName,
  getPeriodTrendRecords,
  parseConfigurationToPosition,
} from './periodicityEngine';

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
// 1. Historical Genesis & IUPAC Z > 100 Naming Visualizer
// =============================================================================

export function GenesisAndIupacNamingVisualizer() {
  const [tab, setTab] = useState<'triads' | 'mendeleev' | 'iupac'>('triads');
  const [triadIdx, setTriadIdx] = useState<number>(0);
  const [iupacZ, setIupacZ] = useState<number>(112);

  const triad = DOBEREINER_TRIADS[triadIdx];
  const triadAvg = (triad.elements[0].approxMass + triad.elements[2].approxMass) / 2;
  const iupacRes = useMemo(() => generateIupacSystematicName(iupacZ), [iupacZ]);

  return (
    <div className="bg-[#080C1F] border border-cyan-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
            <Layers className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Genesis of Periodic Classification &amp; IUPAC Z &gt; 100 Naming Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Test Döbereiner triads, inspect Mendeleev gaps &amp; Moseley inversions, or generate systematic IUPAC names
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'triads', label: 'Döbereiner Triads' },
            { id: 'mendeleev', label: 'Mendeleev vs Z' },
            { id: 'iupac', label: 'IUPAC Z > 100' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                tab === t.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'triads' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-2">
            {DOBEREINER_TRIADS.map((tr, i) => (
              <button
                key={tr.id}
                onClick={() => setTriadIdx(i)}
                className={`px-3 py-1.5 rounded-xl font-mono border cursor-pointer ${
                  triadIdx === i
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono">
            {triad.elements.map((el, i) => (
              <div
                key={el.symbol}
                className={`p-3 rounded-xl border text-center ${
                  i === 1
                    ? 'bg-amber-500/10 border-amber-400/40'
                    : 'bg-[#050816] border-white/10'
                }`}
              >
                <span className="text-[10px] text-white/50 block">
                  {i === 0 ? 'Lightest (A₁)' : i === 1 ? 'Middle Element (A₂)' : 'Heaviest (A₃)'}
                </span>
                <strong className="text-base text-white">{el.symbol}</strong>
                <span className="block text-cyan-300 mt-0.5">{el.approxMass} u</span>
              </div>
            ))}
            <div className="p-3 rounded-xl bg-[#050816] border border-emerald-500/30 text-center">
              <span className="text-[10px] text-emerald-400 block">Arithmetic Mean (A₁+A₃)/2</span>
              <strong className="text-lg text-emerald-300">{triadAvg.toFixed(2)} u</strong>
              <span className="text-[10px] text-white/50 block mt-0.5">Actual: {triad.elements[1].approxMass} u</span>
            </div>
          </div>
          <p className="text-[11px] text-white/65">{triad.notes}</p>
        </div>
      )}

      {tab === 'mendeleev' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase block">
              Mendeleev&apos;s Eka-Predictions Validated
            </span>
            {MENDELEEV_PREDICTIONS.map((p) => (
              <div key={p.z} className="flex items-center justify-between p-2 rounded-lg bg-white/5 font-mono">
                <span className="text-white/70">{p.historicalName}</span>
                <span className="text-white/30">➔</span>
                <strong className="text-emerald-300">
                  {p.discoveredElement} ({p.symbol}, Z={p.z})
                </strong>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
              Mass-Inverted Pairs Fixed by Moseley Z Order
            </span>
            {MENDELEEV_ANOMALOUS_PAIRS.map((pair) => (
              <div key={pair.pair} className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <div className="flex justify-between font-mono font-bold text-white">
                  <span>{pair.pair}</span>
                  <span className="text-amber-300">
                    {pair.first.mass}u (Z={pair.first.z}) → {pair.second.mass}u (Z={pair.second.z})
                  </span>
                </div>
                <p className="text-[11px] text-white/60">{pair.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'iupac' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs items-center">
          <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[101, 109, 112, 114, 118, 119, 120].map((num) => (
                <button
                  key={num}
                  onClick={() => setIupacZ(num)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                    iupacZ === num
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  Z={num}
                </button>
              ))}
            </div>
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">Atomic Number Z</span>
                <strong className="text-white">{iupacZ}</strong>
              </div>
              <input
                type="range"
                min={101}
                max={125}
                value={iupacZ}
                onChange={(e) => setIupacZ(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          </div>

          <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            {iupacRes.valid && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-white/50 uppercase block">
                      IUPAC Systematic Name &amp; Symbol
                    </span>
                    <strong className="text-lg text-emerald-300 font-heading">
                      {iupacRes.systematicName} ({iupacRes.systematicSymbol})
                    </strong>
                  </div>
                  {iupacRes.officialElement && (
                    <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono font-bold">
                      Official: {iupacRes.officialElement.name} ({iupacRes.officialElement.symbol})
                    </span>
                  )}
                </div>
                <div className="p-2 rounded-lg bg-white/5 font-mono text-[11px] text-cyan-300">
                  Digit roots: {iupacRes.parts?.join(' + ')} + ium
                </div>
                {iupacRes.elisionApplied && iupacRes.elisionApplied.length > 0 && (
                  <div className="text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/20 p-2 rounded-lg">
                    Elision applied: {iupacRes.elisionApplied.join('; ')}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 2. Electronic Configuration -> Period / Group / Block Predictor
// =============================================================================

const CONFIG_PRESETS = [
  { label: 'Carbon [He] 2s2 2p2', cfg: '[He] 2s2 2p2' },
  { label: 'Chromium [Ar] 3d5 4s1', cfg: '[Ar] 3d5 4s1' },
  { label: 'Helium 1s2 (Exception)', cfg: '1s2' },
  { label: 'Palladium [Kr] 4d10', cfg: '[Kr] 4d10' },
  { label: 'Gadolinium [Xe] 4f7 5d1 6s2', cfg: '[Xe] 4f7 5d1 6s2' },
];

export function ConfigToBlockPositionVisualizer() {
  const [configStr, setConfigStr] = useState<string>('[Ar] 3d5 4s1');

  const parsed = useMemo(() => parseConfigurationToPosition(configStr), [configStr]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
            <Grid className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Electronic Configuration ➔ Period, Group &amp; Block Mapper
            </h4>
            <p className="text-[11px] text-white/50">
              Decode valence shells into Period, Group, and s/p/d/f block while catching He (1s²) and Pd (4d¹⁰ 5s⁰) edge cases
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CONFIG_PRESETS.map((p) => (
          <button
            key={p.cfg}
            onClick={() => setConfigStr(p.cfg)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              configStr === p.cfg
                ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
        <div className="md:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <label className="text-[10px] font-mono text-white/50 uppercase block">
            Ground-State Configuration String
          </label>
          <input
            type="text"
            value={configStr}
            onChange={(e) => setConfigStr(e.target.value)}
            placeholder="e.g. [Ne] 3s2 3p5"
            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-amber-400"
          />
          <p className="text-[11px] text-white/55 leading-relaxed font-mono">
            Quick rules: Period = max(n) | s-group = n_s | p-group = 12 + n_p | d-group = n_(n−1)d + n_ns.
          </p>
        </div>

        <div className="md:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          {parsed.valid && parsed.element ? (
            <>
              <div className="grid grid-cols-4 gap-2 font-mono text-center">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Element (Z)</span>
                  <strong className="text-amber-300 text-sm">
                    {parsed.element.symbol} ({parsed.element.z})
                  </strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Period</span>
                  <strong className="text-cyan-300 text-sm">{parsed.period}</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Group</span>
                  <strong className="text-emerald-300 text-sm">
                    {parsed.group ?? 'f-series'}
                  </strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Block</span>
                  <strong className="text-purple-300 text-sm uppercase">{parsed.block}-block</strong>
                </div>
              </div>
              <p className="text-[11px] text-white/75 leading-relaxed">{parsed.reasoning}</p>
            </>
          ) : (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200">
              {parsed.error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 3. Zeff Shielding, Covalent Size & Isoelectronic Contraction Visualizer
// =============================================================================

export function ZeffAndRadiusTrendVisualizer() {
  const [mode, setMode] = useState<'period_radius' | 'isoelectronic'>('period_radius');
  const [period, setPeriod] = useState<2 | 3>(2);
  const [focusZ, setFocusZ] = useState<number>(6);

  const periodElements = useMemo(() => getPeriodTrendRecords(period).filter((e) => e.covRadiusPm !== null), [period]);
  const slaterRes = useMemo(() => computeSlaterValenceEstimate(focusZ), [focusZ]);
  const isoRes = useMemo(() => evaluateIsoelectronicSeries(TEN_ELECTRON_ISO_SERIES), []);

  const svgPoints = useMemo(() => {
    const vals = periodElements.map((e) => e.covRadiusPm ?? 100);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(10, maxV - minV);
    return periodElements.map((el, i) => {
      const x = 28 + (i / Math.max(1, periodElements.length - 1)) * 272;
      const y = 122 - (((el.covRadiusPm ?? minV) - minV) / span) * 92;
      return { el, x, y };
    });
  }, [periodElements]);

  return (
    <div className="bg-[#080C1F] border border-emerald-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
            <TrendingUp className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Effective Nuclear Charge (Z_eff) &amp; Atomic/Isoelectronic Size Explorer
            </h4>
            <p className="text-[11px] text-white/50">
              Inspect covalent radius shrinkage across Periods 2–3 alongside Slater screening and 10e⁻ isoelectronic series
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMode('period_radius')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              mode === 'period_radius'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Period Size &amp; Z_eff
          </button>
          <button
            onClick={() => setMode('isoelectronic')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              mode === 'isoelectronic'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Isoelectronic 10e⁻
          </button>
        </div>
      </div>

      {mode === 'period_radius' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
          <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex gap-2">
              {([2, 3] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setPeriod(p);
                    setFocusZ(p === 2 ? 6 : 14);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-mono border cursor-pointer ${
                    period === p
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  Period {p}
                </button>
              ))}
            </div>

            {slaterRes.valid && ELEMENT_BY_Z[focusZ] && (
              <div className="space-y-2 font-mono">
                <div className="text-amber-300 font-bold">
                  Focus: {ELEMENT_BY_Z[focusZ].name} (Z={focusZ}, {slaterRes.targetGroup})
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Shielding σ</span>
                    <strong className="text-purple-300 text-sm">{slaterRes.S}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Z_eff = Z − σ</span>
                    <strong className="text-emerald-300 text-sm">{slaterRes.zeff}</strong>
                  </div>
                </div>
                <div className="text-[11px] text-cyan-300">
                  Covalent Radius r_cov = {ELEMENT_BY_Z[focusZ].covRadiusPm} pm
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4 space-y-1">
            <span className="text-[10px] font-mono text-white/50">
              Click any element node along Period {period} covalent radius trend (pm)
            </span>
            <svg viewBox="0 0 325 148" className="w-full h-auto">
              <polyline
                fill="none"
                stroke="#10B981"
                strokeWidth="2.2"
                points={svgPoints.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
              />
              {svgPoints.map((pt) => {
                const isFocus = pt.el.z === focusZ;
                return (
                  <g key={pt.el.z} onClick={() => setFocusZ(pt.el.z)} className="cursor-pointer">
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isFocus ? 6.5 : 4.5}
                      fill={isFocus ? '#F59E0B' : '#38BDF8'}
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 10}
                      textAnchor="middle"
                      fill={isFocus ? '#FCD34D' : '#CBD5E1'}
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {pt.el.symbol}
                    </text>
                    <text
                      x={pt.x}
                      y="142"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      {pt.el.covRadiusPm}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-4 text-xs">
          {isoRes.valid && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-cyan-300 font-bold">
                  All species share {isoRes.electronCount} electrons (1s² 2s² 2p⁶)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-200 font-mono">
                  Size Order: {isoRes.orderNotation}
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2 items-end pt-2">
                {isoRes.orderedLargestToSmallest.map((sp, i) => {
                  const circleSizePx = 50 - i * 5;
                  return (
                    <div key={sp.label} className="flex flex-col items-center gap-1.5 font-mono">
                      <div
                        className="rounded-full bg-gradient-to-br from-purple-500/40 to-cyan-500/40 border border-cyan-300/60 flex items-center justify-center text-white font-bold shadow-md"
                        style={{ width: `${circleSizePx}px`, height: `${circleSizePx}px`, fontSize: '10px' }}
                      >
                        {sp.label}
                      </div>
                      <span className="text-[10px] text-white/50">Z={sp.z}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 4. IE1 Kinks, Electron Gain Anomalies, Electronegativity & Oxide Character
// =============================================================================

export function PeriodicEnergeticsAndOxidesVisualizer() {
  const [tab, setTab] = useState<'ie1' | 'egh' | 'oxides'>('ie1');
  const [period, setPeriod] = useState<2 | 3>(2);
  const [convMode, setConvMode] = useState<'signed_enthalpy' | 'energy_released_ea'>('signed_enthalpy');
  const [chiA, setChiA] = useState<number>(3.98);
  const [chiB, setChiB] = useState<number>(0.93);

  const ieElements = useMemo(() => getPeriodTrendRecords(period).filter((e) => e.ie1KjMol !== null), [period]);
  const iePoints = useMemo(() => {
    const vals = ieElements.map((e) => e.ie1KjMol ?? 500);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(100, maxV - minV);
    return ieElements.map((el, i) => {
      const x = 28 + (i / Math.max(1, ieElements.length - 1)) * 272;
      const y = 122 - (((el.ie1KjMol ?? minV) - minV) / span) * 90;
      return { el, x, y };
    });
  }, [ieElements]);

  const fConv = useMemo(() => convertEgHConvention(ELEMENT_BY_Z[9]?.egH1KjMol ?? -328, convMode), [convMode]);
  const clConv = useMemo(() => convertEgHConvention(ELEMENT_BY_Z[17]?.egH1KjMol ?? -349, convMode), [convMode]);
  const oConv = useMemo(() => convertEgHConvention(ELEMENT_BY_Z[8]?.egH1KjMol ?? -141, convMode), [convMode]);
  const sConv = useMemo(() => convertEgHConvention(ELEMENT_BY_Z[16]?.egH1KjMol ?? -200, convMode), [convMode]);
  const ionicRes = useMemo(() => computeHannaySmythIonicPercent(chiA, chiB), [chiA, chiB]);

  return (
    <div className="bg-[#080C1F] border border-purple-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <Activity className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              IE₁ Kinks, Electron Gain Exceptions, Bond Polarity &amp; Oxide Periodicity
            </h4>
            <p className="text-[11px] text-white/50">
              Visualize Be &gt; B &amp; N &gt; O ionization jumps, Cl vs F compactness effect, and Period 3 oxide acid-base shift
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'ie1', label: 'IE₁ Trend & Kinks' },
            { id: 'egh', label: 'Cl vs F Δ_egH' },
            { id: 'oxides', label: 'Oxides & Δχ Polarity' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                tab === t.id
                  ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'ie1' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
          <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex gap-2">
              {([2, 3] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg font-mono border cursor-pointer ${
                    period === p
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  Period {p}
                </button>
              ))}
            </div>
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Two Hallmark Ionization Exceptions</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                1) <strong>{period === 2 ? 'Be > B' : 'Mg > Al'}</strong>: Removing an outer{' '}
                {period}p¹ electron is easier than removing a penetrating filled {period}s² electron.
                <br />
                2) <strong>{period === 2 ? 'N > O' : 'P > S'}</strong>: Half-filled{' '}
                {period}p³ stability resists loss, whereas {period}p⁴ has e⁻–e⁻ spin-pairing repulsion.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#050816] border border-white/10 rounded-xl p-4">
            <svg viewBox="0 0 325 148" className="w-full h-auto">
              <polyline
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.2"
                points={iePoints.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
              />
              {iePoints.map((pt) => (
                <g key={pt.el.z}>
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#38BDF8" />
                  <text x={pt.x} y={pt.y - 9} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
                    {pt.el.symbol}
                  </text>
                  <text x={pt.x} y="142" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                    {pt.el.ie1KjMol}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      )}

      {tab === 'egh' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-white/70">Toggle IUPAC signed enthalpy (Δ_egH) vs energy-released Electron Affinity (EA):</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setConvMode('signed_enthalpy')}
                className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                  convMode === 'signed_enthalpy'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                Signed Δ_egH
              </button>
              <button
                onClick={() => setConvMode('energy_released_ea')}
                className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                  convMode === 'energy_released_ea'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                Electron Affinity (−Δ_egH)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
            {[
              { sym: 'F (2p⁵)', res: fConv },
              { sym: 'Cl (3p⁵) — PEAK', res: clConv },
              { sym: 'O (2p⁴)', res: oConv },
              { sym: 'S (3p⁴)', res: sConv },
            ].map((item) => (
              <div key={item.sym} className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50 block">{item.sym}</span>
                <strong className="text-sm text-amber-300 block">{item.res.display}</strong>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 flex items-start gap-2 text-[11px]">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>
              Notice Cl is MORE exothermic than F, and S is MORE exothermic than O: compact 2p orbitals in F/O create strong inter-electronic repulsion when adding an incoming electron! Also 2nd addition O⁻ → O²⁻ (+780 kJ/mol) is strictly endothermic.
            </span>
          </div>
        </div>
      )}

      {tab === 'oxides' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {OXIDE_CLASSIFICATION_DATA.slice(0, 9).map((ox) => (
              <div key={ox.formula} className="p-2.5 rounded-xl bg-[#050816] border border-white/10 space-y-1">
                <div className="flex items-center justify-between font-mono">
                  <strong className="text-white">{ox.formula}</strong>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      ox.nature === 'Basic'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : ox.nature === 'Amphoteric'
                        ? 'bg-amber-500/20 text-amber-300'
                        : ox.nature === 'Acidic'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {ox.nature}
                  </span>
                </div>
                <p className="text-[10px] text-white/55 line-clamp-2">{ox.reactionHint}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <span className="text-[10px] font-mono text-purple-300 uppercase font-bold block">
              Hannay–Smyth % Ionic Character (Δχ)
            </span>
            <div className="grid grid-cols-2 gap-2 font-mono">
              <div>
                <label className="text-[10px] text-white/50 block">Atom A χ (e.g. F=3.98)</label>
                <input
                  type="number"
                  step="0.05"
                  min={0.5}
                  max={4.0}
                  value={chiA}
                  onChange={(e) => setChiA(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block">Atom B χ (e.g. Na=0.93)</label>
                <input
                  type="number"
                  step="0.05"
                  min={0.5}
                  max={4.0}
                  value={chiB}
                  onChange={(e) => setChiB(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                />
              </div>
            </div>
            {ionicRes.valid && (
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono space-y-1">
                <div className="flex justify-between text-white">
                  <span>Δχ = {ionicRes.deltaChi}</span>
                  <strong className="text-emerald-300">{ionicRes.ionicPercent}% Ionic</strong>
                </div>
                <div className="text-[10px] text-white/70 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>{ionicRes.characterLabel}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
