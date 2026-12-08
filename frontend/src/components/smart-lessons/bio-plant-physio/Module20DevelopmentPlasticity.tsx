import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type PlasticityCase = 'cotton' | 'coriander' | 'larkspur' | 'buttercup';

const PLASTICITY_DATA: Record<
  PlasticityCase,
  {
    species: string;
    category: 'Developmental (Intrinsic Heterophylly)' | 'Environmental Plasticity';
    juvenileOrWater: string;
    matureOrAir: string;
    takeaway: string;
  }
> = {
  cotton: {
    species: 'Cotton (Gossypium)',
    category: 'Developmental (Intrinsic Heterophylly)',
    juvenileOrWater: 'Juvenile foliage leaves exhibit simpler, less dissected laminae',
    matureOrAir: 'Adult leaves along older shoots develop deeply palmate/lobed blades',
    takeaway: 'Classic NCERT example of developmental phase-change heterophylly along the same plant.',
  },
  coriander: {
    species: 'Coriander (Coriandrum sativum)',
    category: 'Developmental (Intrinsic Heterophylly)',
    juvenileOrWater: 'Lower basal juvenile leaves form broader, shallowly lobed leaflets',
    matureOrAir: 'Upper stem leaves near flowering become finely dissected pinnate threads!',
    takeaway: 'Demonstrates striking leaf-shape shift transitioning from vegetative to bolting/reproductive phase.',
  },
  larkspur: {
    species: 'Larkspur (Delphinium)',
    category: 'Developmental (Intrinsic Heterophylly)',
    juvenileOrWater: 'Juvenile basal leaves differ distinctly in dissection from adult foliage',
    matureOrAir: 'Upper mature leaves turn more finely divided',
    takeaway: 'Grouped alongside cotton and coriander for intrinsic developmental heterophylly.',
  },
  buttercup: {
    species: 'Water Buttercup (Ranunculus aquatilis / flabellaris)',
    category: 'Environmental Plasticity',
    juvenileOrWater: 'Submerged aquatic leaves are finely dissected capillary filaments (reduces drag & maximizes dissolved gas surface!)',
    matureOrAir: 'Aerial floating leaves above water form broad, flat, lobed blades (optimizes light capture!)',
    takeaway: 'Classic NCERT example of ENVIRONMENTAL plasticity controlled directly by aquatic vs aerial habitat on a single genetically identical plant!',
  },
};

export const Module20DevelopmentPlasticity: React.FC = () => {
  const [selected, setSelected] = useState<PlasticityCase>('buttercup');
  const active = PLASTICITY_DATA[selected];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Development = Growth + Differentiation &amp; Heterophylly Plasticity
        </h3>
        <p>
          <strong>Development</strong> encompasses the entire sum of ordered changes an organism traverses from seed germination through vegetative growth, flowering, fruit formation, and senescence—i.e., <strong>Development = Growth + Differentiation</strong>. It is governed by both <strong>intrinsic factors</strong> (intracellular genetic programs + intercellular plant growth regulators) and <strong>extrinsic factors</strong> (light, temperature, water, O₂, mineral nutrition).
        </p>
        <p>
          <strong>Phenotypic Plasticity</strong> denotes the capacity of plants to follow different developmental pathways in response to environment or life-cycle stage, forming strikingly different structures without altering their DNA! Its premier botanical showcase is <strong>heterophylly</strong> (distinct leaf shapes on the exact same plant).
        </p>
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs sm:text-sm text-emerald-200">
          <strong>Concise Supporting Flowering Context (Photoperiodism &amp; Vernalization):</strong> Many plants time reproductive transition using night/day length sensing via phytochrome (<strong>photoperiodism</strong>: short-day vs long-day vs day-neutral plants) or prolonged cold exposure (<strong>vernalization</strong> in winter wheat/biennials to ensure flowering only after winter passes).
        </div>
      </section>

      {/* Interactive Lab 20 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 20
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Life-Cycle &amp; Heterophylly Plasticity Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['cotton', 'Cotton (Developmental)'],
            ['coriander', 'Coriander (Developmental)'],
            ['larkspur', 'Larkspur (Developmental)'],
            ['buttercup', 'Buttercup (Aquatic/Air Plasticity)'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                selected === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <svg viewBox="0 0 320 175" className="w-full h-auto block" role="img" aria-label={active.species}>
            <rect width="320" height="175" rx="12" fill="#050814" />
            {selected === 'buttercup' ? (
              <>
                <line x1="20" y1="88" x2="300" y2="88" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" />
                <text x="24" y="78" fill="#7dd3fc" fontSize="9">Water–Air Surface</text>
                {/* Broad floating leaf */}
                <ellipse cx="160" cy="48" rx="44" ry="20" fill="#22c55e" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2" />
                <text x="160" y="52" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="bold">Broad Aerial Blade</text>
                {/* Finely dissected submerged leaf */}
                <path d="M160 88 L160 150 M160 110 L118 135 M160 110 L202 135 M160 130 L125 155 M160 130 L195 155" stroke="#4ade80" strokeWidth="2.5" />
                <text x="160" y="168" textAnchor="middle" fill="#93c5fd" fontSize="9">Finely Dissected Submerged Leaf</text>
              </>
            ) : (
              <>
                {/* Juvenile vs Adult shoot comparison */}
                <ellipse cx="95" cy="110" rx="34" ry="24" fill="#16a34a" fillOpacity="0.5" stroke="#4ade80" strokeWidth="2" />
                <text x="95" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="9">Juvenile Leaf Form</text>
                <path d="M225 55 L200 100 L225 90 L250 100 Z M225 55 L195 125 L225 112 L255 125 Z" fill="#22c55e" fillOpacity="0.65" stroke="#fde047" strokeWidth="2" />
                <text x="225" y="152" textAnchor="middle" fill="#fde047" fontSize="9">Adult / Lobed–Dissected Form</text>
              </>
            )}
          </svg>

          <div className="space-y-2 text-xs">
            <div className="text-amber-300 font-bold text-sm">{active.species}</div>
            <div className="text-sky-300 font-mono">{active.category}</div>
            <div><strong>Phase 1 / Aquatic Form:</strong> {active.juvenileOrWater}</div>
            <div><strong>Phase 2 / Aerial Form:</strong> {active.matureOrAir}</div>
            <div className="text-emerald-300">{active.takeaway}</div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Developmental Heterophylly vs Environmental Plasticity"
        headers={['Category', 'NCERT Examples', 'Primary Trigger']}
        rows={[
          ['Intrinsic Developmental Heterophylly', 'Cotton, Coriander, Larkspur', 'Age-dependent juvenile vs mature shoot phase along the same stem'],
          ['Environmental Heterophylly', 'Buttercup (Ranunculus aquatilis)', 'Habitat contrast (submerged aquatic vs aerial shoots on the exact same plant)'],
        ]}
      />

      <ConceptualTrapCard title="Growth ≠ Development; Buttercup Shows Environmental Plasticity">
        <strong>Common Trap:</strong> Mixing up cotton/coriander/larkspur with buttercup habitat plasticity, or equating developmental maturity solely with physical size.
        <br />
        <strong>Correction:</strong> Development integrates growth AND differentiation into senescence; memorize Cotton/Coriander/Larkspur as developmental heterophylly and Buttercup as environmental aquatic-vs-aerial heterophylly!
      </ConceptualTrapCard>
    </div>
  );
};
