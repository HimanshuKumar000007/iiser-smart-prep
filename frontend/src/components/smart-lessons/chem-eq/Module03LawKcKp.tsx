import React, { useState } from 'react';
import { Sliders, Sigma, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeKpFromKc,
  manipulateEquilibriumConstant,
  THERMO_CONSTANTS,
} from './chemEqEngine';

interface GasRxnPreset {
  id: string;
  label: string;
  equation: string;
  deltaNGas: number;
  kcExpression: string;
  kpExpression: string;
  defaultKc: number;
}

const GAS_PRESETS: GasRxnPreset[] = [
  {
    id: 'haber',
    label: 'N₂ + 3H₂ ⇌ 2NH₃',
    equation: 'N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)',
    deltaNGas: -2,
    kcExpression: '[NH₃]² / ([N₂][H₂]³)',
    kpExpression: 'P(NH₃)² / (P(N₂) P(H₂)³)',
    defaultKc: 4.0,
  },
  {
    id: 'pcl5',
    label: 'PCl₅ ⇌ PCl₃ + Cl₂',
    equation: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)',
    deltaNGas: 1,
    kcExpression: '[PCl₃][Cl₂] / [PCl₅]',
    kpExpression: 'P(PCl₃) P(Cl₂) / P(PCl₅)',
    defaultKc: 0.05,
  },
  {
    id: 'hi',
    label: 'H₂ + I₂ ⇌ 2HI',
    equation: 'H₂(g) + I₂(g) ⇌ 2 HI(g)',
    deltaNGas: 0,
    kcExpression: '[HI]² / ([H₂][I₂])',
    kpExpression: 'P(HI)² / (P(H₂) P(I₂))',
    defaultKc: 50.0,
  },
];

export const Module03LawKcKp: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('haber');
  const [tempK, setTempK] = useState<number>(500);
  const [kcVal, setKcVal] = useState<number>(4.0);
  const [scaleFactor, setScaleFactor] = useState<number>(1);
  const [reversed, setReversed] = useState<boolean>(false);

  const preset = GAS_PRESETS.find((p) => p.id === presetId) ?? GAS_PRESETS[0];
  const kpBar = computeKpFromKc(kcVal, preset.deltaNGas, tempK, THERMO_CONSTANTS.R_L_BAR_MOL_K);
  const kpAtm = computeKpFromKc(kcVal, preset.deltaNGas, tempK, THERMO_CONSTANTS.R_L_ATM_MOL_K);

  const effectiveK = manipulateEquilibriumConstant(
    reversed ? manipulateEquilibriumConstant(kcVal, 'reverse') : kcVal,
    'scale',
    scaleFactor
  );

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sigma className="w-4 h-4" />
          3.1 Law of Chemical Equilibrium, <InlineMath math="K_c" />, <InlineMath math="K_p" /> &amp; Derivation of <InlineMath math="K_p = K_c(RT)^{\Delta n_g}" />
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          For a general reversible reaction <InlineMath math="aA + bB \rightleftharpoons cC + dD" />, the true
          dimensionless thermodynamic equilibrium constant is expressed in terms of activities{' '}
          <InlineMath math="a_i" />, which simplify under ideal dilute / ideal-gas conditions to molarities{' '}
          <InlineMath math="K_c" /> or partial pressures <InlineMath math="K_p" />:
        </p>
        <BlockMath math={String.raw`K = \frac{a_C^c a_D^d}{a_A^a a_B^b}, \qquad K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}, \qquad K_p = \frac{P_C^c P_D^d}{P_A^a P_B^b}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Substituting the ideal-gas relation <InlineMath math="P_i = (n_i/V)RT = [i]RT" /> into <InlineMath math="K_p" />:
        </p>
        <BlockMath math={String.raw`K_p = \frac{([C]RT)^c([D]RT)^d}{([A]RT)^a([B]RT)^b} = K_c\,(RT)^{(c+d)-(a+b)} = K_c\,(RT)^{\Delta n_g}`} />
        <p className="text-xs text-slate-300 leading-relaxed">
          In the normalized standard-state convention (<InlineMath math="c^\circ = 1\text{ M}" />,{' '}
          <InlineMath math="p^\circ = 1\text{ bar}" />), both <InlineMath math="K_c^*" /> and{' '}
          <InlineMath math="K_p^*" /> are dimensionless with{' '}
          <InlineMath math={String.raw`K_p^* = K_c^*(RT c^\circ / p^\circ)^{\Delta n_g}`} />.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-amber-300">Reversal of Equation</div>
            <BlockMath math={String.raw`K_{\text{rev}} = \frac{1}{K}`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-cyan-300">Scaling by Factor <InlineMath math="n" /></div>
            <BlockMath math={String.raw`K_{\text{new}} = K^n`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <div className="font-bold text-emerald-300">Adding Sequential Steps</div>
            <BlockMath math={String.raw`K_{\text{overall}} = K_1 \cdot K_2 = \prod_i K_i^{m_i}`} />
          </div>
        </div>
      </section>

      {/* Lab 03: Kc and Kp Calculator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 03 · <InlineMath math="K_c" /> and <InlineMath math="K_p" /> Calculator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Test <InlineMath math="K_p = K_c(RT)^{\Delta n_g}" /> &amp; Stoichiometric Algebra (<InlineMath math="1/K, K^n" />)
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {GAS_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetId(p.id);
                  setKcVal(p.defaultKc);
                  setReversed(false);
                  setScaleFactor(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  presetId === p.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="text-sm sm:text-base font-mono font-bold text-white">{preset.equation}</div>
            <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-200 font-mono">
              Δn_g = {preset.deltaNGas}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <div className="flex justify-between mb-1">
                <span>Base <InlineMath math="K_c" /></span>
                <span className="font-mono text-amber-300 font-bold">{kcVal.toFixed(2)}</span>
              </div>
              <input type="range" min={0.05} max={100} step={0.5} value={kcVal} onChange={(e) => setKcVal(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Temperature <InlineMath math="T" /></span>
                <span className="font-mono text-cyan-300 font-bold">{tempK} K</span>
              </div>
              <input type="range" min={250} max={1000} step={25} value={tempK} onChange={(e) => setTempK(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={() => setReversed((r) => !r)}
                className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  reversed
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                Reverse (1/K)
              </button>
              {[0.5, 1, 2].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScaleFactor(s)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                    scaleFactor === s
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}
                >
                  ×{s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400">K_c Expression &amp; Value</div>
              <div className="text-xs text-slate-200 mt-0.5">{preset.kcExpression}</div>
              <div className="text-base font-extrabold text-amber-300 mt-1">K_c = {kcVal.toPrecision(4)}</div>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400">Converted K_p (bar vs atm)</div>
              <div className="text-base font-extrabold text-cyan-300 mt-1">{kpBar.toExponential(3)} (bar)</div>
              <div className="text-[11px] text-slate-400">{kpAtm.toExponential(3)} (atm)</div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
              <div className="text-[10px] text-emerald-300">Manipulated K_new ({reversed ? '1/K' : 'K'}^{scaleFactor})</div>
              <div className="text-base font-extrabold text-white mt-1">{effectiveK.toExponential(3)}</div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Choosing the Correct <InlineMath math="R" /> for <InlineMath math="K_p = K_c(RT)^{\Delta n_g}" />:</strong>{' '}
          Never use <InlineMath math="R = 8.314\text{ J mol}^{-1}\text{K}^{-1}" /> when concentrations are in{' '}
          <InlineMath math="\text{mol L}^{-1}" /> and pressures are in bar or atm! Use{' '}
          <InlineMath math="0.08314\text{ L}\cdot\text{bar mol}^{-1}\text{K}^{-1}" /> for bar, or{' '}
          <InlineMath math="0.08206\text{ L}\cdot\text{atm mol}^{-1}\text{K}^{-1}" /> for atm!
        </p>
      </div>
    </div>
  );
};
