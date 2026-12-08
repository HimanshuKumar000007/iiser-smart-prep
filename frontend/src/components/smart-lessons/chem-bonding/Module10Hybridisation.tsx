import React, { useMemo, useState } from 'react';
import { Shapes } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  HybridType,
  VSEPR_3D_STRUCTURES,
  getHybridComposition,
} from './bondingEngine';
import { Molecule3DViewport } from './Molecule3DViewport';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

const HYBRID_MOLECULE_MAP: Record<'sp' | 'sp2' | 'sp3', string[]> = {
  sp: ['CO2'],
  sp2: ['BF3', 'SO2'],
  sp3: ['CH4', 'NH3', 'H2O'],
};

function HybridLobeDiagramSVG({ type }: { type: 'sp' | 'sp2' | 'sp3' }) {
  return (
    <svg viewBox="0 0 280 180" className="w-full max-w-xs mx-auto">
      <circle cx="140" cy="95" r="5" fill="#e2e8f0" />
      {type === 'sp' && (
        <g>
          <ellipse cx="90" cy="95" rx="45" ry="20" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="190" cy="95" rx="45" ry="20" fill="#fbbf24" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="2" />
          <text x="140" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
            2 collinear sp lobes (180°) + 2 unhybridized p
          </text>
        </g>
      )}
      {type === 'sp2' && (
        <g>
          {[0, 120, 240].map((deg, idx) => (
            <g key={deg} transform={`translate(140, 95) rotate(${deg - 90})`}>
              <ellipse cx="42" cy="0" rx="38" ry="16" fill={idx === 0 ? '#38bdf8' : '#fbbf24'} fillOpacity="0.26" stroke={idx === 0 ? '#38bdf8' : '#fbbf24'} strokeWidth="1.8" />
            </g>
          ))}
          <text x="140" y="22" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
            3 coplanar sp² lobes (120°) + 1 perpendicular p
          </text>
        </g>
      )}
      {type === 'sp3' && (
        <g>
          <g transform="translate(140, 95) rotate(-90)">
            <ellipse cx="40" cy="0" rx="36" ry="15" fill="#38bdf8" fillOpacity="0.26" stroke="#38bdf8" strokeWidth="1.8" />
          </g>
          <g transform="translate(140, 95) rotate(19.5)">
            <ellipse cx="40" cy="0" rx="36" ry="15" fill="#fbbf24" fillOpacity="0.26" stroke="#fbbf24" strokeWidth="1.8" />
          </g>
          <g transform="translate(140, 95) rotate(145)">
            <ellipse cx="38" cy="0" rx="34" ry="14" fill="#34d399" fillOpacity="0.24" stroke="#34d399" strokeWidth="1.8" />
          </g>
          <g transform="translate(140, 95) rotate(168)">
            <ellipse cx="30" cy="0" rx="26" ry="12" fill="#a78bfa" fillOpacity="0.2" stroke="#a78bfa" strokeDasharray="3 2" strokeWidth="1.5" />
          </g>
          <text x="140" y="22" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
            4 tetrahedral sp³ lobes (109.5°)
          </text>
        </g>
      )}
    </svg>
  );
}

export const Module10Hybridisation: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [hybridType, setHybridType] = useState<'sp' | 'sp2' | 'sp3'>('sp3');
  const [exampleId, setExampleId] = useState<string>('CH4');

  const comp = useMemo(() => getHybridComposition(hybridType as HybridType), [hybridType]);
  const validExamples = useMemo(
    () =>
      VSEPR_3D_STRUCTURES.filter((s) => HYBRID_MOLECULE_MAP[hybridType].includes(s.id)),
    [hybridType]
  );
  const activeStruct = useMemo(
    () => validExamples.find((s) => s.id === exampleId) ?? validExamples[0],
    [validExamples, exampleId]
  );

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Pure ground-state carbon (<InlineMath math={String.raw`2s^2 2p_x^1 2p_y^1`} />) only has
          two unpaired electrons—and even if excited to <InlineMath math={String.raw`2s^1 2p^3`} />,
          the orthogonal <InlineMath math={String.raw`p`} /> orbitals would sit at{' '}
          <InlineMath math={String.raw`90^\circ`} /> while the spherical{' '}
          <InlineMath math={String.raw`2s`} /> orbital has no directional focus. In 1931, Linus
          Pauling proposed <strong>hybridisation</strong>: atomic orbitals on the{' '}
          <strong>same atom</strong> with comparable energies mathematically combine (linearly
          mix) to create an equal number of equivalent, strongly directional{' '}
          <strong>hybrid orbitals</strong>.
        </p>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 text-sm space-y-2">
          <div className="font-bold text-cyan-300">Crucial Conceptual Rule: Hybridisation Is Concerted</div>
          <p>
            Electron promotion (<InlineMath math={String.raw`2s\to 2p`} />) and orbital mixing are{' '}
            <strong>not</strong> an isolated process that happens to a naked atom in vacuum before
            bonding! The energy needed to mix orbitals is paid for <em>simultaneously</em> by the
            stronger directional <InlineMath math={String.raw`\sigma`} /> overlap they form with
            incoming ligands. Also notice: orbitals—not electrons—undergo hybridisation, so even
            filled lone pairs (as in <InlineMath math={String.raw`\text{NH}_3`} /> or{' '}
            <InlineMath math={String.raw`\text{H}_2\text{O}`} />) or empty orbitals (as in{' '}
            <InlineMath math={String.raw`\text{BF}_3`} />) participate in the hybrid set.
          </p>
        </div>

        <BlockMath
          math={String.raw`\%\,s\text{ character} = \frac{1}{1 + n} \times 100\% \quad \text{for } sp^n \quad (sp: 50\%,\ sp^2: 33.3\%,\ sp^3: 25\%)`}
        />
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Shapes className="w-3.5 h-3.5" />
              Interactive Laboratory 10
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Hybrid Orbital Shape & % s-Character Studio
            </h3>
          </div>
          <div className="flex gap-1.5">
            {(['sp', 'sp2', 'sp3'] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => {
                  setHybridType(h);
                  setExampleId(HYBRID_MOLECULE_MAP[h][0]);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  hybridType === h
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {h === 'sp' ? 'sp' : h === 'sp2' ? 'sp²' : 'sp³'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-3 bg-[#060916] rounded-2xl border border-white/10 p-4">
            <HybridLobeDiagramSVG type={hybridType} />
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-semibold">s-character</span>
                  <span className="font-mono text-white">{comp.sPercent.toFixed(1)}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-cyan-400" style={{ width: `${comp.sPercent}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-amber-300 font-semibold">p-character</span>
                  <span className="font-mono text-white">{comp.pPercent.toFixed(1)}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-amber-400" style={{ width: `${comp.pPercent}%` }} />
                </div>
              </div>
              <p className="text-white/75 pt-1">{comp.modernNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-white/60 mr-1">3D Example:</span>
              {validExamples.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setExampleId(ex.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                    activeStruct.id === ex.id
                      ? 'bg-cyan-500 text-black border-cyan-400 font-bold'
                      : 'bg-white/5 text-white/80 border-white/10'
                  }`}
                >
                  {ex.formula} ({ex.molecularShape})
                </button>
              ))}
            </div>
            <Molecule3DViewport
              structure={activeStruct}
              initialShowLonePairs={true}
              heightClass="h-[290px]"
            />
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Mixing one s orbital with n p orbitals yields (1 + n) directional spⁿ hybrids whose s-character (50% → 33.3% → 25%) governs bond angle (180° → 120° → 109.5°), orbital compactness, and effective electronegativity."
      />
    </article>
  );
};
