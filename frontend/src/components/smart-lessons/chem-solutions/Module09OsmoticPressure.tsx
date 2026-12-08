import React, { useState } from 'react';
import { Sliders, ShieldCheck, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { evaluateOsmoticFlow } from './chemSolutionsEngine';

export const Module09OsmoticPressure: React.FC = () => {
  const [cLeft, setCLeft] = useState<number>(0.1);
  const [cRight, setCRight] = useState<number>(0.3);
  const [tempK, setTempK] = useState<number>(300);
  const [pRightApplied, setPRightApplied] = useState<number>(0);

  const flow = evaluateOsmoticFlow({
    iL: 1,
    CL: cLeft,
    iR: 1,
    CR: cRight,
    T_K: tempK,
    P_L_atm: 0,
    P_R_atm: pRightApplied,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <ShieldCheck className="w-4 h-4" />
          9.1 Semipermeable Membranes, van’t Hoff Equation (<InlineMath math="\pi = iCRT" />) &amp; Reverse Osmosis
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          An ideal <strong className="text-white">semipermeable membrane</strong> permits solvent passage while
          blocking dissolved solute particles. <strong className="text-cyan-300">Osmosis</strong> is net solvent
          flow toward higher solute chemical-potential deficit (higher <InlineMath math="\pi" />). The mechanical
          pressure <InlineMath math="\pi" /> required to halt net solvent flow obeys van’t Hoff’s law:
        </p>
        <BlockMath math={String.raw`\pi = i C R T = i\frac{n_2}{V}RT, \qquad \text{Isotonic: } i_1 C_1 = i_2 C_2\ (\text{same } T)`} />
        <p className="text-xs text-slate-300 leading-relaxed">
          Applying external pressure exceeding <InlineMath math="\Delta\pi = \pi_R - \pi_L" /> (<InlineMath math="\Delta P > \Delta\pi" />)
          reverses solvent transport out of concentrated brine toward pure water—known as{' '}
          <strong className="text-emerald-300">reverse osmosis (desalination)</strong>!
        </p>
      </section>

      {/* Lab 09: Semipermeable Membrane Laboratory */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 09 · Semipermeable Membrane Laboratory
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Control Left vs Right Osmotic Pressures (<InlineMath math="\pi_L, \pi_R" />) &amp; Applied Pressure (<InlineMath math="\Delta P" />)
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          {/* U-Tube / Dual Compartment Membrane SVG */}
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <rect x="24" y="34" width="144" height="126" rx="8" fill="#0B132B" stroke="#38BDF8" strokeWidth="2" />
              <rect x="172" y="34" width="144" height="126" rx="8" fill="#0B132B" stroke="#FBBF24" strokeWidth="2" />
              {/* Semipermeable membrane */}
              <line x1="170" y1="34" x2="170" y2="160" stroke="#34D399" strokeWidth="4" strokeDasharray="5 3" />
              <text x="96" y="25" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace">LEFT: π_L={flow.piL_atm.toFixed(2)} atm</text>
              <text x="244" y="25" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontFamily="monospace">RIGHT: π_R={flow.piR_atm.toFixed(2)} atm</text>
              <text x="170" y="178" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace">
                Semipermeable Membrane (Solvent Only)
              </text>

              {flow.netFlowDirection === 'to_right' && (
                <>
                  <path d="M126 96 L214 96" stroke="#38BDF8" strokeWidth="3.5" />
                  <polygon points="222,96 210,89 210,103" fill="#38BDF8" />
                  <text x="170" y="84" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    OSMOSIS (L → R)
                  </text>
                </>
              )}
              {flow.netFlowDirection === 'to_left' && (
                <>
                  <path d="M214 96 L126 96" stroke="#F59E0B" strokeWidth="3.5" />
                  <polygon points="118,96 130,89 130,103" fill="#F59E0B" />
                  <text x="170" y="84" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    REVERSE OSMOSIS (R → L)
                  </text>
                </>
              )}
              {flow.netFlowDirection === 'equilibrium' && (
                <text x="170" y="96" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  OSMOTIC EQUILIBRIUM (ΔP = Δπ)
                </text>
              )}
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between mb-1"><span>Left C_L (M)</span><span className="font-mono text-cyan-300">{cLeft.toFixed(2)}</span></div>
                <input type="range" min={0} max={0.5} step={0.05} value={cLeft} onChange={(e) => setCLeft(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Right C_R (M)</span><span className="font-mono text-amber-300">{cRight.toFixed(2)}</span></div>
                <input type="range" min={0} max={0.5} step={0.05} value={cRight} onChange={(e) => setCRight(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Temperature T (K)</span><span className="font-mono text-emerald-300">{tempK} K</span></div>
                <input type="range" min={270} max={350} step={10} value={tempK} onChange={(e) => setTempK(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Applied ΔP on R (atm)</span><span className="font-mono text-rose-300">{pRightApplied.toFixed(1)} atm</span></div>
                <input type="range" min={0} max={15} step={0.5} value={pRightApplied} onChange={(e) => setPRightApplied(parseFloat(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10 font-mono space-y-1">
              <div>Osmotic Driving Force Δπ = π_R − π_L: <strong className="text-amber-300">{flow.deltaPi_atm.toFixed(2)} atm</strong></div>
              <div>Applied Opposing Pressure ΔP: <strong className="text-cyan-300">{flow.deltaP_atm.toFixed(2)} atm</strong></div>
              <div className="text-emerald-300 font-bold pt-1 border-t border-white/10">
                Direction: {flow.netFlowDirection === 'to_right' ? 'Net solvent moves Left → Right (Normal Osmosis)' : flow.netFlowDirection === 'to_left' ? 'Net solvent moves Right → Left (Reverse Osmosis!)' : 'Zero Net Driving Force'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Kelvin Temperature &amp; Macromolecule Sensitivity:</strong>{' '}
          Always plug Kelvin (<InlineMath math="T" />) into <InlineMath math="\pi = iCRT" />. Even tiny molarities of
          proteins or polymers (<InlineMath math="10^{-4}\text{ M}" />) produce easily measurable osmotic heads at
          room temperature (<InlineMath math="298\text{ K}" />), avoiding thermal denaturation!
        </p>
      </div>
    </div>
  );
};
