import React, { useState } from 'react';
import {
  CARBONYL_DIAGNOSTICS,
  classifyAlphaReaction,
} from '../../../chemAldehydesEngine';
import { useCh17LabStyles } from './labTheme';

type PrepRouteKey =
  | 'rosenmund'
  | 'stephen'
  | 'dibal'
  | 'etard'
  | 'gattermann_koch'
  | 'dialkyl_cd';

const PREP_ROUTES: Record<
  PrepRouteKey,
  { label: string; reactant: string; reagents: string; product: string; safeguard: string }
> = {
  rosenmund: {
    label: 'Rosenmund',
    reactant: 'Acyl Chloride (R–COCl or PhCOCl)',
    reagents: 'H₂ / Pd–BaSO₄ (poisoned with S or quinoline)',
    product: 'Aldehyde (R–CHO) selectively!',
    safeguard: 'BaSO₄ + S poison blocks further reduction down to primary alcohol (Note: does NOT make HCHO since HCOCl is unstable).',
  },
  stephen: {
    label: 'Stephen',
    reactant: 'Alkyl/Aryl Nitrile (R–C≡N)',
    reagents: '1. SnCl₂ + conc. HCl → imine HCl salt, 2. Boil H₂O / H₃O⁺',
    product: 'Aldehyde (R–CHO)',
    safeguard: 'Partial reduction halts cleanly at imine before hydrolysis.',
  },
  dibal: {
    label: 'DIBAL-H (195 K)',
    reactant: 'Nitriles (R–CN) OR Esters (R–COOR′)',
    reagents: '1. AlH(i-Bu)₂ in Toluene at 195 K (−78 °C), 2. H₂O workup',
    product: 'Aldehyde (R–CHO) cleanly!',
    safeguard: 'Low temperature prevents over-reduction to alcohol AND preserves existing C=C alkene links cleanly.',
  },
  etard: {
    label: 'Etard Reaction',
    reactant: 'Toluene (C₆H₅CH₃)',
    reagents: '1. CrO₂Cl₂ (Chromyl chloride in CS₂), 2. H₃O⁺ hydrolysis',
    product: 'Benzaldehyde (C₆H₅CHO)',
    safeguard: 'Insoluble brown chromium complex locks oxidation away from Benzoic acid! (Alternative: CrO₃ + Ac₂O forms benzylidene diacetate).',
  },
  gattermann_koch: {
    label: 'Gattermann–Koch',
    reactant: 'Benzene (C₆H₆) or Simple Arene',
    reagents: 'CO + HCl gas over Anhyd. AlCl₃ / CuCl',
    product: 'Benzaldehyde (C₆H₅CHO)',
    safeguard: 'Formyl chloride (HCOCl) generates [HC≡O⁺] in situ avoiding handling unstable HCOCl directly.',
  },
  dialkyl_cd: {
    label: 'R₂Cd Ketone',
    reactant: '2 Acyl Chloride (2 R′–COCl)',
    reagents: 'Dialkylcadmium (R₂Cd, generated from 2RMgX + CdCl₂)',
    product: 'Ketone (2 R′–CO–R) cleanly!',
    safeguard: 'Mild organocadmium stops cleanly at ketone whereas reactive RMgX over-adds straight to a 3° alcohol!',
  },
};

export const CarbonylPrepRouterLab: React.FC = () => {
  const s = useCh17LabStyles();
  const [routeKey, setRouteKey] = useState<PrepRouteKey>('etard');
  const current = PREP_ROUTES[routeKey];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Named Aldehyde &amp; Ketone Synthesis Route Selector
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(PREP_ROUTES) as PrepRouteKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setRouteKey(k)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              routeKey === k ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {PREP_ROUTES[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div><strong>Starting Material:</strong> <span className="text-cyan-400">{current.reactant}</span></div>
        <div><strong>Reagents &amp; Conditions:</strong> <span>{current.reagents}</span></div>
        <div><strong>Product:</strong> <span className="text-emerald-400 font-bold">{current.product}</span></div>
        <div className="opacity-85"><strong>Key Safeguard:</strong> {current.safeguard}</div>
      </div>
    </div>
  );
};

export const CarbonylAdductPhLab: React.FC = () => {
  const s = useCh17LabStyles();
  const [ph, setPh] = useState<number>(3.5);
  const [reagent, setReagent] = useState<'2_4_dnp' | 'semicarbazide' | 'nahso3' | 'acetal'>('2_4_dnp');

  const phVerdict =
    ph < 2.2
      ? {
          badge: 'TOO ACIDIC (pH < 2.2): Rate Crashes!',
          color: 'text-rose-400',
          msg: 'Excess H⁺ protonates ammonia derivative (NH₂–Z → NH₃⁺–Z), stripping away its nucleophilicity!',
        }
      : ph > 5.0
      ? {
          badge: 'TOO WEAKLY ACIDIC (pH > 5): Dehydration Stalls!',
          color: 'text-amber-400',
          msg: 'Insufficient H⁺ cannot protonate C=O adequately or eliminate H₂O cleanly from the carbinolamine intermediate.',
        }
      : {
          badge: 'OPTIMAL pH WINDOW (~3.0–4.5): Maximum Rate!',
          color: 'text-emerald-400',
          msg: 'Just enough H⁺ activates >C=O while keeping unprotonated free NH₂–Z abundant for fast condensation!',
        };

  const reagInfo: Record<'2_4_dnp' | 'semicarbazide' | 'nahso3' | 'acetal', string> = {
    '2_4_dnp': 'Brady’s Reagent (2,4-DNP): Yields insoluble Yellow / Orange / Red Hydrazone confirming ANY Aldehyde or Ketone!',
    semicarbazide: 'Semicarbazide (H₂N–NH–CO–NH₂): Condenses ONLY via the distal –NH₂ attached to –NH– (the carbonyl-adjacent NH₂ loses lone pair to C=O resonance!).',
    nahso3: 'Sodium Bisulfite (NaHSO₃): Forms water-soluble white crystalline adduct with aldehydes & methyl ketones (acid/alkali regenerates pure carbonyl!).',
    acetal: '2 equiv. ROH + dry HCl gas: Protects carbonyls as Acetals/Ketals, completely inert to strong bases & LiAlH₄ until dil. acid deprotection!',
  };

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Carbonyl Adduct &amp; Optimal Condensation pH (~3.5) Explorer
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-3 space-y-2`}>
          <div className="flex justify-between">
            <span>Medium pH for NH₂–Z Addition:</span>
            <strong className="text-cyan-400">pH {ph.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            step="0.5"
            value={ph}
            onChange={(e) => setPh(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className={`font-bold ${phVerdict.color}`}>{phVerdict.badge}</div>
          <div className="opacity-85">{phVerdict.msg}</div>
        </div>

        <div className={`${s.inset} p-3 space-y-2`}>
          <span className="opacity-75">Carbonyl Nucleophile Test / Protector:</span>
          <select
            value={reagent}
            onChange={(e) => setReagent(e.target.value as any)}
            className={s.input}
          >
            <option value="2_4_dnp">2,4-Dinitrophenylhydrazine (2,4-DNP)</option>
            <option value="semicarbazide">Semicarbazide (Two –NH₂ Sites!)</option>
            <option value="nahso3">NaHSO₃ (Bisulfite Purification Adduct)</option>
            <option value="acetal">Ethylene Glycol / dry HCl (Acetal Protect)</option>
          </select>
          <div className="text-emerald-400 leading-relaxed">{reagInfo[reagent]}</div>
        </div>
      </div>
    </div>
  );
};

export const CarbonylDiagnosticsLab: React.FC = () => {
  const s = useCh17LabStyles();
  const [selectedId, setSelectedId] = useState<string>('benzaldehyde');
  const current =
    CARBONYL_DIAGNOSTICS.find((x) => x.id === selectedId) || CARBONYL_DIAGNOSTICS[0];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Tollens’ Silver Mirror, Fehling’s Cu₂O &amp; Iodoform CHI₃ Bench
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {CARBONYL_DIAGNOSTICS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              selectedId === item.id ? 'bg-cyan-400 text-black font-bold' : s.btnNeutral
            }`}
          >
            {item.name} ({item.formula})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Tollens’ ([Ag(NH₃)₂]⁺)</div>
          <div className={`font-bold mt-1 ${current.tollens ? 'text-emerald-400' : 'text-rose-400'}`}>
            {current.tollens ? 'POSITIVE (Silver Mirror)' : 'NEGATIVE (Clear)'}
          </div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Fehling’s (Alkaline Cu²⁺)</div>
          <div className={`font-bold mt-1 ${current.fehling ? 'text-emerald-400' : 'text-rose-400'}`}>
            {current.fehling ? 'POSITIVE (Red Cu₂O PPT)' : 'NEGATIVE (Stays Blue)'}
          </div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Iodoform (I₂ + NaOH)</div>
          <div className={`font-bold mt-1 ${current.iodoform ? 'text-amber-400' : 'text-rose-400'}`}>
            {current.iodoform ? 'POSITIVE (Yellow CHI₃)' : 'NEGATIVE'}
          </div>
        </div>
      </div>

      <div className={`${s.inset} p-2.5 text-xs`}>{current.reason}</div>
    </div>
  );
};

interface AlphaPreset {
  id: string;
  label: string;
  alphaH: number;
  product: string;
}

const ALPHA_PRESETS: AlphaPreset[] = [
  { id: 'ethanal', label: 'Ethanal (CH₃CHO)', alphaH: 3, product: '3-Hydroxybutanal → Warm: But-2-enal (Crotonaldehyde)' },
  { id: 'propanone', label: 'Propanone (CH₃COCH₃)', alphaH: 6, product: '4-Hydroxy-4-methylpentan-2-one → Warm: Mesityl oxide' },
  { id: 'hcho', label: 'Methanal (HCHO)', alphaH: 0, product: '50% KOH → CH₃OH (Methanol) + HCOOK (Potassium formate)' },
  { id: 'phcho', label: 'Benzaldehyde (PhCHO)', alphaH: 0, product: '50% KOH → C₆H₅CH₂OH (Benzyl alcohol) + C₆H₅COOK' },
  { id: 'pival', label: '2,2-Dimethylpropanal ((CH₃)₃CCHO)', alphaH: 0, product: 'Zero α-H! Conc. KOH → (CH₃)₃CCH₂OH + (CH₃)₃CCOOK' },
];

export const AldolCannizzaroStudio: React.FC = () => {
  const s = useCh17LabStyles();
  const [presetId, setPresetId] = useState<string>('phcho');
  const [warm, setWarm] = useState<boolean>(true);
  const preset = ALPHA_PRESETS.find((x) => x.id === presetId) || ALPHA_PRESETS[0];
  const verdict = classifyAlphaReaction(preset.alphaH, warm);

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs sm:text-sm font-bold text-amber-400">
          α-Hydrogen Selector: Aldol vs Cannizzaro Pathway Predictor
        </div>
        <button
          type="button"
          onClick={() => setWarm((w) => !w)}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
            warm ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
          }`}
        >
          {warm ? 'Warming On (Dehydrate Aldol)' : 'Cold Dilute Base (293 K)'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {ALPHA_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`px-2 py-1.5 rounded-lg font-semibold cursor-pointer ${
              presetId === p.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>α-Hydrogens Available:</strong> <span className="text-cyan-400 font-bold">{preset.alphaH}</span></div>
        <div><strong>Dominant Pathway:</strong> <span className="text-amber-400 font-bold">{verdict.pathway}</span></div>
        <div><strong>Specific Output:</strong> <span className="text-emerald-400 font-semibold">{preset.product}</span></div>
        <div className="opacity-80">{verdict.productsSummary}</div>
      </div>
    </div>
  );
};
