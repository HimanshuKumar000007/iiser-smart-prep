import React, { useState } from 'react';
import { Sliders, RefreshCw, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeDynamicReversibleTrajectory } from './chemEqEngine';

export const Module02DynamicChemical: React.FC = () => {
  const [a0, setA0] = useState<number>(1.0);
  const [b0, setB0] = useState<number>(0.0);
  const [kf, setKf] = useState<number>(1.2);
  const [kr, setKr] = useState<number>(0.4);
  const [catalystMult, setCatalystMult] = useState<number>(1);

  const traj = computeDynamicReversibleTrajectory(a0, b0, kf * catalystMult, kr * catalystMult, 4.0, 48);
  const Ctot = Math.max(0.1, a0 + b0);
  const maxRate = Math.max(0.2, ...traj.points.map((p) => Math.max(p.rf, p.rr)));

  const mapX = (t: number) => 42 + (t / 4.0) * 280;
  const mapConcY = (c: number) => 165 - (c / Ctot) * 130;
  const mapRateY = (r: number) => 165 - (r / maxRate) * 130;

  const lineA = traj.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.t).toFixed(1)} ${mapConcY(p.A).toFixed(1)}`).join(' ');
  const lineB = traj.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.t).toFixed(1)} ${mapConcY(p.B).toFixed(1)}`).join(' ');
  const lineRf = traj.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.t).toFixed(1)} ${mapRateY(p.rf).toFixed(1)}`).join(' ');
  const lineRr = traj.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.t).toFixed(1)} ${mapRateY(p.rr).toFixed(1)}`).join(' ');

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <RefreshCw className="w-4 h-4" />
          2.1 Dynamic Nature &amp; Kinetic Model of Reversible Equilibrium (<InlineMath math="A \rightleftharpoons B" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          In a reversible reaction <InlineMath math="A \rightleftharpoons B" />, reactants convert into products
          at forward rate <InlineMath math="r_f" /> while products simultaneously regenerate reactants at reverse
          rate <InlineMath math="r_r" />. Chemical equilibrium is established the instant both opposing rates
          become equal:
        </p>
        <BlockMath math={String.raw`r_f = r_r \implies \text{Net Reaction Rate} = r_f - r_r = 0`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          For an illustrative elementary first-order reversible system <InlineMath math={String.raw`A \underset{k_r}{\stackrel{k_f}{\rightleftharpoons}} B`} />{' '}
          with total conserved concentration <InlineMath math="C = [A]_0 + [B]_0" />:
        </p>
        <BlockMath math={String.raw`k_f[A]_{\text{eq}} = k_r[B]_{\text{eq}} \implies K = \frac{[B]_{\text{eq}}}{[A]_{\text{eq}}} = \frac{k_f}{k_r}, \qquad [B]_{\text{eq}} = \frac{k_f}{k_f+k_r}C`} />
        <p className="text-xs text-amber-200/80">
          Note: Only elementary single-step reactions obey rate laws directly from molecularity; arbitrary overall
          balanced equations do not universally determine kinetic reaction orders.
        </p>
      </section>

      {/* Lab 02: Dynamic Chemical Equilibrium Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 02 · Dynamic Chemical Equilibrium Studio
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Synchronized Concentration–Time &amp; Forward/Reverse Rate Profiles
            </h3>
          </div>
          <div className="flex gap-1.5">
            {[1, 2].map((mult) => (
              <button
                key={mult}
                type="button"
                onClick={() => setCatalystMult(mult)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  catalystMult === mult
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-white/5 border-white/10 text-white/70'
                }`}
              >
                {mult === 1 ? 'Uncatalyzed (1×)' : 'Catalyzed (2× k_f, 2× k_r)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Concentration vs Time SVG */}
          <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5">
            <div className="text-[11px] font-mono text-slate-300 mb-1.5">
              Concentration [A], [B] vs Time (Total C = {Ctot.toFixed(1)} M conserved)
            </div>
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <line x1="42" y1="24" x2="42" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="165" x2="326" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <path d={lineA} fill="none" stroke="#FBBF24" strokeWidth="2.8" />
              <path d={lineB} fill="none" stroke="#38BDF8" strokeWidth="2.8" />
              <text x="278" y={mapConcY(traj.A_eq) - 6} fill="#FBBF24" fontSize="9.5" fontFamily="monospace">[A]_eq={traj.A_eq.toFixed(2)}</text>
              <text x="278" y={mapConcY(traj.B_eq) - 6} fill="#38BDF8" fontSize="9.5" fontFamily="monospace">[B]_eq={traj.B_eq.toFixed(2)}</text>
            </svg>
          </div>

          {/* Forward/Reverse Rate vs Time SVG */}
          <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5">
            <div className="text-[11px] font-mono text-slate-300 mb-1.5">
              Opposing Rates r_f (amber) &amp; r_r (emerald) → Equal &amp; Non-Zero at Equilibrium
            </div>
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <line x1="42" y1="24" x2="42" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="165" x2="326" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <path d={lineRf} fill="none" stroke="#FBBF24" strokeWidth="2.5" />
              <path d={lineRr} fill="none" stroke="#34D399" strokeWidth="2.5" strokeDasharray="5 3" />
              <text x="240" y={mapRateY(kf * catalystMult * traj.A_eq) - 8} fill="#6EE7B7" fontSize="9.5" fontFamily="monospace">
                r_f = r_r = {(kf * catalystMult * traj.A_eq).toFixed(2)}
              </text>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span>Initial [A]₀</span>
              <span className="font-mono text-amber-300 font-bold">{a0.toFixed(1)} M</span>
            </div>
            <input type="range" min={0} max={2} step={0.2} value={a0} onChange={(e) => setA0(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span>Initial [B]₀</span>
              <span className="font-mono text-cyan-300 font-bold">{b0.toFixed(1)} M</span>
            </div>
            <input type="range" min={0} max={2} step={0.2} value={b0} onChange={(e) => setB0(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span>Forward k_f</span>
              <span className="font-mono text-amber-300 font-bold">{kf.toFixed(1)}</span>
            </div>
            <input type="range" min={0.2} max={2.5} step={0.2} value={kf} onChange={(e) => setKf(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span>Reverse k_r</span>
              <span className="font-mono text-emerald-300 font-bold">{kr.toFixed(1)}</span>
            </div>
            <input type="range" min={0.2} max={2.5} step={0.2} value={kr} onChange={(e) => setKr(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5 font-mono text-xs flex flex-wrap justify-between gap-2">
          <span>Model K = k_f / k_r = <strong className="text-amber-300">{traj.K_eq.toFixed(2)}</strong></span>
          <span>Equilibrium Ratio [B]_eq / [A]_eq = <strong className="text-cyan-300">{traj.K_eq.toFixed(2)}</strong></span>
          <span className="text-emerald-300">Catalyst reaches equilibrium faster without shifting [A]_eq or [B]_eq!</span>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · At Equilibrium, Individual Rates Are NOT Zero:</strong>{' '}
          In a rate-vs-time graph, the forward and reverse curves converge to a single positive plateau{' '}
          <InlineMath math="r_f = r_r > 0" />—never to zero unless the reaction has completely stopped at{' '}
          <InlineMath math="0\text{ K}" />. Only the <em>net</em> rate (<InlineMath math="r_f - r_r" />) is zero!
        </p>
      </div>
    </div>
  );
};
