import React, { useState } from 'react';
import {
  CARBOXYLIC_PKA_BENCHMARKS,
  computeWeakAcidPH,
} from '../../../chemAldehydesEngine';
import { useCh17LabStyles } from './labTheme';

export const CarboxylicPkaAcidityLab: React.FC = () => {
  const s = useCh17LabStyles();
  const [selectedId, setSelectedId] = useState<string>('hcooh');
  const [conc, setConc] = useState<number>(0.1);
  const current =
    CARBOXYLIC_PKA_BENCHMARKS.find((a) => a.id === selectedId) || CARBOXYLIC_PKA_BENCHMARKS[4];
  const ka = Math.pow(10, -current.pKa);
  const ph = computeWeakAcidPH(conc, ka);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Substituent −I / +I Effect &amp; Carboxylic pKa Bench
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Carboxylic Acid Benchmark</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className={s.input}
          >
            {CARBOXYLIC_PKA_BENCHMARKS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} (pKa {a.pKa})
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Molarity (M)</span>
          <select value={conc} onChange={(e) => setConc(Number(e.target.value))} className={s.input}>
            <option value={1}>1.0 M</option>
            <option value={0.1}>0.1 M</option>
            <option value={0.01}>0.01 M</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Literature pKa</div>
          <div className="text-base font-extrabold text-amber-400">{current.pKa.toFixed(2)}</div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Exact Solution pH</div>
          <div className="text-base font-extrabold text-cyan-400">{ph.exactWithWaterPH.toFixed(2)}</div>
        </div>
        <div className={`${s.inset} p-2.5 col-span-2 sm:col-span-1`}>
          <div className="opacity-70">Aq. NaHCO₃ Test</div>
          <div className="text-xs font-bold text-emerald-400 mt-1">Brisk CO₂↑ Effervescence!</div>
        </div>
      </div>

      <div className={`${s.inset} p-2.5 text-xs`}>{current.note}</div>
    </div>
  );
};

type AcidRxnKey = 'socl2' | 'p2o5' | 'phthalimide' | 'b2h6' | 'sodalime' | 'hvz' | 'nitration';

const ACID_RXNS: Record<
  AcidRxnKey,
  { label: string; bondFocus: string; reagent: string; product: string; note: string }
> = {
  socl2: {
    label: 'SOCl₂',
    bondFocus: 'Cleaves C–OH acyl bond cleanly',
    reagent: 'Thionyl Chloride (SOCl₂)',
    product: 'Acyl Chloride (R–COCl) + SO₂↑ + HCl↑',
    note: 'Preferred over PCl5 / PCl3 because both gaseous by-products escape automatically!',
  },
  p2o5: {
    label: 'P₂O₅ / Δ',
    bondFocus: 'Cleaves C–OH + O–H across two acid molecules',
    reagent: 'Conc. H₂SO₄ or P₂O₅ + Heat',
    product: 'Acid Anhydride ((RCO)₂O) + H₂O',
    note: 'Removes H₂O dehydrating ethanoic acid into ethanoic anhydride cleanly.',
  },
  phthalimide: {
    label: 'NH₃ / Strong Δ',
    bondFocus: 'Double C–OH amide condensation + cyclic ring closure',
    reagent: '2 NH₃ then vigorous heating (on Phthalic Acid)',
    product: 'Phthalimide (Cyclic imide, precursor in Gabriel synthesis!)',
    note: 'Simple monocarboxylic salts stop at primary amide (R–CONH₂) on gentle heating.',
  },
  b2h6: {
    label: 'B₂H₆ Selective',
    bondFocus: 'Reduces ONLY –COOH cleanly to –CH₂OH',
    reagent: '1. B₂H₆ / Ether or THF, 2. H₃O⁺ (contrast NaBH₄ fails!)',
    product: '1° Alcohol (R–CH₂OH)',
    note: 'Diborane reduces carboxylic acids easily WITHOUT attacking –NO₂, Halo, or Ester groups! (LiAlH₄ reduces esters & nitro too).',
  },
  sodalime: {
    label: 'Soda-Lime',
    bondFocus: 'Cleaves entire –COOH carboxyl link (−1 Carbon)',
    reagent: 'NaOH + CaO (3:1), Heat (Δ)',
    product: 'Alkane (R–H) + Na₂CO₃ (−1 C atom)',
    note: 'Contrast Kolbe electrolysis of aq. RCOONa which doubles carbon chains (R–R) + 2 CO₂↑ at anode.',
  },
  hvz: {
    label: 'HVZ (Br₂/Red P)',
    bondFocus: 'Hydrocarbon chain α-Carbon substitution (requires ≥1 α-H!)',
    reagent: 'X₂ (Cl₂ or Br₂) / Trace Red Phosphorus → H₂O hydrolysis',
    product: 'α-Halo Carboxylic Acid (R–CH(X)–COOH)',
    note: 'Formic acid (HCOOH) & Benzoic acid (PhCOOH) lack any α-H and NEVER give HVZ!',
  },
  nitration: {
    label: 'PhCOOH EAS',
    bondFocus: 'Aromatic Ring EAS controlled by –COOH (−R Meta)',
    reagent: 'Conc. HNO₃ + Conc. H₂SO₄ (Vigorous heating)',
    product: 'm-Nitrobenzoic Acid (3-Nitrobenzoic acid)',
    note: 'Benzoic acid FAILS Friedel–Crafts alkylation/acylation completely because –COOH locks onto AlCl₃!',
  },
};

export const CarboxylicAcylHvzLab: React.FC = () => {
  const s = useCh17LabStyles();
  const [rxnKey, setRxnKey] = useState<AcidRxnKey>('hvz');
  const current = ACID_RXNS[rxnKey];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Carboxylic Cleavage, Selective B₂H₆, Decarboxylation &amp; HVZ Studio
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(ACID_RXNS) as AcidRxnKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setRxnKey(k)}
            className={`px-2 py-1.5 rounded-lg font-semibold cursor-pointer ${
              rxnKey === k ? 'bg-cyan-400 text-black font-bold' : s.btnNeutral
            }`}
          >
            {ACID_RXNS[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Reaction Class:</strong> <span className="text-amber-400 font-semibold">{current.bondFocus}</span></div>
        <div><strong>Conditions:</strong> <span>{current.reagent}</span></div>
        <div><strong>Major Product:</strong> <span className="text-emerald-400 font-bold">{current.product}</span></div>
        <div className="opacity-85"><strong>Key IAT Distinction:</strong> {current.note}</div>
      </div>
    </div>
  );
};
