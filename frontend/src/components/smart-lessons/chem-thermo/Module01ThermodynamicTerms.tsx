import React, { useState } from 'react';
import { Sliders, Box, Layers, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

type SystemKind = 'open' | 'closed' | 'isolated';
type WallType = 'diathermal' | 'adiabatic';

const SYSTEM_PRESETS: Record<
  SystemKind,
  {
    name: string;
    matterExchange: boolean;
    energyExchange: boolean;
    example: string;
    detail: string;
    accent: string;
  }
> = {
  open: {
    name: 'Open System',
    matterExchange: true,
    energyExchange: true,
    example: 'Reactants reacting in an uncovered beaker or boiling water in an open kettle',
    detail: 'Both mass (matter) and energy (heat/work) cross the system boundary freely.',
    accent: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
  },
  closed: {
    name: 'Closed System',
    matterExchange: false,
    energyExchange: true,
    example: 'Gas confined inside a conducting piston–cylinder or reactants in a sealed glass ampoule',
    detail: 'No matter enters or leaves the fixed mass inside, but heat and PV work can cross the walls.',
    accent: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
  },
  isolated: {
    name: 'Isolated System',
    matterExchange: false,
    energyExchange: false,
    example: 'Reactants inside an ideal rigid, perfectly insulated thermos or ideal bomb assembly',
    detail: 'Neither matter nor energy can cross the rigid, adiabatic boundary (ΔU = 0, Δm = 0).',
    accent: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
  },
};

export const Module01ThermodynamicTerms: React.FC = () => {
  const [sysKind, setSysKind] = useState<SystemKind>('closed');
  const [wallType, setWallType] = useState<WallType>('diathermal');
  const [scaleFactor, setScaleFactor] = useState<number>(1);

  const sys = SYSTEM_PRESETS[sysKind];
  const baseV = 2.0; // L
  const baseN = 0.25; // mol
  const baseU = 18.5; // kJ
  const baseC = 52.0; // J/K
  const T = 300; // K
  const P = 3.08; // bar

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      {/* Section 1: System, Surroundings & Boundary */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Box className="w-4 h-4" />
          1.1 System, Surroundings &amp; Thermodynamic Walls
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Chemical thermodynamics divides the physical universe into two complementary domains: the{' '}
          <strong className="text-white">system</strong> (the specific chemical mixture or region under
          study) and the <strong className="text-white">surroundings</strong> (everything else capable
          of interacting with it):
        </p>
        <BlockMath math={String.raw`\text{Universe} = \text{System} + \text{Surroundings}`} />
        <p className="text-[14px] leading-relaxed text-[#B5C1D6]">
          They are separated by a real or imaginary{' '}
          <strong className="text-white">boundary</strong>. Two physical qualities of a wall control
          every chemical experiment: whether it is <strong className="text-cyan-300">diathermal</strong>{' '}
          (conducts heat) vs <strong className="text-rose-300">adiabatic</strong> (thermally insulating,{' '}
          <InlineMath math={String.raw`q = 0`} />), and whether it is{' '}
          <strong className="text-white">movable</strong> (allows <InlineMath math={String.raw`PV`} />{' '}
          work) vs <strong className="text-white">rigid</strong> (<InlineMath math={String.raw`\Delta V = 0 \implies w_{PV} = 0`} />).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          {(Object.keys(SYSTEM_PRESETS) as SystemKind[]).map((k) => {
            const p = SYSTEM_PRESETS[k];
            return (
              <div key={k} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
                <div className="text-sm font-bold text-white font-heading">{p.name}</div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  <span
                    className={`px-2 py-0.5 rounded-md border ${
                      p.matterExchange
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                    }`}
                  >
                    Mass: {p.matterExchange ? 'Exchanged' : 'Blocked'}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md border ${
                      p.energyExchange
                        ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                        : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                    }`}
                  >
                    Energy: {p.energyExchange ? 'Exchanged' : 'Blocked'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{p.detail}</p>
                <p className="text-[11px] text-amber-200/80 font-mono">{p.example}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Interactive System & Surroundings Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 01 · System and Surroundings Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Boundary Permeability &amp; Extensive–Intensive Scaling Tester
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['open', 'closed', 'isolated'] as SystemKind[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setSysKind(k);
                  if (k === 'isolated') setWallType('adiabatic');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border transition-all cursor-pointer ${
                  sysKind === k
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* SVG Diagram */}
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 360 220" className="w-full h-auto">
              {/* Surroundings background frame */}
              <rect
                x="8"
                y="8"
                width="344"
                height="204"
                rx="16"
                fill="#0A1024"
                stroke="#1E293B"
                strokeDasharray="4 4"
              />
              <text x="20" y="26" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                SURROUNDINGS (Rest of Universe)
              </text>

              {/* System vessel */}
              <rect
                x="85"
                y="48"
                width="190"
                height="136"
                rx="12"
                fill={sysKind === 'isolated' ? '#0D1B1E' : '#11182F'}
                stroke={
                  sysKind === 'isolated'
                    ? '#34D399'
                    : wallType === 'adiabatic'
                    ? '#FB7185'
                    : '#38BDF8'
                }
                strokeWidth={sysKind === 'isolated' || wallType === 'adiabatic' ? 7 : 3}
              />
              {/* Open top gap if Open system */}
              {sysKind === 'open' && (
                <rect x="125" y="42" width="110" height="14" fill="#0A1024" />
              )}

              {/* System molecules */}
              {[
                [135, 115],
                [175, 102],
                [215, 128],
                [155, 150],
                [202, 154],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r={6} fill="#FBBF24" opacity={0.85} />
              ))}
              {scaleFactor >= 1.5 &&
                [
                  [122, 138],
                  [192, 122],
                  [235, 146],
                  [178, 166],
                ].map(([cx, cy], idx) => (
                  <circle key={`extra-${idx}`} cx={cx} cy={cy} r={5.5} fill="#38BDF8" opacity={0.8} />
                ))}

              <text x="180" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">
                SYSTEM ({scaleFactor.toFixed(1)}× size)
              </text>

              {/* Mass exchange arrows */}
              {sys.matterExchange ? (
                <>
                  <path d="M160 66 L160 32" stroke="#34D399" strokeWidth="2.5" />
                  <polygon points="160,26 155,35 165,35" fill="#34D399" />
                  <path d="M200 30 L200 64" stroke="#34D399" strokeWidth="2.5" />
                  <polygon points="200,70 195,61 205,61" fill="#34D399" />
                  <text x="180" y="23" textAnchor="middle" fill="#34D399" fontSize="9.5" fontFamily="monospace">
                    Δm ≠ 0 (Matter Crosses)
                  </text>
                </>
              ) : (
                <text x="180" y="40" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontFamily="monospace">
                  Sealed Top (Δm = 0)
                </text>
              )}

              {/* Energy exchange arrows */}
              {sys.energyExchange && (sysKind === 'open' || wallType === 'diathermal') ? (
                <>
                  <path d="M38 116 L80 116" stroke="#F59E0B" strokeWidth="2.5" />
                  <polygon points="84,116 76,111 76,121" fill="#F59E0B" />
                  <path d="M278 116 L320 116" stroke="#F59E0B" strokeWidth="2.5" />
                  <polygon points="325,116 317,111 317,121" fill="#F59E0B" />
                  <text x="180" y="202" textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontFamily="monospace">
                    q, w cross diathermal wall
                  </text>
                </>
              ) : (
                <text x="180" y="202" textAnchor="middle" fill="#34D399" fontSize="9.5" fontFamily="monospace">
                  {sysKind === 'isolated'
                    ? 'q = 0, w = 0 → ΔU_sys = 0'
                    : 'Adiabatic wall: q = 0 (only PV work w possible)'}
                </text>
              )}
            </svg>
          </div>

          {/* Extensive vs Intensive Live Readout */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Wall Thermal Conductivity
              </span>
              <div className="flex gap-1.5">
                {(['diathermal', 'adiabatic'] as WallType[]).map((w) => (
                  <button
                    key={w}
                    type="button"
                    disabled={sysKind === 'isolated'}
                    onClick={() => setWallType(w)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize border transition-all cursor-pointer ${
                      (sysKind === 'isolated' ? 'adiabatic' : wallType) === w
                        ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-white/60'
                    } ${sysKind === 'isolated' ? 'opacity-60 cursor-not-allowed' : ''}`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-semibold">
                  System Scale Multiplier (<InlineMath math={String.raw`\lambda`} />)
                </span>
                <span className="font-mono text-amber-300 font-bold">{scaleFactor.toFixed(1)}×</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={3.0}
                step={0.5}
                value={scaleFactor}
                onChange={(e) => setScaleFactor(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-3 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Extensive (∝ λ)
                </div>
                <div className="flex justify-between font-mono">
                  <span>Moles n:</span>
                  <span className="text-white font-bold">{(baseN * scaleFactor).toFixed(2)} mol</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Volume V:</span>
                  <span className="text-white font-bold">{(baseV * scaleFactor).toFixed(2)} L</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Energy U:</span>
                  <span className="text-white font-bold">{(baseU * scaleFactor).toFixed(1)} kJ</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Heat Cap. C:</span>
                  <span className="text-white font-bold">{(baseC * scaleFactor).toFixed(1)} J/K</span>
                </div>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] p-3 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                  Intensive (Invariant!)
                </div>
                <div className="flex justify-between font-mono">
                  <span>Temp T:</span>
                  <span className="text-white font-bold">{T} K</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Pressure P:</span>
                  <span className="text-white font-bold">{P.toFixed(2)} bar</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>U / n:</span>
                  <span className="text-white font-bold">{(baseU / baseN).toFixed(1)} kJ/mol</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Molar C_m:</span>
                  <span className="text-white font-bold">{(baseC / baseN).toFixed(1)} J/mol·K</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: State vs Path Functions & Extensive/Intensive Classification */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
          <Layers className="w-4 h-4" />
          1.2 State vs Path Functions &amp; Process Classification
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
            <h4 className="text-sm font-bold text-emerald-300 font-heading">
              State Functions (Exact Differentials)
            </h4>
            <p className="text-xs leading-relaxed">
              Depend <strong className="text-white">only on the initial and final thermodynamic states</strong>,
              never on the history or path taken:
            </p>
            <BlockMath math={String.raw`\Delta X = X_{\text{final}} - X_{\text{initial}}, \qquad \oint dX = 0`} />
            <p className="text-xs text-slate-300">
              Examples: <InlineMath math={String.raw`P, V, T, U, H, S, G`} />. Notice that any ratio of two
              extensive state functions (such as molar volume <InlineMath math={String.raw`V_m = V/n`} />,
              density <InlineMath math={String.raw`\rho = m/V`} />, or molar enthalpy{' '}
              <InlineMath math={String.raw`H_m = H/n`} />) becomes an <strong className="text-white">intensive</strong>{' '}
              state property.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Path Functions (Inexact Differentials)
            </h4>
            <p className="text-xs leading-relaxed">
              Exist only during a process crossing the boundary and depend strictly on the{' '}
              <strong className="text-white">pathway</strong> connecting two states:
            </p>
            <BlockMath math={String.raw`\int_i^f \delta q = q, \qquad \int_i^f \delta w = w, \qquad \oint \delta q \neq 0`} />
            <p className="text-xs text-slate-300">
              Examples: <strong className="text-white">heat (<InlineMath math="q" />)</strong> and{' '}
              <strong className="text-white">work (<InlineMath math="w" />)</strong>. Yet their sum{' '}
              <InlineMath math={String.raw`\Delta U = q + w`} /> IS a state function!
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10.5px]">
                <th className="py-2 pr-3">Process</th>
                <th className="py-2 pr-3">Held Constant</th>
                <th className="py-2 pr-3">Mathematical Condition</th>
                <th className="py-2">Key Consequence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              <tr>
                <td className="py-2 pr-3 font-semibold text-white">Isothermal</td>
                <td className="py-2 pr-3">Temperature (<InlineMath math="T" />)</td>
                <td className="py-2 pr-3 font-mono"><InlineMath math={String.raw`\Delta T = 0`} /></td>
                <td className="py-2">For ideal gas, <InlineMath math={String.raw`\Delta U = 0, \Delta H = 0`} /></td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold text-white">Isobaric</td>
                <td className="py-2 pr-3">Pressure (<InlineMath math="P" />)</td>
                <td className="py-2 pr-3 font-mono"><InlineMath math={String.raw`\Delta P = 0`} /></td>
                <td className="py-2"><InlineMath math={String.raw`q_P = \Delta H`} /> (only PV work)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold text-white">Isochoric</td>
                <td className="py-2 pr-3">Volume (<InlineMath math="V" />)</td>
                <td className="py-2 pr-3 font-mono"><InlineMath math={String.raw`\Delta V = 0`} /></td>
                <td className="py-2"><InlineMath math={String.raw`w = 0,\ q_V = \Delta U`} /></td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold text-white">Adiabatic</td>
                <td className="py-2 pr-3">Thermal insulation</td>
                <td className="py-2 pr-3 font-mono"><InlineMath math={String.raw`q = 0`} /></td>
                <td className="py-2"><InlineMath math={String.raw`\Delta U = w`} /> (temperature changes!)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold text-white">Cyclic</td>
                <td className="py-2 pr-3">Initial = Final state</td>
                <td className="py-2 pr-3 font-mono"><InlineMath math={String.raw`\Delta U = \Delta H = \Delta S = 0`} /></td>
                <td className="py-2"><InlineMath math={String.raw`q_{\text{cycle}} = -w_{\text{cycle}}`} /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Pitfalls & Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
            <AlertTriangle className="w-4 h-4" />
            Exam Trap · Heat Capacity vs Molar Heat Capacity
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-white">Heat capacity (<InlineMath math="C" />)</strong> is{' '}
            <em>extensive</em> (<InlineMath math={String.raw`\text{J K}^{-1}`} />), whereas{' '}
            <strong className="text-white">specific heat (<InlineMath math="c" />)</strong> and{' '}
            <strong className="text-white">molar heat capacity (<InlineMath math="C_m" />)</strong> are{' '}
            <em>intensive</em>. Similarly, <InlineMath math={String.raw`\Delta G`} /> is extensive, while{' '}
            <InlineMath math={String.raw`E^\circ_{\text{cell}} = -\Delta G^\circ/(nF)`} /> is intensive!
          </p>
        </div>

        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Zap className="w-4 h-4" />
            Reversible vs Irreversible Reality Check
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            A <strong className="text-white">reversible process</strong> passes through a continuous sequence
            of equilibrium states (<InlineMath math={String.raw`P_{\text{int}} \approx P_{\text{ext}} \pm dP`} />)
            and takes infinite time. Real laboratory chemical reactions and rapid expansions are always{' '}
            <strong className="text-white">irreversible</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};
