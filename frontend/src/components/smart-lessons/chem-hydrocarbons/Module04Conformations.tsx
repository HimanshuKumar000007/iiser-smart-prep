import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import {
  computeEthaneTorsionalEnergy_kJ,
  computeButaneConformationalEnergy_kJ,
} from './chemHydrocarbonsEngine';

export const Module04Conformations: React.FC = () => {
  const [molecule, setMolecule] = useState<'ethane' | 'butane'>('butane');
  const [dihedralDeg, setDihedralDeg] = useState<number>(60);

  const ethaneE = computeEthaneTorsionalEnergy_kJ(dihedralDeg);
  const butane = computeButaneConformationalEnergy_kJ(dihedralDeg);
  const activeEnergy = molecule === 'ethane' ? ethaneE : butane.energy_kJ_mol;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          4.1 Conformational Isomerism (Rotamers): Ethane vs n-Butane
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Free rotation around a C–C <InlineMath math={String.raw`\sigma`} /> bond produces infinitely many spatial arrangements (<strong className="text-white">conformers</strong>), which cannot be separated at room temperature because torsional barriers are tiny compared to <InlineMath math={String.raw`RT`} />. In <strong className="text-amber-300">ethane</strong>, staggered (<InlineMath math={String.raw`60^\circ, 180^\circ`} />) lies <InlineMath math={String.raw`12.5\ \text{kJ mol}^{-1}`} /> below eclipsed (<InlineMath math={String.raw`0^\circ`} />) due to minimised <InlineMath math={String.raw`\sigma\text{–}\sigma^*`} /> hyperconjugative/Pauli torsional repulsion.
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`\text{n-Butane Stability: } \text{Anti}\ (180^\circ, 0\ \text{kJ}) > \text{Gauche}\ (60^\circ, 3.8\ \text{kJ}) > \text{Partially Eclipsed}\ (120^\circ, 16\ \text{kJ}) > \text{Syn Eclipsed}\ (0^\circ, 19\ \text{kJ})`} />
        </div>
      </section>

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory 04
            </span>
            <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
              <Compass className="w-5 h-5 text-amber-400" />
              Interactive Newman Projection &amp; Dihedral Energy Simulator
            </h3>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-[#050814] border border-white/10">
            {(['ethane', 'butane'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMolecule(m)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer capitalize ${
                  molecule === m ? 'bg-amber-500 text-black font-bold' : 'text-slate-300'
                }`}
              >
                {m === 'ethane' ? 'Ethane (C₂H₆)' : 'n-Butane (C₂–C₃)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Interactive Newman Projection SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 220 220" className="w-56 h-56 rounded-xl bg-[#040711] border border-white/10">
              {/* Back Carbon Circle */}
              <circle cx="110" cy="110" r="46" fill="none" stroke="#64748b" strokeWidth="2.5" />

              {/* Back bonds (rotated by dihedralDeg) */}
              {[0, 120, 240].map((baseAngle, idx) => {
                const theta = ((baseAngle + dihedralDeg - 90) * Math.PI) / 180;
                const x1 = 110 + 46 * Math.cos(theta);
                const y1 = 110 + 46 * Math.sin(theta);
                const x2 = 110 + 84 * Math.cos(theta);
                const y2 = 110 + 84 * Math.sin(theta);
                const label = idx === 0 && molecule === 'butane' ? 'CH₃' : 'H';
                return (
                  <g key={baseAngle}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#22d3ee" strokeWidth="2.5" />
                    <text
                      x={110 + 96 * Math.cos(theta)}
                      y={114 + 96 * Math.sin(theta)}
                      textAnchor="middle"
                      fill={label === 'CH₃' ? '#67e8f9' : '#94a3b8'}
                      fontSize="10.5"
                      fontWeight="bold"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* Front Carbon Bonds (fixed at 0, 120, 240) */}
              {[0, 120, 240].map((angle, idx) => {
                const theta = ((angle - 90) * Math.PI) / 180;
                const x2 = 110 + 68 * Math.cos(theta);
                const y2 = 110 + 68 * Math.sin(theta);
                const label = idx === 0 && molecule === 'butane' ? 'CH₃' : 'H';
                return (
                  <g key={angle}>
                    <line x1="110" y1="110" x2={x2} y2={y2} stroke="#f59e0b" strokeWidth="3" />
                    <text
                      x={110 + 78 * Math.cos(theta)}
                      y={114 + 78 * Math.sin(theta)}
                      textAnchor="middle"
                      fill={label === 'CH₃' ? '#fbbf24' : '#ffffff'}
                      fontSize="10.5"
                      fontWeight="bold"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
              <circle cx="110" cy="110" r="4" fill="#fbbf24" />
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-300">Dihedral Angle θ</span>
                <span className="font-mono font-bold text-amber-300">{dihedralDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                step={15}
                value={dihedralDeg}
                onChange={(e) => setDihedralDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5">
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setDihedralDeg(a)}
                    className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-slate-300 cursor-pointer"
                  >
                    {a}°
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-4 space-y-1">
              <div className="text-slate-400 font-mono">Relative Conformational Strain Energy</div>
              <div className="text-2xl font-extrabold font-mono text-amber-300">
                {activeEnergy.toFixed(1)} kJ mol⁻¹
              </div>
              <div className="text-cyan-300 font-semibold">
                {molecule === 'butane'
                  ? butane.conformerName
                  : ethaneE < 1
                  ? 'Staggered Ethane (Minimum)'
                  : ethaneE > 11
                  ? 'Eclipsed Ethane (Maximum)'
                  : 'Intermediate Skew Ethane'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
