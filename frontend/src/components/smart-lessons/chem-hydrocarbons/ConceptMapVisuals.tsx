'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Flame,
  RotateCw,
  GitMerge,
  ShieldAlert,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import {
  computeIHD,
  computeHalogenationProductDistribution,
  computeEthaneTorsionalEnergy_kJ,
  computeButaneConformationalEnergy_kJ,
  OZONOLYSIS_PRESETS,
  classifyHuckelAromaticity,
  EAS_SUBSTITUENTS,
} from './chemHydrocarbonsEngine';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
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
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// ─── VISUALIZER 1: HALOGENATION SELECTIVITY & IHD CLASSIFIER ─────────────────────────────

export function HalogenationAndClassificationVisualizer() {
  const [subTab, setSubTab] = useState<'halogenation' | 'ihd'>('halogenation');

  // Halogenation state
  const [halogen, setHalogen] = useState<'Cl2' | 'Br2'>('Cl2');
  const [nPrimaryH, setNPrimaryH] = useState(9);
  const [nSecondaryH, setNSecondaryH] = useState(0);
  const [nTertiaryH, setNTertiaryH] = useState(1);

  // IHD state
  const [cCount, setCCount] = useState(6);
  const [hCount, setHCount] = useState(6);
  const [xCount, setXCount] = useState(0);

  const halDist = useMemo(() => {
    if (nPrimaryH + nSecondaryH + nTertiaryH <= 0) {
      return {
        pctPrimary: 0,
        pctSecondary: 0,
        pctTertiary: 0,
        majorProduct: 'Set at least one C–H hydrogen',
      };
    }
    return computeHalogenationProductDistribution({
      nPrimaryH,
      nSecondaryH,
      nTertiaryH,
      halogen,
    });
  }, [nPrimaryH, nSecondaryH, nTertiaryH, halogen]);

  const ihdRes = useMemo(
    () => computeIHD({ C: cCount, H: hCount, X: xCount, N: 0 }),
    [cCount, hCount, xCount]
  );

  const applyAlkanePreset = (p: number, s: number, t: number) => {
    setNPrimaryH(p);
    setNSecondaryH(s);
    setNTertiaryH(t);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-sky-400" />
          <span className="text-sm font-bold text-white font-heading">
            Alkane Halogenation Selectivity & Hydrocarbon IHD Studio
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          <button
            type="button"
            onClick={() => setSubTab('halogenation')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'halogenation'
                ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Cl₂ vs Br₂ Selectivity
          </button>
          <button
            type="button"
            onClick={() => setSubTab('ihd')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'ihd'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            IHD & Family Classifier
          </button>
        </div>
      </div>

      {subTab === 'halogenation' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-3 p-3.5 rounded-xl bg-[#080C1F] border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                1. Choose Radical Halogen
              </span>
              <div className="flex gap-1.5">
                {(['Cl2', 'Br2'] as const).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHalogen(h)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                      halogen === h
                        ? h === 'Cl2'
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-white/5 border-white/10 text-white/60'
                    }`}
                  >
                    {h === 'Cl2' ? 'Cl₂ / hν (1 : 3.8 : 5)' : 'Br₂ / hν (1 : 82 : 1600)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyAlkanePreset(6, 2, 0)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-200 cursor-pointer"
              >
                Propane (6×1°, 2×2°)
              </button>
              <button
                type="button"
                onClick={() => applyAlkanePreset(9, 0, 1)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-200 cursor-pointer"
              >
                Isobutane (9×1°, 1×3°)
              </button>
              <button
                type="button"
                onClick={() => applyAlkanePreset(9, 2, 1)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-200 cursor-pointer"
              >
                2-Methylbutane (9, 2, 1)
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between gap-3">
                <span className="text-white/75 w-28">1° Hydrogens ({nPrimaryH})</span>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={nPrimaryH}
                  onChange={(e) => setNPrimaryH(Number(e.target.value))}
                  className="flex-1 accent-sky-400"
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span className="text-white/75 w-28">2° Hydrogens ({nSecondaryH})</span>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={nSecondaryH}
                  onChange={(e) => setNSecondaryH(Number(e.target.value))}
                  className="flex-1 accent-cyan-400"
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span className="text-white/75 w-28">3° Hydrogens ({nTertiaryH})</span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  value={nTertiaryH}
                  onChange={(e) => setNTertiaryH(Number(e.target.value))}
                  className="flex-1 accent-amber-400"
                />
              </label>
            </div>
          </div>

          <div className="space-y-3 p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-wider text-white/45">
                  Statistical × Reactivity Distribution
                </span>
                <span className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/30 text-sky-200 font-semibold">
                  Major: {halDist.majorProduct}
                </span>
              </div>

              {[
                { label: 'Primary (1°)', pct: halDist.pctPrimary, color: 'bg-sky-400' },
                { label: 'Secondary (2°)', pct: halDist.pctSecondary, color: 'bg-cyan-400' },
                { label: 'Tertiary (3°)', pct: halDist.pctTertiary, color: 'bg-amber-400' },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/75">{bar.label}</span>
                    <span className="font-mono text-white font-semibold">{bar.pct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full ${bar.color} transition-all duration-300`}
                      style={{ width: `${Math.min(100, Math.max(0, bar.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-[11px] text-white/70">
              {halogen === 'Cl2'
                ? 'Chlorine is hyper-reactive (exothermic H-abstraction, early TS) → poor selectivity; lots of 1° H can beat a single 3° H!'
                : 'Bromine is endothermic in H-abstraction (late radical-like TS, Hammond postulate) → 3° > 2° >> 1° selectivity (>99% 3° on isobutane).'}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-3 p-3.5 rounded-xl bg-[#080C1F] border border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {[
                { name: 'n-Hexane (C₆H₁₄)', c: 6, h: 14, x: 0 },
                { name: 'Cyclohexane (C₆H₁₂)', c: 6, h: 12, x: 0 },
                { name: 'Propyne (C₃H₄)', c: 3, h: 4, x: 0 },
                { name: 'Benzene (C₆H₆)', c: 6, h: 6, x: 0 },
                { name: 'Naphthalene (C₁₀H₈)', c: 10, h: 8, x: 0 },
              ].map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setCCount(p.c);
                    setHCount(p.h);
                    setXCount(p.x);
                  }}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-200 cursor-pointer"
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div className="space-y-2 text-xs">
              <label className="flex items-center justify-between gap-3">
                <span className="text-white/75 w-24">Carbons ({cCount})</span>
                <input
                  type="range"
                  min={1}
                  max={14}
                  value={cCount}
                  onChange={(e) => setCCount(Number(e.target.value))}
                  className="flex-1 accent-cyan-400"
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span className="text-white/75 w-24">Hydrogens ({hCount})</span>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={hCount}
                  onChange={(e) => setHCount(Number(e.target.value))}
                  className="flex-1 accent-sky-400"
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span className="text-white/75 w-24">Halogens ({xCount})</span>
                <input
                  type="range"
                  min={0}
                  max={6}
                  value={xCount}
                  onChange={(e) => setXCount(Number(e.target.value))}
                  className="flex-1 accent-purple-400"
                />
              </label>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase text-white/45">Formula</div>
                <div className="text-lg font-bold text-white font-mono">
                  C{cCount}H{hCount}
                  {xCount > 0 ? `X${xCount}` : ''}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono uppercase text-white/45">Computed IHD</div>
                <div
                  className={`text-2xl font-bold font-mono ${
                    ihdRes.validEvenParity ? 'text-cyan-300' : 'text-rose-400'
                  }`}
                >
                  {ihdRes.ihd}
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-xs text-white/75">
              {!ihdRes.validEvenParity
                ? 'Odd hydrogen + halogen count cannot form a neutral closed-shell hydrocarbon (radical or invalid valence).'
                : ihdRes.ihd === 0
                  ? 'IHD = 0 → Open-chain saturated alkane (all sp³ carbons, zero π bonds or rings).'
                  : ihdRes.ihd === 1
                    ? 'IHD = 1 → One C=C double bond (alkene) OR one ring (cycloalkane).'
                    : ihdRes.ihd === 2
                      ? 'IHD = 2 → One C≡C triple bond, or two C=C bonds (diene), or ring + C=C, or bicyclic core.'
                      : ihdRes.ihd >= 4
                        ? `IHD = ${ihdRes.ihd} (≥ 4) → Strongly points to a benzenoid aromatic ring (1 ring + 3 π bonds = 4 IHD) plus additional unsaturation.`
                        : `IHD = ${ihdRes.ihd} → Combination of rings and π bonds totalling ${ihdRes.ihd}.`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 2: NEWMAN CONFORMATIONAL DIHEDRAL EXPLORER ───────────────────────────────

export function NewmanConformationVisualizer() {
  const [molecule, setMolecule] = useState<'ethane' | 'butane'>('butane');
  const [angleDeg, setAngleDeg] = useState<number>(180);

  const energyData = useMemo(() => {
    if (molecule === 'ethane') {
      const e = computeEthaneTorsionalEnergy_kJ(angleDeg);
      const isMin = angleDeg % 120 === 60;
      const isMax = angleDeg % 120 === 0;
      return {
        energy: e,
        label: isMin
          ? 'Staggered Conformation (0 kJ/mol Minimum)'
          : isMax
            ? 'Eclipsed Conformation (12.5 kJ/mol Peak)'
            : 'Skew / Intermediate Rotamer',
      };
    }
    const res = computeButaneConformationalEnergy_kJ(angleDeg);
    return { energy: res.energy_kJ_mol, label: res.conformerName };
  }, [molecule, angleDeg]);

  const maxY = molecule === 'ethane' ? 14 : 21;

  // Build SVG path for 0..360 curve
  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 6) {
      const x = 30 + (deg / 360) * 260;
      const val =
        molecule === 'ethane'
          ? computeEthaneTorsionalEnergy_kJ(deg)
          : computeButaneConformationalEnergy_kJ(deg).energy_kJ_mol;
      const y = 135 - (val / maxY) * 105;
      pts.push(`${deg === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [molecule, maxY]);

  const dotX = 30 + (angleDeg / 360) * 260;
  const dotY = 135 - (energyData.energy / maxY) * 105;

  // Newman coordinates (center 95, 95)
  const cx = 95;
  const cy = 95;
  const backAngles = [270, 30, 150]; // 270 deg = straight UP in SVG screen coords
  const frontAngles = [270 + angleDeg, 30 + angleDeg, 150 + angleDeg];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-teal-400" />
          <span className="text-sm font-bold text-white font-heading">
            Interactive Newman Projection & Torsional Potential Explorer
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {(['ethane', 'butane'] as const).map((mol) => (
            <button
              key={mol}
              type="button"
              onClick={() => setMolecule(mol)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                molecule === mol
                  ? 'bg-teal-500/20 text-teal-200 border border-teal-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {mol === 'ethane' ? 'Ethane (C₂H₆)' : 'n-Butane (C₄H₁₀)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* SVG Newman Projection */}
        <div className="lg:col-span-5 p-3 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col items-center">
          <div className="text-[11px] font-mono text-white/50 mb-1">
            Newman View (Front C{molecule === 'butane' ? '2' : '1'} → Back C{molecule === 'butane' ? '3' : '2'})
          </div>
          <svg viewBox="0 0 190 190" className="w-44 h-44">
            <circle cx={cx} cy={cy} r={34} fill="none" stroke="rgba(168,85,247,0.5)" strokeWidth="2" />
            {/* Back carbon bonds starting at circle circumference */}
            {backAngles.map((a, idx) => {
              const rad = (a * Math.PI) / 180;
              const x1 = cx + 34 * Math.cos(rad);
              const y1 = cy + 34 * Math.sin(rad);
              const x2 = cx + 66 * Math.cos(rad);
              const y2 = cy + 66 * Math.sin(rad);
              const lx = cx + 77 * Math.cos(rad);
              const ly = cy + 77 * Math.sin(rad);
              const isMe = molecule === 'butane' && idx === 0;
              return (
                <g key={`b-${idx}`}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight={isMe ? '700' : '500'}
                    fill={isMe ? '#F59E0B' : '#C4B5FD'}
                  >
                    {isMe ? 'CH₃' : 'H'}
                  </text>
                </g>
              );
            })}
            {/* Front carbon bonds from center */}
            {frontAngles.map((a, idx) => {
              const offsetA = a + 3; // slight 3-deg offset so eclipsed lines stay distinguishable
              const rad = (offsetA * Math.PI) / 180;
              const x2 = cx + 58 * Math.cos(rad);
              const y2 = cy + 58 * Math.sin(rad);
              const lx = cx + 72 * Math.cos(rad);
              const ly = cy + 72 * Math.sin(rad);
              const isMe = molecule === 'butane' && idx === 0;
              return (
                <g key={`f-${idx}`}>
                  <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#2DD4BF" strokeWidth="3" strokeLinecap="round" />
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight={isMe ? '700' : '500'}
                    fill={isMe ? '#38BDF8' : '#99F6E4'}
                  >
                    {isMe ? 'CH₃' : 'H'}
                  </text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={4} fill="#2DD4BF" />
          </svg>
        </div>

        {/* SVG Energy Diagram + Controls */}
        <div className="lg:col-span-7 space-y-3 p-3.5 rounded-xl bg-[#080C1F] border border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono text-white/45">
                Dihedral Angle θ = <strong className="text-teal-300">{angleDeg}°</strong>
              </div>
              <div className="text-sm font-bold text-white">{energyData.label}</div>
            </div>
            <div className="px-3 py-1 rounded-xl bg-teal-500/15 border border-teal-400/35 text-xs font-mono text-teal-200">
              ΔE = {energyData.energy.toFixed(1)} kJ/mol
            </div>
          </div>

          <svg viewBox="0 0 310 155" className="w-full h-40 bg-black/35 rounded-xl border border-white/10">
            <line x1={30} y1={135} x2={290} y2={135} stroke="rgba(255,255,255,0.2)" />
            <line x1={30} y1={20} x2={30} y2={135} stroke="rgba(255,255,255,0.2)" />
            <path d={curvePath} fill="none" stroke="#2DD4BF" strokeWidth="2.5" />
            <line x1={dotX} y1={dotY} x2={dotX} y2={135} stroke="rgba(56,189,248,0.4)" strokeDasharray="3 3" />
            <circle cx={dotX} cy={dotY} r={5} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x={30} y={149} fontSize="9" fill="rgba(255,255,255,0.5)" textAnchor="middle">0°</text>
            <text x={95} y={149} fontSize="9" fill="rgba(255,255,255,0.5)" textAnchor="middle">90°</text>
            <text x={160} y={149} fontSize="9" fill="rgba(255,255,255,0.5)" textAnchor="middle">180°</text>
            <text x={225} y={149} fontSize="9" fill="rgba(255,255,255,0.5)" textAnchor="middle">270°</text>
            <text x={290} y={149} fontSize="9" fill="rgba(255,255,255,0.5)" textAnchor="middle">360°</text>
          </svg>

          <input
            type="range"
            min={0}
            max={360}
            step={5}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-teal-400"
          />

          <div className="flex flex-wrap gap-1.5">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <button
                key={deg}
                type="button"
                onClick={() => setAngleDeg(deg)}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                  angleDeg === deg
                    ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {deg}° {deg === 180 ? '(Anti)' : deg === 60 || deg === 300 ? '(Gauche)' : deg === 0 ? '(Syn)' : ''}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── VISUALIZER 3: ALKENE / ALKYNE REACTION & OZONOLYSIS STUDIO ──────────────────────────

export function AlkeneAlkynePathwayVisualizer() {
  const [tab, setTab] = useState<'regio' | 'ozonolysis' | 'alkyne'>('regio');
  const [hx, setHx] = useState<'HBr' | 'HCl' | 'HI'>('HBr');
  const [peroxide, setPeroxide] = useState(true);
  const [ozId, setOzId] = useState(OZONOLYSIS_PRESETS[0].id);
  const [alkyneBase, setAlkyneBase] = useState<'NaNH2' | 'NaOH'>('NaNH2');

  const ozSelected = OZONOLYSIS_PRESETS.find((o) => o.id === ozId) || OZONOLYSIS_PRESETS[0];

  const isKharaschActive = hx === 'HBr' && peroxide;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GitMerge className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-bold text-white font-heading">
            Alkene Regioselectivity, Ozonolysis & Alkyne Acidity Simulator
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'regio', label: 'Markovnikov / ROOR' },
            { id: 'ozonolysis', label: 'Ozonolysis & cis/trans' },
            { id: 'alkyne', label: 'Alkyne sp & Kucherov' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as any)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                tab === t.id
                  ? 'bg-purple-500/20 text-purple-200 border border-purple-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'regio' && (
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/60">Reagent:</span>
              {(['HBr', 'HCl', 'HI'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setHx(r)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    hx === r
                      ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPeroxide((p) => !p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                peroxide
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Benzoyl Peroxide (ROOR): {peroxide ? 'PRESENT' : 'ABSENT'}
            </button>
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <div className="text-xs text-white/50 font-mono">Substrate: Propene (CH₃–CH=CH₂)</div>
            <div className="text-sm font-bold text-white flex flex-wrap items-center gap-2">
              <span className="text-cyan-300">CH₃–CH=CH₂ + {hx}</span>
              <span>→</span>
              <span className={isKharaschActive ? 'text-amber-300' : 'text-emerald-300'}>
                {isKharaschActive
                  ? 'CH₃–CH₂–CH₂Br (1-Bromopropane • Anti-Markovnikov)'
                  : `CH₃–CH(${hx.slice(1)})–CH₃ (2-${hx === 'HBr' ? 'Bromo' : hx === 'HCl' ? 'Chloro' : 'Iodo'}propane • Markovnikov)`}
              </span>
            </div>
            <p className="text-xs text-white/70">
              {isKharaschActive
                ? 'Br· adds to terminal CH₂= forming the more stable 2° radical (CH₃–CH·–CH₂Br), followed by H-abstraction from HBr.'
                : peroxide && hx !== 'HBr'
                  ? `TRAP AVOIDED: ${hx} does NOT undergo the Kharasch peroxide shift because one free-radical propagation step is endothermic, so ionic 2° carbocation (Markovnikov) addition prevails.`
                  : 'Ionic electrophilic addition creates the more stable 2° carbocation CH₃–CH⁺–CH₃ prior to halide attack.'}
            </p>
          </div>
        </div>
      )}

      {tab === 'ozonolysis' && (
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {OZONOLYSIS_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setOzId(p.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  ozId === p.id
                    ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {p.alkeneName}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
            <div className="text-xs font-mono text-white/50">
              Reductive Cleavage: (1) O₃, (2) Zn / H₂O
            </div>
            <div className="text-sm font-bold text-white">
              <span className="text-cyan-300">{ozSelected.alkeneStructure}</span> →{' '}
              <span className="text-emerald-300">{ozSelected.products}</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
              <strong className="text-cyan-300">Lindlar (Pd/CaCO₃ + quinoline):</strong> Syn H₂ delivery converts 2-butyne → <strong>cis-but-2-ene</strong> (μ = 0.33 D, higher bp 277 K).
            </div>
            <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
              <strong className="text-purple-300">Birch (Na / liq. NH₃):</strong> Anti radical-anion transfer converts 2-butyne → <strong>trans-but-2-ene</strong> (μ = 0 D, higher mp 167 K).
            </div>
          </div>
        </div>
      )}

      {tab === 'alkyne' && (
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-white/75">
              Deprotonate Terminal Alkyne (HC≡CH, pKa ≈ 25) using:
            </span>
            <div className="flex gap-1.5">
              {(['NaNH2', 'NaOH'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setAlkyneBase(b)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    alkyneBase === b
                      ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {b === 'NaNH2' ? 'NaNH₂ / liq. NH₃' : 'Aqueous NaOH'}
                </button>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs space-y-1.5">
            {alkyneBase === 'NaNH2' ? (
              <div className="text-emerald-300 font-semibold">
                REACTION PROCEEDS: NH₃ (pKa ≈ 38) is a much weaker acid than HC≡CH (pKa ≈ 25), so NaNH₂ quantitatively forms sodium acetylide (HC≡C⁻Na⁺) for chain-lengthening SN2 reactions!
              </div>
            ) : (
              <div className="text-rose-300 font-semibold">
                NO SUBSTANTIAL REACTION: H₂O (pKa 15.7) is a STRONGER acid than HC≡CH (pKa 25), so equilibrium lies completely to the left against OH⁻.
              </div>
            )}
            <div className="text-white/70 pt-1">
              Kucherov hydration (H₂O, HgSO₄/H₂SO₄, 333 K): <strong>Ethyne → Ethanal</strong>, whereas <strong>Propyne → Propanone</strong> via Markovnikov enol tautomerism.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 4: HÜCKEL AROMATICITY, EAS STUDIO & PAH TOXICITY ─────────────────────────

export function HuckelEasAndToxicityVisualizer() {
  const [subTab, setSubTab] = useState<'huckel' | 'eas' | 'pah'>('huckel');

  // Hückel state
  const [piElectrons, setPiElectrons] = useState(6);
  const [isCyclic, setIsCyclic] = useState(true);
  const [isPlanar, setIsPlanar] = useState(true);
  const [isFullyConjugated, setIsFullyConjugated] = useState(true);

  // EAS state
  const [easId, setEasId] = useState(EAS_SUBSTITUENTS[2].id);

  // PAH state
  const [pahIndex, setPahIndex] = useState(0);

  const huckelRes = useMemo(
    () =>
      classifyHuckelAromaticity({
        piElectrons,
        isCyclic,
        isPlanar,
        isFullyConjugated,
      }),
    [piElectrons, isCyclic, isPlanar, isFullyConjugated]
  );

  const selectedEas = EAS_SUBSTITUENTS.find((s) => s.id === easId) || EAS_SUBSTITUENTS[0];

  const PAH_CARDS = [
    {
      name: 'Benzene (C₆H₆)',
      rings: '1 aromatic ring (6π)',
      source: 'Industrial solvent, gasoline fumes, petrochemical vapours',
      mechanism: 'Oxidised in bone marrow to benzene oxide/benzoquinone → hematotoxic & leukemogenic (aplastic anaemia).',
    },
    {
      name: 'Benzo[a]pyrene (C₂₀H₁₂)',
      rings: '5 fused rings (20π)',
      source: 'Incomplete combustion of tobacco, coal, diesel, charred food',
      mechanism: 'CYP450 + epoxide hydrolase converts it into a bay-region diol-epoxide that intercalates and covalently binds DNA guanine.',
    },
    {
      name: '1,2-Benzanthracene & 3-Methylcholanthrene',
      rings: '4–5 fused rings',
      source: 'Coal tar, soot, exhaust emissions',
      mechanism: 'Classic IUPAC NCERT carcinogenic PAHs disrupting cellular replication and triggering point mutations.',
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold text-white font-heading">
            Hückel (4n+2)π Classifier, EAS Directing & PAH Toxicity Lab
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'huckel', label: 'Hückel Classifier' },
            { id: 'eas', label: 'EAS Directing' },
            { id: 'pah', label: 'PAH Toxicity' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === t.id
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'huckel' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-3 p-3.5 rounded-xl bg-[#080C1F] border border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Cyclopropenyl⁺ (2π)', pi: 2, c: true, p: true, conj: true },
                { label: 'Cyclobutadiene (4π)', pi: 4, c: true, p: true, conj: true },
                { label: 'Benzene / Cp⁻ (6π)', pi: 6, c: true, p: true, conj: true },
                { label: 'COT Tub (8π)', pi: 8, c: true, p: false, conj: true },
                { label: 'Naphthalene (10π)', pi: 10, c: true, p: true, conj: true },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setPiElectrons(preset.pi);
                    setIsCyclic(preset.c);
                    setIsPlanar(preset.p);
                    setIsFullyConjugated(preset.conj);
                  }}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-amber-200 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { label: 'Cyclic', val: isCyclic, set: setIsCyclic },
                { label: 'Planar', val: isPlanar, set: setIsPlanar },
                { label: 'Fully Conjugated', val: isFullyConjugated, set: setIsFullyConjugated },
              ].map((chk) => (
                <button
                  key={chk.label}
                  type="button"
                  onClick={() => chk.set(!chk.val)}
                  className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                    chk.val
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                      : 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                  }`}
                >
                  {chk.val ? '✓ ' : '✗ '}
                  {chk.label}
                </button>
              ))}
            </div>

            <label className="flex items-center justify-between gap-3 text-xs">
              <span className="text-white/75">Delocalised π e⁻ ({piElectrons})</span>
              <input
                type="range"
                min={0}
                max={14}
                step={1}
                value={piElectrons}
                onChange={(e) => setPiElectrons(Number(e.target.value))}
                className="flex-1 accent-amber-400"
              />
            </label>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-white/45">Verdict</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  huckelRes.classification === 'Aromatic'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : huckelRes.classification === 'Anti-Aromatic'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-500/20 border-slate-400 text-slate-200'
                }`}
              >
                {huckelRes.classification}
              </span>
            </div>
            <p className="text-xs text-white/75 leading-relaxed">{huckelRes.reason}</p>
            <div className="text-[11px] font-mono text-amber-200/80 bg-black/40 p-2 rounded-lg border border-white/10">
              {huckelRes.classification === 'Aromatic'
                ? 'Exceptional resonance stabilisation (~150 kJ/mol in benzene) → prefers substitution over addition.'
                : huckelRes.classification === 'Anti-Aromatic'
                  ? '4nπ planar loop puts a pair of electrons in degenerate non-bonding/anti-bonding MOs → pucker or dimerise!'
                  : 'Breaks at least one structural gate (cyclic / planar / uninterrupted sp²-sp loop).'}
            </div>
          </div>
        </div>
      )}

      {subTab === 'eas' && (
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {EAS_SUBSTITUENTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setEasId(s.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  easId === s.id
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {s.group}
              </button>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-white">{selectedEas.group} on Benzene</span>
              <div className="flex gap-2 text-xs font-mono">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-amber-300">
                  {selectedEas.effect}
                </span>
                <span
                  className={`px-2 py-0.5 rounded border font-bold ${
                    selectedEas.orientation === 'ortho / para'
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      : 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                  }`}
                >
                  Directs: {selectedEas.orientation}
                </span>
              </div>
            </div>
            <p className="text-xs text-white/75">{selectedEas.electronicDriver}</p>
          </div>
        </div>
      )}

      {subTab === 'pah' && (
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {PAH_CARDS.map((card, i) => (
              <button
                key={card.name}
                type="button"
                onClick={() => setPahIndex(i)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  pahIndex === i
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {card.name}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <strong className="text-sm text-rose-200">{PAH_CARDS[pahIndex].name}</strong>
              <span className="font-mono text-white/50">{PAH_CARDS[pahIndex].rings}</span>
            </div>
            <p className="text-white/70">
              <strong className="text-white/90">Sources:</strong> {PAH_CARDS[pahIndex].source}
            </p>
            <p className="text-rose-200/90">
              <strong className="text-rose-300">Bioactivation Mechanism:</strong>{' '}
              {PAH_CARDS[pahIndex].mechanism}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
