import React, { useState } from 'react';
import { Activity, Sparkles, TrendingDown } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { computeStoichiometricRates } from './chemKineticsEngine';

export const Module01ReactionRates: React.FC = () => {
  const [coeffA, setCoeffA] = useState<number>(1);
  const [coeffB, setCoeffB] = useState<number>(3);
  const [coeffC, setCoeffC] = useState<number>(2);
  const [coeffD, setCoeffD] = useState<number>(1);
  const [knownRole, setKnownRole] = useState<'overall' | 'A' | 'B' | 'C' | 'D'>('B');
  const [knownRate, setKnownRate] = useState<number>(0.06);
  const [probeT, setProbeT] = useState<number>(15);

  const rates = computeStoichiometricRates({
    a: coeffA,
    b: coeffB,
    c: coeffC,
    d: coeffD,
    knownRate,
    knownRole,
  });

  // Exponential decay demo curve for reactant [R](t) = e^{-0.05 t} to show average vs tangent slope
  const kDemo = 0.05;
  const mapX = (t: number) => 55 + (t / 60) * 400;
  const mapY = (c: number) => 195 - c * 155;
  const curvePts: string[] = [];
  for (let t = 0; t <= 60; t += 2) {
    curvePts.push(`${mapX(t).toFixed(1)},${mapY(Math.exp(-kDemo * t)).toFixed(1)}`);
  }

  const cAtT = Math.exp(-kDemo * probeT);
  const instSlope = -kDemo * cAtT; // d[R]/dt
  const tangentDt = 12;
  const x1 = mapX(Math.max(0, probeT - tangentDt));
  const y1 = mapY(cAtT + instSlope * (Math.max(0, probeT - tangentDt) - probeT));
  const x2 = mapX(Math.min(60, probeT + tangentDt));
  const y2 = mapY(cAtT + instSlope * (Math.min(60, probeT + tangentDt) - probeT));

  return (
    <div className="space-y-6">
      {/* Theory */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          1.1 Defining Reaction Rate &amp; Stoichiometric Uniqueness
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Thermodynamics predicts <em>whether</em> a reaction can proceed (<InlineMath math={String.raw`\Delta_r G < 0`} />), whereas <strong className="text-amber-300">chemical kinetics</strong> determines <em>how fast</em> it reaches equilibrium and through which elementary steps. The <strong className="text-white">rate of reaction</strong> measures the change in molar concentration of a reactant or product per unit time (always reported as a positive quantity in <InlineMath math={String.raw`\text{mol L}^{-1}\text{ s}^{-1}`} />):
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`a\,\text{A} + b\,\text{B} \longrightarrow c\,\text{C} + d\,\text{D}`} />
          <BlockMath math={String.raw`\text{Rate} = -\frac{1}{a}\frac{d[\text{A}]}{dt} = -\frac{1}{b}\frac{d[\text{B}]}{dt} = +\frac{1}{c}\frac{d[\text{C}]}{dt} = +\frac{1}{d}\frac{d[\text{D}]}{dt}`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-cyan-300">
              Average vs Instantaneous Rate
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              Because concentration drops continuously, the <strong className="text-white">average rate</strong>{' '}
              <InlineMath math={String.raw`r_{\text{avg}} = -\Delta[\text{R}]/\Delta t`} /> gives only the secant slope over <InlineMath math={String.raw`\Delta t`} />, whereas the{' '}
              <strong className="text-white">instantaneous rate</strong> <InlineMath math={String.raw`r_{\text{inst}} = \lim_{\Delta t\to 0} r_{\text{avg}} = -d[\text{R}]/dt`} /> equals the negative tangent slope at an exact instant <InlineMath math="t" />.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              Why Divide by Stoichiometric Coefficients?
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              In <InlineMath math={String.raw`\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3`} />, <InlineMath math={String.raw`\text{H}_2`} /> vanishes three times faster than <InlineMath math={String.raw`\text{N}_2`} />. Dividing by each coefficient produces a single unique reaction rate independent of which species an experiment monitors.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 01: Rate–Stoichiometry & Tangent Slope Explorer */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Activity className="w-5 h-5 text-amber-400" />
            Rate–Stoichiometry Converter &amp; Instantaneous Tangent Explorer
          </h3>
        </div>

        {/* Stoichiometry Converter */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            A. Stoichiometric Rate Equivalence ({coeffA}A + {coeffB}B → {coeffC}C + {coeffD}D)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
            {[
              { label: 'Coeff a', val: coeffA, set: setCoeffA },
              { label: 'Coeff b', val: coeffB, set: setCoeffB },
              { label: 'Coeff c', val: coeffC, set: setCoeffC },
              { label: 'Coeff d', val: coeffD, set: setCoeffD },
            ].map((item) => (
              <label key={item.label} className="space-y-1">
                <span className="text-slate-400 block">{item.label}</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={item.val}
                  onChange={(e) => item.set(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
                />
              </label>
            ))}

            <label className="space-y-1">
              <span className="text-slate-400 block">Known Species</span>
              <select
                value={knownRole}
                onChange={(e) => setKnownRole(e.target.value as 'overall' | 'A' | 'B' | 'C' | 'D')}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 text-white"
              >
                <option value="overall">Overall Rate</option>
                <option value="A">−d[A]/dt</option>
                <option value="B">−d[B]/dt</option>
                <option value="C">+d[C]/dt</option>
                <option value="D">+d[D]/dt</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-slate-400 block">Value (M s⁻¹)</span>
              <input
                type="number"
                step="0.01"
                min={0}
                value={knownRate}
                onChange={(e) => setKnownRate(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
            <div className="rounded-lg bg-[#040711] border border-amber-500/30 p-2.5">
              <span className="text-slate-400 block">Overall Rate</span>
              <span className="font-mono font-bold text-amber-300">{rates.rateOverall.toFixed(4)} M s⁻¹</span>
            </div>
            <div className="rounded-lg bg-[#040711] border border-white/10 p-2.5">
              <span className="text-rose-300 block">−d[A]/dt</span>
              <span className="font-mono font-bold text-white">{rates.disappearanceA.toFixed(4)}</span>
            </div>
            <div className="rounded-lg bg-[#040711] border border-white/10 p-2.5">
              <span className="text-rose-300 block">−d[B]/dt</span>
              <span className="font-mono font-bold text-white">{rates.disappearanceB.toFixed(4)}</span>
            </div>
            <div className="rounded-lg bg-[#040711] border border-white/10 p-2.5">
              <span className="text-emerald-300 block">+d[C]/dt</span>
              <span className="font-mono font-bold text-white">{rates.appearanceC.toFixed(4)}</span>
            </div>
            <div className="rounded-lg bg-[#040711] border border-white/10 p-2.5">
              <span className="text-emerald-300 block">+d[D]/dt</span>
              <span className="font-mono font-bold text-white">{rates.appearanceD.toFixed(4)}</span>
            </div>
          </div>
        </div>

        {/* Instantaneous Tangent Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 220" className="w-full h-auto">
              <line x1="55" y1="25" x2="55" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <line x1="55" y1="195" x2="465" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points={curvePts.join(' ')} />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 3" />
              <circle cx={mapX(probeT)} cy={mapY(cAtT)} r="5.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
              <text x="260" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Time t (s)   [Selected t = {probeT} s]
              </text>
              <text x="70" y="22" fill="#67e8f9" fontSize="10" fontFamily="monospace">
                [R](t) = [R]₀ e^(−0.05t)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Probe Instant t (s)</span>
                <span className="font-mono font-bold text-amber-300">{probeT} s</span>
              </div>
              <input
                type="range"
                min={0}
                max={55}
                step={1}
                value={probeT}
                onChange={(e) => setProbeT(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-amber-300 font-mono font-bold">
                <TrendingDown className="w-4 h-4" />
                Instantaneous Rate at t = {probeT} s
              </div>
              <div className="font-mono text-lg text-white font-bold">
                r_inst = {Math.abs(instSlope).toFixed(4)} M s⁻¹
              </div>
              <div className="text-slate-400">
                Current concentration [R] = {cAtT.toFixed(3)} M (slope gets shallower as reactant depletes).
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
