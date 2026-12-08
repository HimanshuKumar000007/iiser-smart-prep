import React, { useState } from 'react';
import { Split } from 'lucide-react';
import { InlineMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import { LOCALIZED_SIGMA_PI_DB } from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09SigmaPi: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [bondMode, setBondMode] = useState<'sigma' | 'pi'>('sigma');
  const [twistDeg, setTwistDeg] = useState<number>(0);

  const overlapFraction =
    bondMode === 'sigma' ? 1.0 : Math.abs(Math.cos((twistDeg * Math.PI) / 180));

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Not all covalent overlaps are equally strong or geometrically symmetric. By the geometry of
          orbital interpenetration along the internuclear <InlineMath math={String.raw`z`} />-axis,
          covalent bonds divide sharply into <strong>sigma (σ) bonds</strong> and{' '}
          <strong>pi (π) bonds</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-cyan-300">Sigma (σ) Bond — Axial / Head-on</div>
            <ul className="list-disc list-inside space-y-1 text-white/80">
              <li>
                Formed by head-on (<InlineMath math={String.raw`s\text{–}s, s\text{–}p_z, p_z\text{–}p_z`} />{' '}
                or hybrid–hybrid) overlap along the internuclear axis.
              </li>
              <li>Cylindrically symmetric around the bond axis: zero nodes along the axis.</li>
              <li>
                <strong>Larger overlap extent</strong> → stronger bond; allows nearly free rotation
                when acting alone.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 space-y-2">
            <div className="font-bold text-amber-300">Pi (π) Bond — Lateral / Sideways</div>
            <ul className="list-disc list-inside space-y-1 text-white/80">
              <li>
                Formed by parallel sideways (<InlineMath math={String.raw`p_x\text{–}p_x`} /> or{' '}
                <InlineMath math={String.raw`p_y\text{–}p_y`} />) overlap perpendicular to the axis.
              </li>
              <li>Two electron-density clouds above &amp; below a nodal plane containing the nuclei.</li>
              <li>
                <strong>Smaller overlap extent</strong> → weaker than <InlineMath math={String.raw`\sigma`} />{' '}
                and locks rotation (twisting by 90° breaks <InlineMath math={String.raw`\pi`} /> overlap!).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Lab 9 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
              <Split className="w-3.5 h-3.5" />
              Interactive Laboratory 09
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              Sigma vs Pi Bond Rotation & Overlap Visualizer
            </h3>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setBondMode('sigma')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                bondMode === 'sigma'
                  ? 'bg-cyan-500 text-black border-cyan-400'
                  : 'bg-white/5 text-white/75 border-white/10'
              }`}
            >
              σ Bond (Axial)
            </button>
            <button
              type="button"
              onClick={() => setBondMode('pi')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                bondMode === 'pi'
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/75 border-white/10'
              }`}
            >
              π Bond (Sideways)
            </button>
          </div>
        </div>

        <div className="bg-[#060916] rounded-2xl border border-white/10 p-4 space-y-4">
          <svg viewBox="0 0 360 150" className="w-full max-w-lg mx-auto">
            <line x1="20" y1="75" x2="340" y2="75" stroke="#475569" strokeDasharray="4 4" />
            {bondMode === 'sigma' ? (
              <g>
                <ellipse cx="148" cy="75" rx="46" ry="24" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
                <ellipse cx="212" cy="75" rx="46" ry="24" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
                <circle cx="128" cy="75" r="5" fill="#e2e8f0" />
                <circle cx="232" cy="75" r="5" fill="#e2e8f0" />
                <text x="180" y="25" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">
                  Axial rotation by {twistDeg}° preserves 100% cylindrical overlap!
                </text>
              </g>
            ) : (
              <g>
                {/* Left p orbital */}
                <ellipse cx="130" cy="44" rx="22" ry="28" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="2" />
                <ellipse cx="130" cy="106" rx="22" ry="28" fill="#f43f5e" fillOpacity="0.28" stroke="#f43f5e" strokeWidth="2" />
                {/* Right p orbital foreshortened by cos(twistDeg) */}
                <ellipse
                  cx="230"
                  cy={75 - 31 * Math.cos((twistDeg * Math.PI) / 180)}
                  rx="22"
                  ry={Math.max(4, 28 * Math.abs(Math.cos((twistDeg * Math.PI) / 180)))}
                  fill="#38bdf8"
                  fillOpacity={0.1 + 0.25 * overlapFraction}
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <ellipse
                  cx="230"
                  cy={75 + 31 * Math.cos((twistDeg * Math.PI) / 180)}
                  rx="22"
                  ry={Math.max(4, 28 * Math.abs(Math.cos((twistDeg * Math.PI) / 180)))}
                  fill="#f43f5e"
                  fillOpacity={0.1 + 0.25 * overlapFraction}
                  stroke="#f43f5e"
                  strokeWidth="2"
                />
                <circle cx="130" cy="75" r="5" fill="#e2e8f0" />
                <circle cx="230" cy="75" r="5" fill="#e2e8f0" />
                <text x="180" y="20" textAnchor="middle" fill={overlapFraction < 0.15 ? '#fda4af' : '#fbbf24'} fontSize="11" fontFamily="monospace">
                  π Overlap Factor |cos({twistDeg}°)| = {(overlapFraction * 100).toFixed(0)}%
                </text>
              </g>
            )}
          </svg>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-white/75">Dihedral Twist Angle around Bond Axis:</span>
              <span className="font-mono font-bold text-amber-300">
                {twistDeg}° → Relative Overlap {(overlapFraction * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={90}
              step={5}
              value={twistDeg}
              onChange={(e) => setTwistDeg(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>
        </div>

        {/* Localized Sigma/Pi Benchmark Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-xs text-left">
            <thead className="bg-white/[0.04] text-slate-400 font-mono">
              <tr>
                <th className="py-2 px-3">Molecule</th>
                <th className="py-2 px-3">σ Bonds</th>
                <th className="py-2 px-3">π Bonds</th>
                <th className="py-2 px-3">Bonding Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {LOCALIZED_SIGMA_PI_DB.map((row) => (
                <tr key={row.id} className="hover:bg-white/[0.02]">
                  <td className="py-1.5 px-3 font-mono font-bold text-white">{row.formula} ({row.name})</td>
                  <td className="py-1.5 px-3 font-mono text-cyan-300 font-bold">{row.sigmaCount}</td>
                  <td className="py-1.5 px-3 font-mono text-amber-300 font-bold">{row.piCount}</td>
                  <td className="py-1.5 px-3 text-white/75">{row.hybridSummary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-[#080E22] p-5 text-sm space-y-2">
        <div className="font-bold text-white">Rule of Thumb for Counting σ and π Bonds</div>
        <p>
          Every single localized link between two atoms contains exactly <strong>1 σ bond</strong>.
          Every additional link on top of it is a <strong>π bond</strong>: single = <InlineMath math={String.raw`1\sigma`} />,
          double = <InlineMath math={String.raw`1\sigma + 1\pi`} />, triple = <InlineMath math={String.raw`1\sigma + 2\pi`} />.
          Thus bond energy follows <InlineMath math={String.raw`p\text{–}p(\sigma) > s\text{–}p(\sigma) > s\text{–}s(\sigma) > p\text{–}p(\pi)`} />{' '}
          within the same valence shell!
        </p>
      </section>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Sigma bonds maximize overlap along the internuclear axis and preserve cylindrical rotation, while sideways pi bonds leave a nuclear nodal plane and lock molecular planarity unless broken by a ~260 kJ/mol barrier."
      />
    </article>
  );
};
