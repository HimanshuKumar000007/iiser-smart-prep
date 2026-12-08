import React, { useMemo, useState } from 'react';
import {
  HYDROCARBON_3D_STRUCTURES,
  HybridType,
  LOCALIZED_SIGMA_PI_DB,
  SOLID_SELF_IONIZATION_CASES,
  VSEPR_3D_STRUCTURES,
  computeCoulsonSFraction,
  computeStericAndVsepr,
  getHybridComposition,
} from '../../../bondingEngine';
import { Molecule3DViewport } from '../../../Molecule3DViewport';
import { BlockMath } from '../../../../shared/chem-revision/ChemMathView';
import { useCh4LabStyles } from './labTheme';

// ============================================================================
// 5. STERIC NUMBER & INTERACTIVE 3D VSEPR STUDIO
// ============================================================================
export const StericVsepr3DStudio: React.FC = () => {
  const st = useCh4LabStyles();
  const [molId, setMolId] = useState('SF4');
  const [vCentral, setVCentral] = useState(6);
  const [monovalent, setMonovalent] = useState(4);
  const [charge, setCharge] = useState(0);
  const [surrounding, setSurrounding] = useState(4);

  const selectedMol = VSEPR_3D_STRUCTURES.find((m) => m.id === molId) ?? VSEPR_3D_STRUCTURES[0];
  const pred = useMemo(
    () => computeStericAndVsepr(vCentral, monovalent, charge, surrounding),
    [vCentral, monovalent, charge, surrounding]
  );

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 05 · 3D VSEPR &amp; Steric Number SN = ½(V + M − C + A)
          </span>
          <h4 className="text-base font-bold font-heading">3D Molecular Geometry &amp; Steric Predictor</h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs font-mono">
          {VSEPR_3D_STRUCTURES.slice(0, 12).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMolId(m.id)}
              className={`px-2 py-1 rounded-lg cursor-pointer ${
                molId === m.id ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
              }`}
            >
              {m.formula}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start text-xs">
        <div className="lg:col-span-6 order-1 rounded-xl overflow-hidden bg-[#060916] border border-white/10">
          <Molecule3DViewport structure={selectedMol} heightClass="h-[250px] sm:h-[280px]" />
        </div>

        <div className="lg:col-span-6 order-2 space-y-2.5 font-mono">
          <div className={`p-3 space-y-1 ${st.inset}`}>
            <div className="font-bold text-amber-400 text-sm">
              {selectedMol.name} · {selectedMol.molecularShape} ({selectedMol.hybridisationLabel})
            </div>
            <div>Domains: {selectedMol.bpCount} bp + {selectedMol.lpCount} lp (SN={selectedMol.stericNumber})</div>
            <div>Angles: <strong>{selectedMol.measuredAngles}</strong> (Ideal: {selectedMol.idealAngles}) · μ={selectedMol.dipoleDebye} D</div>
            <p className="font-sans opacity-80">{selectedMol.repulsionNote}</p>
          </div>

          <div className={`p-3 space-y-2 ${st.inset}`}>
            <div className="font-bold text-emerald-400">Custom Ion/Molecule Calculator</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <label>V: <input type="number" min={2} max={8} value={vCentral} onChange={(e) => setVCentral(Number(e.target.value) || 4)} className={st.input} /></label>
              <label>M: <input type="number" min={0} max={7} value={monovalent} onChange={(e) => setMonovalent(Number(e.target.value) || 0)} className={st.input} /></label>
              <label>Charge: <input type="number" min={-3} max={3} value={charge} onChange={(e) => setCharge(Number(e.target.value) || 0)} className={st.input} /></label>
              <label>Atoms: <input type="number" min={2} max={7} value={surrounding} onChange={(e) => setSurrounding(Number(e.target.value) || 2)} className={st.input} /></label>
            </div>
            {pred.valid ? (
              <div className="text-cyan-400 font-bold">
                SN={pred.stericNumber} ({pred.bondPairs}bp + {pred.lonePairs}lp) → {pred.molecularShape} · {pred.hybridLabel}
              </div>
            ) : (
              <div className="text-rose-400">{pred.error}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. TBP AXIAL VS EQUATORIAL REPULSION LAB (SN = 5)
// ============================================================================
export const TbpApicalEquatorialLab: React.FC = () => {
  const st = useCh4LabStyles();
  const [lpCount, setLpCount] = useState<0 | 1 | 2 | 3>(1);

  const infoMap: Record<number, { ex: string; shape: string; lp90: number; ax90: number; eq120: string; note: string }> = {
    0: { ex: 'PCl₅ / PF₅', shape: 'Trigonal Bipyramidal (0 lp)', lp90: 0, ax90: 3, eq120: '120°', note: 'Axial bonds see 3 × 90° repulsions vs Equatorial 2 × 90°, making axial bonds longer (219 vs 204 pm in PCl₅).' },
    1: { ex: 'SF₄', shape: 'Seesaw (1 Equatorial lp)', lp90: 2, ax90: 2, eq120: '< 120° (~101.6°)', note: 'If placed axial, lp would hit 3 × 90° clashes; placing it equatorial reduces 90° lp–bp clashes to 2!' },
    2: { ex: 'ClF₃ / BrF₃', shape: 'Bent T-Shape (2 Equatorial lp)', lp90: 4, ax90: 1, eq120: 'N/A (~87.5° F–Cl–F)', note: 'Both lone pairs occupy equatorial positions to avoid severe 90° lp–lp repulsion (here 120° apart!).' },
    3: { ex: 'XeF₂ / I₃⁻', shape: 'Linear (3 Equatorial lp)', lp90: 6, ax90: 0, eq120: '180° Linear!', note: 'All 3 lone pairs sit 120° apart in the trigonal belt, pinning remaining 2 ligands cleanly 180° apart.' },
  };
  const active = infoMap[lpCount];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 06 · Steric Number 5 &amp; Bent’s Rule
          </span>
          <h4 className="text-base font-bold font-heading">TBP Equatorial Lone-Pair Minimizer</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          {([0, 1, 2, 3] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setLpCount(n)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                lpCount === n ? 'bg-amber-500 text-black font-bold border border-amber-400' : st.btnNeutral
              }`}
            >
              {n} lp ({infoMap[n].ex.split(' ')[0]})
            </button>
          ))}
        </div>
      </div>

      <div className={`p-3.5 space-y-2 text-xs ${st.inset}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
          <span className="text-sm font-extrabold text-cyan-400">{active.ex} → {active.shape}</span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold">
            90° lp–bp Clashes = {active.lp90} · F_ax angle: {active.eq120}
          </span>
        </div>
        <p className="opacity-85 leading-relaxed">{active.note}</p>
      </div>
    </div>
  );
};

// ============================================================================
// 7. VBT OVERLAP PHASE & SIGMA/PI COUNTER
// ============================================================================
export const VbtOverlapChecker: React.FC = () => {
  const st = useCh4LabStyles();
  const [pairId, setPairId] = useState<'s_s' | 's_pz' | 'pz_pz_pos' | 'px_px_lat' | 's_px_zero' | 'px_py_zero'>('px_px_lat');

  const pairs: Record<string, { title: string; type: string; verdict: string; note: string }> = {
    s_s: { title: 's(+) + s(+)', type: 'σ Bond', verdict: 'Positive Overlap', note: 'Spherical non-directional head-on fusion along z-axis (e.g., H₂).' },
    s_pz: { title: 's(+) + p_z(+)', type: 'σ Bond', verdict: 'Positive Overlap', note: 'Axial reinforcement along internuclear z-axis (e.g., H–F 1s–2p).' },
    pz_pz_pos: { title: 'p_z(+) + p_z(+)', type: 'σ Bond', verdict: 'Strongest Axial Pure-Orbital σ', note: 'Direct end-to-end lobe overlap along internuclear axis.' },
    px_px_lat: { title: 'p_x(±) + p_x(±)', type: 'π Bond', verdict: 'Lateral Positive Overlap', note: 'Sideways overlap above/below internuclear axis; weaker than σ & blocks rotation.' },
    s_px_zero: { title: 's(+) + p_x(±) along z', type: 'No Bond (Zero)', verdict: 'Zero Overlap (S = 0)', note: 'Constructive + lobe overlap identically cancels destructive − lobe overlap!' },
    px_py_zero: { title: 'p_x(±) + p_y(±)', type: 'No Bond (Zero)', verdict: 'Zero Overlap (Orthogonal)', note: 'Perpendicular planes produce zero net overlap integral.' },
  };
  const p = pairs[pairId];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 07 · Valence Bond Overlap &amp; σ/π Accounting
          </span>
          <h4 className="text-base font-bold font-heading">Orbital Phase Sign Symmetry &amp; σ / π Tally</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs">
        <div className="lg:col-span-6 order-1 space-y-2">
          <div className="flex flex-wrap gap-1.5 font-mono">
            {Object.entries(pairs).map(([k, v]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPairId(k as typeof pairId)}
                className={`px-2 py-1 rounded-lg cursor-pointer ${
                  pairId === k ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
                }`}
              >
                {v.title}
              </button>
            ))}
          </div>
          <div className={`p-3 space-y-1 ${st.inset}`}>
            <div className="font-mono font-bold text-amber-400">{p.type} · {p.verdict}</div>
            <p className="opacity-85 leading-relaxed">{p.note}</p>
          </div>
        </div>

        <div className={`lg:col-span-6 order-2 p-3 space-y-1.5 ${st.inset} max-h-48 overflow-y-auto`}>
          <div className="font-mono font-bold text-cyan-400">Verified σ &amp; π Counts (Exam Quick-Check)</div>
          {LOCALIZED_SIGMA_PI_DB.map((row) => (
            <div key={row.id} className="flex items-center justify-between border-b border-white/10 pb-1 last:border-0 font-mono">
              <span className="font-bold">{row.formula} ({row.name})</span>
              <span className="text-emerald-400">{row.sigmaCount}σ + {row.piCount}π</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. HYBRIDISATION % s-CHARACTER & COULSON ANGLE STUDIO
// ============================================================================
export const HybridisationSCharacterLab: React.FC = () => {
  const st = useCh4LabStyles();
  const [hyb, setHyb] = useState<HybridType>('sp2');
  const [angle, setAngle] = useState(104.5);
  const [hcKey, setHcKey] = useState<'ethane' | 'ethene' | 'ethyne'>('ethene');

  const comp = useMemo(() => getHybridComposition(hyb), [hyb]);
  const coulson = useMemo(() => computeCoulsonSFraction(angle), [angle]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 08 · Hybrid Orbitals &amp; Coulson’s Formula
          </span>
          <h4 className="text-base font-bold font-heading">% s-Character &amp; Hydrocarbon Geometry Studio</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          {(['sp', 'sp2', 'sp3', 'sp3d', 'sp3d2'] as HybridType[]).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHyb(h)}
              className={`px-2 py-1 rounded-lg cursor-pointer ${
                hyb === h ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
              }`}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs">
        <div className="lg:col-span-6 order-1 space-y-2">
          <div className="flex gap-1.5 font-mono">
            {(['ethane', 'ethene', 'ethyne'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setHcKey(k)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  hcKey === k ? 'bg-amber-500 text-black font-bold' : st.btnNeutral
                }`}
              >
                {HYDROCARBON_3D_STRUCTURES[k].formula} ({HYDROCARBON_3D_STRUCTURES[k].hybridisationLabel})
              </button>
            ))}
          </div>
          <div className="rounded-xl overflow-hidden bg-[#060916] border border-white/10">
            <Molecule3DViewport structure={HYDROCARBON_3D_STRUCTURES[hcKey]} heightClass="h-[220px]" />
          </div>
        </div>

        <div className="lg:col-span-6 order-2 space-y-2.5 font-mono">
          <div className={`p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-bold text-amber-400">{comp.label} · {comp.geometry} ({comp.idealAngle})</div>
            <div>s: <strong>{comp.sPercent.toFixed(1)}%</strong> · p: <strong>{comp.pPercent.toFixed(1)}%</strong> · d: <strong>{comp.dPercent.toFixed(1)}%</strong></div>
            <p className="font-sans opacity-80">{comp.modernNote}</p>
          </div>
          <div className={`p-3 space-y-1.5 ${st.inset}`}>
            <div className="font-bold text-emerald-400">Coulson Non-Equivalent s-Character Estimator</div>
            <BlockMath math={`\\cos(${angle}^\\circ) = \\frac{-s}{1-s} \\implies s = ${coulson.valid ? coulson.sPercent : '—'}\\% \\;(\\text{sp}^{${coulson.valid ? coulson.hybridIndexN : '?'}})`} bare />
            <input type="range" min={92} max={180} step={0.5} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-emerald-400" />
            <div className="text-[11px] opacity-80">Example: H₂O (104.5°) gives sp³·⁹ (~20% s in O–H bonds, leaving more s-character in lone pairs!).</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 9. SOLID-STATE SELF-IONIZATION HYBRIDIZATION SWITCHER
// ============================================================================
export const SelfIonizationHybridChecker: React.FC = () => {
  const st = useCh4LabStyles();
  const [caseId, setCaseId] = useState('PCl5');
  const active = SOLID_SELF_IONIZATION_CASES.find((c) => c.id === caseId) ?? SOLID_SELF_IONIZATION_CASES[0];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-rose-400">
            Interactive Lab 09 · IAT Phase-Change Traps
          </span>
          <h4 className="text-base font-bold font-heading">Gas vs Solid-State Self-Ionization Hybrid Shift</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {SOLID_SELF_IONIZATION_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                caseId === c.id ? 'bg-rose-500 text-white font-bold border border-rose-400' : st.btnNeutral
              }`}
            >
              {c.formula}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className={`p-3 space-y-1 ${st.inset}`}>
          <div className="opacity-70 uppercase text-[10px]">Gas / Vapour Phase</div>
          <div className="text-sm font-bold text-cyan-400">{active.gasState}</div>
        </div>
        <div className={`p-3 space-y-1 ${st.inset}`}>
          <div className="opacity-70 uppercase text-[10px]">Solid / Condensed Lattice</div>
          <div className="text-sm font-bold text-amber-400">{active.condensedState}</div>
          <div className="text-emerald-400">{active.cationPart}</div>
          <div className="text-rose-400">{active.anionPart}</div>
        </div>
      </div>
      <div className="text-xs opacity-85">{active.reason}</div>
    </div>
  );
};
