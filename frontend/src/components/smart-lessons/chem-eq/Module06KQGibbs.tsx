import React, { useState } from 'react';
import { Sliders, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeEquilibriumFromDeltaG0,
  computeReactionGibbsFromQK,
  computeIdealABEquilibriumExtent,
  generateIdealABCurve,
  computeVantHoffK2,
} from './chemEqEngine';

export const Module06KQGibbs: React.FC = () => {
  const [deltaG0KJ, setDeltaG0KJ] = useState<number>(-5.71); // near K = 10 at 298 K
  const [tempK, setTempK] = useState<number>(298.15);
  const [log10Q, setLog10Q] = useState<number>(0);
  const [deltaHKJ, setDeltaHKJ] = useState<number>(-45);
  const [t2VanHoff, setT2VanHoff] = useState<number>(400);

  // Reusing Chemistry Thermodynamics Gibbs-Equilibrium Engine!
  const eq = computeEquilibriumFromDeltaG0(deltaG0KJ, tempK);
  const Q = Math.pow(10, log10Q);
  const qk = computeReactionGibbsFromQK(deltaG0KJ, Q, tempK);
  const xEq = computeIdealABEquilibriumExtent(deltaG0KJ, tempK);
  const curve = generateIdealABCurve(1.0, deltaG0KJ, tempK, 48);
  const vanHoff = computeVantHoffK2(eq.K ?? 10, deltaHKJ, tempK, t2VanHoff);

  const gMin = Math.min(...curve.map((p) => p.G_rel_kJ), -1);
  const gMax = Math.max(...curve.map((p) => p.G_rel_kJ), 1);
  const span = Math.max(2, gMax - gMin);
  const mapX = (x: number) => 40 + x * 276;
  const mapY = (g: number) => 160 - ((g - gMin) / span) * 124;
  const pathD = curve.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(1)} ${mapY(p.G_rel_kJ).toFixed(1)}`).join(' ');
  const eqPt = curve.reduce((b, p) => (Math.abs(p.x - xEq) < Math.abs(b.x - xEq) ? p : b), curve[0]);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Compass className="w-4 h-4" />
          6.1 Reusing Thermodynamics: <InlineMath math="K" />, <InlineMath math="Q" />, <InlineMath math="\Delta_r G" /> &amp; van’t Hoff’s Equation
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          From Chemical Thermodynamics, actual reaction Gibbs energy links standard free energy and current
          composition (<InlineMath math="Q" />) directly to equilibrium (<InlineMath math="K" />):
        </p>
        <BlockMath math={String.raw`\Delta_r G = \Delta_r G^\circ + RT\ln Q, \qquad \Delta_r G^\circ = -RT\ln K \implies \Delta_r G = RT\ln\!\left(\frac{Q}{K}\right)`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Substituting <InlineMath math="\Delta_r G^\circ = \Delta_r H^\circ - T\Delta_r S^\circ" /> gives the
          integrated <strong className="text-white">van’t Hoff equation</strong> governing how{' '}
          <InlineMath math="K" /> shifts with temperature:
        </p>
        <BlockMath math={String.raw`\ln\!\left(\frac{K_2}{K_1}\right) = -\frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)`} />
      </section>

      {/* Lab 06: Gibbs Energy-Equilibrium Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 06 · Gibbs Energy–Equilibrium Explorer
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Logarithmic <InlineMath math="Q/K" /> Driving Force, Free-Energy Minimum &amp; van’t Hoff Shift
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <line x1="40" y1="22" x2="40" y2="164" stroke="#64748B" strokeWidth="1.5" />
              <line x1="40" y1="164" x2="322" y2="164" stroke="#64748B" strokeWidth="1.5" />
              <text x="12" y="28" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">G(ξ)</text>
              <text x="40" y="179" fill="#FBBF24" fontSize="9" fontFamily="monospace">A (0)</text>
              <text x="302" y="179" fill="#38BDF8" fontSize="9" fontFamily="monospace">B (1)</text>
              <path d={pathD} fill="none" stroke="#38BDF8" strokeWidth="3" />
              <circle cx={mapX(xEq)} cy={mapY(eqPt.G_rel_kJ)} r="6" fill="#34D399" stroke="#FFFFFF" strokeWidth="2" />
              <text x={mapX(xEq)} y={mapY(eqPt.G_rel_kJ) - 10} textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace">
                Δ_r G = 0 at ξ_eq={xEq.toFixed(2)}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between mb-1"><span>Δ_r G° (kJ/mol)</span><span className="font-mono text-amber-300 font-bold">{deltaG0KJ.toFixed(2)}</span></div>
                <input type="range" min={-15} max={15} step={0.5} value={deltaG0KJ} onChange={(e) => setDeltaG0KJ(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>log₁₀ Q</span><span className="font-mono text-cyan-300 font-bold">{log10Q.toFixed(1)}</span></div>
                <input type="range" min={-4} max={4} step={0.5} value={log10Q} onChange={(e) => setLog10Q(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>van’t Hoff Δ_r H°</span><span className="font-mono text-rose-300 font-bold">{deltaHKJ} kJ</span></div>
                <input type="range" min={-80} max={80} step={10} value={deltaHKJ} onChange={(e) => setDeltaHKJ(parseInt(e.target.value, 10))} className="w-full accent-rose-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Target T₂</span><span className="font-mono text-emerald-300 font-bold">{t2VanHoff} K</span></div>
                <input type="range" min={250} max={700} step={25} value={t2VanHoff} onChange={(e) => setT2VanHoff(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5 font-mono space-y-1.5">
              <div className="flex justify-between">
                <span>K(298 K) = {eq.scientificK}</span>
                <span>Q = {Q.toExponential(1)}</span>
              </div>
              <div className="flex justify-between">
                <span>Δ_r G = RT ln(Q/K):</span>
                <strong className={qk.direction === 'forward' ? 'text-emerald-300' : qk.direction === 'reverse' ? 'text-rose-300' : 'text-cyan-300'}>
                  {qk.deltaG_kJ_mol.toFixed(2)} kJ/mol ({qk.direction})
                </strong>
              </div>
              <div className="pt-1 border-t border-white/10 text-amber-200">
                van’t Hoff K({t2VanHoff} K): {vanHoff.K2 !== null ? vanHoff.K2.toExponential(2) : 'Overflow (>10³⁰⁰)'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · <InlineMath math="\Delta_r G^\circ" /> vs <InlineMath math="\Delta_r G" />:</strong>{' '}
          At chemical equilibrium, <InlineMath math="\Delta_r G = 0" />, NOT <InlineMath math="\Delta_r G^\circ = 0" />!{' '}
          <InlineMath math="\Delta_r G^\circ = 0" /> happens only in the special case <InlineMath math="K = 1" />.
        </p>
      </div>
    </div>
  );
};
