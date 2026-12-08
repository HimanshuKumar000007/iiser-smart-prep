import React, { useMemo, useState } from 'react';
import { FlaskConical, Scale } from 'lucide-react';
import { Molecule3DViewport } from '../../../../chem-bonding/Molecule3DViewport';
import { ReactionVisualizer } from '../../../ReactionVisualizer';
import {
  evaluateChromateDichromatePh,
  evaluateKMnO4MediumEquivalent,
  OXOANION_3D_STRUCTURES,
  PermanganateMedium,
  REDOX_TEMPLATES,
} from '../../../dAndFBlockEngine';
import { InlineMath } from '../../../../shared/chem-revision/ChemMathView';
import { useCh5LabStyles } from './labTheme';

// 5. Chromate ⇌ Dichromate pH Switch & Interactive 3D Oxoanion Studio
export const ChromatePh3DStudio: React.FC = () => {
  const s = useCh5LabStyles();
  const [ph, setPh] = useState<number>(3.0);
  const [selectedIon, setSelectedIon] = useState<keyof typeof OXOANION_3D_STRUCTURES>('Cr2O7_2-');

  const phState = useMemo(() => evaluateChromateDichromatePh(ph), [ph]);
  const structure = OXOANION_3D_STRUCTURES[selectedIon];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-orange-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Chromate ⇌ Dichromate pH Titration Switch &amp; 3D Oxoanion Viewport
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-500 font-bold">
          pH = {phState.pH.toFixed(1)} · Cr(+{phState.oxStateCr}) Constant
        </span>
      </div>

      {/* pH Slider & Live Fraction Bar */}
      <div className={`${s.inset} p-3 space-y-3`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="text-xs font-semibold shrink-0" htmlFor="chromate-ph-slider">
            Solution pH (0 Acid → 14 Base):
          </label>
          <input
            id="chromate-ph-slider"
            type="range"
            min="0"
            max="14"
            step="0.5"
            value={ph}
            onChange={(e) => setPh(Number(e.target.value))}
            className="w-full accent-orange-500"
          />
          <div className="flex gap-1.5 shrink-0">
            <button type="button" onClick={() => setPh(2)} className={`px-2 py-1 rounded text-xs font-mono ${s.btnNeutral}`}>pH 2</button>
            <button type="button" onClick={() => setPh(6.5)} className={`px-2 py-1 rounded text-xs font-mono ${s.btnNeutral}`}>pH 6.5</button>
            <button type="button" onClick={() => setPh(11)} className={`px-2 py-1 rounded text-xs font-mono ${s.btnNeutral}`}>pH 11</button>
          </div>
        </div>

        {/* Equilibrium composition bar */}
        <div className="h-6 rounded-lg overflow-hidden flex text-[11px] font-mono font-bold border border-current/15">
          <div
            className="bg-orange-500 text-white flex items-center justify-center transition-all"
            style={{ width: `${phState.dichromateFractionPct}%` }}
          >
            {phState.dichromateFractionPct >= 15 ? `Cr₂O₇²⁻ ${phState.dichromateFractionPct}%` : ''}
          </div>
          <div
            className="bg-amber-400 text-slate-950 flex items-center justify-center transition-all"
            style={{ width: `${phState.chromateFractionPct}%` }}
          >
            {phState.chromateFractionPct >= 15 ? `CrO₄²⁻ ${phState.chromateFractionPct}%` : ''}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="w-4 h-4 rounded-full border border-current/25 shrink-0" style={{ backgroundColor: phState.swatchHex }} />
          <div>
            <span className="font-bold">{phState.dominantSpecies}: </span>
            <span className="opacity-85">{phState.summary}</span>
          </div>
        </div>
      </div>

      {/* 3D Oxoanion Switcher + Reused Molecule3DViewport */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(OXOANION_3D_STRUCTURES) as (keyof typeof OXOANION_3D_STRUCTURES)[]).map((key) => {
            const st = OXOANION_3D_STRUCTURES[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedIon(key)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold ${
                  selectedIon === key ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
                }`}
              >
                {st.formula}
              </button>
            );
          })}
        </div>
        <div className="rounded-xl bg-[#060916] p-2.5 border border-slate-700/60 text-white space-y-2">
          <Molecule3DViewport structure={structure} initialShowLonePairs={false} heightClass="h-[250px] sm:h-[290px]" />
          <div className="text-xs text-slate-300 px-1">{structure.repulsionNote}</div>
        </div>
      </div>
    </div>
  );
};

// 6. KMnO4 Medium Equivalence Calculator & Conserved Redox Step Inspector
export const KMnO4EquivalentRedoxLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [medium, setMedium] = useState<PermanganateMedium>('acidic');
  const [massStr, setMassStr] = useState<string>('3.16');
  const [rxnId, setRxnId] = useState<string>('permanganate_oxalate_acidic');

  const massNum = Number(massStr);
  const kmResult = useMemo(
    () => evaluateKMnO4MediumEquivalent(medium, Number.isFinite(massNum) && massNum >= 0 ? massNum : undefined),
    [medium, massNum]
  );

  const selectedRxn = useMemo(
    () => REDOX_TEMPLATES.find((r) => r.id === rxnId) ?? REDOX_TEMPLATES[0],
    [rxnId]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center gap-2">
        <Scale className="w-4 h-4 text-fuchsia-500" />
        <h4 className="font-bold text-sm sm:text-base">
          KMnO₄ Equivalent Mass (M/n) Calculator &amp; Conserved Redox Equations
        </h4>
      </div>

      {/* Medium Selector + Mass Input */}
      <div className={`${s.inset} p-3 space-y-3`}>
        <div className="flex flex-wrap gap-1.5">
          {(['acidic', 'neutral', 'alkaline'] as PermanganateMedium[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMedium(m)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${
                medium === m ? 'bg-fuchsia-600 text-white font-bold' : s.btnNeutral
              }`}
            >
              {m} medium
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs font-mono">
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">Product</div>
            <div className="font-bold text-sm text-fuchsia-500">{kmResult.productFormula} (+{kmResult.productOxState})</div>
          </div>
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">n-Factor</div>
            <div className="font-bold text-sm">{kmResult.nFactor} e⁻ / MnO₄⁻</div>
          </div>
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">Equivalent Mass E</div>
            <div className="font-bold text-sm text-cyan-500">{kmResult.equivalentMassGeq.toFixed(2)} g/eq</div>
          </div>
          <label className="p-2 rounded-lg border border-current/10 flex flex-col gap-1">
            <span className="opacity-70">KMnO₄ Mass (g)</span>
            <input
              type="number"
              min="0"
              step="0.1"
              value={massStr}
              onChange={(e) => setMassStr(e.target.value)}
              className="bg-transparent border-b border-current/30 font-bold text-sm focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <InlineMath math={kmResult.halfReactionLatex} />
          </div>
          {kmResult.equivalentsForMass !== null && (
            <div className="font-mono font-bold text-emerald-500">
              {kmResult.molesForMass?.toFixed(4)} mol = {kmResult.equivalentsForMass.toFixed(4)} equivalents
            </div>
          )}
        </div>
      </div>

      {/* Conserved Redox Template Switcher wrapping existing ReactionVisualizer */}
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {REDOX_TEMPLATES.map((rxn) => (
            <button
              key={rxn.id}
              type="button"
              onClick={() => setRxnId(rxn.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                rxn.id === rxnId ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
              }`}
            >
              {rxn.title.replace('Permanganate ', 'MnO₄⁻ ').replace('Dichromate ', 'Cr₂O₇²⁻ ')}
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-[#060916] text-white">
          <ReactionVisualizer reaction={selectedRxn} />
        </div>
      </div>
    </div>
  );
};
