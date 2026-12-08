import React, { useState } from 'react';
import { Sliders, AlertTriangle, ArrowLeftRight, Flame } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeConstantPWork,
  computeMultiStageIsothermalWork,
  computeReversibleIsothermalIdealGas,
  THERMO_CONSTANTS,
} from './chemThermoEngine';

type PvMode = 'isobaric_constP' | 'isothermal_rev' | 'multi_stage';

export const Module02HeatWorkU: React.FC = () => {
  const [mode, setMode] = useState<PvMode>('isobaric_constP');
  const [pExtAtm, setPExtAtm] = useState<number>(2.0);
  const [vInit, setVInit] = useState<number>(2.0);
  const [vFinal, setVFinal] = useState<number>(5.0);
  const [tempK, setTempK] = useState<number>(300);
  const [moles, setMoles] = useState<number>(1.0);
  const [stages, setStages] = useState<number>(3);

  const constP = computeConstantPWork(pExtAtm, vInit, vFinal);
  const isoRev = computeReversibleIsothermalIdealGas(moles, tempK, vInit, vFinal);
  const multi = computeMultiStageIsothermalWork(moles, tempK, vInit, vFinal, stages);

  const activeWorkJ =
    mode === 'isobaric_constP'
      ? constP.w_J
      : mode === 'isothermal_rev'
      ? isoRev.w_J
      : multi.w_J;
  const activeWorkKJ = activeWorkJ / 1000;

  // Build SVG P-V points for visualization
  const vMin = 0.8;
  const vMax = 10.5;
  const maxPDisplay = Math.max(
    6.5,
    (moles * THERMO_CONSTANTS.R_L_ATM_MOL_K * tempK) / Math.max(vInit, 0.8),
    pExtAtm * 1.2
  );
  const mapX = (v: number) => 42 + ((v - vMin) / (vMax - vMin)) * 290;
  const mapY = (p: number) => 176 - (Math.min(p, maxPDisplay) / maxPDisplay) * 140;

  // Reversible curve path
  const revCurvePts: string[] = [];
  const loV = Math.min(vInit, vFinal);
  const hiV = Math.max(vInit, vFinal);
  for (let i = 0; i <= 32; i++) {
    const v = loV + (i / 32) * (hiV - loV);
    const p = (moles * THERMO_CONSTANTS.R_L_ATM_MOL_K * tempK) / v;
    revCurvePts.push(`${i === 0 ? 'M' : 'L'} ${mapX(v).toFixed(1)} ${mapY(p).toFixed(1)}`);
  }

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      {/* Section 1: Internal Energy & IUPAC Sign Convention */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Flame className="w-4 h-4" />
          2.1 Internal Energy (<InlineMath math="U" />) and the IUPAC Chemistry Sign Convention
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          <strong className="text-white">Internal energy (<InlineMath math="U" />)</strong> is the total
          microscopic energy stored within a system: molecular translational, rotational, and vibrational
          kinetic energies plus electronic, chemical bond, and intermolecular potential energies. We can
          change <InlineMath math="U" /> in only two ways: by transferring thermal energy{' '}
          <strong className="text-cyan-300">heat (<InlineMath math="q" />)</strong> or by doing macroscopic{' '}
          <strong className="text-amber-300">work (<InlineMath math="w" />)</strong>:
        </p>
        <BlockMath math={String.raw`\Delta U = q + w \qquad (\text{IUPAC / Chemistry Sign Convention})`} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Positive (+) · Energy Added TO System
            </div>
            <ul className="text-xs space-y-1 list-disc list-inside text-slate-200">
              <li>
                <InlineMath math="q > 0" />: Heat <strong className="text-white">absorbed</strong> by the system (endothermic).
              </li>
              <li>
                <InlineMath math="w > 0" />: Work done <strong className="text-white">ON</strong> the system (compression, <InlineMath math={String.raw`\Delta V < 0`} />).
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-300">
              Negative (−) · Energy Lost BY System
            </div>
            <ul className="text-xs space-y-1 list-disc list-inside text-slate-200">
              <li>
                <InlineMath math="q < 0" />: Heat <strong className="text-white">released</strong> to surroundings (exothermic).
              </li>
              <li>
                <InlineMath math="w < 0" />: Work done <strong className="text-white">BY</strong> the system (expansion, <InlineMath math={String.raw`\Delta V > 0`} />).
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.07] p-4 flex gap-3 items-start">
          <ArrowLeftRight className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <strong className="text-amber-200">Chemistry vs Physics Sign Bridge:</strong> In Physics,
            work is often defined as <InlineMath math={String.raw`W_{\text{by}} = +\int P\,dV`} /> so{' '}
            <InlineMath math={String.raw`\Delta U = Q - W_{\text{by}}`} />. In Chemistry (IUPAC / NCERT),{' '}
            <InlineMath math={String.raw`w = -\int P_{\text{ext}}\,dV`} /> is always work done{' '}
            <em>on</em> the system, giving <InlineMath math={String.raw`\Delta U = q + w`} /> and{' '}
            <InlineMath math={String.raw`w_{\text{chem}} = -W_{\text{by, phys}}`} />.
          </div>
        </div>
      </section>

      {/* Section 2: PV Work Equations */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-3">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
          2.2 Pressure–Volume Work: Constant External Pressure vs Reversible Isothermal
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
            <div className="text-sm font-bold text-white font-heading">
              Irreversible (Constant <InlineMath math={String.raw`P_{\text{ext}}`} />)
            </div>
            <BlockMath math={String.raw`w = -P_{\text{ext}}\,\Delta V = -P_{\text{ext}}(V_f - V_i)`} />
            <p className="text-xs text-slate-300 leading-relaxed">
              In free expansion into vacuum (<InlineMath math={String.raw`P_{\text{ext}} = 0`} />),{' '}
              <InlineMath math={String.raw`w = 0`} />! Convert mechanical work units using{' '}
              <InlineMath math={String.raw`1\text{ L}\cdot\text{atm} = 101.325\text{ J}`} /> and{' '}
              <InlineMath math={String.raw`1\text{ L}\cdot\text{bar} = 100\text{ J}`} />.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
            <div className="text-sm font-bold text-white font-heading">
              Reversible Isothermal Ideal Gas (<InlineMath math={String.raw`P_{\text{ext}} = P_{\text{int}}`} />)
            </div>
            <BlockMath math={String.raw`w_{\text{rev}} = -\int_{V_i}^{V_f}\frac{nRT}{V}\,dV = -nRT\ln\!\left(\frac{V_f}{V_i}\right) = -2.303\,nRT\log_{10}\!\left(\frac{P_i}{P_f}\right)`} />
            <p className="text-xs text-slate-300 leading-relaxed">
              Reversible expansion extracts the <strong className="text-emerald-300">maximum magnitude</strong>{' '}
              of work (<InlineMath math={String.raw`|w_{\text{rev}}| > |w_{\text{irrev}}|`} />), whereas
              reversible compression requires the <strong className="text-cyan-300">minimum work input</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Pressure-Volume Work Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 02 · Pressure–Volume Work Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Compare Reversible Isothermal vs Constant-<InlineMath math="P_{\text{ext}}" /> Expansion &amp; Compression
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['isobaric_constP', 'Constant P_ext'],
                ['multi_stage', 'Multi-Stage'],
                ['isothermal_rev', 'Reversible Isothermal'],
              ] as [PvMode, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* P-V Curve SVG */}
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 360 205" className="w-full h-auto">
              {/* Axes */}
              <line x1="42" y1="28" x2="42" y2="176" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="176" x2="340" y2="176" stroke="#64748B" strokeWidth="1.5" />
              <text x="16" y="34" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                P (atm)
              </text>
              <text x="305" y="194" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                V (L)
              </text>

              {/* Shaded work area */}
              {mode === 'isobaric_constP' && Math.abs(vFinal - vInit) > 0.05 && (
                <rect
                  x={Math.min(mapX(vInit), mapX(vFinal))}
                  y={mapY(pExtAtm)}
                  width={Math.abs(mapX(vFinal) - mapX(vInit))}
                  height={176 - mapY(pExtAtm)}
                  fill={vFinal > vInit ? 'rgba(244,63,94,0.22)' : 'rgba(16,185,129,0.22)'}
                  stroke={vFinal > vInit ? '#FB7185' : '#34D399'}
                  strokeWidth="2"
                />
              )}

              {mode === 'isothermal_rev' && revCurvePts.length > 0 && (
                <>
                  <path
                    d={`${revCurvePts.join(' ')} L ${mapX(hiV).toFixed(1)} 176 L ${mapX(loV).toFixed(
                      1
                    )} 176 Z`}
                    fill={vFinal > vInit ? 'rgba(56,189,248,0.20)' : 'rgba(16,185,129,0.20)'}
                  />
                  <path
                    d={revCurvePts.join(' ')}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                  />
                </>
              )}

              {mode === 'multi_stage' &&
                Array.from({ length: stages }).map((_, i) => {
                  const dv = (vFinal - vInit) / stages;
                  const v1 = vInit + i * dv;
                  const v2 = vInit + (i + 1) * dv;
                  const pStep = (moles * THERMO_CONSTANTS.R_L_ATM_MOL_K * tempK) / Math.max(0.1, v2);
                  return (
                    <rect
                      key={i}
                      x={Math.min(mapX(v1), mapX(v2))}
                      y={mapY(pStep)}
                      width={Math.abs(mapX(v2) - mapX(v1))}
                      height={176 - mapY(pStep)}
                      fill="rgba(245,158,11,0.20)"
                      stroke="#FBBF24"
                      strokeWidth="1.5"
                    />
                  );
                })}

              {/* Reference isotherm */}
              {mode !== 'isothermal_rev' && revCurvePts.length > 0 && (
                <path
                  d={revCurvePts.join(' ')}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity={0.7}
                />
              )}

              {/* V_i and V_f markers */}
              <circle cx={mapX(vInit)} cy={176} r="4" fill="#FBBF24" />
              <text x={mapX(vInit)} y="191" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontFamily="monospace">
                V_i={vInit.toFixed(1)}
              </text>
              <circle cx={mapX(vFinal)} cy={176} r="4" fill="#34D399" />
              <text x={mapX(vFinal)} y="191" textAnchor="middle" fill="#34D399" fontSize="9.5" fontFamily="monospace">
                V_f={vFinal.toFixed(1)}
              </text>
            </svg>
          </div>

          {/* Controls & Live Output */}
          <div className="lg:col-span-6 space-y-3.5 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Initial <InlineMath math="V_i" /> (L)</span>
                  <span className="font-mono text-amber-300 font-bold">{vInit.toFixed(1)} L</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={vInit}
                  onChange={(e) => setVInit(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Final <InlineMath math="V_f" /> (L)</span>
                  <span className="font-mono text-emerald-300 font-bold">{vFinal.toFixed(1)} L</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={0.5}
                  value={vFinal}
                  onChange={(e) => setVFinal(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            {mode === 'isobaric_constP' ? (
              <div>
                <div className="flex justify-between mb-1">
                  <span>External Pressure <InlineMath math="P_{\text{ext}}" /> (atm)</span>
                  <span className="font-mono text-cyan-300 font-bold">{pExtAtm.toFixed(2)} atm</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={6}
                  step={0.25}
                  value={pExtAtm}
                  onChange={(e) => setPExtAtm(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Temperature <InlineMath math="T" /></span>
                    <span className="font-mono text-cyan-300 font-bold">{tempK} K</span>
                  </div>
                  <input
                    type="range"
                    min={200}
                    max={600}
                    step={25}
                    value={tempK}
                    onChange={(e) => setTempK(parseInt(e.target.value, 10))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                {mode === 'multi_stage' ? (
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Stages <InlineMath math="N" /></span>
                      <span className="font-mono text-amber-300 font-bold">{stages}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={stages}
                      onChange={(e) => setStages(parseInt(e.target.value, 10))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Moles <InlineMath math="n" /></span>
                      <span className="font-mono text-amber-300 font-bold">{moles.toFixed(1)} mol</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={3.0}
                      step={0.5}
                      value={moles}
                      onChange={(e) => setMoles(parseFloat(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Chemistry Work <InlineMath math="w" />
                </div>
                <div
                  className={`text-lg font-mono font-extrabold mt-0.5 ${
                    activeWorkJ < -1e-3
                      ? 'text-rose-300'
                      : activeWorkJ > 1e-3
                      ? 'text-emerald-300'
                      : 'text-slate-200'
                  }`}
                >
                  {activeWorkJ >= 0 ? '+' : ''}
                  {activeWorkJ.toFixed(1)} J
                </div>
                <div className="text-[11px] font-mono text-slate-400">
                  ({activeWorkKJ >= 0 ? '+' : ''}
                  {activeWorkKJ.toFixed(3)} kJ)
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Process Diagnosis
                </div>
                <div className="text-sm font-bold text-white mt-0.5 capitalize">
                  {Math.abs(vFinal - vInit) < 1e-4
                    ? 'Isochoric (w = 0)'
                    : vFinal > vInit
                    ? 'Expansion (w < 0)'
                    : 'Compression (w > 0)'}
                </div>
                <div className="text-[11px] text-cyan-300 font-mono">
                  {mode === 'isobaric_constP'
                    ? `${constP.w_Latm.toFixed(2)} L·atm`
                    : `Isothermal: ΔU = 0, q = ${(-activeWorkJ).toFixed(1)} J`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Isothermal Ideal Gas ≠ Always Zero Work:</strong>{' '}
          For an ideal gas undergoing an isothermal change, <InlineMath math={String.raw`\Delta U = 0`} />{' '}
          and <InlineMath math={String.raw`\Delta H = 0`} />, so <InlineMath math="q = -w" />. Only if it
          expands into vacuum (<InlineMath math={String.raw`P_{\text{ext}} = 0`} />, free expansion) do
          both <InlineMath math="w = 0" /> and <InlineMath math="q = 0" /> vanish!
        </p>
      </div>
    </div>
  );
};
