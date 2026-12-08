import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type ZoneKey = 'meristematic' | 'elongation' | 'maturation';

const ZONE_INFO: Record<
  ZoneKey,
  {
    title: string;
    cytology: string;
    walls: string;
    activity: string;
  }
> = {
  meristematic: {
    title: '1. Meristematic Phase / Zone (Root & Shoot Apices)',
    cytology: 'Small isodiametric cells rich in dense cytoplasm, conspicuous central nuclei, very few tiny vacuoles, and abundant plasmodesmata',
    walls: 'Thin, primary, cellulosic walls capable of rapid cytokinesis',
    activity: 'Active mitotic cell division continuously adding new cells (open indeterminate plant growth!)',
  },
  elongation: {
    title: '2. Elongation Phase (Just Proximal to Meristem)',
    cytology: 'Cells enlarge dramatically via turgor-driven water uptake coalescing vacuoles into one large central vacuole',
    walls: 'Loosening & new wall-material deposition enabling rapid longitudinal axial expansion',
    activity: 'Accounts for the bulk of visible root/stem length increase per hour!',
  },
  maturation: {
    title: '3. Maturation Phase (Proximal Differentiated Tissues)',
    cytology: 'Cells attain final mature size, maximal protoplasmic modifications, and functional organ architecture',
    walls: 'Thickened primary or secondary lignified/suberized walls depending on tissue fate',
    activity: 'Epidermal cells sprout absorptive unicellular root hairs; interior procambium differentiates into xylem & phloem.',
  },
};

export const Module17PlantGrowth: React.FC = () => {
  const [zone, setZone] = useState<ZoneKey>('elongation');
  const active = ZONE_INFO[zone];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Open Form of Growth, Growth Metrics &amp; Root Apex Growth Phases
        </h3>
        <p>
          <strong>Biological growth</strong> is an <strong>irreversible permanent increase in size</strong> of an organ, cell, or whole organism, driven by energy-consuming anabolism exceeding catabolism. Notice why imbibed dry wood swelling in water is <em>NOT</em> true growth (it reverses upon drying!). Plants possess a uniquely <strong>open form of growth</strong> because localized <strong>meristems</strong> (apical root/shoot meristems for primary elongation; vascular &amp; cork cambia in dicots/gymnosperms for secondary girth) retain lifelong mitotic capacity, even while organs like leaves, petals, and fruits show determinate growth.
        </p>
        <p className="text-sm text-slate-300">
          Growth cannot be captured by a single universal metric: single maize root apical meristem cells divide to produce &gt;17,500 new cells/hour (<strong>cell number</strong>), watermelon cells swell up to 350,000 times in <strong>volume</strong>, pollen tubes track <strong>length</strong>, dorsiventral leaves track <strong>surface area</strong>, and whole crops distinguish <strong>fresh weight</strong> (fluctuating with hydration) from <strong>dry weight</strong> (true carbon/mineral biomass). Growth requires <strong>water</strong> (turgor for elongation + enzymatic solvent), <strong>oxygen</strong> (aerobic ATP), macro/micronutrients, and optimal temperature.
        </p>
      </section>

      {/* Interactive Lab 17 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 17
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Root Tip Growth Zones &amp; Meristem Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['meristematic', '1. Meristematic Zone'],
            ['elongation', '2. Elongation Zone'],
            ['maturation', '3. Maturation Zone'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setZone(k)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                zone === k ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <svg viewBox="0 0 260 190" className="w-full max-w-[230px] mx-auto block" role="img" aria-label="Root tip longitudinal growth zones">
            <rect width="260" height="190" rx="12" fill="#050814" />
            {/* Maturation */}
            <rect x="85" y="18" width="90" height="52" fill="#166534" fillOpacity={zone === 'maturation' ? 0.8 : 0.25} stroke={zone === 'maturation' ? '#fbbf24' : '#22c55e'} strokeWidth="2" className="cursor-pointer" onClick={() => setZone('maturation')} />
            <line x1="85" y1="30" x2="55" y2="28" stroke="#4ade80" strokeWidth="2" />
            <line x1="175" y1="45" width="30" x2="205" y2="42" stroke="#4ade80" strokeWidth="2" />
            <text x="130" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Maturation + Hairs</text>
            {/* Elongation */}
            <rect x="85" y="70" width="90" height="52" fill="#0e7490" fillOpacity={zone === 'elongation' ? 0.8 : 0.25} stroke={zone === 'elongation' ? '#fbbf24' : '#38bdf8'} strokeWidth="2" className="cursor-pointer" onClick={() => setZone('elongation')} />
            <text x="130" y="100" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Elongation</text>
            {/* Meristem */}
            <path d="M85 122 L175 122 Q165 166 130 172 Q95 166 85 122 Z" fill="#6d28d9" fillOpacity={zone === 'meristematic' ? 0.8 : 0.3} stroke={zone === 'meristematic' ? '#fbbf24' : '#a78bfa'} strokeWidth="2" className="cursor-pointer" onClick={() => setZone('meristematic')} />
            <text x="130" y="146" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="bold">Meristem + Cap</text>
          </svg>

          <div className="space-y-2 text-xs">
            <div className="text-amber-300 font-bold text-sm">{active.title}</div>
            <div><strong>Cytology:</strong> {active.cytology}</div>
            <div><strong>Cell Wall Properties:</strong> {active.walls}</div>
            <div className="text-emerald-300"><strong>Physiological Role:</strong> {active.activity}</div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Meristematic vs Elongation vs Maturation Phases"
        headers={['Phase', 'Dominant Cellular Event', 'Vacuole & Wall Features']}
        rows={[
          ['Meristematic', 'Rapid mitotic proliferation', 'Dense cytoplasm, prominent nucleus, thin primary cellulosic walls'],
          ['Elongation', 'Rapid turgor-driven axial expansion', 'Central vacuolation + new cell wall material deposition'],
          ['Maturation', 'Terminal differentiation & specialization', 'Final organ shape + wall thickening / secondary lignification (where applicable)'],
        ]}
      />

      <ConceptualTrapCard title="Temporary Osmotic Swelling ≠ Irreversible Growth; Fresh vs Dry Mass">
        <strong>Common Trap:</strong> Treating rapid morning dew/imbibition mass gain as biomass growth.
        <br />
        <strong>Correction:</strong> Fresh mass fluctuates with reversible water status; genuine irreversible biomass accumulation is tracked cleanly via dry mass after water removal.
      </ConceptualTrapCard>
    </div>
  );
};
