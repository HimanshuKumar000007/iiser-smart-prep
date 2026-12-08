import React, { useState } from 'react';
import {
  evaluateSubstitutionMechanism,
  computeSpecificRotation,
  computeEnantiomericExcessPct,
} from '../../../chemHaloalkanesEngine';
import { useCh15LabStyles } from './labTheme';

export const Sn1Sn2AmbidentPredictorLab: React.FC = () => {
  const s = useCh15LabStyles();
  const [substrate, setSubstrate] = useState<'methyl' | 'primary' | 'secondary' | 'tertiary' | 'allylic_benzylic' | 'aryl_vinyl'>('secondary');
  const [nu, setNu] = useState<'strong_anionic' | 'weak_neutral'>('strong_anionic');
  const [solvent, setSolvent] = useState<'polar_aprotic' | 'polar_protic'>('polar_aprotic');
  const [ambident, setAmbident] = useState<'KCN' | 'AgCN' | 'KNO2' | 'AgNO2'>('AgCN');

  const res = evaluateSubstitutionMechanism({ substrate, nucleophileStrength: nu, solvent });
  const ambMap: Record<'KCN' | 'AgCN' | 'KNO2' | 'AgNO2', string> = {
    KCN: 'Ionic K⁺CN⁻ attacks cleanly from negatively charged Carbon → R–C≡N (Alkanenitrile).',
    AgCN: 'Predominantly covalent Ag–C≡N leaves N lone pair exposed → R–N≡C (Alkyl isocyanide / carbylamine!).',
    KNO2: 'Ionic K⁺⁻O–N=O attacks from negatively charged Oxygen → R–O–N=O (Alkyl nitrite).',
    AgNO2: 'Covalent Ag–O–N=O steers attack through Nitrogen lone pair → R–NO₂ (Nitroalkane!).',
  };

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        SN1 vs SN2 Kinetics &amp; Ambident Nucleophile Predictor
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Substrate Class</span>
          <select value={substrate} onChange={(e) => setSubstrate(e.target.value as any)} className={s.input}>
            <option value="methyl">Methyl (CH₃X)</option>
            <option value="primary">Primary (1° RX)</option>
            <option value="secondary">Secondary (2° RX)</option>
            <option value="tertiary">Tertiary (3° RX)</option>
            <option value="allylic_benzylic">Allylic / Benzylic</option>
            <option value="aryl_vinyl">Aryl / Vinylic (sp²)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Nucleophile / Base</span>
          <select value={nu} onChange={(e) => setNu(e.target.value as any)} className={s.input}>
            <option value="strong_anionic">Strong Anionic (OH⁻, RO⁻, CN⁻)</option>
            <option value="weak_neutral">Weak Neutral (H₂O, EtOH)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Solvent Polarity</span>
          <select value={solvent} onChange={(e) => setSolvent(e.target.value as any)} className={s.input}>
            <option value="polar_aprotic">Polar Aprotic (DMSO / Acetone)</option>
            <option value="polar_protic">Polar Protic (H₂O / ROH)</option>
          </select>
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Mechanism:</strong> <span className="text-cyan-400 font-bold">{res.dominantMechanism}</span></div>
        <div><strong>Stereochemistry:</strong> <span className="text-emerald-400">{res.stereochemistry}</span></div>
        <div className="opacity-85">{res.rationale}</div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="opacity-75">Ambident Reagent:</span>
        {(['KCN', 'AgCN', 'KNO2', 'AgNO2'] as const).map((reag) => (
          <button
            key={reag}
            type="button"
            onClick={() => setAmbident(reag)}
            className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
              ambident === reag ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {reag}
          </button>
        ))}
      </div>
      <div className={`${s.inset} p-2.5 text-xs`}>{ambMap[ambident]}</div>
    </div>
  );
};

export const PolarimetryEnantiomericLab: React.FC = () => {
  const s = useCh15LabStyles();
  const [obsDeg, setObsDeg] = useState(12);
  const [lengthDm, setLengthDm] = useState(2);
  const [conc, setConc] = useState(0.2);

  const specAlpha = computeSpecificRotation({
    observedDeg: obsDeg,
    pathLength_dm: lengthDm,
    concentration_g_mL: conc,
  });
  const pureRef = 40;
  const ee = computeEnantiomericExcessPct(specAlpha, pureRef);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-cyan-400">
        Polarimetry Specific Rotation &amp; Racemisation (% ee) Calculator
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <label>α_obs (°): {obsDeg}<input type="range" min={-16} max={16} step={1} value={obsDeg} onChange={(e) => setObsDeg(Number(e.target.value))} className="w-full accent-amber-500" /></label>
        <label>Tube l (dm): {lengthDm.toFixed(1)}<input type="range" min={1} max={3} step={0.5} value={lengthDm} onChange={(e) => setLengthDm(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
        <label>Conc (g/mL): {conc.toFixed(2)}<input type="range" min={0.1} max={0.5} step={0.05} value={conc} onChange={(e) => setConc(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
      </div>

      <div className={`${s.inset} p-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs`}>
        <div>[α] = <strong className="text-amber-400 font-mono">{specAlpha.toFixed(1)}°</strong></div>
        <div>Opt. Purity (% ee vs ±40°): <strong className="text-cyan-400 font-mono">{ee.eePct.toFixed(1)}%</strong></div>
        <div>Mix Ratio: <strong className="text-emerald-400 font-mono">{ee.majorPct.toFixed(1)}% : {ee.minorPct.toFixed(1)}%</strong></div>
      </div>
    </div>
  );
};

const NITRO_LEVELS = [
  {
    id: '0',
    label: 'Chlorobenzene (Dow)',
    cond: '623 K, 300 atm NaOH → acidify H⁺',
    why: 'No −NO₂ group to delocalise carbanion charge; requires severe industrial Dow conditions.',
  },
  {
    id: '1_p',
    label: '4-Nitrochlorobenzene',
    cond: '443 K, aq. NaOH',
    why: 'One para −NO₂ stabilises Meisenheimer σ-carbanion by −R resonance, slashing temperature by 180 K!',
  },
  {
    id: '2_op',
    label: '2,4-Dinitrochlorobenzene',
    cond: '368 K, aq. NaOH (Gentle boiling!)',
    why: 'Two o,p −NO₂ groups delocalise negative charge extensively across both nitro groups.',
  },
  {
    id: '3_oop',
    label: '2,4,6-Trinitrochlorobenzene',
    cond: 'Warm H₂O ONLY (310–330 K!)',
    why: 'Three −R nitro groups make C–Cl hydrolyse effortlessly with plain warm water forming Picric Acid!',
  },
  {
    id: 'meta',
    label: '3-Nitrochlorobenzene (Meta Trap!)',
    cond: 'No rate boost — fails mild NaOH!',
    why: 'Meisenheimer negative charge lands strictly on o/p carbons, skipping meta C-3 entirely!',
  },
];

export const SnArNitroActivatorLab: React.FC = () => {
  const s = useCh15LabStyles();
  const [lvl, setLvl] = useState(NITRO_LEVELS[2].id);
  const item = NITRO_LEVELS.find((x) => x.id === lvl) || NITRO_LEVELS[0];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-emerald-400">
        Haloarene SNAr Nitro Activation Simulator (Dow → Picric Acid)
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {NITRO_LEVELS.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setLvl(n.id)}
            className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
              lvl === n.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Required Hydrolysis:</strong> <span className="text-amber-400 font-bold">{item.cond}</span></div>
        <div className="opacity-85">{item.why}</div>
      </div>
    </div>
  );
};

const POLYHALOGENS = [
  {
    id: 'chcl3',
    name: 'Chloroform (CHCl₃)',
    hazard: 'Photo-oxidises in air/light → deadly Phosgene (COCl₂)',
    control: 'Store filled to brim in dark amber glass bottles containing ~1% ethanol (traps COCl₂ as harmless diethyl carbonate).',
  },
  {
    id: 'chi3',
    name: 'Iodoform (CHI₃)',
    hazard: 'Objectionable odour antiseptic',
    control: 'Antiseptic action stems strictly from LIBERATION OF FREE I₂ upon tissue contact — NOT intrinsic CHI₃ toxicity!',
  },
  {
    id: 'freon12',
    name: 'Freon-12 (CCl₂F₂)',
    hazard: 'Stratospheric catalytic ozone destruction (UV → Cl•)',
    control: 'Synthesised from CCl₄ via Swarts reaction; one Cl• radical destroys ~10⁵ O₃ molecules via ClO• catalytic chain.',
  },
  {
    id: 'ddt',
    name: 'p,p′-DDT',
    hazard: 'Lipid-soluble non-biodegradable biomagnification',
    control: 'Made by condensing chloral (CCl₃CHO) + 2 chlorobenzene with H₂SO₄; accumulates in animal fatty tissues & eggshells.',
  },
];

export const PolyhalogenHazardsLab: React.FC = () => {
  const s = useCh15LabStyles();
  const [id, setId] = useState(POLYHALOGENS[0].id);
  const item = POLYHALOGENS.find((p) => p.id === id) || POLYHALOGENS[0];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-rose-400">
        Polyhalogen Toxicology, Preservation &amp; CFC Ozone Lab
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {POLYHALOGENS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setId(p.id)}
            className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
              id === p.id ? 'bg-rose-500 text-white font-bold' : s.btnNeutral
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Primary Hazard:</strong> <span className="text-amber-400 font-bold">{item.hazard}</span></div>
        <div className="opacity-85"><strong>Key Mechanism / Control:</strong> {item.control}</div>
      </div>
    </div>
  );
};
