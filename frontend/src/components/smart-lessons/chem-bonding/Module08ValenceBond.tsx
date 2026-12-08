import React, { useMemo, useState } from 'react';
import { Activity, AlertCircle } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { Orbital3DViewport } from '../chem-atom-structure/Orbital3DViewport';
import { OrbitalId } from '../chem-atom-structure/orbitalMathEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

type OverlapCaseId = 'pos_ss' | 'pos_spz' | 'pos_pzpz' | 'pos_pxpx' | 'neg_pzpz' | 'zero_spx' | 'zero_pxpy';

interface OverlapCase {
  id: OverlapCaseId;
  label: string;
  orbitals: string;
  sign: 'Positive (Bonding)' | 'Negative (Antibonding)' | 'Zero (Non-bonding)';
  bondType: string;
  explanation: string;
  previewOrbital: OrbitalId;
}

const OVERLAP_CASES: OverlapCase[] = [
  {
    id: 'pos_ss',
    label: '+s + +s (Head-on)',
    orbitals: '1s + 1s along z',
    sign: 'Positive (Bonding)',
    bondType: 'σ bond',
    explanation: 'Same-phase (+) spherical 1s orbitals overlap constructively along the internuclear axis, building electron density between the two nuclei.',
    previewOrbital: '1s',
  },
  {
    id: 'pos_spz',
    label: '+s + +pz (Head-on)',
    orbitals: '1s + 2pz along z',
    sign: 'Positive (Bonding)',
    bondType: 'σ bond (e.g. HF / HCl)',
    explanation: 'The (+) spherical 1s lobe overlaps the (+) lobe of 2pz constructively along the internuclear z-axis.',
    previewOrbital: '2pz',
  },
  {
    id: 'pos_pzpz',
    label: 'pz + pz (In-phase axial)',
    orbitals: '2pz + 2pz along z',
    sign: 'Positive (Bonding)',
    bondType: 'σ bond (maximum directional overlap)',
    explanation: 'Coaxial overlap puts huge electron density directly along the z-axis connecting nuclei.',
    previewOrbital: '2pz',
  },
  {
    id: 'pos_pxpx',
    label: 'px + px (In-phase lateral)',
    orbitals: '2px + 2px perpendicular to z',
    sign: 'Positive (Bonding)',
    bondType: 'π bond',
    explanation: 'Upper (+) lobes and lower (-) lobes match sign constructively above and below the internuclear nodal plane.',
    previewOrbital: '2px',
  },
  {
    id: 'neg_pzpz',
    label: 'pz + pz (Out-of-phase)',
    orbitals: '+ lobe meets - lobe',
    sign: 'Negative (Antibonding)',
    bondType: 'Net repulsion (node between nuclei)',
    explanation: 'Opposite wavefunction phases interfere destructively, carving a nodal plane between the nuclei -> raises energy.',
    previewOrbital: '2pz',
  },
  {
    id: 'zero_spx',
    label: 's + px (Symmetry mismatch)',
    orbitals: '1s + 2px along z',
    sign: 'Zero (Non-bonding)',
    bondType: 'No net bond',
    explanation: 'Equal (+) and (-) overlap regions on opposite sides of the nodal plane cancel identically to zero net overlap integral S = 0.',
    previewOrbital: '2px',
  },
  {
    id: 'zero_pxpy',
    label: 'px + py (Orthogonal)',
    orbitals: '2px + 2py along z',
    sign: 'Zero (Non-bonding)',
    bondType: 'No net bond',
    explanation: 'Mutually perpendicular p orbitals give equal positive and negative cross-overlap quadrants -> S = 0.',
    previewOrbital: '2py',
  },
];

function OverlapSchematicSVG({ caseId }: { caseId: OverlapCaseId }) {
  return (
    <svg viewBox="0 0 340 160" className="w-full max-w-md mx-auto">
      <line x1="20" y1="80" x2="320" y2="80" stroke="#475569" strokeDasharray="4 4" strokeWidth="1" />
      <text x="304" y="72" fill="#64748b" fontSize="10" fontFamily="monospace">z-axis</text>

      {caseId === 'pos_ss' && (
        <g>
          <circle cx="135" cy="80" r="46" fill="#38bdf8" fillOpacity="0.26" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="205" cy="80" r="46" fill="#38bdf8" fillOpacity="0.26" stroke="#38bdf8" strokeWidth="2" />
          <text x="120" y="84" fill="#bae6fd" fontSize="14" fontWeight="700">+</text>
          <text x="212" y="84" fill="#bae6fd" fontSize="14" fontWeight="700">+</text>
        </g>
      )}

      {caseId === 'pos_spz' && (
        <g>
          <circle cx="118" cy="80" r="42" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="176" cy="80" rx="34" ry="22" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="248" cy="80" rx="34" ry="22" fill="#f43f5e" fillOpacity="0.25" stroke="#f43f5e" strokeWidth="2" />
          <text x="108" y="84" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="180" y="84" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="252" y="84" fill="#fda4af" fontSize="14" fontWeight="700">−</text>
        </g>
      )}

      {caseId === 'pos_pzpz' && (
        <g>
          <ellipse cx="92" cy="80" rx="32" ry="20" fill="#f43f5e" fillOpacity="0.24" stroke="#f43f5e" strokeWidth="1.8" />
          <ellipse cx="152" cy="80" rx="32" ry="20" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="188" cy="80" rx="32" ry="20" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="248" cy="80" rx="32" ry="20" fill="#f43f5e" fillOpacity="0.24" stroke="#f43f5e" strokeWidth="1.8" />
          <text x="88" y="84" fill="#fda4af" fontSize="13" fontWeight="700">−</text>
          <text x="150" y="84" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="186" y="84" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="245" y="84" fill="#fda4af" fontSize="13" fontWeight="700">−</text>
        </g>
      )}

      {caseId === 'neg_pzpz' && (
        <g>
          <ellipse cx="92" cy="80" rx="32" ry="20" fill="#f43f5e" fillOpacity="0.24" stroke="#f43f5e" strokeWidth="1.8" />
          <ellipse cx="152" cy="80" rx="32" ry="20" fill="#38bdf8" fillOpacity="0.26" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="188" cy="80" rx="32" ry="20" fill="#f43f5e" fillOpacity="0.26" stroke="#f43f5e" strokeWidth="2" />
          <ellipse cx="248" cy="80" rx="32" ry="20" fill="#38bdf8" fillOpacity="0.24" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="170" y1="30" x2="170" y2="130" stroke="#fbbf24" strokeDasharray="3 3" strokeWidth="1.5" />
          <text x="150" y="84" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="186" y="84" fill="#fda4af" fontSize="13" fontWeight="700">−</text>
          <text x="170" y="24" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace">nodal cancel</text>
        </g>
      )}

      {caseId === 'pos_pxpx' && (
        <g>
          <ellipse cx="132" cy="48" rx="22" ry="30" fill="#38bdf8" fillOpacity="0.26" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="132" cy="112" rx="22" ry="30" fill="#f43f5e" fillOpacity="0.26" stroke="#f43f5e" strokeWidth="2" />
          <ellipse cx="208" cy="48" rx="22" ry="30" fill="#38bdf8" fillOpacity="0.26" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="208" cy="112" rx="22" ry="30" fill="#f43f5e" fillOpacity="0.26" stroke="#f43f5e" strokeWidth="2" />
          <path d="M 148 48 Q 170 42 192 48" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" fill="none" />
          <path d="M 148 112 Q 170 118 192 112" stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 3" fill="none" />
          <text x="128" y="52" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="204" y="52" fill="#bae6fd" fontSize="13" fontWeight="700">+</text>
          <text x="128" y="116" fill="#fda4af" fontSize="13" fontWeight="700">−</text>
          <text x="204" y="116" fill="#fda4af" fontSize="13" fontWeight="700">−</text>
        </g>
      )}

      {(caseId === 'zero_spx' || caseId === 'zero_pxpy') && (
        <g>
          <circle cx="138" cy="80" r="42" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="192" cy="48" rx="20" ry="30" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="192" cy="112" rx="20" ry="30" fill="#f43f5e" fillOpacity="0.25" stroke="#f43f5e" strokeWidth="2" />
          <text x="192" y="24" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace">
            {caseId === 'zero_spx' ? 'S(+) + S(-) = 0' : 'Orthogonal axes -> S = 0'}
          </text>
        </g>
      )}
    </svg>
  );
}

export const Module08ValenceBond: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [caseId, setCaseId] = useState<OverlapCaseId>('pos_spz');
  const [show3D, setShow3D] = useState<boolean>(false);

  const activeCase = useMemo(
    () => OVERLAP_CASES.find((c) => c.id === caseId) ?? OVERLAP_CASES[0],
    [caseId]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Neither Lewis diagrams nor VSEPR explains <em>why</em> covalent bonds form or why{' '}
          <InlineMath math={String.raw`\text{H}_2`} /> releases{' '}
          <InlineMath math={String.raw`435.8\text{ kJ mol}^{-1}`} />. In 1927, Heitler and London
          introduced quantum-mechanical <strong>Valence Bond Theory (VBT)</strong> (later expanded
          by Linus Pauling): a covalent bond forms when two half-filled valence atomic orbitals with
          opposite electron spins interpenetrate (overlap) so electron wavefunctions interfere
          constructively between the nuclei.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">Singlet Pairing (Antiparallel Spins ↑↓)</div>
            <p>
              Opposite spins allow electron density to accumulate in the internuclear zone,
              simultaneously attracted by both protons. Energy drops to a minimum at{' '}
              <InlineMath math={String.raw`r_0 = 74\text{ pm}`} /> (<InlineMath math={String.raw`\Delta H = -435.8\text{ kJ mol}^{-1}`} />).
            </p>
          </div>
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-4 space-y-1.5">
            <div className="font-bold text-rose-300">Triplet Repulsion (Parallel Spins ↑↑)</div>
            <p>
              Pauli’s exclusion principle forces parallel-spin electrons out of the region between
              nuclei (a nodal plane forms), leaving nuclei unshielded—the potential curve stays
              purely repulsive at every distance!
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-4 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-300">Phase Sign ≠ Electrical Charge:</strong> The{' '}
            <InlineMath math={String.raw`+`} /> and <InlineMath math={String.raw`-`} /> signs drawn
            inside orbital lobes represent the mathematical sign (phase) of the wavefunction{' '}
            <InlineMath math={String.raw`\psi`} />, never positive or negative electric charge!
            Constructive bonding overlap happens whenever overlapping lobes carry the{' '}
            <strong>same phase</strong> (<InlineMath math={String.raw`(+)/(+)`} /> or{' '}
            <InlineMath math={String.raw`(-)/(-)`} />).
          </div>
        </div>
      </section>

      {/* Interactive Lab 8 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              Interactive Laboratory 08
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Quantum Orbital Overlap Explorer
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShow3D((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
              show3D
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/75'
            }`}
          >
            {show3D ? 'Showing 3D Atomic Orbital (Ch 2)' : 'Inspect 3D Atomic Orbital'}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {OVERLAP_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border cursor-pointer ${
                caseId === c.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#060916] rounded-2xl border border-white/10 p-4">
          <div className="lg:col-span-6">
            {show3D ? (
              <Orbital3DViewport
                orbitalId={activeCase.previewOrbital}
                showPhase={true}
                showIsosurface={true}
                showProbabilityCloud={false}
                heightClass="h-[250px]"
              />
            ) : (
              <OverlapSchematicSVG caseId={activeCase.id} />
            )}
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Orbital Pair:</span>
                <span className="font-mono font-bold text-white">{activeCase.orbitals}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Overlap Integral Sign:</span>
                <span
                  className={`font-bold ${
                    activeCase.sign.startsWith('Positive')
                      ? 'text-emerald-300'
                      : activeCase.sign.startsWith('Negative')
                        ? 'text-rose-300'
                        : 'text-amber-300'
                  }`}
                >
                  {activeCase.sign}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Resulting Bond:</span>
                <span className="font-semibold text-cyan-300">{activeCase.bondType}</span>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">{activeCase.explanation}</p>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Valence Bond Theory attributes covalent stabilization to constructive in-phase overlap of half-filled antiparallel-spin orbitals; out-of-phase or orthogonal orbital alignments produce destructive or zero net overlap."
      />
    </article>
  );
};
