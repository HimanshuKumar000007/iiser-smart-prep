import React, { useState } from 'react';
import { FlaskConical, CheckCircle2 } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

interface PurificationScenario {
  id: string;
  mixture: string;
  method: string;
  condition: string;
  example: string;
}

const PURIFICATION_SCENARIOS: PurificationScenario[] = [
  {
    id: 'sublimation',
    mixture: 'Sublimable solid + non-volatile impurity',
    method: 'Sublimation',
    condition: 'Direct solid → vapour transition below melting point without passing through liquid.',
    example: 'Camphor, naphthalene, anthracene, benzoic acid from NaCl.',
  },
  {
    id: 'crystallisation',
    mixture: 'Two solids differing in hot vs cold solubility',
    method: 'Crystallisation',
    condition: 'Soluble in hot solvent, sparingly soluble when cooled so pure crystals deposit.',
    example: 'Benzoic acid in hot water; sugar contaminated with NaCl in ethanol.',
  },
  {
    id: 'simple_dist',
    mixture: 'Volatile + non-volatile liquid OR ΔT_b > 25–30 K',
    method: 'Simple Distillation',
    condition: 'Wide boiling-point separation prevents significant co-vaporisation.',
    example: 'Chloroform (334 K) + aniline (457 K).',
  },
  {
    id: 'frac_dist',
    mixture: 'Two miscible liquids with close ΔT_b (< 20–25 K)',
    method: 'Fractional Distillation',
    condition: 'Fractionating column provides repeated condensation–vaporisation plates (VLE enrichment).',
    example: 'Crude petroleum fractions; methanol (338 K) + ethanol (351 K); acetone + water.',
  },
  {
    id: 'vacuum_dist',
    mixture: 'Liquid decomposing below its normal 1 atm boiling point',
    method: 'Distillation Under Reduced Pressure (Vacuum)',
    condition: 'Lowering ambient pressure makes vapour pressure match external pressure at a much lower T.',
    example: 'Glycerol purified from spent lye (decomposes at 563 K @ 1 atm, distils cleanly at 453 K under 12 mmHg).',
  },
  {
    id: 'steam_dist',
    mixture: 'Water-immiscible high-boiling organic volatile in steam',
    method: 'Steam Distillation',
    condition: 'Mixture boils when p_water + p_organic = P_atm, forcing co-distillation below 373 K!',
    example: 'Aniline–water purification and essential oils extraction.',
  },
  {
    id: 'extraction',
    mixture: 'Organic solute dissolved in water',
    method: 'Differential Extraction',
    condition: 'Shake with immiscible organic solvent (diethyl ether, CH₂Cl₂) having much higher partition solubility.',
    example: 'Extracting caffeine or benzoic acid from aqueous layer into CH₂Cl₂ using a separating funnel.',
  },
];

export const Module09PurificationMethods: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('steam_dist');
  const active =
    PURIFICATION_SCENARIOS.find((s) => s.id === selectedId) || PURIFICATION_SCENARIOS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          9.1 Physical Separation Principles Behind Organic Purification
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          After synthesis or natural extraction, crude compounds contain side-products and inorganic salts. Choosing the right purification technique depends on phase equilibria—melting/sublimation point, solubility temperature gradient, boiling-point gap <InlineMath math={String.raw`\Delta T_b`} />, thermal stability, and water miscibility:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`\text{Steam Distillation Boiling Criterion: } P_{\text{atm}} = p_{\text{H}_2\text{O}} + p_{\text{organic}} \implies T_{\text{boil}} < 373.15\ \text{K}`} />
          <p className="text-xs text-slate-400 text-center">
            Immiscible liquids exert independent vapour pressures! Even though aniline boils at <InlineMath math={String.raw`457\ \text{K}`} />, adding steam pushes total pressure to <InlineMath math={String.raw`760\ \text{mmHg}`} /> just below <InlineMath math={String.raw`373\ \text{K}`} />.
          </p>
        </div>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Purification Technique Selector &amp; Mixture Separator
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {PURIFICATION_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                selectedId === s.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-[#050916] text-slate-300 border-white/10 hover:bg-white/5'
              }`}
            >
              {s.method}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-5 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-base font-bold text-amber-300">{active.method}</span>
            <span className="px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono">
              {active.mixture}
            </span>
          </div>
          <p className="text-white leading-relaxed flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <span>
              <strong>Thermodynamic Criterion:</strong> {active.condition}
            </span>
          </p>
          <p className="text-slate-300">
            <strong className="text-amber-300">Classic IAT Examples:</strong> {active.example}
          </p>
        </div>
      </section>
    </div>
  );
};
