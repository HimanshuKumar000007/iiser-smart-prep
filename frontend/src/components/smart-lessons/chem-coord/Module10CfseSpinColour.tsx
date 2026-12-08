import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import { CrystalFieldDiagram } from './CrystalFieldDiagram';
import {
  solveOctahedralCFT,
  solveTetrahedralCFT,
} from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10CfseSpinColour: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [geom, setGeom] = useState<'octahedral' | 'tetrahedral'>('octahedral');
  const [dCount, setDCount] = useState<number>(6);
  const [spinState, setSpinState] = useState<'high' | 'low'>('low');
  const [deltaKjMol, setDeltaKjMol] = useState<number>(200);
  const [pairingKjMol, setPairingKjMol] = useState<number>(180);

  const cft = useMemo(() => {
    if (geom === 'octahedral') return solveOctahedralCFT(dCount, spinState, deltaKjMol);
    return solveTetrahedralCFT(dCount, deltaKjMol);
  }, [geom, dCount, spinState, deltaKjMol]);

  // Extra pairs relative to high-spin octahedral occupation for d4..d7
  const hsRef = useMemo(() => solveOctahedralCFT(dCount, 'high'), [dCount]);
  const extraPairsVsHS =
    geom === 'octahedral' && cft.isSpinChoiceApplicable && spinState === 'low'
      ? Math.round((hsRef.unpairedElectrons - cft.unpairedElectrons) / 2)
      : 0;

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          For <InlineMath math={String.raw`d^1, d^2, d^3`} /> and <InlineMath math={String.raw`d^8, d^9, d^{10}`} />{' '}
          octahedral complexes, only one lowest-energy occupation exists. For{' '}
          <strong><InlineMath math={String.raw`d^4, d^5, d^6,\text{ and }d^7`} /></strong>, however,
          the 4th through 7th electrons face an energetic choice: climb across the gap{' '}
          <InlineMath math={String.raw`\Delta_o`} /> into <InlineMath math={String.raw`e_g`} /> (
          <strong>high spin</strong>, favored when <InlineMath math={String.raw`\Delta_o < P`} />),
          or pay the spin-pairing cost <InlineMath math={String.raw`P`} /> to stay inside{' '}
          <InlineMath math={String.raw`t_{2g}`} /> (<strong>low spin</strong>, favored when{' '}
          <InlineMath math={String.raw`\Delta_o > P`} />).
        </p>

        <BlockMath
          math={String.raw`\text{CFSE}_o = (-0.4a + 0.6b)\Delta_o,\qquad \text{CFSE}_t = (-0.6a + 0.4b)\Delta_t\qquad (\text{signed energy relative to barycentre, excluding } P)`}
        />
      </section>

      {/* Signature Interactive Lab 10 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Interactive Laboratory 10 · Signature Feature
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Crystal Field Stabilization Energy (CFSE) &amp; Spin-State Studio
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setGeom('octahedral');
              setDCount(6);
              setSpinState('low');
              setDeltaKjMol(200);
              setPairingKjMol(180);
            }}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white/80 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Low-Spin d⁶
          </button>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="space-y-1.5">
            <span className="text-white/60 block">Geometry &amp; Spin Mode:</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setGeom('octahedral')}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  geom === 'octahedral' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                Octahedral
              </button>
              <button
                type="button"
                onClick={() => {
                  setGeom('tetrahedral');
                  setSpinState('high');
                }}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  geom === 'tetrahedral' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                Tetrahedral (HS only)
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-white/60 block">
              Spin Preference {cft.isSpinChoiceApplicable ? '' : '(N/A for this geometry/dⁿ)'}:
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                disabled={!cft.isSpinChoiceApplicable}
                onClick={() => setSpinState('high')}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer disabled:opacity-35 ${
                  spinState === 'high' && cft.isSpinChoiceApplicable
                    ? 'bg-cyan-500 text-black border-cyan-400'
                    : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                High Spin (Δ &lt; P)
              </button>
              <button
                type="button"
                disabled={!cft.isSpinChoiceApplicable}
                onClick={() => setSpinState('low')}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer disabled:opacity-35 ${
                  spinState === 'low' && cft.isSpinChoiceApplicable
                    ? 'bg-emerald-500 text-black border-emerald-400'
                    : 'bg-white/5 text-white/80 border-white/10'
                }`}
              >
                Low Spin (Δ &gt; P)
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-white/65">Theoretical Δ ({geom === 'octahedral' ? 'Δₒ' : 'Δₜ'}):</span>
              <span className="font-mono text-amber-300 font-bold">{deltaKjMol} kJ/mol</span>
            </div>
            <input type="range" min={50} max={350} step={10} value={deltaKjMol} onChange={(e) => setDeltaKjMol(Number(e.target.value))} className="w-full accent-amber-400" />
            <div className="flex justify-between">
              <span className="text-white/65">Hypothetical Pairing P:</span>
              <span className="font-mono text-cyan-300 font-bold">{pairingKjMol} kJ/mol</span>
            </div>
            <input type="range" min={100} max={280} step={10} value={pairingKjMol} onChange={(e) => setPairingKjMol(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
        </div>

        {/* d0..d10 Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDCount(d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                dCount === d ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              d^{d}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6">
            <CrystalFieldDiagram
              geometry={geom}
              dElectrons={dCount}
              spinState={cft.spinState === 'low' ? 'low' : 'high'}
              deltaLabel={cft.occupationFormula}
            />
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-2.5 text-xs font-mono">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Signed CFSE</div>
              <div className="text-xl font-bold text-amber-300 mt-0.5">{cft.cfseString}</div>
              <div className="text-[11px] text-white/60">
                Stabilization mag: {Math.abs(cft.cfseCoeff).toFixed(1)} {geom === 'octahedral' ? 'Δₒ' : 'Δₜ'}
              </div>
            </div>
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Model Crystal Field Energy</div>
              <div className="text-xl font-bold text-cyan-300 mt-0.5">
                {cft.cfseEnergyKjMol !== null ? `${cft.cfseEnergyKjMol.toFixed(1)} kJ/mol` : '—'}
              </div>
              <div className="text-[11px] text-white/60">
                + Extra Pairing: {extraPairsVsHS} P = {extraPairsVsHS * pairingKjMol} kJ/mol
              </div>
            </div>
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Unpaired Electrons</div>
              <div className="text-xl font-bold text-white mt-0.5">{cft.unpairedElectrons}</div>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3">
              <div className="text-emerald-300">Magnetic Moment (μ_so)</div>
              <div className="text-lg font-bold text-white mt-0.5">
                {cft.muSpinOnlyBM.toFixed(2)} BM ({cft.magnetism})
              </div>
            </div>
            <div className="col-span-2 text-[11px] font-sans text-white/55">
              Idealized splitting model: Δ and P are theoretical inputs. Note that pairing energy is tracked separately from signed CFSE.
            </div>
          </div>
        </div>

        {/* Consolidated HS vs LS Iron(II) Contrast */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#060916] border border-cyan-500/30 p-3.5 space-y-1">
            <div className="font-bold text-cyan-300 font-mono">High-Spin Benchmark · [Fe(H₂O)₆]²⁺ (d⁶)</div>
            <div className="font-mono text-white">t₂g⁴ eg² · Unpaired = 4 · μ_so = 4.90 BM (Paramagnetic)</div>
            <div className="font-mono text-amber-300">Signed CFSE = −0.4 Δₒ (weak-field H₂O: Δₒ &lt; P)</div>
          </div>
          <div className="rounded-xl bg-[#060916] border border-emerald-500/30 p-3.5 space-y-1">
            <div className="font-bold text-emerald-300 font-mono">Low-Spin Benchmark · [Fe(CN)₆]⁴⁻ (d⁶)</div>
            <div className="font-mono text-white">t₂g⁶ eg⁰ · Unpaired = 0 · μ_so = 0.00 BM (Diamagnetic)</div>
            <div className="font-mono text-amber-300">Signed CFSE = −2.4 Δₒ (strong-field CN⁻: Δₒ &gt; P)</div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 03 — High-Spin [Fe(H₂O)₆]²⁺ vs Low-Spin [Fe(CN)₆]⁴⁻"
        principle="Octahedral CFSE = (−0.4a + 0.6b)Δₒ, extra pairing energy, and μ_so = √(n(n+2))"
        problem={String.raw`Compare the $t_{2g}^a e_g^b$ occupation, signed CFSE, extra pairing penalty relative to high-spin, and spin-only magnetic moment of high-spin $[\text{Fe(H}_2\text{O)}_6]^{2+}$ and low-spin $[\text{Fe(CN)}_6]^{4-}$.`}
        steps={[
          {
            label: 'Step 1 · Oxidation State & d-Electron Count',
            content: String.raw`Both complexes contain $\text{Fe}^{2+}$ ($\text{Group }8 - 2 \implies d^6$).`,
          },
          {
            label: 'Step 2 · High-Spin [Fe(H₂O)₆]²⁺ (t₂g⁴ eg²)',
            content: String.raw`$\text{CFSE}_o = 4(-0.4\Delta_o) + 2(0.6\Delta_o) = -0.4\Delta_o$. Four unpaired electrons ($n=4 \implies \mu_{\text{so}} = \sqrt{24} \approx 4.90\text{ BM}$, paramagnetic).`,
          },
          {
            label: 'Step 3 · Low-Spin [Fe(CN)₆]⁴⁻ (t₂g⁶ eg⁰)',
            content: String.raw`$\text{CFSE}_o = 6(-0.4\Delta_o) + 0 = -2.4\Delta_o$, with $2$ additional electron pairs compared to HS ($E_{\text{LS}} - E_{\text{HS}} = -2\Delta_o + 2P$ for identical hypothetical parameters), $n=0 \implies \mu_{\text{so}} = 0\text{ BM}$ (diamagnetic).`,
          },
        ]}
        answer={String.raw`HS: $-0.4\Delta_o$, $4.90\text{ BM}$; LS: $-2.4\Delta_o$ (with $2P$ extra pairing relative to HS), $0\text{ BM}$.`}
      />

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Spin-state selection in octahedral d⁴–d⁷ complexes hinges on Δₒ vs P, directly controlling unpaired electrons, magnetic moment, absorption wavelength (d–d colour), and stabilization energy; note also CFT’s limitation in neglecting covalency."
      />
    </article>
  );
};
