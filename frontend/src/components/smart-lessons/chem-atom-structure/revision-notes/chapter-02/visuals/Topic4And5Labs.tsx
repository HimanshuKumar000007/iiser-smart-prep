import React, { useMemo, useState } from 'react';
import { RotateCcw, AlertTriangle } from 'lucide-react';
import {
  ATOM_CONSTANTS,
  computeBohrExtendedMetrics,
  computeDeBroglie,
  computeHydrogenicTransition,
  computeUncertaintyBound,
  formatSci,
} from '../../../atomEngine';
import { BlockMath, InlineMath, useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useLabStyles() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    shell: isLight
      ? 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-sm text-slate-900'
      : 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-500/25 bg-[#080d22] p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-lg text-slate-100',
    inset: isLight
      ? 'rounded-xl border border-slate-200 bg-slate-50/90'
      : 'rounded-xl border border-white/10 bg-[#050814]',
    btnNeutral: isLight
      ? 'min-h-[38px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800'
      : 'min-h-[38px] bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200',
    svgBg: isLight ? '#f8fafc' : '#050814',
    gridLine: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
    textMain: isLight ? '#0f172a' : '#f1f5f9',
    textMuted: isLight ? '#475569' : '#94a3b8',
  };
}

// ============================================================================
// 11. BOHR ATOM & TRANSITION SIMULATOR (Topic 4 · Mod 4.9)
// ============================================================================
const SPECIES_CHOICES = [
  { z: 1, label: 'H (Z=1)' },
  { z: 2, label: 'He⁺ (Z=2)' },
  { z: 3, label: 'Li²⁺ (Z=3)' },
  { z: 4, label: 'Be³⁺ (Z=4)' },
];

export const BohrAtomSimulator: React.FC = () => {
  const st = useLabStyles();
  const [zVal, setZVal] = useState(1);
  const [nInitial, setNInitial] = useState(3);
  const [nFinal, setNFinal] = useState(2);

  const initialState = useMemo(() => computeBohrExtendedMetrics({ Z: zVal, n: nInitial }), [zVal, nInitial]);
  const finalState = useMemo(() => computeBohrExtendedMetrics({ Z: zVal, n: nFinal }), [zVal, nFinal]);
  const trans = useMemo(() => computeHydrogenicTransition({ Z: zVal, ni: nInitial, nf: nFinal }), [zVal, nInitial, nFinal]);

  // Preserve exact r_n proportional ratios within viewbox relative to max visible shell n=6
  const maxShellVisible = Math.max(4, nInitial, nFinal);
  const shellPx = (n: number) => 8 + ((n * n) / (maxShellVisible * maxShellVisible)) * 66;
  const eToY = (n: number) => 20 + ((0 - -1 / (n * n)) / 1) * 124; // true inverse-square spacing

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 11 · Historical Bohr One-Electron Model
          </span>
          <h4 className="text-base font-bold font-heading">Bohr Atom &amp; Electronic Transition Simulator</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setZVal(1);
            setNInitial(3);
            setNFinal(2);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        {/* Visuals First on Mobile */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Orbit Radius Scaling View */}
            <svg viewBox="0 0 180 165" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Historical Bohr shells scaled as n squared">
              <rect x="0" y="0" width="180" height="165" fill={st.svgBg} />
              <text x="90" y="13" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={st.textMuted}>
                Orbits (rₙ ∝ n²/Z · Historical View)
              </text>
              {[1, 2, 3, 4, 5, 6].filter((lv) => lv <= maxShellVisible).map((lv) => {
                const rad = shellPx(lv);
                const isI = lv === nInitial;
                const isF = lv === nFinal;
                return (
                  <circle
                    key={lv}
                    cx="90"
                    cy="88"
                    r={rad}
                    fill="none"
                    stroke={isI ? '#22d3ee' : isF ? '#f59e0b' : st.gridLine}
                    strokeWidth={isI || isF ? 2 : 1}
                    strokeDasharray={isI || isF ? undefined : '2 2'}
                  />
                );
              })}
              <circle cx="90" cy="88" r="4" fill="#fb7185" />
              {nInitial !== nFinal && (
                <line
                  x1={90 + shellPx(nInitial)}
                  y1="88"
                  x2={90 + shellPx(nFinal)}
                  y2="88"
                  stroke={trans.valid && trans.visibleColor.hex ? trans.visibleColor.hex : '#10b981'}
                  strokeWidth="2.4"
                />
              )}
              <circle cx={90 + shellPx(nFinal)} cy="88" r="3.8" fill="#f59e0b" />
            </svg>

            {/* Energy Spacing Diagram */}
            <svg viewBox="0 0 180 165" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Inverse-square energy level transition ladder">
              <rect x="0" y="0" width="180" height="165" fill={st.svgBg} />
              <text x="90" y="13" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={st.textMuted}>
                Energy Levels (Eₙ ∝ −Z²/n²)
              </text>
              {[1, 2, 3, 4, 5, 6].map((lv) => {
                const y = eToY(lv);
                const active = lv === nInitial || lv === nFinal;
                return (
                  <g key={lv}>
                    <line x1="30" y1={y} x2="145" y2={y} stroke={active ? '#f59e0b' : st.gridLine} strokeWidth={active ? 1.8 : 1} />
                    {lv <= 3 && (
                      <text x="26" y={y + 3} textAnchor="end" fontSize="8" fill={active ? '#f59e0b' : st.textMuted}>n={lv}</text>
                    )}
                  </g>
                );
              })}
              {nInitial !== nFinal && (
                <>
                  <line
                    x1="92"
                    y1={eToY(nInitial)}
                    x2="92"
                    y2={eToY(nFinal)}
                    stroke={trans.valid && trans.direction === 'emission' ? '#22d3ee' : '#10b981'}
                    strokeWidth="2.6"
                  />
                  <text x="150" y={(eToY(nInitial) + eToY(nFinal)) / 2 + 3} fontSize="8" fontWeight="bold" fill="#22d3ee">
                    {trans.valid && trans.direction === 'emission' ? 'Emit' : 'Abs'}
                  </text>
                </>
              )}
            </svg>
          </div>

          {!trans.valid ? (
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{trans.error}</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Photon Energy |ΔE|</div>
                <div className="font-bold text-amber-400">{trans.photonEnergyEv.toFixed(3)} eV</div>
                <div className="text-[10px] opacity-70">{trans.direction.toUpperCase()}</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Wavelength λ</div>
                <div className="font-bold text-cyan-400">{trans.wavelengthNm.toFixed(2)} nm</div>
                <div className="text-[10px] opacity-70">{trans.series.name} · {trans.series.region}</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Frequency ν</div>
                <div className="font-bold text-emerald-400">{formatSci(trans.frequencyHz, 3)} Hz</div>
              </div>
            </div>
          )}

          {initialState.valid && (
            <div className={`p-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px] ${st.inset}`}>
              <div>
                <span className="opacity-65 block">r(n_i={nInitial})</span>
                <strong>{initialState.radiusAngstrom.toFixed(3)} Å</strong>
              </div>
              <div>
                <span className="opacity-65 block">Speed v</span>
                <strong>{formatSci(initialState.velocityMPerS, 3)} m/s</strong>
              </div>
              <div>
                <span className="opacity-65 block">KE / PE</span>
                <strong>+{initialState.kineticEnergyEv.toFixed(2)} / {initialState.potentialEnergyEv.toFixed(2)} eV</strong>
              </div>
              <div>
                <span className="opacity-65 block">Total E / IE</span>
                <strong>{initialState.totalEnergyEv.toFixed(2)} / +{initialState.ionizationEnergyEv.toFixed(2)} eV</strong>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1.5 ${st.inset}`}>
            <span className="font-mono font-bold block">One-Electron Species (Nuclear Charge Z)</span>
            <div className="grid grid-cols-2 gap-1.5">
              {SPECIES_CHOICES.map((sp) => (
                <button
                  key={sp.z}
                  type="button"
                  onClick={() => setZVal(sp.z)}
                  className={`min-h-[38px] px-2 rounded-lg font-mono cursor-pointer border ${
                    zVal === sp.z ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Initial State n_i</span>
              <span className="font-bold text-cyan-400">n_i = {nInitial}</span>
            </div>
            <input type="range" min={1} max={6} step={1} value={nInitial} onChange={(e) => setNInitial(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>

          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Final State n_f</span>
              <span className="font-bold text-amber-400">n_f = {nFinal}</span>
            </div>
            <input type="range" min={1} max={6} step={1} value={nFinal} onChange={(e) => setNFinal(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <BlockMath math={String.raw`\Delta E = 13.6\,Z^2\left|\frac{1}{n_f^2} - \frac{1}{n_i^2}\right|\text{ eV}`} bare />
          <p className="text-[11.5px] opacity-75">
            Uses nonrelativistic circular Bohr model (stationary nucleus assumption). Real atomic electrons occupy quantum orbitals rather than classical rings.
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 12. DE BROGLIE WAVELENGTH CALCULATOR (Topic 5 · Mod 5.3)
// ============================================================================
const PARTICLES = [
  { id: 'e', label: 'Electron (e⁻)', massKg: ATOM_CONSTANTS.m_e, qC: ATOM_CONSTANTS.e },
  { id: 'p', label: 'Proton (p⁺)', massKg: ATOM_CONSTANTS.m_p, qC: ATOM_CONSTANTS.e },
  { id: 'alpha', label: 'Alpha (He²⁺)', massKg: 6.644657e-27, qC: 2 * ATOM_CONSTANTS.e },
  { id: 'ball', label: 'Ball (100 g)', massKg: 0.1, qC: 0 },
];

export const DeBroglieWavelengthCalculator: React.FC = () => {
  const st = useLabStyles();
  const [pId, setPId] = useState('e');
  const [mode, setMode] = useState<'voltage' | 'speed' | 'ke'>('voltage');
  const [voltageV, setVoltageV] = useState(100);
  const [speedVal, setSpeedVal] = useState(2.19e6);
  const [keEv, setKeEv] = useState(100);

  const particle = PARTICLES.find((p) => p.id === pId) ?? PARTICLES[0];
  const effectiveMode = particle.qC === 0 && mode === 'voltage' ? 'speed' : mode;

  const res = useMemo(() => {
    if (effectiveMode === 'voltage') {
      return computeDeBroglie({ massKg: particle.massKg, chargeCoulombs: particle.qC, acceleratingVoltageV: voltageV });
    }
    if (effectiveMode === 'ke') {
      return computeDeBroglie({ massKg: particle.massKg, kineticEnergyJ: keEv * ATOM_CONSTANTS.e });
    }
    return computeDeBroglie({ massKg: particle.massKg, speedMPerS: speedVal });
  }, [particle, effectiveMode, voltageV, speedVal, keEv]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 12 · Matter-Wave Wavelength
          </span>
          <h4 className="text-base font-bold font-heading">de Broglie Wavelength Calculator</h4>
        </div>
        <div className="flex flex-wrap gap-1">
          {PARTICLES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPId(p.id)}
              className={`px-2 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                pId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
              }`}
            >
              {p.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {!res.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs">{res.error}</div>
          ) : (
            <>
              <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 font-mono text-xs">
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-70 uppercase">Wavelength (m)</div>
                  <div className="font-bold text-cyan-400">{formatSci(res.wavelengthM, 4)} m</div>
                </div>
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-70 uppercase">Wavelength (Å / nm)</div>
                  <div className="font-bold text-amber-400">{formatSci(res.wavelengthAngstrom, 4)} Å</div>
                  <div className="text-[10px] opacity-75">{formatSci(res.wavelengthM * 1e9, 4)} nm</div>
                </div>
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-70 uppercase">Speed Ratio v/c</div>
                  <div className="font-bold text-emerald-400">{(res.beta * 100).toFixed(3)}% c</div>
                </div>
              </div>
              {effectiveMode === 'voltage' && pId === 'e' && (
                <div className={`p-2.5 text-xs font-mono ${st.inset}`}>
                  Shortcut <InlineMath math="\lambda(\text{\AA}) \approx 12.27/\sqrt{V}" /> gives{' '}
                  <strong className="text-cyan-400">{(12.27 / Math.sqrt(voltageV)).toFixed(4)} Å</strong>
                </div>
              )}
              {res.relativisticWarning && (
                <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{res.relativisticWarning}</span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-1 font-mono">
            {(['voltage', 'ke', 'speed'] as const).map((m) => (
              <button
                key={m}
                type="button"
                disabled={m === 'voltage' && particle.qC === 0}
                onClick={() => setMode(m)}
                className={`min-h-[36px] rounded-lg border cursor-pointer disabled:opacity-35 ${
                  effectiveMode === m ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : st.btnNeutral
                }`}
              >
                {m === 'voltage' ? 'Voltage V' : m === 'ke' ? 'KE (eV)' : 'Speed v'}
              </button>
            ))}
          </div>

          {effectiveMode === 'voltage' ? (
            <label className={`p-2.5 block space-y-1 ${st.inset}`}>
              <span className="font-mono font-bold block">Accelerating Potential |V| (Volts)</span>
              <input type="number" min={1} step={10} value={voltageV} onChange={(e) => setVoltageV(Math.max(0.1, Number(e.target.value) || 100))} className={`w-full px-2.5 py-1.5 rounded-lg border font-mono ${st.isLight ? 'bg-white border-slate-300' : 'bg-[#080d22] border-white/15'}`} />
            </label>
          ) : effectiveMode === 'ke' ? (
            <label className={`p-2.5 block space-y-1 ${st.inset}`}>
              <span className="font-mono font-bold block">Kinetic Energy K (eV)</span>
              <input type="number" min={0.1} step={5} value={keEv} onChange={(e) => setKeEv(Math.max(0.01, Number(e.target.value) || 10))} className={`w-full px-2.5 py-1.5 rounded-lg border font-mono ${st.isLight ? 'bg-white border-slate-300' : 'bg-[#080d22] border-white/15'}`} />
            </label>
          ) : (
            <label className={`p-2.5 block space-y-1 ${st.inset}`}>
              <span className="font-mono font-bold block">Particle Speed v (m/s)</span>
              <input type="number" min={1e-3} value={speedVal} onChange={(e) => setSpeedVal(Math.max(1e-6, Number(e.target.value) || 100))} className={`w-full px-2.5 py-1.5 rounded-lg border font-mono ${st.isLight ? 'bg-white border-slate-300' : 'bg-[#080d22] border-white/15'}`} />
            </label>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 13. UNCERTAINTY GAUSSIAN WAVE-PACKET EXPLORER (Topic 5 · Mod 5.6)
// ============================================================================
export const UncertaintyWavePacketExplorer: React.FC = () => {
  const st = useLabStyles();
  const [deltaXPm, setDeltaXPm] = useState(50); // picometres (10^-12 m)

  const bound = useMemo(
    () => computeUncertaintyBound({ deltaXMeters: deltaXPm * 1e-12, massKg: ATOM_CONSTANTS.m_e }),
    [deltaXPm]
  );

  // Ideal minimum-uncertainty Gaussian distributions normalized by visual scale
  const sigmaX = Math.max(0.06, Math.min(0.42, (deltaXPm / 200) * 0.42));
  const sigmaP = Math.max(0.06, Math.min(0.42, (25 / deltaXPm) * 0.16));

  const gaussPts = (sigma: number, xOffset: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const u = -1 + (i / 50) * 2;
      const g = Math.exp(-(u * u) / (2 * sigma * sigma));
      const x = xOffset + ((u + 1) / 2) * 140;
      const y = 112 - g * 80;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className={st.shell}>
      <div className="space-y-1 border-b border-white/10 pb-2.5">
        <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
          Interactive Lab 13 · Ideal Minimum-Uncertainty Gaussian Wave Packet
        </span>
        <h4 className="text-base font-bold font-heading">Position–Momentum Uncertainty Explorer</h4>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 340 138" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Conjugate Gaussian distributions for position and momentum showing narrower position forces wider momentum">
            <rect x="0" y="0" width="340" height="138" fill={st.svgBg} />
            <line x1="16" y1="112" x2="156" y2="112" stroke={st.gridLine} />
            <line x1="184" y1="112" x2="324" y2="112" stroke={st.gridLine} />
            <polyline points={gaussPts(sigmaX, 16)} fill="none" stroke="#22d3ee" strokeWidth="2.5" />
            <polyline points={gaussPts(sigmaP, 184)} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="86" y="18" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#22d3ee">|ψ(x)|² (Narrow Δx)</text>
            <text x="254" y="18" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#f59e0b">|φ(p)|² (Broad Δp)</text>
            <text x="86" y="128" textAnchor="middle" fontSize="9" fill={st.textMuted}>Position x</text>
            <text x="254" y="128" textAnchor="middle" fontSize="9" fill={st.textMuted}>Momentum p_x</text>
          </svg>

          {bound.valid && (
            <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 font-mono text-xs">
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Chosen Δx</div>
                <div className="font-bold text-cyan-400">{deltaXPm} pm</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Min Δp_x (ℏ/2Δx)</div>
                <div className="font-bold text-amber-400">{formatSci(bound.minDeltaP, 3)} kg·m/s</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Min Δv_x (for e⁻)</div>
                <div className="font-bold text-emerald-400">{formatSci(bound.minDeltaV, 3)} m/s</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Position Spread Δx</span>
              <span className="font-bold text-cyan-400">{deltaXPm} pm (10⁻¹² m)</span>
            </div>
            <input type="range" min={10} max={200} step={5} value={deltaXPm} onChange={(e) => setDeltaXPm(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <BlockMath math={String.raw`\Delta x \, \Delta p_x \ge \frac{\hbar}{2} \approx 5.27 \times 10^{-35}\text{ J}\cdot\text{s}`} bare />
          <p className="text-[12px] opacity-75">
            Minimum equality holds for an ideal Gaussian wave packet; intrinsic quantum indeterminacy holds regardless of detector precision.
          </p>
        </div>
      </div>
    </div>
  );
};
