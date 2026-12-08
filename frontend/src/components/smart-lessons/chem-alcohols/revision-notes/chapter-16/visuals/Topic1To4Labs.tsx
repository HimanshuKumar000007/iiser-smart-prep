import React, { useState } from 'react';
import {
  FUNCTIONAL_GROUP_GEOMETRIES,
  ACIDITY_PKA_SERIES,
  computeWeakAcidPH,
} from '../../../chemAlcoholsEngine';
import { useCh16LabStyles } from './labTheme';

export const FunctionalGeometryLab: React.FC = () => {
  const s = useCh16LabStyles();
  const [selectedId, setSelectedId] = useState<'methanol' | 'phenol' | 'ether'>('phenol');
  const current =
    FUNCTIONAL_GROUP_GEOMETRIES.find((g) => g.id === selectedId) || FUNCTIONAL_GROUP_GEOMETRIES[0];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs sm:text-sm font-bold text-amber-400">
            C–O–H / C–O–C Functional Group Geometry Explorer
          </div>
          <div className="text-[11px] opacity-75">
            Inspect sp³ lone-pair compression, +R C–O bond shortening &amp; steric widening
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FUNCTIONAL_GROUP_GEOMETRIES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                selectedId === g.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {g.id === 'methanol' ? 'Methanol' : g.id === 'phenol' ? 'Phenol' : 'Dimethyl Ether'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className={`${s.inset} p-3`}>
          <div className="opacity-70">Representative Formula</div>
          <div className="text-sm font-bold text-cyan-400 mt-0.5">{current.formula}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="opacity-70">C–O Bond Length</div>
          <div className="text-base font-extrabold text-emerald-400 mt-0.5">
            {current.coBondLength_pm} pm
          </div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="opacity-70">Bond Angle Around O (sp³)</div>
          <div className="text-base font-extrabold text-amber-400 mt-0.5">
            {current.angleDeg}°{' '}
            <span className="text-[11px] font-normal opacity-75">(vs 109.5°)</span>
          </div>
        </div>
      </div>

      <div className={`${s.inset} p-3 text-xs leading-relaxed`}>{current.explanation}</div>
    </div>
  );
};

export const AcidityPkaComparatorLab: React.FC = () => {
  const s = useCh16LabStyles();
  const [selectedId, setSelectedId] = useState<string>('phenol');
  const [concM, setConcM] = useState<number>(0.1);
  const current = ACIDITY_PKA_SERIES.find((a) => a.id === selectedId) || ACIDITY_PKA_SERIES[5];
  const ka = Math.pow(10, -current.pKa);
  const phRes = computeWeakAcidPH(concM, ka);

  const reactsNaOH = current.pKa < 13.5;
  const reactsNaHCO3 = current.pKa < 6.3;

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Alcohol vs Phenol pKa Bench &amp; Base-Reactivity Comparator
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Select Compound Benchmark</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className={s.input}
          >
            {ACIDITY_PKA_SERIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} (pKa {item.pKa})
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Aqueous Concentration (M)</span>
          <select
            value={concM}
            onChange={(e) => setConcM(Number(e.target.value))}
            className={s.input}
          >
            <option value={1}>1.0 M</option>
            <option value={0.1}>0.1 M</option>
            <option value={0.01}>0.01 M</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">pKa Value</div>
          <div className="text-base font-extrabold text-amber-400">{current.pKa.toFixed(2)}</div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Exact Solution pH</div>
          <div className="text-base font-extrabold text-cyan-400">
            {phRes.exactWithWaterPH.toFixed(2)}
          </div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Aq. NaOH Test</div>
          <div
            className={`text-xs font-bold mt-1 ${reactsNaOH ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {reactsNaOH ? 'Dissolves cleanly' : 'No salt shift vs H₂O'}
          </div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Aq. NaHCO₃ (CO₂↑)</div>
          <div
            className={`text-xs font-bold mt-1 ${reactsNaHCO3 ? 'text-emerald-400' : 'text-rose-400'}`}
          >
            {reactsNaHCO3 ? 'Effervesces CO₂!' : 'No CO₂ effervescence'}
          </div>
        </div>
      </div>

      <div className={`${s.inset} p-2.5 text-xs`}>{current.driver}</div>
    </div>
  );
};

type AlcoholDegree = 'primary' | 'secondary' | 'tertiary';
type AlcoholReagent = 'lucas' | 'pcc' | 'kmno4' | 'cu_573' | 'h2so4_443';

const ALCOHOL_MATRIX: Record<
  AlcoholReagent,
  Record<AlcoholDegree, { product: string; detail: string }>
> = {
  lucas: {
    primary: {
      product: 'No cold turbidity (R–Cl slowly on heating)',
      detail: 'Unstable 1° carbocation stalls room-temperature SN1 cloudiness (allyl/benzyl 1° are fast!).',
    },
    secondary: {
      product: '2° R–Cl turbidity in ~5 minutes',
      detail: 'Moderate 2° carbocation formation inside conc. HCl / anhyd. ZnCl₂.',
    },
    tertiary: {
      product: '3° R–Cl immediate cloudiness (0 s!)',
      detail: 'Rapid 3° carbocation triggers instant separation of insoluble R–Cl droplets.',
    },
  },
  pcc: {
    primary: {
      product: 'Aldehyde (R–CHO) selectively — NO over-oxidation',
      detail: 'PCC in anhydrous CH₂Cl₂ halts oxidation at aldehyde safely.',
    },
    secondary: {
      product: 'Ketone (R₂C=O)',
      detail: 'Clean oxidation without C–C bond cleavage.',
    },
    tertiary: {
      product: 'No Oxidation under mild PCC',
      detail: 'Lack of any α-C–H hydrogen prevents mild chromate cleavage.',
    },
  },
  kmno4: {
    primary: {
      product: 'Carboxylic Acid (R–COOH)',
      detail: 'Strong aq. oxidant drives 1° alcohol straight through aldehyde to carboxylic acid.',
    },
    secondary: {
      product: 'Ketone (cleaves C–C only under hot forcing)',
      detail: 'Ketone forms at moderate warmth; prolonged boiling breaks C–C chains.',
    },
    tertiary: {
      product: 'Resists neutral/alkaline cold KMnO₄ (Hot acid → dehydration + cleavage)',
      detail: 'Must dehydrate to alkene first if heated strongly with acid.',
    },
  },
  cu_573: {
    primary: {
      product: 'Aldehyde (R–CHO) + H₂↑ (Dehydrogenation)',
      detail: 'Vapours over heated copper at 573 K strip H₂ across α-C–H and O–H.',
    },
    secondary: {
      product: 'Ketone (R₂C=O) + H₂↑ (Dehydrogenation)',
      detail: 'Clean catalytic dehydrogenation without liquid oxidants.',
    },
    tertiary: {
      product: 'Alkene (Isobutene) + H₂O (DEHYDRATION!)',
      detail: 'High-yield IAT trap: lacking α-H, 3° alcohol eliminates H₂O instead of H₂!',
    },
  },
  h2so4_443: {
    primary: {
      product: 'Alkene (or Ether at 413 K with excess 1° ROH)',
      detail: 'Requires harsh conc. H₂SO₄ at 443 K (beware carbocation 1,2-rearrangements!).',
    },
    secondary: {
      product: 'Zaitsev Alkene (85% H₃PO₄, 440 K)',
      detail: 'More substituted internal alkene dominates cleanly.',
    },
    tertiary: {
      product: 'Alkene rapidly even with mild 20% H₃PO₄ at 358 K',
      detail: 'E1 carbocation barrier is lowest: ease obeys 3° > 2° > 1°.',
    },
  },
};

export const AlcoholReagentOxidiserLab: React.FC = () => {
  const s = useCh16LabStyles();
  const [deg, setDeg] = useState<AlcoholDegree>('tertiary');
  const [reag, setReag] = useState<AlcoholReagent>('cu_573');
  const res = ALCOHOL_MATRIX[reag][deg];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Alcohol Class × Lucas / Dehydration / Oxidation Diagnostic Lab
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Alcohol Substrate Degree</span>
          <select
            value={deg}
            onChange={(e) => setDeg(e.target.value as AlcoholDegree)}
            className={s.input}
          >
            <option value="primary">1° Alcohol (e.g. CH₃CH₂CH₂OH)</option>
            <option value="secondary">2° Alcohol (e.g. CH₃CH(OH)CH₃)</option>
            <option value="tertiary">3° Alcohol (e.g. (CH₃)₃COH)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Reagent / Condition</span>
          <select
            value={reag}
            onChange={(e) => setReag(e.target.value as AlcoholReagent)}
            className={s.input}
          >
            <option value="lucas">Lucas Reagent (Conc. HCl + ZnCl₂)</option>
            <option value="pcc">PCC (Pyridinium Chlorochromate / CH₂Cl₂)</option>
            <option value="kmno4">Acidified / Alkaline KMnO₄</option>
            <option value="cu_573">Hot Copper Tube (Cu / 573 K)</option>
            <option value="h2so4_443">Acid Dehydration (Conc. H₂SO₄, 443 K vs H₃PO₄)</option>
          </select>
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div>
          <strong>Outcome:</strong>{' '}
          <span className="text-emerald-400 font-bold">{res.product}</span>
        </div>
        <div className="opacity-85">{res.detail}</div>
      </div>
    </div>
  );
};

type PhenolRouteKey =
  | 'br2_cs2'
  | 'br2_h2o'
  | 'dil_hno3'
  | 'conc_hno3'
  | 'kolbe'
  | 'reimer_tiemann'
  | 'zn_dust'
  | 'chromate';

const PHENOL_ROUTES: Record<
  PhenolRouteKey,
  { label: string; condition: string; electrophile: string; majorProduct: string }
> = {
  br2_cs2: {
    label: 'Br₂ / CS₂',
    condition: 'Low-polarity CS₂ or CHCl₃ at 273 K (NO FeBr₃ needed!)',
    electrophile: 'Br₂ polarised directly by strongly +R ring',
    majorProduct: 'Monobromophenol (p-Bromophenol Major + o-isomer)',
  },
  br2_h2o: {
    label: 'Br₂ / H₂O',
    condition: 'Polar aqueous Bromine Water',
    electrophile: 'Reactive phenoxide equilibrium boosts poly-EAS dramatically',
    majorProduct: '2,4,6-Tribromophenol (Copious White Precipitate!)',
  },
  dil_hno3: {
    label: 'Dil. HNO₃',
    condition: '298 K dilute Nitric Acid',
    electrophile: 'NO₂⁺ at o/p ring sites',
    majorProduct: 'o-Nitrophenol (steam-volatile) + p-Nitrophenol',
  },
  conc_hno3: {
    label: 'Conc. HNO₃',
    condition: 'Conc. HNO₃ (+ H₂SO₄) — modern route sulfonates first!',
    electrophile: 'Vigorous nitration at all 2,4,6 positions',
    majorProduct: '2,4,6-Trinitrophenol (Picric Acid, bright yellow, pKa 0.38)',
  },
  kolbe: {
    label: 'Kolbe (CO₂)',
    condition: '1. aq. NaOH → 2. CO₂ (400 K, 4–7 atm) → 3. H⁺',
    electrophile: 'Weak electrophile CO₂ attacks electron-rich phenoxide ortho',
    majorProduct: 'Salicylic Acid (2-Hydroxybenzoic Acid)',
  },
  reimer_tiemann: {
    label: 'CHCl₃/NaOH',
    condition: 'CHCl₃ + aq. NaOH (340 K) → H⁺ acidification',
    electrophile: 'Neutral Dichlorocarbene (:CCl₂) generated in situ!',
    majorProduct: 'Salicylaldehyde (using CCl₄/NaOH yields Salicylic Acid!)',
  },
  zn_dust: {
    label: 'Zn Dust / Δ',
    condition: 'Distilling phenol vapours over heated Zinc dust',
    electrophile: 'Deoxygenation reduction stripping O atom as ZnO',
    majorProduct: 'Benzene (C₆H₆) + ZnO',
  },
  chromate: {
    label: 'Na₂Cr₂O₇',
    condition: 'Acidified Sodium Dichromate oxidation',
    electrophile: 'Two-electron phenol oxidation',
    majorProduct: 'p-Benzoquinone (Conjugated diketone)',
  },
};

export const PhenolReactionRouterLab: React.FC = () => {
  const s = useCh16LabStyles();
  const [routeKey, setRouteKey] = useState<PhenolRouteKey>('reimer_tiemann');
  const route = PHENOL_ROUTES[routeKey];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Phenol Reagent Switch &amp; Named-Reaction Studio
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(PHENOL_ROUTES) as PhenolRouteKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setRouteKey(k)}
            className={`px-2 py-1.5 rounded-lg font-semibold cursor-pointer ${
              routeKey === k ? 'bg-cyan-400 text-black font-bold' : s.btnNeutral
            }`}
          >
            {PHENOL_ROUTES[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div>
          <strong>Reagents &amp; Medium:</strong>{' '}
          <span className="opacity-90">{route.condition}</span>
        </div>
        <div>
          <strong>Reactive Species / Key Role:</strong>{' '}
          <span className="text-amber-400 font-semibold">{route.electrophile}</span>
        </div>
        <div>
          <strong>Major Organic Product:</strong>{' '}
          <span className="text-emerald-400 font-bold">{route.majorProduct}</span>
        </div>
      </div>
    </div>
  );
};
