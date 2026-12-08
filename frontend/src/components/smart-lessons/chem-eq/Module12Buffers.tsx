import React, { useState } from 'react';
import { Sliders, ShieldCheck, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeBufferState, computeStrongAcidPH } from './chemEqEngine';

export const Module12Buffers: React.FC = () => {
  const [bufMode, setBufMode] = useState<'acidic' | 'basic'>('acidic');
  const [nWeak, setNWeak] = useState<number>(0.1);
  const [nConj, setNConj] = useState<number>(0.1);
  const [pK, setPK] = useState<number>(4.76);
  const [volumeL, setVolumeL] = useState<number>(1.0);
  const [addedAcidMol, setAddedAcidMol] = useState<number>(0.01);

  const st = computeBufferState({
    mode: bufMode,
    nWeak_mol: nWeak,
    nConj_mol: nConj,
    pK,
    volume_L: volumeL,
    addedStrongAcid_mol: Math.max(0, addedAcidMol),
    addedStrongBase_mol: Math.max(0, -addedAcidMol),
  });

  // Compare against unbuffered pure water with same acid/base addition
  const unbufferedPH =
    addedAcidMol >= 0
      ? computeStrongAcidPH(Math.abs(addedAcidMol) / volumeL).pH
      : 14 - computeStrongAcidPH(Math.abs(addedAcidMol) / volumeL).pH;

  // Build pH response curve across added H+ from -0.15 to +0.15 mol
  const mapX = (x: number) => 42 + ((x + 0.15) / 0.30) * 280;
  const mapY = (ph: number) => 162 - (Math.max(0, Math.min(14, ph)) / 14) * 130;
  const bufCurvePts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const xAdd = -0.15 + (i / 40) * 0.30;
    const pt = computeBufferState({
      mode: bufMode,
      nWeak_mol: nWeak,
      nConj_mol: nConj,
      pK,
      volume_L: volumeL,
      addedStrongAcid_mol: Math.max(0, xAdd),
      addedStrongBase_mol: Math.max(0, -xAdd),
    });
    bufCurvePts.push(`${i === 0 ? 'M' : 'L'} ${mapX(xAdd).toFixed(1)} ${mapY(pt.pH).toFixed(1)}`);
  }

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <ShieldCheck className="w-4 h-4" />
          12.1 Buffer Mechanism, Henderson–Hasselbalch Equation &amp; Buffer Capacity (<InlineMath math="\beta" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          A <strong className="text-white">buffer solution</strong> pairs a weak conjugate acid and base in
          comparable amounts (<InlineMath math="\text{CH}_3\text{COOH}/\text{CH}_3\text{COO}^-" /> or{' '}
          <InlineMath math="\text{NH}_3/\text{NH}_4^+" />) so added <InlineMath math="\text{H}^+" /> or{' '}
          <InlineMath math="\text{OH}^-" /> is converted stoichiometrically into the weak partner before
          evaluating equilibrium:
        </p>
        <BlockMath math={String.raw`\text{pH} = \text{p}K_a + \log_{10}\frac{[\text{A}^-]}{[\text{HA}]}, \qquad \text{pOH} = \text{p}K_b + \log_{10}\frac{[\text{BH}^+]}{[\text{B}]}`} />
        <BlockMath math={String.raw`\text{Van Slyke Buffer Capacity: } \beta = 2.303\left[\frac{C K_a h}{(K_a + h)^2} + h + \frac{K_w}{h}\right]`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Optimal buffering spans <InlineMath math="\text{pH} \approx \text{p}K_a \pm 1" /> (ratio{' '}
          <InlineMath math="0.1\text{–}10" />). Moderate dilution preserves the conjugate ratio (and approximate
          pH) while lowering buffer capacity <InlineMath math="\beta" /> proportionally to <InlineMath math="C" />.
        </p>
      </section>

      {/* Lab 12: Interactive Buffer Solution Laboratory */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 12 · Buffer Solution &amp; pH Stability Laboratory
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Test Neutralization Stoichiometry, Buffer Exhaustion &amp; Van Slyke Capacity
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['acidic', 'basic'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setBufMode(m);
                  setPK(m === 'acidic' ? 4.76 : 4.75);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border cursor-pointer ${
                  bufMode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {m} Buffer
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <div className="text-[11px] font-mono text-slate-300 mb-1">
              pH vs Strong Acid (+) / Base (−) Added (mol) — Flat Zone = Buffer Action!
            </div>
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <line x1="42" y1="24" x2="42" y2="162" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="162" x2="322" y2="162" stroke="#64748B" strokeWidth="1.5" />
              <line x1={mapX(0)} y1="24" x2={mapX(0)} y2="162" stroke="#334155" strokeDasharray="3 3" />
              <path d={bufCurvePts.join(' ')} fill="none" stroke="#38BDF8" strokeWidth="3" />
              <circle cx={mapX(addedAcidMol)} cy={mapY(st.pH)} r="6" fill={st.exhausted ? '#FB7185' : '#34D399'} stroke="#FFFFFF" strokeWidth="2" />
              <text x="12" y={mapY(7) + 3} fill="#94A3B8" fontSize="9" fontFamily="monospace">7</text>
              <text x="220" y="179" fill="#94A3B8" fontSize="9" fontFamily="monospace">+ Acid →</text>
              <text x="48" y="179" fill="#94A3B8" fontSize="9" fontFamily="monospace">← + Base</text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="flex justify-between mb-1"><span>Weak n (mol)</span><span className="font-mono text-amber-300">{nWeak.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={0.25} step={0.05} value={nWeak} onChange={(e) => setNWeak(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Conjugate n (mol)</span><span className="font-mono text-cyan-300">{nConj.toFixed(2)}</span></div>
                <input type="range" min={0.05} max={0.25} step={0.05} value={nConj} onChange={(e) => setNConj(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Add H⁺ (+) / OH⁻ (−)</span><span className="font-mono text-rose-300">{addedAcidMol >= 0 ? '+' : ''}{addedAcidMol.toFixed(2)} mol</span></div>
                <input type="range" min={-0.15} max={0.15} step={0.01} value={addedAcidMol} onChange={(e) => setAddedAcidMol(parseFloat(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Solution Vol (L)</span><span className="font-mono text-emerald-300">{volumeL.toFixed(1)} L</span></div>
                <input type="range" min={0.5} max={5.0} step={0.5} value={volumeL} onChange={(e) => setVolumeL(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5 font-mono space-y-1.5">
              <div className="flex justify-between">
                <span>Buffer pH: <strong className="text-emerald-300 text-base">{st.pH.toFixed(2)}</strong></span>
                <span>Unbuffered Water: <strong className="text-rose-300">{unbufferedPH.toFixed(2)}</strong></span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span>Remaining Weak: {st.remainingWeak_mol.toFixed(3)} mol</span>
                <span>Remaining Conj: {st.remainingConj_mol.toFixed(3)} mol</span>
              </div>
              <div className="text-[11px] text-cyan-300">
                Buffer Capacity β = {st.bufferCapacityBeta.toFixed(4)} mol/(L·pH)
              </div>
              <div className={`text-[11px] ${st.exhausted ? 'text-rose-300 font-bold' : 'text-slate-400'}`}>
                {st.message}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Buffer Response to Added Strong Acid"
        principle="Perform exact neutralization stoichiometry first, then apply Henderson–Hasselbalch."
        problem={String.raw`An acidic buffer contains $0.10\text{ mol HA}$ and $0.10\text{ mol A}^-$ with $\text{p}K_a = 4.76$. Find the initial $\text{pH}$ and the $\text{pH}$ after adding $0.01\text{ mol}$ of strong acid ($\text{H}^+$).`}
        steps={[
          {
            label: 'Initial pH at equal buffer moles',
            content: String.raw`$$\text{pH}_{\text{init}} = 4.76 + \log_{10}\frac{0.10}{0.10} = 4.76$$`,
          },
          {
            label: 'Stoichiometric neutralization (A⁻ + H⁺ → HA)',
            content: String.raw`$$n_{\text{A}^-} = 0.10 - 0.01 = 0.09\text{ mol}, \qquad n_{\text{HA}} = 0.10 + 0.01 = 0.11\text{ mol}$$`,
          },
          {
            label: 'Recompute buffer pH',
            content: String.raw`$$\text{pH} = 4.76 + \log_{10}\frac{0.09}{0.11} = 4.76 - 0.0872 = 4.6728$$`,
          },
        ]}
        answer={String.raw`$\text{pH}$ changes by only $-0.09$ units (from $4.76$ to $4.67$), compared to $\text{pH} = 2.00$ in unbuffered water!`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Never Take Log of Zero or Negative Buffer Moles:</strong>{' '}
          Once added acid exceeds initial conjugate base (<InlineMath math="n_{\text{A}^-} \le 0" />),
          Henderson–Hasselbalch is invalid! Switch immediately to weak-acid dissociation or excess strong-acid pH.
        </p>
      </div>
    </div>
  );
};
