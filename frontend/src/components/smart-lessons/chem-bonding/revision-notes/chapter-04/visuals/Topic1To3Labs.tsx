import React, { useMemo, useState } from 'react';
import {
  BORN_HABER_PRESETS,
  DIPOLE_COMPARISON_SPECIES,
  LEWIS_SPECIES_CATALOG,
  computeBornHaberLattice,
  computeFormalCharge,
  computeTwoBondResultantDipole,
  percentIonicCharacterFromDipole,
} from '../../../bondingEngine';
import { LewisDiagramSVG } from '../../../LewisDiagramSVG';
import { BlockMath } from '../../../../shared/chem-revision/ChemMathView';
import { useCh4LabStyles } from './labTheme';

// ============================================================================
// 1. LEWIS STRUCTURE & RESONANCE EXPLORER
// ============================================================================
export const LewisResonanceExplorer: React.FC = () => {
  const st = useCh4LabStyles();
  const [speciesIdx, setSpeciesIdx] = useState(0);
  const [contribIdx, setContribIdx] = useState(0);
  const [showFC, setShowFC] = useState(true);

  const entry = LEWIS_SPECIES_CATALOG[speciesIdx] ?? LEWIS_SPECIES_CATALOG[0];
  const contrib = entry.resonanceContributors[contribIdx] ?? entry.resonanceContributors[0];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 01 · Kössel–Lewis &amp; Resonance
          </span>
          <h4 className="text-base font-bold font-heading">Lewis Dot &amp; Resonance Contributor Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {LEWIS_SPECIES_CATALOG.map((sp, i) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => {
                setSpeciesIdx(i);
                setContribIdx(0);
              }}
              className={`px-2 py-1 rounded-lg cursor-pointer ${
                speciesIdx === i ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
              }`}
            >
              {sp.formula}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-xs">
        <div className="lg:col-span-6 order-1 rounded-xl bg-[#050814] p-2.5 border border-white/10 flex flex-col items-center">
          <LewisDiagramSVG
            contributor={contrib}
            netCharge={entry.netCharge}
            showFormalCharges={showFC}
            showLonePairs
          />
          {entry.resonanceContributors.length > 1 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {entry.resonanceContributors.map((c, idx) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setContribIdx(idx)}
                  className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                    contribIdx === idx ? 'bg-amber-500 text-black font-bold' : 'bg-white/10 text-white'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`lg:col-span-6 order-2 p-3.5 space-y-2 ${st.inset}`}>
          <div className="flex items-center justify-between font-mono">
            <span className="font-bold text-amber-400">{entry.name} ({entry.formula})</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
              {entry.totalValenceElectrons} valence e⁻
            </span>
          </div>
          <div className="font-mono text-cyan-400">
            Status: <strong>{entry.octetStatus}</strong> · Avg BO: <strong>{entry.averageBondOrder ?? '1.00'}</strong>
          </div>
          <p className="opacity-85 leading-relaxed">{entry.octetSummary}</p>
          <p className="opacity-80 leading-relaxed text-amber-400">{entry.examNote}</p>
          <button
            type="button"
            onClick={() => setShowFC((v) => !v)}
            className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer ${st.btnNeutral}`}
          >
            {showFC ? 'Hide Formal Charges' : 'Show Formal Charges'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. FORMAL CHARGE & OCTET RULE CHECKER
// ============================================================================
export const FormalChargeOctetChecker: React.FC = () => {
  const st = useCh4LabStyles();
  const [valE, setValE] = useState(5); // N or P
  const [nbE, setNbE] = useState(0);
  const [bondE, setBondE] = useState(8);

  const fc = useMemo(() => computeFormalCharge(valE, nbE, bondE), [valE, nbE, bondE]);
  const totalSurrounding = nbE + bondE;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 02 · Formal Charge &amp; Octet Classifier
          </span>
          <h4 className="text-base font-bold font-heading">Formal Charge (V − NB − B/2) Calculator</h4>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/15 text-amber-400 font-bold">
          FC = {fc >= 0 ? `+${fc}` : fc}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-xs font-mono">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2 ${st.inset}`}>
          <BlockMath math={`FC = V - N_{\\text{non-bond}} - \\frac{N_{\\text{bond}}}{2} = ${valE} - ${nbE} - \\frac{${bondE}}{2} = ${fc}`} bare />
          <div>Total valence e⁻ around atom: <strong className="text-cyan-400">{totalSurrounding} e⁻</strong></div>
          <div className="text-emerald-400 font-bold">
            {totalSurrounding < 8
              ? totalSurrounding % 2 === 1
                ? 'Odd-Electron Radical (e.g., NO, NO₂)'
                : 'Incomplete Octet (Lewis Acid, e.g., BF₃, BeCl₂)'
              : totalSurrounding === 8
              ? 'Complete Octet (8e⁻ Satisfied)'
              : 'Expanded Octet / Hypervalent (Period 3+, e.g., SF₆, PCl₅)'}
          </div>
        </div>

        <div className="lg:col-span-6 order-2 space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { lbl: 'N in NH₄⁺', v: 5, nb: 0, b: 8 },
              { lbl: 'O⁻ in O₃', v: 6, nb: 6, b: 2 },
              { lbl: 'O⁺ in O₃', v: 6, nb: 2, b: 6 },
              { lbl: 'S in SO₄²⁻ (S=O)', v: 6, nb: 0, b: 12 },
              { lbl: 'B in BF₃', v: 3, nb: 0, b: 6 },
            ].map((p) => (
              <button
                key={p.lbl}
                type="button"
                onClick={() => {
                  setValE(p.v);
                  setNbE(p.nb);
                  setBondE(p.b);
                }}
                className={`px-2 py-1 rounded-lg cursor-pointer ${st.btnNeutral}`}
              >
                {p.lbl}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <label>V: <input type="number" min={1} max={8} value={valE} onChange={(e) => setValE(Number(e.target.value) || 1)} className={st.input} /></label>
            <label>Non-bond: <input type="number" min={0} max={8} value={nbE} onChange={(e) => setNbE(Number(e.target.value) || 0)} className={st.input} /></label>
            <label>Bonding e⁻: <input type="number" min={0} max={16} value={bondE} onChange={(e) => setBondE(Number(e.target.value) || 0)} className={st.input} /></label>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. BORN-HABER LATTICE ENERGY & FAJANS POLARIZATION SIMULATOR
// ============================================================================
export const BornHaberFajansLab: React.FC = () => {
  const st = useCh4LabStyles();
  const [presetId, setPresetId] = useState('NaCl');
  const active = BORN_HABER_PRESETS.find((b) => b.id === presetId) ?? BORN_HABER_PRESETS[0];
  const calc = useMemo(() => computeBornHaberLattice(active), [active]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 03 · Lattice Stability &amp; Fajans Rules
          </span>
          <h4 className="text-base font-bold font-heading">Born–Haber Cycle &amp; Fajans Covalent Predictor</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {BORN_HABER_PRESETS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              onClick={() => setPresetId(pr.id)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                presetId === pr.id ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
              }`}
            >
              {pr.formula}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs font-mono">
        <div className={`lg:col-span-7 order-1 p-3.5 space-y-2 ${st.inset}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <div className="p-2 rounded border border-white/10">Δ_subH: <strong>+{active.sublimationKjMol}</strong></div>
            <div className="p-2 rounded border border-white/10">Dissoc.: <strong>+{active.bondHalfDissKjMol}</strong></div>
            <div className="p-2 rounded border border-white/10">IE: <strong>+{active.ionizationKjMol}</strong></div>
            <div className="p-2 rounded border border-white/10">Δ_egH: <strong>{active.electronGainKjMol}</strong></div>
            <div className="p-2 rounded border border-white/10">Δ_fH°: <strong className="text-cyan-400">{active.formationKjMol}</strong></div>
            <div className="p-2 rounded border border-emerald-500/40 bg-emerald-500/15">
              U_lattice: <strong className="text-emerald-400">{calc.latticeFormationKjMol} kJ</strong>
            </div>
          </div>
          <p className="font-sans opacity-85 leading-relaxed">{active.note}</p>
        </div>

        <div className={`lg:col-span-5 order-2 p-3.5 space-y-1.5 ${st.inset} font-sans`}>
          <div className="font-mono font-bold text-amber-400">Fajans Covalent Character Rankings</div>
          <div>• Alkali halides: <strong>LiCl &gt; NaCl &gt; KCl &gt; RbCl</strong> (LiCl soluble in acetone/pyridine; lower m.p.)</div>
          <div>• Silver halides: <strong>AgI (yellow) &gt; AgBr &gt; AgCl &gt; AgF (soluble)</strong> (pseudo-noble d¹⁰ polarization)</div>
          <div>• Carbonates thermal decomposition T: <strong>BeCO₃ &lt; MgCO₃ &lt; CaCO₃ &lt; BaCO₃</strong></div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MORSE CURVE & DIPOLE MOMENT VECTOR EXPLORER
// ============================================================================
export const DipoleMorseExplorer: React.FC = () => {
  const st = useCh4LabStyles();
  const [muBond, setMuBond] = useState(1.5);
  const [angleDeg, setAngleDeg] = useState(104.5);
  const [muObs, setMuObs] = useState(1.03);
  const [bondPm, setBondPm] = useState(127.4);

  const netDipole = useMemo(() => computeTwoBondResultantDipole(muBond, muBond, angleDeg), [muBond, angleDeg]);
  const pctIonic = useMemo(() => percentIonicCharacterFromDipole(muObs, bondPm), [muObs, bondPm]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 04 · Vector Dipoles &amp; % Ionic Character
          </span>
          <h4 className="text-base font-bold font-heading">Resultant Dipole Calculator &amp; Symmetry Benchmarks</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs font-mono">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-2 ${st.inset}`}>
          <div className="font-bold text-amber-400">Two Equal Bond Dipoles Resultant (μ_res)</div>
          <BlockMath math={`\\mu_{\\text{net}} = \\sqrt{\\mu^2 + \\mu^2 + 2\\mu^2 \\cos(${angleDeg}^\\circ)} = ${netDipole.toFixed(2)}\\;\\text{D}`} bare />
          <div className="grid grid-cols-2 gap-2">
            <label>μ_bond (D): <input type="number" step="0.1" value={muBond} onChange={(e) => setMuBond(Number(e.target.value) || 0)} className={st.input} /></label>
            <label>Angle θ (°): <input type="number" step="5" value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value) || 0)} className={st.input} /></label>
          </div>
          <div className="pt-1 border-t border-white/10">
            <div>% Ionic (from μ_obs={muObs} D, d={bondPm} pm): <strong className="text-emerald-400">{pctIonic.toFixed(1)}%</strong></div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <label>μ_obs (D): <input type="number" step="0.05" value={muObs} onChange={(e) => setMuObs(Number(e.target.value) || 0)} className={st.input} /></label>
              <label>Length (pm): <input type="number" step="1" value={bondPm} onChange={(e) => setBondPm(Number(e.target.value) || 50)} className={st.input} /></label>
            </div>
          </div>
        </div>

        <div className={`lg:col-span-6 order-2 p-3.5 space-y-1.5 ${st.inset} font-sans max-h-56 overflow-y-auto`}>
          <div className="font-mono font-bold text-cyan-400">Benchmark Dipole Molecules</div>
          {DIPOLE_COMPARISON_SPECIES.map((d) => (
            <div key={d.id} className="border-b border-white/10 pb-1 last:border-0">
              <span className="font-mono font-bold text-amber-400">{d.formula} ({d.dipoleDebye} D)</span> — {d.reason}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
