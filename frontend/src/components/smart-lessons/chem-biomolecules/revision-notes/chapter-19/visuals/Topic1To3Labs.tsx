import React, { useState } from 'react';
import {
  SUGAR_DIAGNOSTICS,
  AMINO_ACID_BENCHMARKS,
  computeIsoelectricPoint,
} from '../../../chemBiomoleculesEngine';
import { useCh19LabStyles } from './labTheme';

export const SugarReducingMutaroLab: React.FC = () => {
  const s = useCh19LabStyles();
  const [selectedId, setSelectedId] = useState<string>('sucrose');
  const [alphaPct, setAlphaPct] = useState<number>(36);

  const selected = SUGAR_DIAGNOSTICS.find((x) => x.id === selectedId) ?? SUGAR_DIAGNOSTICS[0];
  const mixRotation = (112 * alphaPct + 19 * (100 - alphaPct)) / 100;

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-emerald-500">
        Carbohydrate Reducing Audit &amp; Glucose Mutarotation Simulator
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {SUGAR_DIAGNOSTICS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              selected.id === item.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">{selected.name}</span>
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 font-semibold">
              {selected.category}
            </span>
            <span
              className={`px-2 py-0.5 rounded font-bold ${
                selected.reducing
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400'
                  : 'bg-rose-500/20 border border-rose-500/40 text-rose-400'
              }`}
            >
              {selected.reducing ? 'REDUCING (Tollens +ve)' : 'NON-REDUCING'}
            </span>
          </div>
        </div>
        <div>
          <span className="font-semibold opacity-75">Linkage / Anomeric Site: </span>
          <span className="font-semibold">{selected.linkage}</span>
        </div>
        <div>
          <span className="font-semibold opacity-75">Hydrolysis Outcome: </span>
          <span>{selected.hydrolysisProducts}</span>
        </div>
        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 font-medium">
          {selected.examFact}
        </div>
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-amber-400">
            D-(+)-Glucose Mutarotation Anomer Mix (α = +112°, β = +19°)
          </span>
          <span className="font-mono font-bold text-sm">
            [α]D = +{mixRotation.toFixed(1)}° ({alphaPct}% α / {100 - alphaPct}% β)
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={alphaPct}
          onChange={(e) => setAlphaPct(Number(e.target.value))}
          aria-label="Alpha D-glucose fraction percentage"
          className="w-full accent-emerald-500 cursor-pointer"
        />
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Pure α (+112°)', val: 100 },
            { label: 'Equilibrium (+52.5°)', val: 36 },
            { label: 'Pure β (+19°)', val: 0 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setAlphaPct(preset.val)}
              className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${s.btnNeutral}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AminoAcidZwitterionPiLab: React.FC = () => {
  const s = useCh19LabStyles();
  const [aaId, setAaId] = useState<string>('glu');
  const [ph, setPh] = useState<number>(3.2);

  const aa = AMINO_ACID_BENCHMARKS.find((x) => x.id === aaId) ?? AMINO_ACID_BENCHMARKS[0];
  const pI = computeIsoelectricPoint(aa);
  const diff = ph - pI;

  let species = 'Zwitterion (⁺H₃N–CHR–COO⁻)';
  let migration = 'Zero net migration in electric field (at pI)';
  let netTone = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400';

  if (diff < -0.4) {
    species = 'Cationic Form (⁺H₃N–CHR–COOH, Net +)';
    migration = 'Migrates toward CATHODE (− electrode)';
    netTone = 'bg-rose-500/20 border-rose-500/40 text-rose-400';
  } else if (diff > 0.4) {
    species = 'Anionic Form (H₂N–CHR–COO⁻, Net −)';
    migration = 'Migrates toward ANODE (+ electrode)';
    netTone = 'bg-violet-500/20 border-violet-500/40 text-violet-400';
  }

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-cyan-400">
        Amino Acid Zwitterion Charge-Flip &amp; Isoelectric Point (pI) Explorer
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {AMINO_ACID_BENCHMARKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setAaId(item.id);
              setPh(Number(computeIsoelectricPoint(item).toFixed(1)));
            }}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              aa.id === item.id ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {item.name} ({item.category})
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2.5 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">
            {aa.name} · {aa.symbol}
          </span>
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 font-bold">
              pI = {pI.toFixed(2)}
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 font-semibold">
              {aa.opticallyActive ? 'Optically Active (L-config)' : 'ACHIRAL (Only non-chiral α-AA)'}
            </span>
            <span className="px-2 py-0.5 rounded bg-white/10 font-semibold">
              {aa.essential ? 'Essential (Diet)' : 'Non-Essential'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold">
            Solution pH Slider: <strong className="font-mono text-sm">pH {ph.toFixed(1)}</strong>
          </span>
          <span className="font-mono opacity-80">
            pKa₁ = {aa.pKa1} | pKa₂ = {aa.pKa2}
            {aa.pKR !== undefined ? ` | pKR = ${aa.pKR}` : ''}
          </span>
        </div>

        <input
          type="range"
          min={1}
          max={12.5}
          step={0.1}
          value={ph}
          onChange={(e) => setPh(Number(e.target.value))}
          aria-label="Amino acid solution pH"
          className="w-full accent-cyan-400 cursor-pointer"
        />

        <div className={`p-2.5 rounded-lg border ${netTone} space-y-1`}>
          <div className="font-bold">{species}</div>
          <div>{migration}</div>
        </div>
      </div>
    </div>
  );
};

interface EnzymeCase {
  id: string;
  name: string;
  reaction: string;
  eaNote: string;
  cofactor: string;
  optTempK: number;
}

const ENZYME_CASES: EnzymeCase[] = [
  {
    id: 'invertase',
    name: 'Invertase (Sucrase)',
    reaction: 'Sucrose (+66.5°) + H₂O → D-(+)-Glucose + D-(−)-Fructose (−20°)',
    eaNote: 'NCERT benchmark: Acid hydrolysis Ea = 6.22 kJ mol⁻¹ → Sucrase Ea = 2.15 kJ mol⁻¹!',
    cofactor: 'Globular protein with active pocket tailored to sucrose glycosidic bond',
    optTempK: 310,
  },
  {
    id: 'maltase',
    name: 'Maltase',
    reaction: 'Maltose (α-1,4) + H₂O → 2 × α-D-(+)-Glucose',
    eaNote: 'Strictly cleaves α-1,4 linkage; completely inactive toward β-1,4 cellobiose/cellulose!',
    cofactor: 'Pure globular biocatalyst specific to α-glucoside geometry',
    optTempK: 310,
  },
  {
    id: 'urease',
    name: 'Urease',
    reaction: 'NH₂CONH₂ (Urea) + H₂O → 2 NH₃ + CO₂',
    eaNote: 'Textbook NCERT example of absolute specificity — fails completely on N-methylurea.',
    cofactor: 'Nickel-dependent metalloenzyme; crystal globular tertiary structure critical',
    optTempK: 312,
  },
];

export const EnzymeBiocatalysisLab: React.FC = () => {
  const s = useCh19LabStyles();
  const [enzId, setEnzId] = useState<string>('invertase');
  const [tempK, setTempK] = useState<number>(310);

  const enz = ENZYME_CASES.find((x) => x.id === enzId) ?? ENZYME_CASES[0];
  const deltaT = tempK - enz.optTempK;
  const relativeActivity =
    tempK > 335
      ? 0
      : Math.max(5, Math.round(100 * Math.exp(-0.008 * deltaT * deltaT)));

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Enzyme Specificity, Ea Drop &amp; Thermal Denaturation Lab
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {ENZYME_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setEnzId(item.id)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              enz.id === item.id ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="font-bold text-sm">{enz.name}</div>
        <div>
          <span className="opacity-75 font-semibold">Substrate Action: </span>
          <span className="font-semibold text-emerald-400">{enz.reaction}</span>
        </div>
        <div>
          <span className="opacity-75 font-semibold">Specificity &amp; Kinetics: </span>
          <span>{enz.eaNote}</span>
        </div>
        <div className="opacity-85">
          <span className="font-semibold">Architecture: </span>
          {enz.cofactor}
        </div>
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>
            Temperature: <strong className="font-mono">{tempK} K ({tempK - 273} °C)</strong>
          </span>
          <span
            className={`font-bold ${
              tempK > 330 ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {tempK > 330
              ? 'DENATURED (2°/3° Unfolded!)'
              : `Relative Activity: ${relativeActivity}% (Peak ~310 K)`}
          </span>
        </div>
        <input
          type="range"
          min={275}
          max={355}
          step={1}
          value={tempK}
          onChange={(e) => setTempK(Number(e.target.value))}
          aria-label="Enzyme reaction temperature in Kelvin"
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>
    </div>
  );
};
