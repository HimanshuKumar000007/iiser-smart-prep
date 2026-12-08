import React, { useState } from 'react';
import { Atom, Compass } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeCollisionTheoryRate } from './chemKineticsEngine';

export const Module10CollisionTheory: React.FC = () => {
  const [stericP, setStericP] = useState<number>(0.10);
  const [zLog, setZLog] = useState<number>(11); // Z_AB = 10^11 L mol^-1 s^-1
  const [Ea, setEa] = useState<number>(50);
  const [tempK, setTempK] = useState<number>(300);

  const zVal = Math.pow(10, zLog);
  const res = computeCollisionTheoryRate({
    stericP,
    Z_AB: zVal,
    Ea_kJ_mol: Ea,
    T_K: tempK,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          10.1 Collision Theory, Steric Factor <InlineMath math="P" /> &amp; Kinetic vs Thermodynamic Control
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Treating reacting molecules as hard spheres gives the total bimolecular collision frequency{' '}
          <InlineMath math={String.raw`Z_{AB} \approx 10^{10}\text{--}10^{11}\ \text{L mol}^{-1}\text{ s}^{-1}`} /> in gases. However, only collisions simultaneously clearing <strong className="text-amber-300">both</strong> an <strong className="text-white">energy threshold</strong> and a <strong className="text-cyan-300">geometric orientation gate</strong> yield products:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\text{Rate} = P\,Z_{AB}\,e^{-E_a/(RT)} \qquad\Longrightarrow\qquad A_{\text{Arrhenius}} = P\,Z_{AB}`} />
          <p className="text-xs text-slate-300 text-center">
            For <InlineMath math={String.raw`\text{CH}_3\text{Br} + \text{OH}^- \to \text{CH}_3\text{OH} + \text{Br}^-`} />, backside attack succeeds (<InlineMath math={String.raw`P \sim 10^{-2}\text{--}10^{-1}`} />) while front-side collision bounces off non-reactively!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Limits of Hard-Sphere Collision Theory
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Predicts small atoms well, but overestimates rates for polyatomic molecules unless a steric probability factor <InlineMath math={String.raw`P \ll 1`} /> accounts for bond angles and vibrational redistribution.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Kinetic vs Thermodynamic Control
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              At low temperature or short time, the pathway with <strong className="text-white">lowest <InlineMath math="E_a" /></strong> dominates (kinetic product). At higher temperature or long equilibrium time, the <strong className="text-white">lowest free-energy</strong> product dominates (thermodynamic product).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Atom className="w-5 h-5 text-amber-400" />
            Collision Frequency, Steric Orientation <InlineMath math="P" /> &amp; Rate Simulator
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-cyan-300">Steric Factor P</span>
              <span className="font-mono font-bold text-white">{stericP.toFixed(2)}</span>
            </div>
            <input type="range" min={0.01} max={1.0} step={0.01} value={stericP} onChange={(e) => setStericP(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">log₁₀(Z_AB)</span>
              <span className="font-mono font-bold text-white">10^{zLog}</span>
            </div>
            <input type="range" min={9} max={12} step={0.5} value={zLog} onChange={(e) => setZLog(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-amber-300">E_a (kJ/mol)</span>
              <span className="font-mono font-bold text-white">{Ea}</span>
            </div>
            <input type="range" min={10} max={100} step={5} value={Ea} onChange={(e) => setEa(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Temperature T (K)</span>
              <span className="font-mono font-bold text-white">{tempK} K</span>
            </div>
            <input type="range" min={250} max={800} step={10} value={tempK} onChange={(e) => setTempK(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-cyan-300" /> Effective Pre-Exp P·Z_AB
            </span>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-1">
              {res.A_effective.toExponential(2)} L mol⁻¹ s⁻¹
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <span className="text-slate-400 font-mono">Energy Gate exp(−E_a/RT)</span>
            <div className="text-lg font-bold font-mono text-emerald-300 mt-1">
              {res.boltzmannFraction.toExponential(3)}
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-amber-500/35 p-3.5">
            <span className="text-amber-300 font-mono">Predicted Rate Constant k</span>
            <div className="text-xl font-extrabold font-mono text-white mt-1">
              {res.k.toExponential(3)} L mol⁻¹ s⁻¹
            </div>
          </div>
        </div>
      </section>

      {/* Worked Example #4 (4 of 4 max in Chapter 12) */}
      <SolvedExampleCard
        title="Worked Example 4: Computing Effective Collision Fraction and Steric Factor P"
        principle="Collision Theory Pre-Exponential Factor A = P · Z_AB"
        problem="For a bimolecular gas reaction at 300 K, hard-sphere collision theory predicts Z_AB = 1.0 × 10¹¹ L mol⁻¹ s⁻¹, while the measured Arrhenius factor is A = 2.5 × 10⁹ L mol⁻¹ s⁻¹ and E_a = 41.57 kJ mol⁻¹. Calculate the steric factor P and Boltzmann energy fraction exp(−E_a/RT)."
        steps={[
          {
            label: 'Steric Probability Factor P',
            content: String.raw`P = \frac{A}{Z_{AB}} = \frac{2.5 \times 10^9}{1.0 \times 10^{11}} = 0.025\ (2.5\%\ \text{geometrically favourable collisions})`,
          },
          {
            label: 'Boltzmann Energy Fraction at 300 K',
            content: String.raw`\frac{E_a}{RT} = \frac{41570}{8.314 \times 300} = 16.667 \implies e^{-16.667} = 5.78 \times 10^{-8}`,
          },
          {
            label: 'Resulting Rate Constant',
            content: String.raw`k = P\,Z_{AB}\,e^{-E_a/(RT)} = (2.5 \times 10^9)(5.78 \times 10^{-8}) = 144.4\ \text{L mol}^{-1}\text{ s}^{-1}`,
          },
        ]}
        answer="P = 0.025, energy fraction ≈ 5.78 × 10⁻⁸, k ≈ 144.4 L mol⁻¹ s⁻¹"
        insight="Notice how minuscule the effective fraction is: out of 10¹¹ collisions, only 2.5% have the right molecular orientation and only ~5.8 in 10⁸ carry enough kinetic energy!"
      />
    </div>
  );
};
