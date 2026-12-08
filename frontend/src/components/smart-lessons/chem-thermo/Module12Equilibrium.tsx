import React, { useState } from 'react';
import { Sliders, Scale, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeEquilibriumFromDeltaG0,
  computeIdealABEquilibriumExtent,
  computeReactionGibbsFromQK,
  generateIdealABCurve,
} from './chemThermoEngine';

export const Module12Equilibrium: React.FC = () => {
  const [deltaG0KJ, setDeltaG0KJ] = useState<number>(-3.44); // near K ≈ 4 at 298.15 K
  const [tempK, setTempK] = useState<number>(298.15);
  const [extentX, setExtentX] = useState<number>(0.5);

  const eq = computeEquilibriumFromDeltaG0(deltaG0KJ, tempK);
  const xEq = computeIdealABEquilibriumExtent(deltaG0KJ, tempK);
  const clampedX = Math.max(0.02, Math.min(0.98, extentX));
  const Q = clampedX / (1 - clampedX);
  const qk = computeReactionGibbsFromQK(deltaG0KJ, Q, tempK);
  const curve = generateIdealABCurve(1.0, deltaG0KJ, tempK, 48);

  const gVals = curve.map((p) => p.G_rel_kJ);
  const gMin = Math.min(...gVals, -1);
  const gMax = Math.max(...gVals, 1);
  const span = Math.max(2, gMax - gMin);
  const mapX = (x: number) => 42 + x * 282;
  const mapY = (g: number) => 162 - ((g - gMin) / span) * 124;
  const pathD = curve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.x).toFixed(1)} ${mapY(pt.G_rel_kJ).toFixed(1)}`)
    .join(' ');
  const curG =
    curve.reduce((best, p) => (Math.abs(p.x - clampedX) < Math.abs(best.x - clampedX) ? p : best), curve[0]);
  const eqPt =
    curve.reduce((best, p) => (Math.abs(p.x - xEq) < Math.abs(best.x - xEq) ? p : best), curve[0]);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Scale className="w-4 h-4" />
          12.1 Standard Free Energy (<InlineMath math="\Delta_r G^\circ" />), Reaction Quotient (<InlineMath math="Q" />) &amp; <InlineMath math="K" />
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Under non-standard compositions characterized by reaction quotient <InlineMath math="Q" />, the
          instantaneous Gibbs reaction energy links composition directly to equilibrium:
        </p>
        <BlockMath math={String.raw`\Delta_r G = \Delta_r G^\circ + RT\ln Q`} />
        <p className="text-[14px] leading-relaxed text-[#B5C1D6]">
          At chemical equilibrium, <InlineMath math="\Delta_r G = 0" /> and <InlineMath math="Q = K" />,
          yielding the central quantitative equation connecting thermodynamics and equilibrium constants:
        </p>
        <BlockMath math={String.raw`\Delta_r G^\circ = -RT\ln K = -2.303\,RT\log_{10} K \implies \Delta_r G = RT\ln\!\left(\frac{Q}{K}\right)`} />
      </section>

      {/* Lab 12: Gibbs Energy-Equilibrium Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 12 · Gibbs Energy–Equilibrium Studio (<InlineMath math="A \rightleftharpoons B" />)
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Visualize the Convex <InlineMath math="G(\xi)" /> Free-Energy Minimum &amp; <InlineMath math="Q/K" /> Driving Force
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 345 194" className="w-full h-auto">
              <line x1="42" y1="22" x2="42" y2="168" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="168" x2="328" y2="168" stroke="#64748B" strokeWidth="1.5" />
              <text x="10" y="30" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">G(ξ)</text>
              <text x="42" y="182" fill="#FBBF24" fontSize="9" fontFamily="monospace">Pure A (0)</text>
              <text x="275" y="182" fill="#38BDF8" fontSize="9" fontFamily="monospace">Pure B (1)</text>

              {/* Dashed equilibrium vertical */}
              <line
                x1={mapX(xEq)}
                y1="26"
                x2={mapX(xEq)}
                y2="168"
                stroke="#34D399"
                strokeDasharray="4 3"
              />
              <path d={pathD} fill="none" stroke="#38BDF8" strokeWidth="3" />

              {/* Equilibrium minimum dot */}
              <circle cx={mapX(xEq)} cy={mapY(eqPt.G_rel_kJ)} r="5" fill="#34D399" />
              <text x={mapX(xEq)} y="22" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
                ξ_eq={xEq.toFixed(2)}
              </text>

              {/* Current mixture marker */}
              <circle
                cx={mapX(clampedX)}
                cy={mapY(curG.G_rel_kJ)}
                r="6"
                fill="#F59E0B"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3.5 text-xs">
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <div className="flex justify-between mb-1">
                  <span><InlineMath math="\Delta_r G^\circ" /></span>
                  <span className="font-mono text-amber-300 font-bold">{deltaG0KJ.toFixed(2)} kJ</span>
                </div>
                <input type="range" min={-15} max={15} step={0.5} value={deltaG0KJ} onChange={(e) => setDeltaG0KJ(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Temp <InlineMath math="T" /></span>
                  <span className="font-mono text-cyan-300 font-bold">{tempK.toFixed(0)} K</span>
                </div>
                <input type="range" min={200} max={700} step={25} value={tempK} onChange={(e) => setTempK(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Extent <InlineMath math="\xi" /></span>
                  <span className="font-mono text-emerald-300 font-bold">{clampedX.toFixed(2)}</span>
                </div>
                <input type="range" min={0.05} max={0.95} step={0.05} value={extentX} onChange={(e) => setExtentX(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Equilibrium Constant K:</span>
                <span className="text-cyan-300 font-bold">{eq.scientificK} (log₁₀K = {eq.log10K.toFixed(2)})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Current Quotient Q = ξ/(1−ξ):</span>
                <span className="text-amber-300 font-bold">{Q.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Slope Δ_r G = RT ln(Q/K):</span>
                <span
                  className={`font-extrabold ${
                    qk.direction === 'forward'
                      ? 'text-emerald-300'
                      : qk.direction === 'reverse'
                      ? 'text-rose-300'
                      : 'text-cyan-300'
                  }`}
                >
                  {qk.deltaG_kJ_mol >= 0 ? '+' : ''}
                  {qk.deltaG_kJ_mol.toFixed(2)} kJ/mol ({qk.direction})
                </span>
              </div>
              <div className="text-[11px] text-emerald-300 pt-1 border-t border-white/10">
                Equilibrium conversion: {(xEq * 100).toFixed(1)}% B / {((1 - xEq) * 100).toFixed(1)}% A
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">298 K Rule of Thumb:</strong> Every{' '}
            <InlineMath math="5.71\text{ kJ mol}^{-1}" /> drop in <InlineMath math="\Delta_r G^\circ" /> at{' '}
            <InlineMath math="298.15\text{ K}" /> multiplies <InlineMath math="K" /> by a factor of{' '}
            <InlineMath math="10" /> (<InlineMath math="2.303 RT \approx 5.708\text{ kJ mol}^{-1}" />)!
          </p>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · <InlineMath math="\Delta_r G^\circ > 0" /> ≠ Zero Reaction:</strong>{' '}
            Even when <InlineMath math="\Delta_r G^\circ > 0" /> (<InlineMath math="K < 1" />), the reaction still
            proceeds forward slightly from pure reactants because entropy of mixing drops <InlineMath math="G(\xi)" />{' '}
            to an interior minimum at <InlineMath math="0 < \xi_{\text{eq}} < 1" />!
          </p>
        </div>
      </div>
    </div>
  );
};
