import React, { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { ModuleFooter } from './ModuleFooter';
import {
  DIPOLE_COMPARISON_SPECIES,
  computeTwoBondResultantDipole,
  debyeFromChargeSeparation,
  percentIonicCharacterFromDipole,
} from './bondingEngine';

interface Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DipoleMoment: React.FC<Props> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  const [mu1, setMu1] = useState<number>(1.0);
  const [mu2, setMu2] = useState<number>(1.0);
  const [angleDeg, setAngleDeg] = useState<number>(120);

  const [bondLengthPm, setBondLengthPm] = useState<number>(127.5);
  const [obsDebye, setObsDebye] = useState<number>(1.08); // HCl ~1.08 D, r=127.5 pm -> ~17.6% ionic
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>('NH3');

  const resultantD = useMemo(
    () => computeTwoBondResultantDipole(mu1, mu2, angleDeg),
    [mu1, mu2, angleDeg]
  );

  const ionicPct = useMemo(
    () => percentIonicCharacterFromDipole(obsDebye, bondLengthPm),
    [obsDebye, bondLengthPm]
  );

  const fullIonicDebye = useMemo(
    () => debyeFromChargeSeparation(1, bondLengthPm).debye,
    [bondLengthPm]
  );

  const activeSpecies =
    DIPOLE_COMPARISON_SPECIES.find((s) => s.id === selectedSpeciesId) ??
    DIPOLE_COMPARISON_SPECIES[0];

  // SVG vector diagram geometry
  const rad = (angleDeg * Math.PI) / 180;
  const scalePx = 56;
  const originX = 95;
  const originY = 125;
  const v1x = originX + mu1 * scalePx;
  const v1y = originY;
  const v2x = originX + mu2 * scalePx * Math.cos(rad);
  const v2y = originY - mu2 * scalePx * Math.sin(rad);
  const resX = v1x + (v2x - originX);
  const resY = v2y;

  return (
    <article className="space-y-8 text-[#CAD4E5] leading-relaxed">
      <section className="space-y-4">
        <p className="text-[15.5px] sm:text-base">
          Whenever two bonded atoms differ in Pauling electronegativity (Chapter 3), the shared
          electron pair shifts toward the more electronegative atom, creating partial charges{' '}
          <InlineMath math={String.raw`+\delta`} /> and <InlineMath math={String.raw`-\delta`} />.
          Even in a <strong>polar covalent molecule</strong>, however, overall molecular polarity
          depends on <strong>3D vector addition</strong>—not just whether individual bonds are
          polar!
        </p>

        <BlockMath
          math={String.raw`\vec{\mu} = q\,\vec{d}, \qquad 1\text{ D} = 3.33564 \times 10^{-30}\text{ C}\cdot\text{m}`}
        />

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 text-sm space-y-1.5">
          <div className="font-bold text-cyan-300">Chemistry Arrow Convention</div>
          <p>
            Chemistry diagrams draw dipole arrows with a crossed positive tail pointing from{' '}
            <InlineMath math={String.raw`\delta^+ \longrightarrow \delta^-`} /> (toward the more
            electronegative atom or lone pair). Regardless of arrow convention, the{' '}
            <strong>magnitude</strong> of two bond vectors <InlineMath math={String.raw`\mu_1`} />{' '}
            and <InlineMath math={String.raw`\mu_2`} /> separated by angle{' '}
            <InlineMath math={String.raw`\theta`} /> is:
          </p>
          <BlockMath math={String.raw`\mu_{\text{net}} = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta} \xrightarrow{\mu_1=\mu_2=\mu_b} 2\mu_b\cos\frac{\theta}{2}`} />
        </div>
      </section>

      {/* Interactive Lab 5 */}
      <section className="rounded-2xl border border-indigo-500/30 bg-[#080E22] p-5 sm:p-6 space-y-5 shadow-xl">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-300 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            Interactive Laboratory 05
          </div>
          <h3 className="text-lg font-bold text-white font-heading">
            Molecular Dipole Vector & Ionic Character Simulator
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#060916] rounded-2xl border border-white/10 p-4 items-center">
          <div className="lg:col-span-6 space-y-3">
            <svg viewBox="0 0 300 180" className="w-full max-w-md mx-auto">
              <defs>
                <marker id="arrCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
                </marker>
                <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
                </marker>
              </defs>
              <line x1={v1x} y1={v1y} x2={resX} y2={resY} stroke="#475569" strokeDasharray="3 3" />
              <line x1={v2x} y1={v2y} x2={resX} y2={resY} stroke="#475569" strokeDasharray="3 3" />
              <line x1={originX} y1={originY} x2={v1x} y2={v1y} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrCyan)" />
              <line x1={originX} y1={originY} x2={v2x} y2={v2y} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrCyan)" />
              {resultantD > 0.02 && (
                <line x1={originX} y1={originY} x2={resX} y2={resY} stroke="#fbbf24" strokeWidth="3.2" markerEnd="url(#arrAmber)" />
              )}
              <circle cx={originX} cy={originY} r="4.5" fill="#e2e8f0" />
              <text x="12" y="22" fill="#38bdf8" fontSize="11" fontFamily="monospace">μ₁={mu1.toFixed(1)} D, μ₂={mu2.toFixed(1)} D</text>
              <text x="12" y="38" fill="#fbbf24" fontSize="11" fontFamily="monospace">θ={angleDeg}° → μ_net={resultantD.toFixed(3)} D</text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/75">Bond 1 Dipole (μ₁)</span>
                <span className="font-mono text-cyan-300 font-bold">{mu1.toFixed(1)} D</span>
              </div>
              <input type="range" min={0} max={2.5} step={0.1} value={mu1} onChange={(e) => setMu1(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/75">Bond 2 Dipole (μ₂)</span>
                <span className="font-mono text-cyan-300 font-bold">{mu2.toFixed(1)} D</span>
              </div>
              <input type="range" min={0} max={2.5} step={0.1} value={mu2} onChange={(e) => setMu2(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/75">Inter-Bond Angle (θ)</span>
                <span className="font-mono text-amber-300 font-bold">{angleDeg}°</span>
              </div>
              <input type="range" min={0} max={180} step={5} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-amber-400" />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[60, 90, 104, 120, 180].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAngleDeg(a)}
                    className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-[11px] font-mono text-white/80 cursor-pointer"
                  >
                    {a}°
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Percentage Ionic Character Estimator */}
        <div className="rounded-2xl bg-[#060916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-bold text-white text-sm">
            % Ionic Character Estimator (<InlineMath math={String.raw`\%\,\text{Ionic} = \frac{\mu_{\text{obs}}}{\mu_{\text{ionic}}} \times 100`} />)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            <label className="space-y-1">
              <span className="text-white/70">Observed μ_obs: <strong className="text-cyan-300">{obsDebye.toFixed(2)} D</strong></span>
              <input type="range" min={0.2} max={3.0} step={0.02} value={obsDebye} onChange={(e) => setObsDebye(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="space-y-1">
              <span className="text-white/70">Bond Length r: <strong className="text-amber-300">{bondLengthPm.toFixed(1)} pm</strong></span>
              <input type="range" min={80} max={200} step={0.5} value={bondLengthPm} onChange={(e) => setBondLengthPm(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3">
              <div className="text-emerald-300">100% Ionic μ = {fullIonicDebye.toFixed(2)} D</div>
              <div className="text-lg font-bold font-mono text-white">
                {Math.min(100, ionicPct).toFixed(1)}% Ionic
              </div>
            </div>
          </div>
        </div>

        {/* Classic Molecular Polarity Contrast Table */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-white/75">
            Symmetry Cancellation & Lone-Pair Vector Showcase
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DIPOLE_COMPARISON_SPECIES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSpeciesId(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                  selectedSpeciesId === s.id
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                }`}
              >
                {s.formula}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-[#060916] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-base font-bold text-white">
                {activeSpecies.formula} — {activeSpecies.name}{' '}
                <span className="text-xs font-normal text-white/50">({activeSpecies.geometry})</span>
              </div>
              <p className="text-xs text-white/75 mt-1">{activeSpecies.reason}</p>
            </div>
            <div className={`px-3.5 py-2 rounded-xl font-mono font-bold text-sm shrink-0 border ${
              activeSpecies.dipoleDebye === 0
                ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-200'
            }`}>
              μ = {activeSpecies.dipoleDebye.toFixed(2)} D
            </div>
          </div>
        </div>
      </section>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Molecular dipole moment is the vector sum of all bond dipoles and orbital lone-pair moments: high-symmetry molecules like CO₂, BF₃, CCl₄, and XeF₄ cancel completely (μ = 0), while lone pairs can either reinforce (NH₃: 1.47 D) or oppose bond dipoles (NF₃: 0.23 D)."
      />
    </article>
  );
};
