import React, { useState } from 'react';
import { Sliders, Calculator, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeStrongAcidPH,
  computeWeakAcidPH,
  computeWeakBasePH,
  computeDiproticFractions,
} from './chemEqEngine';

type CalcMode = 'strong_acid' | 'weak_acid' | 'weak_base' | 'diprotic';

export const Module10IonizationPH: React.FC = () => {
  const [mode, setMode] = useState<CalcMode>('weak_acid');
  const [logC, setLogC] = useState<number>(-1); // 0.10 M
  const [pKa, setPKa] = useState<number>(5.0); // Ka = 1e-5
  const [diproticPH, setDiproticPH] = useState<number>(5.0);

  const C = Math.pow(10, logC);
  const K = Math.pow(10, -pKa);

  const strongAcid = computeStrongAcidPH(C, 1e-14);
  const weakAcid = computeWeakAcidPH(C, K, 1e-14);
  const weakBase = computeWeakBasePH(C, K, 1e-14);
  const dip = computeDiproticFractions(diproticPH, 4.0, 9.0);

  // Diprotic α curves across pH 0..14
  const mapX = (ph: number) => 38 + (ph / 14) * 288;
  const mapY = (a: number) => 160 - a * 124;
  const buildCurve = (idx: 0 | 1 | 2) => {
    const pts: string[] = [];
    for (let ph = 0; ph <= 14; ph += 0.5) {
      const f = computeDiproticFractions(ph, 4.0, 9.0);
      const val = idx === 0 ? f.alpha0 : idx === 1 ? f.alpha1 : f.alpha2;
      pts.push(`${ph === 0 ? 'M' : 'L'} ${mapX(ph).toFixed(1)} ${mapY(val).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Calculator className="w-4 h-4" />
          10.1 Ostwald’s Dilution Law, Exact Quadratics, Extreme Dilution &amp; Conjugate Pairs
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Ostwald’s Dilution Law &amp; Stable Quadratic</div>
            <BlockMath math={String.raw`K_a = \frac{C\alpha^2}{1-\alpha} \xrightarrow{\alpha \ll 1} \alpha \approx \sqrt{\frac{K_a}{C}},\quad [\text{H}^+] \approx \sqrt{K_a C}`} />
            <BlockMath math={String.raw`\text{Exact: } x = \frac{2K_a C}{K_a + \sqrt{K_a^2 + 4K_a C}}`} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Water Autoionization &amp; Conjugate Relation</div>
            <BlockMath math={String.raw`\text{Strong acid + water: } [\text{H}^+] = \frac{C + \sqrt{C^2 + 4K_w}}{2}`} />
            <BlockMath math={String.raw`K_a(\text{HA})\,K_b(\text{A}^-) = K_w \implies \text{p}K_a + \text{p}K_b = \text{p}K_w`} />
          </div>
        </div>
      </section>

      {/* Lab 10: Acid-Base Ionization and pH Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 10 · Acid–Base Ionization and pH Studio
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Compare Approximate vs Exact Quadratic vs Full Charge-Balance pH &amp; Diprotic α(pH)
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['weak_acid', 'Weak Acid'],
                ['weak_base', 'Weak Base'],
                ['strong_acid', 'Strong/Dilute Acid'],
                ['diprotic', 'Diprotic α(pH)'],
              ] as [CalcMode, string][]
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {mode !== 'diprotic' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Analytical Conc. log₁₀ C</span>
                  <span className="font-mono text-amber-300 font-bold">C = {C.toExponential(2)} M</span>
                </div>
                <input type="range" min={-8} max={0} step={0.5} value={logC} onChange={(e) => setLogC(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              {mode !== 'strong_acid' && (
                <div>
                  <div className="flex justify-between mb-1">
                    <span>{mode === 'weak_acid' ? 'pKa' : 'pKb'} Value</span>
                    <span className="font-mono text-cyan-300 font-bold">{pKa.toFixed(1)} (K = {K.toExponential(1)})</span>
                  </div>
                  <input type="range" min={1} max={10} step={0.5} value={pKa} onChange={(e) => setPKa(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                </div>
              )}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono space-y-1.5">
              {mode === 'strong_acid' && (
                <>
                  <div>Naive −log₁₀(C): <span className="text-slate-400">{(-logC).toFixed(3)}</span></div>
                  <div className="text-base font-extrabold text-emerald-300">
                    Exact (with water K_w): pH = {strongAcid.pH.toFixed(4)}
                  </div>
                  <div className="text-[11px] text-cyan-300">[H⁺] = {strongAcid.H.toExponential(4)} M</div>
                </>
              )}
              {mode === 'weak_acid' && (
                <>
                  <div className="flex justify-between">
                    <span>Approx √(Ka C) pH:</span>
                    <span className="text-slate-300">{weakAcid.approxPH.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Exact Quadratic pH:</span>
                    <span className="text-amber-300 font-bold">{weakAcid.exactQuadPH.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-300 font-extrabold">
                    <span>Full Charge-Balance pH:</span>
                    <span>{weakAcid.exactWithWaterPH.toFixed(4)}</span>
                  </div>
                  <div className="pt-1 border-t border-white/10 flex justify-between text-[11px]">
                    <span>α = {weakAcid.alphaPct.toFixed(2)}%</span>
                    <span className={weakAcid.fivePercentValid ? 'text-emerald-300' : 'text-rose-300'}>
                      {weakAcid.fivePercentValid ? '5% rule OK' : 'Approx fails (>5%)'} (err {weakAcid.relApproxErrorPct.toFixed(2)}%)
                    </span>
                  </div>
                </>
              )}
              {mode === 'weak_base' && (
                <>
                  <div className="flex justify-between"><span>Approx pH:</span><span>{weakBase.approxPH.toFixed(4)}</span></div>
                  <div className="flex justify-between text-emerald-300 font-extrabold"><span>Full Charge-Balance pH:</span><span>{weakBase.exactWithWaterPH.toFixed(4)}</span></div>
                  <div className="text-[11px] text-cyan-300">α = {weakBase.alphaPct.toFixed(2)}%</div>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
            <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#060916] p-4">
              <svg viewBox="0 0 340 190" className="w-full h-auto">
                <line x1="38" y1="24" x2="38" y2="160" stroke="#64748B" strokeWidth="1.5" />
                <line x1="38" y1="160" x2="326" y2="160" stroke="#64748B" strokeWidth="1.5" />
                <path d={buildCurve(0)} fill="none" stroke="#FBBF24" strokeWidth="2.5" />
                <path d={buildCurve(1)} fill="none" stroke="#38BDF8" strokeWidth="2.5" />
                <path d={buildCurve(2)} fill="none" stroke="#34D399" strokeWidth="2.5" />
                <line x1={mapX(diproticPH)} y1="24" x2={mapX(diproticPH)} y2="160" stroke="#FFFFFF" strokeDasharray="3 3" />
                <text x="54" y="34" fill="#FBBF24" fontSize="9" fontFamily="monospace">α₀(H₂A)</text>
                <text x="150" y="34" fill="#38BDF8" fontSize="9" fontFamily="monospace">α₁(HA⁻)</text>
                <text x="260" y="34" fill="#34D399" fontSize="9" fontFamily="monospace">α₂(A²⁻)</text>
              </svg>
            </div>
            <div className="lg:col-span-5 space-y-3 font-mono">
              <div>
                <div className="flex justify-between mb-1 font-sans"><span>Solution pH (pKa₁=4.0, pKa₂=9.0)</span><span className="font-mono text-amber-300 font-bold">{diproticPH.toFixed(1)}</span></div>
                <input type="range" min={0} max={14} step={0.5} value={diproticPH} onChange={(e) => setDiproticPH(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                <div className="text-amber-300">α₀ (H₂A): {(dip.alpha0 * 100).toFixed(1)}%</div>
                <div className="text-cyan-300">α₁ (HA⁻): {(dip.alpha1 * 100).toFixed(1)}%</div>
                <div className="text-emerald-300">α₂ (A²⁻): {(dip.alpha2 * 100).toFixed(1)}%</div>
                <div className="text-slate-400 pt-1 border-t border-white/10">Sum: {(dip.alpha0 + dip.alpha1 + dip.alpha2).toFixed(4)}</div>
              </div>
            </div>
          </div>
        )}
      </section>

      <SolvedExampleCard
        title="Worked Example · Weak Acid Ionization & Exact Quadratic Check"
        principle="Compare Ostwald small-ionization approximation against the exact quadratic formula."
        problem={String.raw`For a weak monoprotic acid $\text{HA}$ with $C = 0.10\text{ M}$ and $K_a = 1.0 \times 10^{-5}$ at $25\,^\circ\text{C}$, find $[\text{H}^+]$, $\text{pH}$, and $\%$ ionization $\alpha$.`}
        steps={[
          {
            label: 'Small-ionization approximation (α ≪ 1)',
            content: String.raw`$$[\text{H}^+] \approx \sqrt{K_a C} = \sqrt{10^{-5}\times 0.10} = 10^{-3}\text{ M} \implies \text{pH} \approx 3.00,\ \alpha \approx \frac{10^{-3}}{0.10} = 1\%$$`,
          },
          {
            label: 'Verify with exact quadratic x = 2KaC / (Ka + √(Ka² + 4KaC))',
            content: String.raw`$$[\text{H}^+]_{\text{exact}} = 9.9501 \times 10^{-4}\text{ M}, \quad \text{pH}_{\text{exact}} = 3.0022,\quad \alpha = 0.995\%$$`,
          },
        ]}
        answer={String.raw`$\text{pH} \approx 3.00$ ($\text{exact } 3.0022$), $\alpha \approx 1\%$ (approximation valid since $< 5\%$).`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · <InlineMath math="10^{-8}\text{ M HCl}" /> Never Gives pH = 8:</strong>{' '}
          Water supplies <InlineMath math="[\text{H}^+]_{\text{water}}" />, so solving{' '}
          <InlineMath math="[\text{H}^+]^2 - C[\text{H}^+] - K_w = 0" /> yields{' '}
          <InlineMath math="[\text{H}^+] = 1.051 \times 10^{-7}\text{ M} \implies \text{pH} = 6.978" />!
        </p>
      </div>
    </div>
  );
};
