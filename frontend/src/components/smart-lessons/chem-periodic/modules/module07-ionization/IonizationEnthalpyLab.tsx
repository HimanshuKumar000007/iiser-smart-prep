import React, { useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { ELEMENT_BY_Z, SUCCESSIVE_IE_DATA, getElectronicConfiguration } from '../../periodicityEngine';

type IeMode = 'period_exceptions' | 'successive' | 'compare';

export const IonizationEnthalpyLab: React.FC = () => {
  const [mode, setMode] = useState<IeMode>('period_exceptions');
  const [periodChoice, setPeriodChoice] = useState<2 | 3>(2);
  const [excPair, setExcPair] = useState<'Be_B' | 'N_O' | 'Mg_Al' | 'P_S'>('Be_B');
  const [succZ, setSuccZ] = useState<number>(12); // Mg default

  const periodElements = (periodChoice === 2 ? [3, 4, 5, 6, 7, 8, 9, 10] : [11, 12, 13, 14, 15, 16, 17, 18]).map(
    (z) => ELEMENT_BY_Z[z]
  );

  const pairMap = {
    Be_B: {
      zA: 4,
      zB: 5,
      title: 'Be vs B (Period 2 Exception)',
      why: 'Be (1s² 2s²) removes a penetrating 2s electron; B (1s² 2s² 2p¹) removes a higher-energy, less penetrating, more shielded 2p electron ⇒ Δ_iH₁(Be) = 899 > Δ_iH₁(B) = 801 kJ/mol.',
    },
    N_O: {
      zA: 7,
      zB: 8,
      title: 'N vs O (Period 2 Exception)',
      why: 'N ([He] 2s² 2p³) has 3 unpaired 2p electrons (half-filled exchange symmetry); O ([He] 2s² 2p⁴) introduces a paired 2p orbital whose repulsion lowers removal energy ⇒ Δ_iH₁(N) = 1402 > Δ_iH₁(O) = 1314 kJ/mol.',
    },
    Mg_Al: {
      zA: 12,
      zB: 13,
      title: 'Mg vs Al (Period 3 Exception)',
      why: 'Mg ([Ne] 3s²) loses a penetrating 3s electron, whereas Al ([Ne] 3s² 3p¹) loses a more shielded 3p electron ⇒ Δ_iH₁(Mg) = 738 > Δ_iH₁(Al) = 578 kJ/mol.',
    },
    P_S: {
      zA: 15,
      zB: 16,
      title: 'P vs S (Period 3 Exception)',
      why: 'P ([Ne] 3s² 3p³) has singly occupied 3p orbitals while S ([Ne] 3s² 3p⁴) pairs two electrons in one 3p orbital ⇒ Δ_iH₁(P) = 1012 > Δ_iH₁(S) = 1000 kJ/mol.',
    },
  };
  const activeExc = pairMap[excPair];
  const elA = ELEMENT_BY_Z[activeExc.zA];
  const elB = ELEMENT_BY_Z[activeExc.zB];
  const cfgA = getElectronicConfiguration({ Z: elA.z, charge: 0 });
  const cfgB = getElectronicConfiguration({ Z: elB.z, charge: 0 });

  const succList = SUCCESSIVE_IE_DATA[succZ] ?? [];
  // Find step with largest multiplicative jump
  let jumpStepIdx = -1;
  let maxRatio = 1;
  for (let i = 1; i < succList.length; i++) {
    const r = succList[i] / succList[i - 1];
    if (r > maxRatio) {
      maxRatio = r;
      jumpStepIdx = i;
    }
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Flame className="w-4 h-4" />
            Interactive Lab 07 · Ionization Enthalpy &amp; Successive Jump Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect verified first ionization trends, Be/B and N/O orbital exceptions, and massive shell-core jumps in successive ionization enthalpies.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('period_exceptions');
            setPeriodChoice(2);
            setExcPair('Be_B');
            setSuccZ(12);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {[
          { id: 'period_exceptions' as const, label: 'Period Sawtooth Trend & Exceptions' },
          { id: 'compare' as const, label: 'Exception Orbital Comparator (Be/B, N/O, Mg/Al, P/S)' },
          { id: 'successive' as const, label: 'Successive Ionization Jumps (Δ_iH₁ < Δ_iH₂ < …)' },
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

      {mode === 'period_exceptions' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setPeriodChoice(2); setExcPair('Be_B'); }}
              className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${periodChoice === 2 ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'}`}
            >
              Period 2 (Li → Ne)
            </button>
            <button
              type="button"
              onClick={() => { setPeriodChoice(3); setExcPair('Mg_Al'); }}
              className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${periodChoice === 3 ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'}`}
            >
              Period 3 (Na → Ar)
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
            <svg viewBox="0 0 420 170" className="w-full h-auto block" role="img" aria-label="First ionization enthalpy across period sawtooth curve">
              <line x1="36" y1="140" x2="395" y2="140" stroke="#475569" strokeWidth="1" />
              <line x1="36" y1="15" x2="36" y2="140" stroke="#475569" strokeWidth="1" />
              {(() => {
                const pts = periodElements.map((el, i) => {
                  const x = 55 + i * 47;
                  const y = 140 - ((el.ie1KjMol ?? 0) / 2200) * 118;
                  return { x, y, el };
                });
                const poly = pts.map((p) => `${p.x},${p.y.toFixed(1)}`).join(' ');
                return (
                  <>
                    <polyline points={poly} fill="none" stroke="#22d3ee" strokeWidth="2.3" />
                    {pts.map(({ x, y, el }) => {
                      const isDip = [5, 8, 13, 16].includes(el.z);
                      return (
                        <g key={el.z}>
                          <circle cx={x} cy={y} r={isDip ? 5 : 4} fill={isDip ? '#f43f5e' : '#fbbf24'} />
                          <text x={x} y={y - 8} fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="monospace">
                            {el.ie1KjMol}
                          </text>
                          <text x={x} y="155" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
                            {el.symbol}
                          </text>
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>
            <div className="text-[11px] text-rose-300 font-mono px-2">
              Red points mark characteristic dips (Group 13 below Group 2; Group 16 below Group 15) in kJ/mol.
            </div>
          </div>
        </div>
      )}

      {mode === 'compare' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(pairMap) as (keyof typeof pairMap)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setExcPair(k)}
                className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                  excPair === k
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {pairMap[k].title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { el: elA, cfg: cfgA, tag: 'Higher Δ_iH₁' },
              { el: elB, cfg: cfgB, tag: 'Lower Δ_iH₁ (Exception Dip)' },
            ].map(({ el, cfg, tag }, idx) => (
              <div key={el.z} className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-white font-heading">{el.symbol} ({el.name})</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${idx === 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                    {tag}
                  </span>
                </div>
                <div className="text-xs font-mono text-cyan-300">{el.config} · Δ_iH₁ = {el.ie1KjMol} kJ/mol</div>
                {cfg.valid && (
                  <div className="flex flex-wrap gap-2">
                    {cfg.subshells.slice(-2).map((ss) => (
                      <div key={ss.label} className="space-y-1">
                        <div className="text-[10px] font-mono text-slate-400 text-center">{ss.label}</div>
                        <div className="flex gap-1">
                          {ss.boxes.map((bx, i) => (
                            <div key={i} className="w-7 h-7 rounded border border-white/20 bg-white/[0.04] flex items-center justify-center font-mono text-xs text-white">
                              {bx.up ? '↑' : ''}
                              {bx.down ? '↓' : ''}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{activeExc.why}</p>
        </div>
      )}

      {mode === 'successive' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(SUCCESSIVE_IE_DATA).map((zKey) => {
              const el = ELEMENT_BY_Z[Number(zKey)];
              return (
                <button
                  key={zKey}
                  type="button"
                  onClick={() => setSuccZ(Number(zKey))}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    succZ === Number(zKey)
                      ? 'bg-amber-500 text-black border-amber-300 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {el.symbol} (Z={el.z})
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-2.5">
            <div className="text-xs font-mono text-cyan-300">
              {ELEMENT_BY_Z[succZ].name} ({ELEMENT_BY_Z[succZ].config}) — NIST Verified Successive IE (kJ/mol)
            </div>
            {succList.map((val, idx) => {
              const isJump = idx === jumpStepIdx;
              const maxVal = Math.max(...succList);
              return (
                <div key={idx} className="flex items-center gap-3 text-xs font-mono">
                  <span className="w-16 text-slate-300">Δ_iH_{idx + 1}</span>
                  <div className="flex-1 h-4 bg-white/5 rounded overflow-hidden">
                    <div
                      className={`h-full rounded ${isJump ? 'bg-rose-500' : 'bg-cyan-500'}`}
                      style={{ width: `${Math.max(5, (val / maxVal) * 100)}%` }}
                    />
                  </div>
                  <span className={`w-28 text-right ${isJump ? 'text-rose-300 font-bold' : 'text-white'}`}>
                    {val.toLocaleString()} {isJump ? '← JUMP!' : ''}
                  </span>
                </div>
              );
            })}
            <p className="text-xs text-slate-300 font-sans pt-1">
              The massive jump occurs at step #{jumpStepIdx + 1} (ratio {maxRatio.toFixed(1)}×), because {jumpStepIdx} outer valence electron{jumpStepIdx === 1 ? ' was' : 's were'} already removed and removal now breaks into a tightly bound noble-gas inner core!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
