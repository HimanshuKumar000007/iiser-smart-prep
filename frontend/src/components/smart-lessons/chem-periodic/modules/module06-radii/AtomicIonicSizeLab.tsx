import React, { useState } from 'react';
import { CircleDot, RotateCcw } from 'lucide-react';
import {
  ELEMENT_BY_Z,
  TEN_ELECTRON_ISO_SERIES,
  evaluateIsoelectronicSeries,
} from '../../periodicityEngine';

export const AtomicIonicSizeLab: React.FC = () => {
  const [mode, setMode] = useState<'period_trend' | 'group_trend' | 'isoelectronic' | 'atom_vs_ion'>('isoelectronic');
  const [selectedIsoIdx, setSelectedIsoIdx] = useState(1); // O2-
  const [selectedPeriod, setSelectedPeriod] = useState<2 | 3>(2);
  const [selectedIonDemo, setSelectedIonDemo] = useState<'Na' | 'Cl' | 'Fe'>('Na');

  const periodZs = selectedPeriod === 2 ? [3, 4, 5, 6, 7, 8, 9] : [11, 12, 13, 14, 15, 16, 17];
  const group1Zs = [3, 11, 19, 37, 55];

  const isoCheck = evaluateIsoelectronicSeries(TEN_ELECTRON_ISO_SERIES);
  const activeIso = TEN_ELECTRON_ISO_SERIES[selectedIsoIdx];

  const ionDemos = {
    Na: {
      title: 'Cation Contraction: Na → Na⁺',
      left: { label: 'Na atom', z: 11, e: 11, config: '1s² 2s² 2p⁶ 3s¹', relR: 42 },
      right: { label: 'Na⁺ cation', z: 11, e: 10, config: '1s² 2s² 2p⁶', relR: 25 },
      why: 'Removing the outer 3s electron eliminates the entire n=3 shell and lowers inter-electronic repulsion, shrinking radius sharply (r_cation < r_atom).',
    },
    Cl: {
      title: 'Anion Expansion: Cl → Cl⁻',
      left: { label: 'Cl atom', z: 17, e: 17, config: '[Ne] 3s² 3p⁵', relR: 26 },
      right: { label: 'Cl⁻ anion', z: 17, e: 18, config: '[Ne] 3s² 3p⁶', relR: 45 },
      why: 'Adding an 18th electron into the 3p subshell keeps Z = 17 fixed while increasing electron-electron repulsion, expanding the outer cloud (r_anion > r_atom).',
    },
    Fe: {
      title: 'Higher Oxidation Contraction: Fe²⁺ vs Fe³⁺',
      left: { label: 'Fe²⁺ (24 e⁻)', z: 26, e: 24, config: '[Ar] 3d⁶', relR: 34 },
      right: { label: 'Fe³⁺ (23 e⁻)', z: 26, e: 23, config: '[Ar] 3d⁵', relR: 27 },
      why: 'For the same element under comparable coordination and spin state, Fe³⁺ holds fewer electrons under Z = 26, giving smaller ionic radius than Fe²⁺.',
    },
  };
  const activeIonDemo = ionDemos[selectedIonDemo];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <CircleDot className="w-4 h-4" />
            Interactive Lab 06 · Atomic &amp; Ionic Size Comparison Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Visualize covalent radii across periods and groups alongside qualitative cation/anion and isoelectronic contraction.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('isoelectronic');
            setSelectedIsoIdx(1);
            setSelectedPeriod(2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {[
          { id: 'isoelectronic' as const, label: 'Isoelectronic Series (10 e⁻)' },
          { id: 'period_trend' as const, label: 'Across Period (Covalent pm)' },
          { id: 'group_trend' as const, label: 'Down Group 1 (Covalent pm)' },
          { id: 'atom_vs_ion' as const, label: 'Atom vs Cation / Anion' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              mode === m.id
                ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'isoelectronic' && isoCheck.valid && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start items-center p-4 rounded-xl border border-white/10 bg-[#050914]">
            {isoCheck.orderedLargestToSmallest.map((sp, i) => {
              const rPx = 46 - i * 4.5;
              const isSel = i === selectedIsoIdx;
              return (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setSelectedIsoIdx(i)}
                  className={`flex flex-col items-center p-2 rounded-xl transition-all cursor-pointer ${
                    isSel ? 'bg-amber-500/15 ring-1 ring-amber-400' : 'hover:bg-white/5'
                  }`}
                >
                  <div
                    style={{ width: rPx, height: rPx }}
                    className={`rounded-full border flex items-center justify-center font-mono text-[10px] font-bold ${
                      sp.charge < 0
                        ? 'bg-rose-500/20 border-rose-400/50 text-rose-100'
                        : sp.charge > 0
                        ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-100'
                        : 'bg-violet-500/20 border-violet-400/50 text-violet-100'
                    }`}
                  >
                    {sp.label}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 mt-1">Z={sp.z}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">Protons (Z)</div>
              <div className="text-rose-300 font-bold text-base">{activeIso.z}</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">Electrons</div>
              <div className="text-cyan-300 font-bold text-base">10 (1s² 2s² 2p⁶)</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">Order</div>
              <div className="text-amber-300 font-bold text-xs">{isoCheck.orderNotation}</div>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            Note: Circle widths illustrate the qualitative contraction ordering as Z increases for fixed 10 electrons—never mix crystal ionic radii and noble-gas van der Waals radii numerically.
          </p>
        </div>
      )}

      {(mode === 'period_trend' || mode === 'group_trend') && (
        <div className="space-y-4">
          {mode === 'period_trend' && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedPeriod(2)}
                className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${selectedPeriod === 2 ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'}`}
              >
                Period 2 (Li → F)
              </button>
              <button
                type="button"
                onClick={() => setSelectedPeriod(3)}
                className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${selectedPeriod === 3 ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'}`}
              >
                Period 3 (Na → Cl)
              </button>
            </div>
          )}

          <div className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-2.5">
            <div className="text-xs font-mono text-cyan-300">
              Verified Single-Bond Covalent Radii (pm) — excludes noble-gas van der Waals convention
            </div>
            {(mode === 'period_trend' ? periodZs : group1Zs).map((zVal) => {
              const item = ELEMENT_BY_Z[zVal];
              const rad = item.covRadiusPm ?? 0;
              return (
                <div key={zVal} className="flex items-center gap-3 text-xs font-mono">
                  <span className="w-16 text-white font-bold">{item.symbol} (Z={item.z})</span>
                  <div className="flex-1 h-4 bg-white/5 rounded overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 rounded"
                      style={{ width: `${Math.min(100, (rad / 250) * 100)}%` }}
                    />
                  </div>
                  <span className="w-16 text-right text-amber-300">{rad} pm</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'atom_vs_ion' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['Na', 'Cl', 'Fe'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSelectedIonDemo(k)}
                className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                  selectedIonDemo === k
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {ionDemos[k].title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#050914] p-4">
            {[activeIonDemo.left, activeIonDemo.right].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="w-24 h-24 flex items-center justify-center shrink-0">
                  <div
                    style={{ width: item.relR * 1.9, height: item.relR * 1.9 }}
                    className="rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-xs font-mono font-bold text-white"
                  >
                    {item.label.split(' ')[0]}
                  </div>
                </div>
                <div className="font-mono text-xs space-y-1">
                  <div className="text-white font-bold">{item.label}</div>
                  <div className="text-slate-400">Z = {item.z} · Electrons = {item.e}</div>
                  <div className="text-cyan-300">{item.config}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-300">{activeIonDemo.why}</p>
        </div>
      )}
    </div>
  );
};
