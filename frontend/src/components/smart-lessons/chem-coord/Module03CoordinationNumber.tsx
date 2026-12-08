import React, { useMemo, useState } from 'react';
import { Box } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ModuleFooter } from './ModuleFooter';
import { Coordination3DViewport, CoordSiteVisual, ChelateBridgeVisual } from './Coordination3DViewport';
import {
  LIGAND_BY_ID,
  OCTAHEDRAL_SITES,
  SQUARE_PLANAR_SITES,
  TETRAHEDRAL_SITES,
  analyzeCoordinationEntity,
} from './coordinationEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const BUILDER_METALS = ['Co', 'Fe', 'Ni', 'Cr', 'Pt', 'Cu', 'Ag'];
const BUILDER_LIGANDS = ['NH3', 'Cl', 'CN', 'H2O', 'CO', 'en', 'C2O4'];

export const Module03CoordinationNumber: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [metal, setMetal] = useState<string>('Co');
  const [oxState, setOxState] = useState<number>(3);
  const [ligandId, setLigandId] = useState<string>('en');
  const [count, setCount] = useState<number>(3);
  const [geomCN4, setGeomCN4] = useState<'tetrahedral' | 'square-planar'>('tetrahedral');

  const ligDef = LIGAND_BY_ID[ligandId] ?? LIGAND_BY_ID['en'];
  const maxCount = ligDef.defaultDenticity === 2 ? 3 : 6;
  const safeCount = Math.min(count, maxCount);

  const analysis = useMemo(
    () =>
      analyzeCoordinationEntity({
        metalSymbol: metal,
        ligands: [{ ligandId, count: safeCount }],
        knownOxidationState: oxState,
      }),
    [metal, ligandId, safeCount, oxState]
  );

  // Build 3D visual positions cleanly for CN = 2, 3, 4, 5, 6
  const { sites3D, chelates3D, polyName } = useMemo(() => {
    const cn = analysis.coordinationNumber;
    const sArr: CoordSiteVisual[] = [];
    const cArr: ChelateBridgeVisual[] = [];
    let pName = 'Custom Count';

    const col = ligDef.charge < 0 ? '#34d399' : '#38bdf8';
    const shortLbl = ligDef.id === 'C2O4' ? 'O' : ligDef.id === 'en' ? 'N' : ligDef.donorAtoms[0];

    let coords = OCTAHEDRAL_SITES;
    if (cn === 2) {
      coords = [{ x: -1, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }];
      pName = 'Linear (180°)';
    } else if (cn === 3) {
      coords = [
        { x: 0, y: 1, z: 0 },
        { x: Math.sqrt(3) / 2, y: -0.5, z: 0 },
        { x: -Math.sqrt(3) / 2, y: -0.5, z: 0 },
      ];
      pName = 'Trigonal Planar (120°)';
    } else if (cn === 4) {
      coords = geomCN4 === 'square-planar' ? SQUARE_PLANAR_SITES : TETRAHEDRAL_SITES;
      pName = geomCN4 === 'square-planar' ? 'Square Planar (90°)' : 'Tetrahedral (109.5°)';
    } else if (cn === 5) {
      coords = [
        { x: 0, y: 1.1, z: 0 },
        { x: 0, y: -1.1, z: 0 },
        { x: 1, y: 0, z: 0 },
        { x: -0.5, y: 0, z: Math.sqrt(3) / 2 },
        { x: -0.5, y: 0, z: -Math.sqrt(3) / 2 },
      ];
      pName = 'Trigonal Bipyramidal (90°/120°)';
    } else if (cn === 6) {
      coords = OCTAHEDRAL_SITES;
      pName = 'Octahedral (90°/180°)';
    }

    for (let i = 0; i < Math.min(cn, coords.length); i++) {
      sArr.push({
        label: shortLbl,
        color: col,
        pos: { x: coords[i].x * 1.25, y: coords[i].y * 1.25, z: coords[i].z * 1.25 },
      });
    }

    if (ligDef.defaultDenticity === 2 && cn <= 6) {
      const pairs: [number, number][] = [[0, 2], [1, 4], [3, 5]];
      for (let i = 0; i < Math.min(safeCount, pairs.length); i++) {
        if (pairs[i][0] < sArr.length && pairs[i][1] < sArr.length) {
          cArr.push({ fromSite: pairs[i][0], toSite: pairs[i][1], color: '#fbbf24' });
        }
      }
    }

    return { sites3D: sArr, chelates3D: cArr, polyName: pName };
  }, [analysis.coordinationNumber, ligDef, safeCount, geomCN4]);

  const entityFormula = `[${metal}(${ligandId})${safeCount > 1 ? safeCount : ''}]${
    analysis.entityCharge === 0
      ? ''
      : `${Math.abs(analysis.entityCharge) > 1 ? Math.abs(analysis.entityCharge) : ''}${analysis.entityCharge > 0 ? '+' : '−'}`
  }`;

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Square brackets <InlineMath math={String.raw`[\cdots]`} /> mark the{' '}
          <strong>coordination sphere</strong>: the central metal plus its directly bonded ligands.
          Ions outside the brackets are <strong>counterions</strong> balancing overall electrical
          neutrality. Two fundamental counting laws govern every mononuclear complex:
        </p>

        <BlockMath
          math={String.raw`\text{CN} = \sum_i n_i d_i, \qquad Q = x + \sum_i n_i q_i \implies x = Q - \sum_i n_i q_i`}
        />

        <p className="text-sm text-white/85">
          Notice why <strong>coordination number (CN) ≠ number of ligand molecules</strong>: both{' '}
          <InlineMath math={String.raw`[\text{Co(NH}_3)_6]^{3+}`} /> (6 monodentate ligands) and{' '}
          <InlineMath math={String.raw`[\text{Co(en)}_3]^{3+}`} /> (3 bidentate ligands) have{' '}
          <InlineMath math={String.raw`\text{CN} = 6`} />! And for transition metals, formal{' '}
          <InlineMath math={String.raw`d`} />-electron count is tracked via{' '}
          <InlineMath math={String.raw`d^n:\ n = (\text{Group Number}) - x`} />.
        </p>
      </section>

      {/* Interactive Lab 03 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Box className="w-3.5 h-3.5" />
            Interactive Laboratory 03 · Signature Feature
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Three-Dimensional Coordination Complex &amp; Denticity Builder
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-white/60 block mb-1">Central Metal:</span>
            <div className="flex flex-wrap gap-1">
              {BUILDER_METALS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetal(m)}
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                    metal === m ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-white/80 border-white/10'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-white/60 block mb-1">Ligand (Denticity = {ligDef.defaultDenticity}):</span>
            <div className="flex flex-wrap gap-1">
              {BUILDER_LIGANDS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLigandId(l)}
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                    ligandId === l ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-white/80 border-white/10'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="text-white/60 block mb-1">Metal Ox State: +{oxState}</span>
              <input type="range" min={0} max={4} value={oxState} onChange={(e) => setOxState(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <span className="text-white/60 block mb-1">Ligand Count (n): {safeCount}</span>
              <input type="range" min={1} max={maxCount} value={safeCount} onChange={(e) => setCount(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          </div>
        </div>

        {analysis.coordinationNumber === 4 && (
          <div className="flex gap-2 text-xs">
            <span className="text-white/60">CN = 4 Geometry Option:</span>
            {(['tetrahedral', 'square-planar'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGeomCN4(g)}
                className={`px-2.5 py-0.5 rounded-lg border cursor-pointer ${
                  geomCN4 === g ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold' : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6">
            <Coordination3DViewport
              title={`${entityFormula} · ${polyName}`}
              metalSymbol={metal}
              sites={sites3D}
              chelates={chelates3D}
              showOctahedralFaces={analysis.coordinationNumber === 6}
              heightClass="h-[285px]"
            />
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-2.5 text-xs font-mono">
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3 col-span-2">
              <div className="text-slate-400">Constructed Entity (Model)</div>
              <div className="text-xl font-bold text-white mt-0.5">{entityFormula}</div>
            </div>
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Coordination No. (CN)</div>
              <div className="text-lg font-bold text-cyan-300">
                {safeCount} × {ligDef.defaultDenticity} = {analysis.coordinationNumber}
              </div>
            </div>
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Complex Charge (Q)</div>
              <div className="text-lg font-bold text-amber-300">
                {analysis.entityCharge > 0 ? `+${analysis.entityCharge}` : analysis.entityCharge}
              </div>
            </div>
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Formal d Count</div>
              <div className="text-lg font-bold text-emerald-300">
                {analysis.formalDCount !== null ? `d^${analysis.formalDCount}` : 'Outside 0..10'}
              </div>
            </div>
            <div className="rounded-xl bg-[#060916] border border-white/10 p-3">
              <div className="text-slate-400">Polyhedron</div>
              <div className="text-sm font-bold text-white">{polyName}</div>
            </div>
            <div className="col-span-2 text-[11px] font-sans text-white/55">
              This interactive builder evaluates formal donor-site counting and charge conservation; not every stoichiometrically valid combination forms an isolable stable salt.
            </div>
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 01 — Oxidation State, CN & Formal d-Count of [Fe(C₂O₄)₃]³⁻"
        principle="CN = Σ nᵢdᵢ, charge balance x = Q − Σ nᵢqᵢ, and dⁿ = Group − x"
        problem={String.raw`Determine the oxidation state of iron, coordination number, and formal $d$-electron count in tris(oxalato)ferrate(III), $[\text{Fe(C}_2\text{O}_4)_3]^{3-}$.`}
        steps={[
          {
            label: 'Step 1 · Oxidation State (x)',
            content: String.raw`Each oxalate ion $\text{C}_2\text{O}_4^{2-}$ carries charge $-2$, and overall entity charge is $-3$: $x + 3(-2) = -3 \implies x = +3$.`,
          },
          {
            label: 'Step 2 · Coordination Number (CN)',
            content: String.raw`Oxalate is bidentate ($d_i = 2$), and $3$ oxalate ligands bind iron: $\text{CN} = 3 \times 2 = 6$ (octahedral).`,
          },
          {
            label: 'Step 3 · Formal d-Electron Count',
            content: String.raw`Iron belongs to Group $8$: $n = 8 - 3 = 5 \implies \text{Fe(III)}: d^5$.`,
          },
        ]}
        answer={String.raw`$\text{Oxidation state} = +3$, $\text{CN} = 6$, and $\text{Fe(III)}: d^5$.`}
      />

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Coordination number sums actual donor attachments (CN = Σ nᵢdᵢ), while formal oxidation state follows charge conservation across ligands and counterions; each coordination number supports distinct 3D polyhedra (such as tetrahedral vs square planar at CN = 4)."
      />
    </article>
  );
};
