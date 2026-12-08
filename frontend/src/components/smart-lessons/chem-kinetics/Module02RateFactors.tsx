import React, { useState } from 'react';
import { Sliders, CheckCircle2 } from 'lucide-react';
import { InlineMath } from './MathView';

export const Module02RateFactors: React.FC = () => {
  const [concFactor, setConcFactor] = useState<number>(1.0);
  const [tempStepDelta, setTempStepDelta] = useState<number>(0); // multiples of 10 K
  const [surfaceFactor, setSurfaceFactor] = useState<number>(1.0); // chunk vs powder
  const [catalystPresent, setCatalystPresent] = useState<boolean>(false);

  // Illustrative rate multiplier for a second-order surface/bulk step with Q10 ≈ 2.2
  const tempMultiplier = Math.pow(2.2, tempStepDelta / 10);
  const catalystMultiplier = catalystPresent ? 8.0 : 1.0;
  const relativeRate = concFactor * surfaceFactor * tempMultiplier * catalystMultiplier;

  const factors = [
    {
      title: '1. Nature & Physical State of Reactants',
      badge: 'Bond strength',
      detail: 'Ionic reactions in solution are virtually instantaneous (no covalent bonds broken), whereas covalent reactions (combustion, esterification) require bond rearrangement. Breaking weaker bonds proceeds faster.',
    },
    {
      title: '2. Concentration / Gas Partial Pressure',
      badge: 'Collision count',
      detail: 'Higher reactant concentration (or gas pressure) packs more molecules per unit volume, raising effective collision frequency proportionally via the rate law.',
    },
    {
      title: '3. Surface Area of Solid Reactants',
      badge: 'Powder vs lump',
      detail: 'Finely divided powder or porous catalysts expose orders of magnitude more active surface sites than a solid lump of identical mass (coal dust explodes where coal chunks burn slowly).',
    },
    {
      title: '4. Temperature',
      badge: 'Boltzmann surge',
      detail: 'Raising temperature by just 10 K typically doubles or triples reaction rate (temperature coefficient ≈ 2–3) by expanding the high-energy tail exceeding activation energy.',
    },
    {
      title: '5. Catalyst (Positive vs Inhibitor)',
      badge: 'Alternative path',
      detail: 'A positive catalyst lowers the activation barrier E_a via an alternate transition state without altering Δ_rG or equilibrium K; inhibitors raise E_a or trap intermediates.',
    },
    {
      title: '6. Radiation (Photochemical Reactions)',
      badge: 'hν excitation',
      detail: 'Reactions such as H₂ + Cl₂ → 2HCl stay dormant in the dark but explode under UV photons hν that homolytically cleave Cl–Cl into free radicals.',
    },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Physical &amp; Molecular Controls on Reaction Speed
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {factors.map((f) => (
            <div key={f.title} className="rounded-xl border border-white/10 bg-[#050916] p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-white">{f.title}</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 shrink-0">
                  {f.badge}
                </span>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lab 02: Rate Sensitivity Simulator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Sliders className="w-5 h-5 text-amber-400" />
            Combined Rate-Sensitivity Explorer
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Concentration Multiplier</span>
              <span className="font-mono font-bold text-cyan-300">{concFactor.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.0}
              step={0.5}
              value={concFactor}
              onChange={(e) => setConcFactor(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Subdivision / Surface Area</span>
              <span className="font-mono font-bold text-emerald-300">{surfaceFactor.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={5.0}
              step={0.5}
              value={surfaceFactor}
              onChange={(e) => setSurfaceFactor(parseFloat(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Temperature Boost ΔT</span>
              <span className="font-mono font-bold text-amber-300">+{tempStepDelta} K</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              step={10}
              value={tempStepDelta}
              onChange={(e) => setTempStepDelta(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 flex flex-col justify-between">
            <span className="text-slate-300">Catalyst Active?</span>
            <button
              type="button"
              onClick={() => setCatalystPresent(!catalystPresent)}
              className={`mt-2 py-1.5 px-3 rounded-lg font-semibold border cursor-pointer ${
                catalystPresent
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                  : 'bg-white/5 border-white/15 text-slate-300'
              }`}
            >
              {catalystPresent ? 'Positive Catalyst (8× boost)' : 'Uncatalysed (1×)'}
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            Notice how <InlineMath math={String.raw`\Delta T = +30\text{ K}`} /> alone multiplies rate by{' '}
            <span className="font-mono text-white font-semibold">{tempMultiplier.toFixed(1)}×</span>, demonstrating why temperature and catalysts outweigh modest concentration increases.
          </div>
          <div className="text-right">
            <div className="text-[11px] font-mono uppercase text-slate-400">Net Relative Rate</div>
            <div className="text-2xl font-extrabold font-mono text-amber-300">
              {relativeRate.toFixed(1)}×
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
