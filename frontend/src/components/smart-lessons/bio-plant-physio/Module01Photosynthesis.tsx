import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';

type ExpId = 'priestley' | 'ingenhousz' | 'sachs' | 'engelmann' | 'isotope';

const EXPERIMENTS: Record<
  ExpId,
  {
    scientist: string;
    apparatus: string;
    condition: string;
    observation: string;
    inference: string;
    limitation: string;
  }
> = {
  priestley: {
    scientist: 'Joseph Priestley (1770s)',
    apparatus: 'Closed bell jar containing a burning candle, small animal, and a mint sprig',
    condition: 'Candle / animal alone vs alongside a healthy green mint plant in daylight',
    observation: 'Candle extinguished & animal suffocated alone; mint plant restored the air so candle continued burning',
    inference: 'Plants restore to the air whatever breathing animals and burning candles remove ("dephlogisticated air" / O₂).',
    limitation: 'Did not recognize the essential role of sunlight or carbon dioxide biochemistry.',
  },
  ingenhousz: {
    scientist: 'Jan Ingenhousz (1779)',
    apparatus: 'Aquatic Hydrilla-type shoot submerged in water inside sunlight vs darkness',
    condition: 'Illuminated green parts vs shaded/darkness or non-green roots',
    observation: 'Gas bubbles (O₂) formed exclusively around GREEN parts and ONLY when exposed to sunlight',
    inference: 'Sunlight is mandatory for green plant parts to purify air and release O₂ bubbles.',
    limitation: 'Did not identify the organic carbon product formed inside the leaf.',
  },
  sachs: {
    scientist: 'Julius von Sachs (1854)',
    apparatus: 'Iodine starch staining of illuminated green leaves vs covered regions',
    condition: 'Starch-free plant placed in light with selective black-paper stencil',
    observation: 'Glucose/carbohydrates form in chlorophyll-containing chloroplasts and accumulate as blue–black starch grains',
    inference: 'Green chlorophyll resides in special bodies (chloroplasts) where light drives organic food synthesis stored as starch.',
    limitation: 'Starch is a detectable downstream polymer, NOT the immediate primary 3-carbon sugar formed at fixation!',
  },
  engelmann: {
    scientist: 'T. W. Engelmann (1882)',
    apparatus: 'Prism splitting white light onto filamentous Cladophora green alga bathed in aerobic motile bacteria',
    condition: 'Exposure to continuous visible spectrum (400–700 nm)',
    observation: 'Aerobic bacteria clustered densely in the BLUE and RED spectral bands',
    inference: 'First true Action Spectrum of photosynthesis—matching peak chlorophyll a & b absorption.',
    limitation: 'Measures O₂ release qualitatively via bacterial density rather than absolute quantum efficiency.',
  },
  isotope: {
    scientist: 'Ruben, Kamen & van Niel Hypothesis (1930s–1941)',
    apparatus: 'Chlorella suspension fed heavy-oxygen H₂¹⁸O vs C¹⁸O₂',
    condition: 'Compare ¹⁸O enrichment in evolved O₂ gas between parallel flasks',
    observation: 'O₂ became ¹⁸O-labelled ONLY when supplied H₂¹⁸O—never when fed C¹⁸O₂ + unlabelled H₂O!',
    inference: 'Confirmed Cornelis van Niel’s prediction (CO₂ + 2H₂A → [CH₂O] + H₂O + 2A): released O₂ comes from H₂O, NOT CO₂!',
    limitation: 'Shows bulk stoichiometric source rather than the internal Mn₄CaO₅ water-splitting mechanism.',
  },
};

export const Module01Photosynthesis: React.FC = () => {
  const [selected, setSelected] = useState<ExpId>('engelmann');
  const exp = EXPERIMENTS[selected];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Autotrophic Light Conversion, Overall Stoichiometry &amp; van Niel’s Insight
        </h3>
        <p>
          Green plants are <strong>photoautotrophs</strong>: photosynthesis captures electromagnetic energy and stores it inside reduced carbon bonds, sustaining nearly every food chain and replenishing atmospheric molecular oxygen (<strong>O₂</strong>). Rather than converting sunlight into glucose in a single step, photosynthesis operates as two tightly coupled phases: thylakoid <strong>light reactions</strong> (producing ATP, NADPH, and O₂ from water) and stromal <strong>carbon-assimilation reactions</strong> (fixing CO₂ into triose sugars).
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-4 space-y-2 text-center">
          <BlockMath math={String.raw`6\mathrm{CO_2} + 12\mathrm{H_2O} \xrightarrow{\text{light, chlorophyll}} \mathrm{C_6H_{12}O_6} + 6\mathrm{O_2}\uparrow + 6\mathrm{H_2O}`} />
          <BlockMath math={String.raw`\text{van Niel generalized form: } \mathrm{CO_2} + 2\mathrm{H_2A} \xrightarrow{\text{light}} (\mathrm{CH_2O}) + \mathrm{H_2O} + 2\mathrm{A}`} />
        </div>
        <p className="text-sm text-slate-300">
          Writing <strong>12 H₂O</strong> on the reactant side clarifies why all <strong>6 O₂</strong> molecules (12 oxygen atoms) can originate strictly from split water! In purple/green sulfur bacteria where H₂S serves as the electron donor H₂A, elemental sulfur (S) is released instead of O₂.
        </p>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 01
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Photosynthesis Historical Experiment Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['priestley', 'Priestley'],
            ['ingenhousz', 'Ingenhousz'],
            ['sachs', 'Sachs'],
            ['engelmann', 'Engelmann'],
            ['isotope', '¹⁸O Isotope Tracing'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                selected === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <svg viewBox="0 0 320 175" className="w-full h-auto block" role="img" aria-label={exp.scientist}>
            <rect width="320" height="175" rx="10" fill="#050814" />
            {selected === 'engelmann' ? (
              <>
                <defs>
                  <linearGradient id="engSpec" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="25%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#22c55e" />
                    <stop offset="75%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#ef4444" />
                  </linearGradient>
                </defs>
                <rect x="25" y="105" width="270" height="20" rx="4" fill="url(#engSpec)" opacity="0.85" />
                <line x1="25" y1="95" x2="295" y2="95" stroke="#4ade80" strokeWidth="7" />
                {/* Illustrative bacterial clustering high at blue (65-100) and red (245-285) */}
                {[65, 74, 82, 90, 70, 86, 94, 78, 155, 250, 260, 268, 275, 282, 255, 272].map((x, idx) => (
                  <circle key={idx} cx={x} cy={70 + (idx % 3) * 7} r="2.6" fill="#fde047" />
                ))}
                <text x="160" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="bold">
                  Aerobic Bacteria Cluster in Blue &amp; Red O₂ Maxima
                </text>
                <text x="160" y="152" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  Illustrative distribution along filamentous Cladophora
                </text>
              </>
            ) : selected === 'isotope' ? (
              <>
                <rect x="24" y="40" width="125" height="90" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                <text x="86" y="66" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">Flask 1: H₂¹⁸O + CO₂</text>
                <text x="86" y="102" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="bold">→ ¹⁸O₂ Released!</text>
                <rect x="171" y="40" width="125" height="90" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                <text x="234" y="66" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">Flask 2: H₂O + C¹⁸O₂</text>
                <text x="234" y="102" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="bold">→ ¹⁶O₂ Released</text>
                <text x="160" y="156" textAnchor="middle" fill="#fde047" fontSize="10">Confirms O₂ derives from H₂O, NOT CO₂</text>
              </>
            ) : (
              <>
                <path d="M90 140 L90 60 Q160 22 230 60 L230 140 Z" fill="#1e293b" fillOpacity="0.5" stroke="#94a3b8" strokeWidth="2.5" />
                <text x="160" y="88" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="bold">
                  {selected === 'priestley' ? 'Candle + Mint Restore Air' : selected === 'ingenhousz' ? 'Green Shoot in Light → O₂' : 'Illuminated Leaf → Starch (+I₂)'}
                </text>
                <text x="160" y="158" textAnchor="middle" fill="#94a3b8" fontSize="9.5">{exp.scientist}</text>
              </>
            )}
          </svg>

          <div className="space-y-1.5 text-xs">
            <div className="text-amber-300 font-bold text-sm">{exp.scientist}</div>
            <div><strong>Apparatus:</strong> {exp.apparatus}</div>
            <div><strong>Condition:</strong> {exp.condition}</div>
            <div className="text-sky-200"><strong>Observation:</strong> {exp.observation}</div>
            <div className="text-emerald-300"><strong>Inference:</strong> {exp.inference}</div>
            <div className="text-rose-300/90"><strong>Historical Scope Limit:</strong> {exp.limitation}</div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Early Milestones in Photosynthesis Discovery"
        headers={['Investigator', 'Key System', 'Primary Contribution']}
        rows={[
          ['Joseph Priestley', 'Bell jar, candle, animal & mint', 'Showed plants restore air fouled by respiration/combustion'],
          ['Jan Ingenhousz', 'Aquatic green shoots +/- sunlight', 'Demonstrated sunlight + green tissue are both needed to release O₂ bubbles'],
          ['Julius von Sachs', 'Illuminated green leaves + iodine', 'Linked chlorophyll in chloroplasts to organic glucose/starch synthesis'],
          ['T. W. Engelmann', 'Prism + Cladophora + aerobic bacteria', 'Mapped first photosynthetic action spectrum (peaks in blue & red light)'],
          ['C. van Niel / ¹⁸O Tracing', 'Sulfur bacteria & H₂¹⁸O vs C¹⁸O₂', 'Proved O₂ originates from water splitting (H₂O), not from CO₂'],
        ]}
      />

      <ConceptualTrapCard title="O₂ Originates From Water — NOT Carbon Dioxide">
        <strong>Common Trap:</strong> Writing CO₂ → C + O₂ to explain photosynthetic oxygen release, or crediting Priestley with proving light dependency.
        <br />
        <strong>Correction:</strong> Heavy-isotope H₂¹⁸O labelling proved O₂ is released solely by water splitting (PSII). Priestley showed air restoration; Ingenhousz proved sunlight dependency.
      </ConceptualTrapCard>
    </div>
  );
};
