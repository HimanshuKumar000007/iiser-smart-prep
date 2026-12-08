import React, { useState } from 'react';
import {
  computeRetentionFactorRf,
  computeLiebigCHPercent,
  computeDumasNitrogenPercent,
  computeKjeldahlNitrogenPercent,
  computeCariusHalogenPercent,
  computeCariusSulfurPercent,
  computeEmpiricalFormulaFromPercents,
} from '../../../chemOrgBasicsEngine';
import { useCh13LabStyles } from './labTheme';

const MIXTURES = [
  {
    id: 'chcl3_aniline',
    title: 'Chloroform (334 K) + Aniline (457 K)',
    method: 'Simple Distillation (Δbp = 123 K > 25 K)',
    why: 'Large boiling-point gap allows lower-boiling CHCl₃ to vaporise and condense first cleanly.',
  },
  {
    id: 'o_p_nitrophenol',
    title: 'o-Nitrophenol + p-Nitrophenol',
    method: 'Steam Distillation',
    why: 'o-Nitrophenol has intramolecular H-bonding (steam-volatile); p-nitrophenol forms intermolecular H-bonds (higher bp, stays in flask).',
  },
  {
    id: 'glycerol',
    title: 'Glycerol from Spent-Lye (Soap Industry)',
    method: 'Distillation under Reduced Pressure (Vacuum)',
    why: 'Glycerol decomposes before its normal boiling point (~563 K at 1 atm); lowering external P drops bp safely.',
  },
  {
    id: 'petrol_acetone',
    title: 'Acetone (329 K) + Methanol (338 K)',
    method: 'Fractional Distillation (Fractionating Column)',
    why: 'Small boiling-point difference (< 10–25 K) requires repeated vaporisation–condensation plates.',
  },
];

export const PurificationTlcRfLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [mixId, setMixId] = useState(MIXTURES[1].id);
  const [dSolute, setDSolute] = useState(3.6);
  const [dSolvent, setDSolvent] = useState(9.0);

  const selected = MIXTURES.find((m) => m.id === mixId) || MIXTURES[0];
  const rfRes = computeRetentionFactorRf(Math.min(dSolute, dSolvent), dSolvent);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-emerald-400">
        Mixture Purification Advisor &amp; TLC Retention Factor (R_f) Simulator
      </div>

      <div className="flex flex-wrap gap-1.5">
        {MIXTURES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMixId(m.id)}
            className={`px-2 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
              mixId === m.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {m.title}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-2.5 text-xs space-y-1`}>
        <div className="font-bold text-amber-400">Best Technique: {selected.method}</div>
        <div className="opacity-85">{selected.why}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <label className="space-y-1">
          <span>Solvent Front Distance (cm): {dSolvent.toFixed(1)}</span>
          <input
            type="range"
            min={4}
            max={15}
            step={0.5}
            value={dSolvent}
            onChange={(e) => {
              const v = Number(e.target.value);
              setDSolvent(v);
              if (dSolute > v) setDSolute(v);
            }}
            className="w-full accent-cyan-400"
          />
        </label>
        <label className="space-y-1">
          <span>Spot Distance from Baseline (cm): {Math.min(dSolute, dSolvent).toFixed(1)}</span>
          <input
            type="range"
            min={0.5}
            max={dSolvent}
            step={0.1}
            value={Math.min(dSolute, dSolvent)}
            onChange={(e) => setDSolute(Number(e.target.value))}
            className="w-full accent-amber-500"
          />
        </label>
      </div>

      <div className={`${s.inset} p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs`}>
        <span>
          Retention Factor <strong className="font-mono text-emerald-400">Rf = {rfRes.rf.toFixed(2)}</strong>
        </span>
        <span className="opacity-80">{rfRes.adsorptionStrengthNote}</span>
      </div>
    </div>
  );
};

export const LassaigneQualitativeLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [hasN, setHasN] = useState(true);
  const [hasS, setHasS] = useState(true);
  const [halogen, setHalogen] = useState<'none' | 'Cl' | 'Br' | 'I'>('Cl');
  const [boiledHno3, setBoiledHno3] = useState(true);

  const fusionNote =
    hasN && hasS
      ? 'NaSCN forms! With trace Fe³⁺ → Blood-red [Fe(SCN)]²⁺ (Unless excess Na splits it to NaCN + Na₂S).'
      : hasN
      ? 'NaCN forms! FeSO₄ + H₂SO₄/Fe³⁺ gives Prussian blue Fe₄[Fe(CN)₆]₃ precipitate.'
      : hasS
      ? 'Na₂S forms! Gives Violet [Fe(CN)₅NOS]⁴⁻ with nitroprusside & Black PbS with Pb(OAc)₂.'
      : 'Pure C/H hydrocarbon extract leaves clean NaX/no CN⁻ or S²⁻ ions.';

  const halogenOutcome =
    halogen === 'none'
      ? 'No halide present (add HNO₃ + AgNO₃ check stays clear if CN⁻/S²⁻ removed).'
      : !boiledHno3 && (hasN || hasS)
      ? 'INTERFERENCE ALERT: Without boiling with conc. HNO₃ first, CN⁻ forms white AgCN and S²⁻ forms black Ag₂S, ruining the AgX test!'
      : halogen === 'Cl'
      ? 'White curdy AgCl precipitate — completely soluble in NH₄OH!'
      : halogen === 'Br'
      ? 'Pale yellow AgBr precipitate — sparingly soluble in excess NH₄OH!'
      : 'Yellow AgI precipitate — insoluble in NH₄OH!';

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-cyan-400">
        Lassaigne’s Sodium Fusion Extract Bench
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setHasN((v) => !v)}
          className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${hasN ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral}`}
        >
          {hasN ? '✓ Nitrogen Present' : '+ Nitrogen Absent'}
        </button>
        <button
          type="button"
          onClick={() => setHasS((v) => !v)}
          className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${hasS ? 'bg-amber-500 text-black font-bold' : s.btnNeutral}`}
        >
          {hasS ? '✓ Sulfur Present' : '+ Sulfur Absent'}
        </button>
        <button
          type="button"
          onClick={() => setBoiledHno3((v) => !v)}
          className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${boiledHno3 ? 'bg-emerald-500 text-black font-bold' : 'bg-rose-500 text-white font-bold'}`}
        >
          {boiledHno3 ? '✓ Boiled w/ Conc. HNO₃' : '✗ Skipped HNO₃ Boil'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="opacity-75">Halogen:</span>
        {(['none', 'Cl', 'Br', 'I'] as const).map((hx) => (
          <button
            key={hx}
            type="button"
            onClick={() => setHalogen(hx)}
            className={`px-2 py-1 rounded-md cursor-pointer ${halogen === hx ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral}`}
          >
            {hx === 'none' ? 'None' : hx}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div><strong className="text-amber-400">Fe³⁺ / Nitroprusside Test:</strong> {fusionNote}</div>
        <div><strong className="text-emerald-400">AgNO₃ Halogen Test:</strong> {halogenOutcome}</div>
      </div>
    </div>
  );
};

export const ElementalQuantitativeLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [mode, setMode] = useState<'liebig' | 'nitrogen' | 'carius'>('nitrogen');
  const [sampleMass, setSampleMass] = useState(0.3);
  const [co2Mass, setCo2Mass] = useState(0.44);
  const [h2oMass, setH2oMass] = useState(0.18);
  const [dumasVol, setDumasVol] = useState(50);
  const [kjAcidVol, setKjAcidVol] = useState(10);
  const [baSO4Mass, setBaSO4Mass] = useState(0.4813);

  const ch = computeLiebigCHPercent({ sampleMass_g: sampleMass, co2Mass_g: co2Mass, h2oMass_g: h2oMass });
  const dumas = computeDumasNitrogenPercent({
    sampleMass_g: sampleMass,
    collectedVolume_mL: dumasVol,
    totalPressure_mmHg: 715,
    aqueousTension_mmHg: 15,
    temp_K: 300,
  });
  const kj = computeKjeldahlNitrogenPercent({
    sampleMass_g: 0.5,
    acidMolarity_M: 1,
    acidVolumeConsumed_mL: kjAcidVol,
    acidBasicity: 2,
  });
  const cCl = computeCariusHalogenPercent({ sampleMass_g: sampleMass, agXMass_g: 0.1435, halogen: 'Cl' });
  const cS = computeCariusSulfurPercent({ sampleMass_g: sampleMass, baSO4Mass_g: baSO4Mass });
  const emp = computeEmpiricalFormulaFromPercents({ pctC: 40, pctH: 6.67, molecularMass_g_mol: 60 });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-amber-400">
          Quantitative Analysis Calculator (Liebig / Dumas / Kjeldahl / Carius)
        </span>
        <div className="flex gap-1.5 text-xs">
          {([
            ['liebig', 'Liebig C/H'],
            ['nitrogen', 'Dumas & Kjeldahl'],
            ['carius', 'Carius X & S'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                mode === k ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'liebig' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label>Sample (g): {sampleMass.toFixed(2)}<input type="range" min={0.1} max={1.0} step={0.05} value={sampleMass} onChange={(e) => setSampleMass(Number(e.target.value))} className="w-full accent-amber-500" /></label>
            <label>CO₂ (g): {co2Mass.toFixed(2)}<input type="range" min={0.1} max={1.5} step={0.02} value={co2Mass} onChange={(e) => setCo2Mass(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
            <label>H₂O (g): {h2oMass.toFixed(2)}<input type="range" min={0.05} max={1.0} step={0.01} value={h2oMass} onChange={(e) => setH2oMass(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
          </div>
          <div className={`${s.inset} p-2.5`}>
            <strong>%C = {ch.pctC.toFixed(2)}%</strong> | <strong>%H = {ch.pctH.toFixed(2)}%</strong> · Reference CH₂O/M=60 → Empirical: <strong>{emp.empiricalFormulaString}</strong>, Molecular: <strong>{emp.molecularFormulaString}</strong>
          </div>
        </div>
      )}

      {mode === 'nitrogen' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label>Dumas V(N₂) mL (715 mmHg, 300 K): {dumasVol}<input type="range" min={10} max={100} value={dumasVol} onChange={(e) => setDumasVol(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
            <label>Kjeldahl 1 M H₂SO₄ consumed (mL, 0.5 g): {kjAcidVol}<input type="range" min={2} max={20} value={kjAcidVol} onChange={(e) => setKjAcidVol(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
          </div>
          <div className={`${s.inset} p-2.5 space-y-1`}>
            <div>Dumas (P_dry = 700 mmHg, sample {sampleMass.toFixed(2)} g): <strong className="text-cyan-400">%N = {dumas.pctN.toFixed(2)}%</strong></div>
            <div>Kjeldahl (2N acid = 2, 0.50 g): <strong className="text-emerald-400">%N = {kj.pctN.toFixed(2)}%</strong> (Fails for –NO₂, azo, and ring-N!)</div>
          </div>
        </div>
      )}

      {mode === 'carius' && (
        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label>Sample mass (g): {sampleMass.toFixed(2)}<input type="range" min={0.1} max={1.0} step={0.05} value={sampleMass} onChange={(e) => setSampleMass(Number(e.target.value))} className="w-full accent-amber-500" /></label>
            <label>BaSO₄ mass (g): {baSO4Mass.toFixed(3)}<input type="range" min={0.1} max={1.0} step={0.02} value={baSO4Mass} onChange={(e) => setBaSO4Mass(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
          </div>
          <div className={`${s.inset} p-2.5`}>
            Carius 0.1435 g AgCl → <strong>%Cl = {cCl.pctHalogen.toFixed(2)}%</strong> | Carius BaSO₄ → <strong>%S = {cS.pctSulfur.toFixed(2)}%</strong>
          </div>
        </div>
      )}
    </div>
  );
};
