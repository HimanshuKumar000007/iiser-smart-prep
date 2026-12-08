import React, { useState } from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import {
  computeCatalysisBoostFactor,
  computeReactionEnthalpyFromBarriers,
} from './chemKineticsEngine';

export const Module09CatalysisReactionProfile: React.FC = () => {
  const [EaUncat, setEaUncat] = useState<number>(80);
  const [EaCat, setEaCat] = useState<number>(55);
  const [deltaH, setDeltaH] = useState<number>(-30);
  const [tempK, setTempK] = useState<number>(298.15);

  const deltaEa = EaUncat - EaCat;
  const boost = computeCatalysisBoostFactor(deltaEa, tempK);
  const EaReverseUncat = Math.max(5, EaUncat - deltaH);
  const thermo = computeReactionEnthalpyFromBarriers(EaUncat, EaReverseUncat);

  // SVG reaction coordinate coordinates
  const reactantY = 140;
  const productY = Math.max(70, Math.min(185, reactantY + deltaH * 0.8));
  const peakUncatY = Math.max(22, reactantY - EaUncat * 1.15);
  const peakCatY = Math.max(28, reactantY - EaCat * 1.15);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          9.1 How Catalysts Work Without Shifting Chemical Equilibrium
        </div>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          According to <strong className="text-white">Intermediate Complex Theory</strong>, a positive catalyst opens an alternative reaction mechanism passing through a lower-energy activated complex (<InlineMath math={String.raw`E_{a,\text{cat}} < E_{a,\text{uncat}}`} />). Crucially, it lowers both the forward and backward barriers by the <em>exact same</em> amount <InlineMath math={String.raw`\Delta E_a`} />:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\frac{k_{\text{cat}}}{k_{\text{uncat}}} = \exp\!\left(+\frac{\Delta E_a}{RT}\right), \qquad K_{\text{eq}} = \frac{k_f^{\text{cat}}}{k_b^{\text{cat}}} = \frac{k_f^{\text{uncat}}}{k_b^{\text{uncat}}}\ \ (\text{unchanged!})`} />
        </div>

        <p className="text-xs text-[#CBD5E1] leading-relaxed">
          Therefore, a catalyst <strong className="text-white">never changes</strong> <InlineMath math={String.raw`\Delta_r H`} />, <InlineMath math={String.raw`\Delta_r G`} />, or equilibrium yield <InlineMath math="K" />; it simply allows a spontaneous reaction (<InlineMath math={String.raw`\Delta_r G < 0`} />) to reach equilibrium exponentially faster.
        </p>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Zap className="w-5 h-5 text-amber-400" />
            Catalysed vs Uncatalysed Reaction Coordinate Studio
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 225" className="w-full h-auto">
              {/* Reactant plateau & Product plateau */}
              <line x1="40" y1={reactantY} x2="120" y2={reactantY} stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="360" y1={productY} x2="455" y2={productY} stroke="#94a3b8" strokeWidth="2.5" />

              {/* Uncatalysed path */}
              <path
                d={`M 120 ${reactantY} C 180 ${reactantY}, 190 ${peakUncatY}, 240 ${peakUncatY} C 290 ${peakUncatY}, 300 ${productY}, 360 ${productY}`}
                fill="none"
                stroke="#fb7185"
                strokeWidth="2.5"
                strokeDasharray="6 3"
              />
              {/* Catalysed path */}
              <path
                d={`M 120 ${reactantY} C 180 ${reactantY}, 195 ${peakCatY}, 240 ${peakCatY} C 285 ${peakCatY}, 300 ${productY}, 360 ${productY}`}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
              />

              <text x="80" y={reactantY - 8} textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="bold">
                Reactants
              </text>
              <text x="410" y={productY - 8} textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="bold">
                Products (ΔH = {thermo.deltaH_kJ_mol.toFixed(0)} kJ)
              </text>
              <text x="240" y={Math.max(15, peakUncatY - 6)} textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="bold">
                Uncatalysed TS (E_a = {EaUncat} kJ/mol)
              </text>
              <text x="240" y={peakCatY + 15} textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="bold">
                Catalysed TS (E_a = {EaCat} kJ/mol)
              </text>
              <text x="250" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Reaction Progress (Coordinate)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
              <div>
                <div className="flex justify-between">
                  <span className="text-rose-300">Uncatalysed E_a (kJ/mol)</span>
                  <span className="font-mono font-bold text-white">{EaUncat}</span>
                </div>
                <input type="range" min={35} max={110} step={5} value={EaUncat} onChange={(e) => setEaUncat(parseInt(e.target.value, 10))} className="w-full accent-rose-400 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Catalysed E_a (kJ/mol)</span>
                  <span className="font-mono font-bold text-white">{EaCat}</span>
                </div>
                <input type="range" min={15} max={100} step={5} value={EaCat} onChange={(e) => setEaCat(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Enthalpy Δ_r H (kJ/mol)</span>
                  <span className="font-mono font-bold text-cyan-300">{deltaH}</span>
                </div>
                <input type="range" min={-50} max={40} step={5} value={deltaH} onChange={(e) => setDeltaH(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Temperature T (K)</span>
                  <span className="font-mono font-bold text-amber-300">{tempK.toFixed(0)} K</span>
                </div>
                <input type="range" min={250} max={600} step={10} value={tempK} onChange={(e) => setTempK(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
            </div>

            <div className="rounded-xl bg-[#040711] border border-emerald-500/30 p-3.5">
              <div className="text-emerald-300 font-mono">
                Speedup Factor (ΔE_a = {deltaEa} kJ/mol)
              </div>
              <div className="text-xl font-extrabold font-mono text-white mt-0.5">
                {boost.speedupFactor > 1e6
                  ? boost.speedupFactor.toExponential(2)
                  : boost.speedupFactor.toFixed(1)}
                × faster (both fwd &amp; rev!)
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
