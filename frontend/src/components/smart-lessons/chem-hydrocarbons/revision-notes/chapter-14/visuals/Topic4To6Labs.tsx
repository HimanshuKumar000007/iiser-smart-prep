import React, { useState } from 'react';
import {
  classifyHuckelAromaticity,
  EAS_SUBSTITUENTS,
} from '../../../chemHydrocarbonsEngine';
import { useCh14LabStyles } from './labTheme';

const ALKYNES = [
  {
    id: 'ethyne',
    label: 'HC≡CH (Ethyne)',
    terminal: true,
    kucherov: 'CH₃–CHO (Ethanal — ONLY alkyne giving aldehyde!)',
    feTube: 'Benzene (C₆H₆)',
    lindlar: 'Ethene (no stereoisomers)',
  },
  {
    id: 'propyne',
    label: 'CH₃–C≡CH (Propyne)',
    terminal: true,
    kucherov: 'CH₃–CO–CH₃ (Propanone / Ketone)',
    feTube: '1,3,5-Trimethylbenzene (Mesitylene)',
    lindlar: 'Propene',
  },
  {
    id: 'but2yne',
    label: 'CH₃–C≡C–CH₃ (But-2-yne)',
    terminal: false,
    kucherov: 'CH₃–CO–CH₂CH₃ (Butan-2-one)',
    feTube: 'Hexamethylbenzene',
    lindlar: 'cis-But-2-ene (vs Na/NH₃ → trans-But-2-ene!)',
  },
];

export const AlkyneReagentPathwayLab: React.FC = () => {
  const s = useCh14LabStyles();
  const [alkyneId, setAlkyneId] = useState(ALKYNES[0].id);
  const a = ALKYNES.find((x) => x.id === alkyneId) || ALKYNES[0];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-amber-400">
          Alkyne Signature Reagent &amp; Polymerisation Matrix
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {ALKYNES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAlkyneId(item.id)}
              className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                alkyneId === item.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`${s.inset} p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs`}>
        <div>
          <strong>Tollens / Ammoniacal Cu₂Cl₂:</strong>{' '}
          <span className={a.terminal ? 'text-emerald-400' : 'text-rose-400'}>
            {a.terminal ? '✓ Positive (Acidic ≡C–H forms White Ag / Red Cu acetylide)' : '✗ Negative (No terminal ≡C–H!)'}
          </span>
        </div>
        <div><strong>Kucherov (Hg²⁺/H⁺, 333 K):</strong> <span className="text-cyan-400">{a.kucherov}</span></div>
        <div><strong>Red-Hot Fe (873 K):</strong> <span className="text-emerald-400">{a.feTube}</span></div>
        <div><strong>Lindlar Partial H₂:</strong> <span className="text-amber-400">{a.lindlar}</span></div>
      </div>
    </div>
  );
};

export const HuckelEasDirectingStudio: React.FC = () => {
  const s = useCh14LabStyles();
  const [pi, setPi] = useState(6);
  const [planar, setPlanar] = useState(true);
  const [conjugated, setConjugated] = useState(true);
  const [subId, setSubId] = useState(EAS_SUBSTITUENTS[2].id);

  const huckel = classifyHuckelAromaticity({
    piElectrons: pi,
    isCyclic: true,
    isPlanar: planar,
    isFullyConjugated: conjugated,
  });
  const sub = EAS_SUBSTITUENTS.find((e) => e.id === subId) || EAS_SUBSTITUENTS[0];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-cyan-400">
          Hückel (4n+2)π Classifier &amp; EAS Substituent Director
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[2, 4, 6, 8, 10].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setPi(v)}
              className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                pi === v ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {v}π
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setPlanar((p) => !p)}
          className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${planar ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral}`}
        >
          {planar ? '✓ Planar Ring' : '✗ Non-Planar (Tub)'}
        </button>
        <button
          type="button"
          onClick={() => setConjugated((c) => !c)}
          className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${conjugated ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral}`}
        >
          {conjugated ? '✓ Full sp²/p Loop' : '✗ Broken by sp³ C'}
        </button>
      </div>

      <div className={`${s.inset} p-2.5 text-xs`}>
        <strong>Hückel Verdict:</strong>{' '}
        <span className="text-amber-400 font-bold">{huckel.classification}</span> — {huckel.reason}
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {EAS_SUBSTITUENTS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setSubId(e.id)}
            className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
              subId === e.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {e.group}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-2.5 text-xs space-y-1`}>
        <div>
          <strong>Ring Rate:</strong> <span className="text-cyan-400">{sub.effect}</span> |{' '}
          <strong>Directs To:</strong> <span className="text-emerald-400">{sub.orientation}</span>
        </div>
        <div className="opacity-85">{sub.electronicDriver}</div>
      </div>
    </div>
  );
};

const PAHS = [
  {
    id: 'bap',
    name: 'Benzo[a]pyrene (5 Fused Rings)',
    risk: 'Potent Human Carcinogen',
    mechanism: 'Hepatic CYP450 converts bay-region rings into a diol-epoxide that covalently alkylates DNA guanine.',
    source: 'Tobacco smoke, coal tar, grilled/charred food, diesel soot.',
  },
  {
    id: 'dbah',
    name: '1,2,5,6-Dibenzanthracene',
    risk: 'Potent Experimental Carcinogen (NCERT Named)',
    mechanism: 'Classic polycyclic aromatic carcinogen metabolised into electrophilic epoxides damaging cellular DNA.',
    source: 'Coal tar distillates & high-temperature incomplete hydrocarbon combustion.',
  },
  {
    id: 'benzene_vs_toluene',
    name: 'Benzene vs Toluene Replacement',
    risk: 'Benzene: Hematotoxic / Leukaemogenic → Use Toluene',
    mechanism: 'Benzene damages bone marrow hematopoietic stem cells via epoxide/phenol metabolites; toluene oxidises safely to hippuric acid!',
    source: 'Industrial laboratory solvents.',
  },
];

export const PahBioactivationToxicityLab: React.FC = () => {
  const s = useCh14LabStyles();
  const [id, setId] = useState(PAHS[0].id);
  const item = PAHS.find((p) => p.id === id) || PAHS[0];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-rose-400">
        PAH Bioactivation &amp; Aromatic Toxicity Explorer
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {PAHS.map((p) => (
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

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div className="font-bold text-amber-400">{item.risk}</div>
        <div><strong>Biochemical Mechanism:</strong> {item.mechanism}</div>
        <div className="opacity-80"><strong>Exposure Source:</strong> {item.source}</div>
      </div>
    </div>
  );
};
