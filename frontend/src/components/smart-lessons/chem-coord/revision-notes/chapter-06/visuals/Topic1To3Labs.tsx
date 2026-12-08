import React, { useMemo, useState } from 'react';
import { Beaker, Layers, FileText } from 'lucide-react';
import {
  WERNER_COBALT_SERIES,
  LIGAND_REGISTRY,
  analyzeCoordinationEntity,
  parseAndNameCoordinationCompound,
  NOMENCLATURE_BENCHMARKS,
} from '../../../coordinationEngine';
import { useCh6LabStyles } from './labTheme';

// 1. Werner's Series Electrolytic & AgCl Precipitation Lab
export const WernerAgclLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [selectedId, setSelectedId] = useState<string>(WERNER_COBALT_SERIES[1].id);
  const w = useMemo(
    () => WERNER_COBALT_SERIES.find((x) => x.id === selectedId) ?? WERNER_COBALT_SERIES[0],
    [selectedId]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Beaker className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Werner CoCl₃·nNH₃ Precipitation &amp; Valency Explorer
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-500 font-bold">
          {w.precipitableAgClMoles} mol AgCl / mol
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {WERNER_COBALT_SERIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold ${
              item.id === selectedId ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {item.composition}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 sm:p-4 space-y-2.5 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-base font-bold font-mono text-amber-500">{w.formula}</span>
          <span className="font-semibold opacity-80">{w.colour}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
          <div className="p-2 rounded-lg border border-current/10">1° Valency (Ox): <strong>+3</strong></div>
          <div className="p-2 rounded-lg border border-current/10">2° Valency (CN): <strong>{w.coordinatedNH3 + w.coordinatedCl}</strong></div>
          <div className="p-2 rounded-lg border border-current/10">Outer Cl⁻ (1° only): <strong>{w.externalCl}</strong></div>
          <div className="p-2 rounded-lg border border-current/10">Total Ions in H₂O: <strong>{w.totalIonsInWater}</strong></div>
        </div>
        <div className="opacity-85">
          <strong>Conductivity Classification:</strong> {w.conductivityLevel} — {w.coordinatedCl} inner Cl⁻ ligand(s) satisfy BOTH primary oxidation (+3) and secondary directional CN = 6 valencies!
        </div>
      </div>
    </div>
  );
};

// 2. Coordination Entity Analyzer (CN, Oxidation Number & d^n Calculator)
const ENTITY_PRESETS = [
  { label: 'K₄[Fe(CN)₆]', metal: 'Fe', ligands: [{ ligandId: 'CN', count: 6 }], charge: -4 },
  { label: '[Fe(C₂O₄)₃]³⁻', metal: 'Fe', ligands: [{ ligandId: 'C2O4', count: 3 }], charge: -3 },
  { label: '[Co(en)₂Cl₂]⁺', metal: 'Co', ligands: [{ ligandId: 'en', count: 2 }, { ligandId: 'Cl', count: 2 }], charge: 1 },
  { label: '[Cr(NH₃)₃(H₂O)₃]Cl₃', metal: 'Cr', ligands: [{ ligandId: 'NH3', count: 3 }, { ligandId: 'H2O', count: 3 }], charge: 3 },
  { label: '[Ca(EDTA)]²⁻', metal: 'Ca', ligands: [{ ligandId: 'EDTA', count: 1 }], charge: -2 },
  { label: '[PtCl₂(NH₃)₂]', metal: 'Pt', ligands: [{ ligandId: 'Cl', count: 2 }, { ligandId: 'NH3', count: 2 }], charge: 0 },
];

export const LigandCnSolverLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [presetIdx, setPresetIdx] = useState<number>(2);
  const [activeLigId, setActiveLigId] = useState<string>('EDTA');

  const p = ENTITY_PRESETS[presetIdx];
  const analysis = useMemo(
    () =>
      analyzeCoordinationEntity({
        metalSymbol: p.metal,
        ligands: p.ligands,
        entityCharge: p.charge,
      }),
    [p]
  );
  const activeLig = LIGAND_REGISTRY.find((l) => l.id === activeLigId) ?? LIGAND_REGISTRY[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center gap-2">
        <Layers className="w-4 h-4 text-emerald-500" />
        <h4 className="font-bold text-sm sm:text-base">
          Coordination Entity Solver (CN = Σ nᵢdᵢ, Ox State &amp; Ligand Denticity Matrix)
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ENTITY_PRESETS.map((pr, idx) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => setPresetIdx(idx)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
              idx === presetIdx ? 'bg-emerald-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {pr.label}
          </button>
        ))}
      </div>

      {analysis.valid && (
        <div className={`${s.inset} p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono`}>
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">Coordination No.</div>
            <div className="text-sm font-bold text-cyan-500">CN = {analysis.coordinationNumber}</div>
          </div>
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">Oxidation State</div>
            <div className="text-sm font-bold text-amber-500">{analysis.metalSymbol}(+{analysis.oxidationState})</div>
          </div>
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">Formal d-Count</div>
            <div className="text-sm font-bold text-violet-500">
              {analysis.formalDCount !== null ? `d^${analysis.formalDCount}` : 'Main-group'}
            </div>
          </div>
          <div className="p-2 rounded-lg border border-current/10">
            <div className="opacity-70">Sphere Charge</div>
            <div className="text-sm font-bold">{analysis.entityCharge > 0 ? `+${analysis.entityCharge}` : analysis.entityCharge}</div>
          </div>
        </div>
      )}

      {/* Ligand Registry Quick Inspector */}
      <div className="space-y-1.5">
        <div className="text-xs font-semibold opacity-75">Inspect Ligand Denticity &amp; Ambidentate Flags:</div>
        <div className="flex flex-wrap gap-1">
          {LIGAND_REGISTRY.map((lig) => (
            <button
              key={lig.id}
              type="button"
              onClick={() => setActiveLigId(lig.id)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
                lig.id === activeLigId ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral
              }`}
            >
              {lig.formula.split(' ')[0]}
            </button>
          ))}
        </div>
        <div className={`${s.inset} p-2.5 text-xs space-y-1`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold">IUPAC Stem: <span className="text-cyan-500">{activeLig.name}</span></span>
            <span className="font-mono">Charge: {activeLig.charge} · Denticity: {activeLig.defaultDenticity}</span>
          </div>
          <div className="opacity-85">
            {activeLig.chelateNote ||
              (activeLig.isAmbidentate
                ? `Ambidentate modes: ${activeLig.ambidentateModes?.map((m) => `${m.label} → ${m.iupacName}`).join(' | ')}`
                : `Monodentate donor atom(s): ${activeLig.donorAtoms.join(', ')}.`)}
          </div>
        </div>
      </div>
    </div>
  );
};

// 3. Live IUPAC Coordination Nomenclature Parser
export const IupacFormulaNamerLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [formula, setFormula] = useState<string>('K3[Fe(C2O4)3]');
  const parsed = useMemo(() => parseAndNameCoordinationCompound(formula), [formula]);

  return (
    <div className={s.shell}>
      <div className="flex items-center gap-2">
        <FileText className="w-4 h-4 text-violet-500" />
        <h4 className="font-bold text-sm sm:text-base">
          Interactive IUPAC Coordination Namer (Formula → Name &amp; Oxidation Check)
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {NOMENCLATURE_BENCHMARKS.map((b) => (
          <button
            key={b.formula}
            type="button"
            onClick={() => setFormula(b.formula)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
              formula === b.formula ? 'bg-violet-600 text-white font-bold' : s.btnNeutral
            }`}
          >
            {b.formula}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={formula}
        onChange={(e) => setFormula(e.target.value)}
        placeholder="e.g. [Co(NH3)5Cl]Cl2 or K4[Fe(CN)6]"
        className={`${s.input} font-mono`}
      />

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        {parsed.valid ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm sm:text-base font-bold text-emerald-500">{parsed.iupacName}</div>
              <span className="px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-500 font-mono font-bold uppercase text-[11px]">
                {parsed.entityType} · {parsed.metalSymbol}(+{parsed.oxidationState}) · CN={parsed.coordinationNumber}
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-0.5 opacity-85">
              {parsed.steps.map((st, i) => (
                <li key={i}>{st}</li>
              ))}
            </ul>
          </>
        ) : (
          <div className="text-rose-500 font-semibold">{parsed.error}</div>
        )}
      </div>
    </div>
  );
};
