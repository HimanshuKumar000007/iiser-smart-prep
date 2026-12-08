import React, { useState } from 'react';
import { Sliders, FlaskConical, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeSaltHydrolysisPH, SaltClass } from './chemEqEngine';

const SALT_META: Record<SaltClass, { label: string; example: string }> = {
  SASB: { label: 'Strong Acid + Strong Base', example: 'NaCl, KNO₃' },
  WASB: { label: 'Weak Acid + Strong Base', example: 'CH₃COONa, KCN' },
  SAWB: { label: 'Strong Acid + Weak Base', example: 'NH₄Cl, NH₄NO₃' },
  WAWB: { label: 'Weak Acid + Weak Base', example: 'CH₃COONH₄' },
  AMPHIPROTIC: { label: 'Amphiprotic Intermediate', example: 'NaHCO₃' },
};

export const Module11SaltHydrolysis: React.FC = () => {
  const [saltClass, setSaltClass] = useState<SaltClass>('WASB');
  const [logC, setLogC] = useState<number>(-1);
  const [pKa, setPKa] = useState<number>(5.0);
  const [pKb, setPKb] = useState<number>(5.0);

  const C = Math.pow(10, logC);
  const res = computeSaltHydrolysisPH({
    saltClass,
    C_M: C,
    Ka: Math.pow(10, -pKa),
    Kb: Math.pow(10, -pKb),
    Ka2: 4.7e-11,
    Kw: 1e-14,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <FlaskConical className="w-4 h-4" />
          11.1 Salt Hydrolysis Equilibria &amp; Approximate vs Exact <InlineMath math="\text{pH}" /> Formulas (25 °C)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Weak Acid + Strong Base (e.g., CH₃COONa)</div>
            <BlockMath math={String.raw`K_h = \frac{K_w}{K_a},\quad [\text{OH}^-] \approx \sqrt{K_h C},\quad \text{pH} \approx \frac{1}{2}(\text{p}K_w + \text{p}K_a + \log C)`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-rose-300">Strong Acid + Weak Base (e.g., NH₄Cl)</div>
            <BlockMath math={String.raw`K_h = \frac{K_w}{K_b},\quad [\text{H}^+] \approx \sqrt{K_h C},\quad \text{pH} \approx \frac{1}{2}(\text{p}K_w - \text{p}K_b - \log C)`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">Weak Acid + Weak Base (e.g., CH₃COONH₄)</div>
            <BlockMath math={String.raw`K_h = \frac{K_w}{K_a K_b},\quad \frac{h_f}{1-h_f} = \sqrt{K_h},\quad \text{pH} \approx \frac{1}{2}(\text{p}K_w + \text{p}K_a - \text{p}K_b)`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Amphiprotic Salt &amp; Metal Aquo Cations</div>
            <BlockMath math={String.raw`\text{NaHCO}_3: \text{pH} \approx \frac{1}{2}(\text{p}K_{a1} + \text{p}K_{a2}); \qquad [\text{Al}(\text{H}_2\text{O})_6]^{3+} \text{ acidifies via } \text{H}^+ \text{ loss}`} />
          </div>
        </div>
      </section>

      {/* Lab 11: Salt Hydrolysis & pH Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 11 · Salt Hydrolysis and pH Studio
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Explore All Five Salt Hydrolysis Classes with Exact Charge-Balance Checks
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(SALT_META) as SaltClass[]).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setSaltClass(sc)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                saltClass === sc
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {SALT_META[sc].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <div className="flex justify-between mb-1"><span>Salt Conc. log₁₀ C</span><span className="font-mono text-amber-300 font-bold">{C.toExponential(1)} M</span></div>
            <input type="range" min={-5} max={0} step={0.5} value={logC} onChange={(e) => setLogC(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
          {(saltClass === 'WASB' || saltClass === 'WAWB' || saltClass === 'AMPHIPROTIC') && (
            <div>
              <div className="flex justify-between mb-1"><span>Parent Acid pKa</span><span className="font-mono text-cyan-300 font-bold">{pKa.toFixed(1)}</span></div>
              <input type="range" min={2} max={9} step={0.5} value={pKa} onChange={(e) => setPKa(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
          )}
          {(saltClass === 'SAWB' || saltClass === 'WAWB') && (
            <div>
              <div className="flex justify-between mb-1"><span>Parent Base pKb</span><span className="font-mono text-emerald-300 font-bold">{pKb.toFixed(1)}</span></div>
              <input type="range" min={2} max={9} step={0.5} value={pKb} onChange={(e) => setPKb(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
            </div>
          )}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono text-xs space-y-2">
          <div className="text-white font-bold">{res.equation}</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div><span className="text-slate-400">K_h: </span><strong className="text-cyan-300">{res.Kh !== null ? res.Kh.toExponential(2) : 'Negligible'}</strong></div>
            <div><span className="text-slate-400">h_f: </span><strong className="text-amber-300">{res.degreeHydrolysisPct !== null ? `${res.degreeHydrolysisPct.toFixed(2)}%` : '—'}</strong></div>
            <div><span className="text-slate-400">Exact pH: </span><strong className="text-emerald-300 text-sm">{res.pH.toFixed(2)}</strong></div>
            <div><span className="text-slate-400">Nature: </span><strong className="text-white uppercase">{res.classification}</strong></div>
          </div>
          {Math.abs(res.pH - res.approxPH) > 0.1 && (
            <div className="text-rose-300 text-[11px]">
              Extreme Dilution Notice: Simple textbook approximation gave {res.approxPH.toFixed(2)}; exact model with water gives {res.pH.toFixed(2)}!
            </div>
          )}
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Dilution Raises Hydrolysis Fraction <InlineMath math="h_f" />:</strong>{' '}
          For weak-acid–strong-base or strong-acid–weak-base salts, <InlineMath math="h_f \approx \sqrt{K_h/C}" />{' '}
          increases on dilution while pH still moves toward <InlineMath math="7" />! Only for simple{' '}
          <InlineMath math="\text{WA+WB}" /> salts is <InlineMath math="h_f" /> independent of <InlineMath math="C" />.
        </p>
      </div>
    </div>
  );
};
