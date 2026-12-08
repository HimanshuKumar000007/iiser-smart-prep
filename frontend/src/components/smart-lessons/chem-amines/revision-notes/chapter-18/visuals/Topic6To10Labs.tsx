import React, { useState } from 'react';
import { useCh18LabStyles } from './labTheme';

type AmineSampleKey = '1_aliphatic' | '1_aryl' | '2_amine' | '3_amine';

const DIAGNOSTIC_SAMPLES: Record<
  AmineSampleKey,
  {
    label: string;
    carbylamine: string;
    hno2: string;
    hinsberg: string;
    kohSolubility: string;
  }
> = {
  '1_aliphatic': {
    label: '1° Alkylamine (C₂H₅NH₂)',
    carbylamine: 'POSITIVE! Foul-smelling ethyl isocyanide (C₂H₅–NC).',
    hno2: 'Brisk N₂↑ effervescence + Ethanol (via unstable RN₂⁺).',
    hinsberg: 'Forms N-Ethylbenzenesulfonamide (C₂H₅NH–SO₂Ph).',
    kohSolubility: 'SOLUBLE in aq. KOH (retains acidic N–H proton on sulfonamide!).',
  },
  '1_aryl': {
    label: '1° Arylamine (C₆H₅NH₂)',
    carbylamine: 'POSITIVE! Foul phenyl isocyanide (Ph–NC).',
    hno2: 'Forms stable cold Benzenediazonium chloride (273–278 K).',
    hinsberg: 'Forms N-Phenylbenzenesulfonamide (PhNH–SO₂Ph).',
    kohSolubility: 'SOLUBLE in aq. KOH (reprecipitates cleanly on acidifying!).',
  },
  '2_amine': {
    label: '2° Amine ((C₂H₅)₂NH)',
    carbylamine: 'NEGATIVE (No isocyanide smell!).',
    hno2: 'Separates as Yellow oily N-Nitrosoamine (R₂N–N=O, Liebermann test!).',
    hinsberg: 'Forms N,N-Diethylbenzenesulfonamide (Et₂N–SO₂Ph).',
    kohSolubility: 'INSOLUBLE in aq. KOH (ZERO N–H hydrogen left to deprotonate!).',
  },
  '3_amine': {
    label: '3° Amine ((C₂H₅)₃N)',
    carbylamine: 'NEGATIVE (Exclusively 1° amines pass!).',
    hno2: 'Dissolves cleanly forming cold trialkylammonium nitrite salt.',
    hinsberg: 'NO Reaction with PhSO₂Cl (Zero N–H on nitrogen!).',
    kohSolubility: 'Unreacted oil remains insoluble in KOH, dissolves in dil. HCl!',
  },
};

export const AmineHinsbergDiagnosticLab: React.FC = () => {
  const s = useCh18LabStyles();
  const [sample, setSample] = useState<AmineSampleKey>('2_amine');
  const current = DIAGNOSTIC_SAMPLES[sample];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        1° / 2° / 3° Carbylamine, HNO₂ &amp; Hinsberg (PhSO₂Cl) Bench
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(DIAGNOSTIC_SAMPLES) as AmineSampleKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSample(k)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              sample === k ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {DIAGNOSTIC_SAMPLES[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div><strong>Carbylamine (CHCl₃ + alc. KOH):</strong> <span className="text-amber-400 font-semibold">{current.carbylamine}</span></div>
        <div><strong>Cold HNO₂ (NaNO₂ + HCl, 273 K):</strong> <span className="text-cyan-400">{current.hno2}</span></div>
        <div><strong>Hinsberg Step 1 (PhSO₂Cl):</strong> <span>{current.hinsberg}</span></div>
        <div><strong>Hinsberg Step 2 (Aq. KOH):</strong> <span className="text-emerald-400 font-bold">{current.kohSolubility}</span></div>
      </div>
    </div>
  );
};

type AnilineMode = 'br2_direct' | 'br2_protected' | 'nitration_direct' | 'nitration_protected' | 'sulfonation' | 'fc_fail';

const ANILINE_EAS: Record<
  AnilineMode,
  { label: string; reagents: string; outcome: string; mechanism: string }
> = {
  br2_direct: {
    label: 'Direct Br₂/H₂O',
    reagents: 'Aniline + Bromine Water at 298 K (NO FeBr₃)',
    outcome: '2,4,6-Tribromoaniline (Immediate White Precipitate!)',
    mechanism: 'Electron-rich –NH₂ massively activates ALL ortho and para sites causing trisubstitution cleanly.',
  },
  br2_protected: {
    label: 'Protect → p-Bromo',
    reagents: '1. Ac₂O / Pyridine → 2. Br₂ / CH₃COOH → 3. H⁺ or OH⁻',
    outcome: '4-Bromoaniline (p-Bromoaniline Major!)',
    mechanism: 'Acetanilide (–NHCOCH₃) splits N lone pair onto C=O, moderating +R activation selectively to mono-para!',
  },
  nitration_direct: {
    label: 'Direct HNO₃/H₂SO₄',
    reagents: 'Conc. HNO₃ + Conc. H₂SO₄ at 288 K',
    outcome: '51% para + 47% META-Nitroaniline + 2% ortho (Tar/Oxidation)',
    mechanism: 'Strongly acidic mix protonates aniline into Anilinium (–NH₃⁺), which is a strong META-director!',
  },
  nitration_protected: {
    label: 'Protect → p-Nitro',
    reagents: '1. Ac₂O / Pyridine → 2. HNO₃/H₂SO₄ (288 K) → 3. H⁺/H₂O',
    outcome: 'Clean 4-Nitroaniline (p-Nitroaniline)',
    mechanism: 'Neutral amide stops protonation to –NH₃⁺ AND prevents oxidative tar formation!',
  },
  sulfonation: {
    label: 'H₂SO₄ (453 K)',
    reagents: 'Conc. H₂SO₄ forming Anilinium HSO₄⁻, heat 453–473 K',
    outcome: 'Sulfanilic Acid (p-Aminobenzenesulfonic Acid Zwitterion)',
    mechanism: 'Exists as dipolar internal salt (⁺H₃N–C₆H₄–SO₃⁻), explaining its high mp and low water/organic solubility.',
  },
  fc_fail: {
    label: 'AlCl₃ + MeCl',
    reagents: 'Aniline + CH₃Cl / Anhyd. AlCl₃',
    outcome: 'FAILS COMPLETELY (Zero alkyl/acyl ring product!)',
    mechanism: 'Lewis base –NH₂ binds AlCl₃ forming PhNH₂⁺AlCl₃⁻ salt, switching nitrogen strongly deactivating!',
  },
};

export const AnilineEasControllerLab: React.FC = () => {
  const s = useCh18LabStyles();
  const [mode, setMode] = useState<AnilineMode>('nitration_direct');
  const current = ANILINE_EAS[mode];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Aniline EAS Traps &amp; Acetanilide Acetylation Controller
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(ANILINE_EAS) as AnilineMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={`px-2 py-1.5 rounded-lg font-semibold cursor-pointer ${
              mode === k ? 'bg-cyan-400 text-black font-bold' : s.btnNeutral
            }`}
          >
            {ANILINE_EAS[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Conditions:</strong> <span>{current.reagents}</span></div>
        <div><strong>Product Distribution:</strong> <span className="text-emerald-400 font-bold">{current.outcome}</span></div>
        <div className="opacity-85"><strong>Electronic Reason:</strong> {current.mechanism}</div>
      </div>
    </div>
  );
};

type DiazoniumRouteKey =
  | 'sandmeyer_cl'
  | 'ki_iodo'
  | 'balz_f'
  | 'h3po2_h'
  | 'warm_oh'
  | 'no2_route'
  | 'azo_phenol'
  | 'azo_aniline';

const DIAZONIUM_WHEEL: Record<
  DiazoniumRouteKey,
  { label: string; condition: string; product: string; cue: string }
> = {
  sandmeyer_cl: {
    label: 'Cu₂Cl₂ / HCl',
    condition: 'Sandmeyer Reaction (or Cu/HX Gattermann)',
    product: 'Chlorobenzene / Ar–Cl / Ar–Br / Ar–CN (+ N₂↑)',
    cue: 'CuCN / KCN installs –CN easily (hydrolysable directly to Ar–COOH!).',
  },
  ki_iodo: {
    label: 'Warm KI',
    condition: 'Shaking cold ArN₂⁺Cl⁻ + aq. KI',
    product: 'Iodobenzene (Ar–I + KCl + N₂↑)',
    cue: 'Needs NO copper catalyst!',
  },
  balz_f: {
    label: 'HBF₄ / Δ',
    condition: 'Balz–Schiemann: HBF₄ ppt → dry heat ArN₂⁺BF₄⁻',
    product: 'Fluorobenzene (Ar–F + BF₃↑ + N₂↑)',
    cue: 'Water-insoluble tetrafluoroborate salt is stable at room temperature.',
  },
  h3po2_h: {
    label: 'H₃PO₂ / EtOH',
    condition: 'Mild Reducing Agents: H₃PO₂ + H₂O OR CH₃CH₂OH',
    product: 'Benzene / Arenes (Ar–H, strips –N₂⁺ completely!)',
    cue: 'H₃PO₂ oxidises cleanly to H₃PO₃; Ethanol oxidises cleanly to Ethanal (CH₃CHO)!',
  },
  warm_oh: {
    label: 'H₂O (> 283 K)',
    condition: 'Warming aqueous diazonium solution to 283 K+',
    product: 'Phenol (Ar–OH + N₂↑ + HCl)',
    cue: 'Why diazotisation must NEVER exceed 278 K!',
  },
  no2_route: {
    label: 'NaNO₂ / Cu',
    condition: 'HBF₄ then heat with aq. NaNO₂ / Cu powder',
    product: 'Nitrobenzene / Ar–NO₂ (+ N₂↑ + NaBF₄)',
    cue: 'Clean route switching amine back into nitro when direct nitration fails sterically.',
  },
  azo_phenol: {
    label: 'PhOH (pH 9–10)',
    condition: 'Electrophilic Coupling (alkaline NaOH, ice-cold)',
    product: 'p-Hydroxyazobenzene (ORANGE DYE, –N=N– retained!)',
    cue: 'Phenoxide PhO⁻ activates para attack by weak ArN₂⁺ electrophile.',
  },
  azo_aniline: {
    label: 'PhNH₂ (pH 4–5)',
    condition: 'Electrophilic Coupling (weak acid H⁺, ice-cold)',
    product: 'p-Aminoazobenzene (YELLOW DYE, –N=N– retained!)',
    cue: 'Too basic hydrolyses ArN₂⁺; too acidic protonates all PhNH₂ to dead PhNH₃⁺.',
  },
};

export const DiazoniumConverterWheelLab: React.FC = () => {
  const s = useCh18LabStyles();
  const [routeKey, setRouteKey] = useState<DiazoniumRouteKey>('h3po2_h');
  const current = DIAZONIUM_WHEEL[routeKey];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Arenediazonium (ArN₂⁺Cl⁻) Displacement &amp; Azo-Dye pH Wheel
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(DIAZONIUM_WHEEL) as DiazoniumRouteKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setRouteKey(k)}
            className={`px-2 py-1.5 rounded-lg font-semibold cursor-pointer ${
              routeKey === k ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {DIAZONIUM_WHEEL[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Reagent &amp; Role:</strong> <span className="text-amber-400">{current.condition}</span></div>
        <div><strong>Target Product:</strong> <span className="text-emerald-400 font-bold">{current.product}</span></div>
        <div className="opacity-85"><strong>Key IAT Insight:</strong> {current.cue}</div>
      </div>
    </div>
  );
};

type RetroTarget = '135_tribromo' | 'm_bromophenol' | 'p_fluorotoluene' | 'benzoic_from_aniline';

const RETRO_ROUTES: Record<RetroTarget, { label: string; whyBlocked: string; steps: string[] }> = {
  '135_tribromo': {
    label: '1,3,5-Tribromobenzene',
    whyBlocked: 'Direct bromination puts Br ortho/para to existing Br (1,2,4 — NOT 1,3,5!).',
    steps: [
      '1. Start with Aniline (–NH₂ strongly o/p-directing!)',
      '2. Treat PhNH₂ + Br₂/H₂O → 2,4,6-Tribromoaniline (Places 3 Br at 2,4,6 symmetric sites!)',
      '3. Diazotise (NaNO₂ + HCl, 273–278 K) → 2,4,6-Tribromobenzenediazonium chloride',
      '4. Deaminate cleanly with H₃PO₂ + H₂O (or EtOH) → Pure 1,3,5-Tribromobenzene!',
    ],
  },
  m_bromophenol: {
    label: 'm-Bromophenol',
    whyBlocked: 'Both –OH and –Br direct ortho/para; neither direct bromination nor phenol can go meta!',
    steps: [
      '1. Start with Nitrobenzene (–NO₂ is META-directing!)',
      '2. PhNO₂ + Br₂/FeBr₃ → m-Bromonitrobenzene',
      '3. Reduce via Fe/HCl (or Sn/HCl) → m-Bromoaniline',
      '4. Diazotise (273–278 K) then warm with aqueous H₂O (> 283 K) → m-Bromophenol!',
    ],
  },
  p_fluorotoluene: {
    label: 'p-Fluorotoluene',
    whyBlocked: 'Direct F₂ destroys arene rings violently.',
    steps: [
      '1. p-Toluidine + NaNO₂ + 2 HCl (273–278 K) → p-Methylbenzenediazonium chloride',
      '2. Add HBF₄ → precipitate dry salt p-CH₃C₆H₄N₂⁺BF₄⁻',
      '3. Heat dry tetrafluoroborate salt (Balz–Schiemann) → p-Fluorotoluene + BF₃↑ + N₂↑!',
    ],
  },
  benzoic_from_aniline: {
    label: 'Benzoic Acid (from Aniline)',
    whyBlocked: 'Aniline cannot undergo Friedel–Crafts alkylation or direct –COOH insertion.',
    steps: [
      '1. Aniline + NaNO₂ + HCl (273–278 K) → PhN₂⁺Cl⁻',
      '2. Sandmeyer CuCN / KCN → Benzonitrile (Ph–CN)',
      '3. Complete hydrolysis (H₃O⁺, Δ) → Pure Benzoic Acid (Ph–COOH)!',
    ],
  },
};

export const AromaticRetrosynthesisBuilderLab: React.FC = () => {
  const s = useCh18LabStyles();
  const [target, setTarget] = useState<RetroTarget>('135_tribromo');
  const current = RETRO_ROUTES[target];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Aromatic Diazonium Retrosynthesis Route Builder
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(RETRO_ROUTES) as RetroTarget[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setTarget(k)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              target === k ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {RETRO_ROUTES[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div><strong>Why Direct EAS Fails:</strong> <span className="text-rose-400">{current.whyBlocked}</span></div>
        <div className="space-y-1 pt-1">
          {current.steps.map((st, idx) => (
            <div key={idx} className="text-emerald-400 font-medium">
              {st}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
