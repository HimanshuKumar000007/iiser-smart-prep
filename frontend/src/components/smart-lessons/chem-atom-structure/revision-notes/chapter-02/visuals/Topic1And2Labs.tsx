import React, { useMemo, useState } from 'react';
import { RotateCcw, Sliders, AlertTriangle } from 'lucide-react';
import {
  ATOMIC_ELEMENTS_1_TO_36,
  computeAtomComposition,
  computeCathodeRayKinematics,
  computeMillikanDropBalance,
  computeRutherfordScattering,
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
// 1. CATHODE-RAY DEFLECTION SIMULATOR (Topic 1 · Mod 1.1 & 1.2)
// ============================================================================
export const CathodeRayDeflectionSimulator: React.FC = () => {
  const st = useLabStyles();
  const [eEnabled, setEEnabled] = useState(true);
  const [bEnabled, setBEnabled] = useState(true);
  const [eStrengthKVm, setEStrengthKVm] = useState(30); // signed kV/m along +y
  const [bStrengthMT, setBStrengthMT] = useState(2.0); // signed mT along +z (out of page)
  const [speedScale, setSpeedScale] = useState(1.5); // x 10^7 m/s

  const effectiveE = eEnabled ? eStrengthKVm * 1000 : 0;
  const effectiveB = bEnabled ? bStrengthMT * 1e-3 : 0;

  const kin = useMemo(
    () =>
      computeCathodeRayKinematics({
        electricFieldVPerM: effectiveE,
        magneticFieldTesla: effectiveB,
        electronSpeedFactor: speedScale,
      }),
    [effectiveE, effectiveB, speedScale]
  );

  // Normalized visual deflection in SVG y pixels (upward screen = +y physics -> lower SVG y)
  const netScaled = Math.max(-1, Math.min(1, kin.netForceY / 8e-15));
  const endY = 92 - netScaled * 46;
  const ctrlY = 92;
  const balanced = Math.abs(kin.netForceY) < 2e-16;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            <Sliders className="w-3.5 h-3.5" /> Interactive Lab 01 · Crossed Fields
          </span>
          <h4 className="text-base font-bold font-heading">Cathode-Ray Deflection Simulator</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setEEnabled(true);
            setBEnabled(true);
            setEStrengthKVm(30);
            setBStrengthMT(2.0);
            setSpeedScale(1.5);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        {/* Visual Output First on Mobile */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg
            viewBox="0 0 380 184"
            className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`}
            role="img"
            aria-label="Simulated cathode ray electron deflection in adjustable electric and magnetic fields"
          >
            <rect x="0" y="0" width="380" height="184" fill={st.svgBg} />
            {/* Plates */}
            <rect x="90" y="24" width="140" height="9" rx="2" fill={eEnabled ? (effectiveE >= 0 ? '#06b6d4' : '#fb7185') : '#64748b'} opacity="0.8" />
            <rect x="90" y="151" width="140" height="9" rx="2" fill={eEnabled ? (effectiveE >= 0 ? '#fb7185' : '#06b6d4') : '#64748b'} opacity="0.8" />
            <text x="160" y="18" textAnchor="middle" fontSize="9.5" fill={st.textMuted} fontFamily="monospace">
              E: {eEnabled ? `${eStrengthKVm > 0 ? '+y (↑)' : eStrengthKVm < 0 ? '−y (↓)' : '0'}` : 'OFF'} · B: {bEnabled ? `${bStrengthMT >= 0 ? '⊙ (+z)' : '⊗ (−z)'}` : 'OFF'}
            </text>

            {/* Reference Zero Line */}
            <line x1="20" y1="92" x2="345" y2="92" stroke={st.gridLine} strokeDasharray="4 4" strokeWidth="1.5" />
            {/* Beam Trajectory */}
            <path
              d={`M 20 92 L 90 92 Q ${ctrlY + 95} ${ctrlY} 342 ${endY.toFixed(1)}`}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="3"
            />
            <circle cx="342" cy={endY} r="5.5" fill="#10b981" />
            {/* Screen */}
            <line x1="344" y1="24" x2="344" y2="160" stroke="#10b981" strokeWidth="4" />

            {/* Force Indicators on Electron */}
            {eEnabled && Math.abs(kin.fElec) > 0 && (
              <g>
                <line
                  x1="160"
                  y1="92"
                  x2="160"
                  y2={kin.fElec > 0 ? 58 : 126}
                  stroke="#fb7185"
                  strokeWidth="2.2"
                />
                <text x="166" y={kin.fElec > 0 ? 66 : 124} fontSize="9.5" fontWeight="bold" fill="#fb7185">
                  F_E ({kin.fElec > 0 ? '↑' : '↓'})
                </text>
              </g>
            )}
            {bEnabled && Math.abs(kin.fMag) > 0 && (
              <g>
                <line
                  x1="138"
                  y1="92"
                  x2="138"
                  y2={kin.fMag > 0 ? 58 : 126}
                  stroke="#f59e0b"
                  strokeWidth="2.2"
                />
                <text x="132" y={kin.fMag > 0 ? 66 : 124} textAnchor="end" fontSize="9.5" fontWeight="bold" fill="#f59e0b">
                  F_B ({kin.fMag > 0 ? '↑' : '↓'})
                </text>
              </g>
            )}
          </svg>

          <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 font-mono text-xs">
            <div className={`p-2.5 ${st.inset}`}>
              <div className="text-[10px] opacity-70 uppercase">Beam Status</div>
              <div className={`font-bold ${balanced ? 'text-emerald-400' : 'text-amber-400'}`}>
                {balanced ? 'Balanced (Straight)' : kin.netForceY > 0 ? 'Deflects +y (Up)' : 'Deflects −y (Down)'}
              </div>
            </div>
            <div className={`p-2.5 ${st.inset}`}>
              <div className="text-[10px] opacity-70 uppercase">Balanced v = |E/B|</div>
              <div className="font-bold text-cyan-400">
                {bEnabled && Math.abs(effectiveB) > 0 ? `${formatSci(kin.balancedSpeed, 3)} m/s` : 'N/A (B=0)'}
              </div>
            </div>
            <div className={`p-2.5 ${st.inset}`}>
              <div className="text-[10px] opacity-70 uppercase">Net F_y on e⁻</div>
              <div className="font-bold text-rose-400">{formatSci(kin.netForceY, 3)} N</div>
            </div>
          </div>
          <p className="text-[12.5px] opacity-80 leading-relaxed">
            Negative electron charge (<InlineMath math="q = -e" />) reverses force relative to a positive charge: <InlineMath math="\vec{F} = -e(\vec{E} + \vec{v} \times \vec{B})" />. Match <InlineMath math="v = |E/B|" /> for zero net deflection!
          </p>
        </div>

        {/* Controls Second on Mobile */}
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setEEnabled((v) => !v)}
              className={`min-h-[38px] px-3 rounded-lg font-mono font-bold cursor-pointer border ${
                eEnabled ? 'bg-rose-500/20 border-rose-400 text-rose-300' : st.btnNeutral
              }`}
            >
              E-Field: {eEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setBEnabled((v) => !v)}
              className={`min-h-[38px] px-3 rounded-lg font-mono font-bold cursor-pointer border ${
                bEnabled ? 'bg-amber-500/20 border-amber-400 text-amber-300' : st.btnNeutral
              }`}
            >
              B-Field: {bEnabled ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => {
                setEStrengthKVm((v) => -v);
                setBStrengthMT((v) => -v);
              }}
              className={`min-h-[38px] px-2.5 rounded-lg font-mono cursor-pointer ${st.btnNeutral}`}
            >
              Reverse Both
            </button>
          </div>

          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Electric Field E_y</span>
              <span className="text-rose-400 font-bold">{eStrengthKVm} kV/m</span>
            </div>
            <input
              type="range"
              min={-50}
              max={50}
              step={2}
              value={eStrengthKVm}
              onChange={(e) => setEStrengthKVm(Number(e.target.value))}
              className="w-full accent-rose-400"
              aria-label="Electric field strength in kV/m"
            />
          </div>

          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Magnetic Field B_z</span>
              <span className="text-amber-400 font-bold">{bStrengthMT.toFixed(1)} mT</span>
            </div>
            <input
              type="range"
              min={-4}
              max={4}
              step={0.2}
              value={bStrengthMT}
              onChange={(e) => setBStrengthMT(Number(e.target.value))}
              className="w-full accent-amber-400"
              aria-label="Magnetic field strength in mT"
            />
          </div>

          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Electron Speed v_x</span>
              <span className="text-cyan-400 font-bold">{speedScale.toFixed(1)} × 10⁷ m/s</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={3.0}
              step={0.1}
              value={speedScale}
              onChange={(e) => setSpeedScale(Number(e.target.value))}
              className="w-full accent-cyan-400"
              aria-label="Electron speed in 10^7 m/s"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. MILLIKAN OIL-DROP EQUILIBRIUM SIMULATOR (Topic 1 · Mod 1.3)
// ============================================================================
export const OilDropEquilibriumSimulator: React.FC = () => {
  const st = useLabStyles();
  const [nElectrons, setNElectrons] = useState(3);
  const [massPg, setMassPg] = useState(4.9); // picograms = 10^-15 kg
  const [fieldKVm, setFieldKVm] = useState(100); // kV/m = 10^5 V/m

  const bal = useMemo(
    () =>
      computeMillikanDropBalance({
        dropletMassKg: massPg * 1e-15,
        chargeElectrons: nElectrons,
        electricFieldVPerM: fieldKVm * 1000,
      }),
    [massPg, nElectrons, fieldKVm]
  );

  const arrowRatio = bal.valid && bal.fGravityN > 0 ? Math.min(1.8, Math.max(0.15, bal.fElectricN / bal.fGravityN)) : 1;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase text-amber-400">
            <Sliders className="w-3.5 h-3.5" /> Interactive Lab 02 · Simplified Static Balance Model
          </span>
          <h4 className="text-base font-bold font-heading">Millikan Oil-Drop Equilibrium Simulator</h4>
        </div>
        {bal.valid && Number.isFinite(bal.balanceFieldVPerM) && (
          <button
            type="button"
            onClick={() => setFieldKVm(Math.min(250, Math.max(10, Math.round(bal.balanceFieldVPerM / 1000))))}
            className="min-h-[38px] px-3 py-1 rounded-lg bg-emerald-500 text-black text-xs font-bold cursor-pointer"
          >
            Auto-Balance (qE = mg)
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 320 175" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Oil droplet suspended between charged parallel plates under gravity and electric force">
            <rect x="0" y="0" width="320" height="175" fill={st.svgBg} />
            <rect x="30" y="18" width="260" height="12" rx="3" fill="#f43f5e" opacity="0.85" />
            <text x="160" y="13" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fb7185">
              Top Plate (+) · Pulls negative drop (q = −{nElectrons}e) UP
            </text>
            <rect x="30" y="145" width="260" height="12" rx="3" fill="#22d3ee" opacity="0.85" />
            <text x="160" y="169" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#22d3ee">
              Bottom Plate (−) · E = {(fieldKVm).toFixed(0)} kV/m downward
            </text>

            {/* Force vectors */}
            <line x1="160" y1="88" x2="160" y2={88 - arrowRatio * 28} stroke="#10b981" strokeWidth="2.8" />
            <text x="168" y={88 - arrowRatio * 20} fontSize="10" fontWeight="bold" fill="#10b981">
              qE ↑
            </text>
            <line x1="160" y1="88" x2="160" y2={88 + 28} stroke="#f59e0b" strokeWidth="2.8" />
            <text x="168" y="114" fontSize="10" fontWeight="bold" fill="#f59e0b">
              mg ↓
            </text>
            <circle cx="160" cy="88" r="10" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
            <text x="160" y="91.5" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#000">q</text>
          </svg>

          {bal.valid && (
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2 font-mono text-xs">
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">State (Idealized)</div>
                <div className={`font-bold ${bal.isBalanced ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {bal.motionState}
                </div>
              </div>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">Quantized Charge q = ne</div>
                <div className="font-bold text-cyan-400">{formatSci(bal.qC, 4)} C</div>
              </div>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">F_E vs Weight mg</div>
                <div className="font-bold">
                  {formatSci(bal.fElectricN, 3)} vs {formatSci(bal.fGravityN, 3)} N
                </div>
              </div>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">Required E_eq</div>
                <div className="font-bold text-emerald-400">{(bal.balanceFieldVPerM / 1000).toFixed(1)} kV/m</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Integer Excess Electrons n (q = ne)</span>
              <span className="font-bold text-amber-400">{nElectrons} e⁻</span>
            </div>
            <input type="range" min={1} max={10} step={1} value={nElectrons} onChange={(e) => setNElectrons(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Droplet Mass m</span>
              <span className="font-bold text-cyan-400">{massPg.toFixed(1)} pg (×10⁻¹⁵ kg)</span>
            </div>
            <input type="range" min={1} max={12} step={0.2} value={massPg} onChange={(e) => setMassPg(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Plate Field Magnitude E</span>
              <span className="font-bold text-emerald-400">{fieldKVm} kV/m</span>
            </div>
            <input type="range" min={10} max={250} step={2} value={fieldKVm} onChange={(e) => setFieldKVm(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <BlockMath math={String.raw`qE = mg \implies q = \frac{mg}{E} = ne \quad (\text{neglecting air buoyancy & Stokes drag})`} bare />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. ATOMIC SPECIES EXPLORER (Topic 1 · Mod 1.6)
// ============================================================================
export const AtomicSpeciesExplorer: React.FC = () => {
  const st = useLabStyles();
  const [protons, setProtons] = useState(11);
  const [neutrons, setNeutrons] = useState(12);
  const [electrons, setElectrons] = useState(10);

  const massNumber = protons + neutrons;
  const charge = protons - electrons;
  const res = useMemo(
    () => computeAtomComposition({ atomicNumber: protons, massNumber, charge }),
    [protons, massNumber, charge]
  );

  const presets = [
    { lbl: '¹²C', z: 6, n: 6, e: 6 },
    { lbl: '¹⁴C', z: 6, n: 8, e: 6 },
    { lbl: '²³Na⁺', z: 11, n: 12, e: 10 },
    { lbl: '¹⁶O²⁻', z: 8, n: 8, e: 10 },
    { lbl: '⁴⁰Ca', z: 20, n: 20, e: 20 },
    { lbl: '⁴⁰Ar', z: 18, n: 22, e: 18 },
  ];

  const chargeLabel =
    charge === 0 ? 'Neutral Atom' : charge > 0 ? `Cation (+${charge})` : `Anion (−${Math.abs(charge)})`;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 03 · Validated Z = 1..36 Dataset
          </span>
          <h4 className="text-base font-bold font-heading">Atomic Species &amp; Nuclide Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1">
          {presets.map((p) => (
            <button
              key={p.lbl}
              type="button"
              onClick={() => {
                setProtons(p.z);
                setNeutrons(p.n);
                setElectrons(p.e);
              }}
              className={`px-2 py-1 rounded text-xs font-mono cursor-pointer ${st.btnNeutral}`}
            >
              {p.lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-2.5">
          {!res.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 flex gap-2 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{res.error}</span>
            </div>
          ) : (
            <>
              <div className={`p-3.5 text-center space-y-1 ${st.inset}`}>
                <BlockMath
                  math={String.raw`{}^{${res.massNumber}}_{${res.atomicNumber}}\mathrm{${res.symbol}}${
                    res.charge === 0
                      ? ''
                      : res.charge > 0
                      ? `^{${res.charge === 1 ? '+' : `${res.charge}+`}}`
                      : `^{${Math.abs(res.charge) === 1 ? '-' : `${Math.abs(res.charge)}-`}}`
                  }`}
                  bare
                />
                <div className="text-sm font-bold text-amber-400">
                  {res.name} · {chargeLabel}
                </div>
              </div>
              <div className="grid grid-cols-2 min-[380px]:grid-cols-4 gap-2 font-mono text-xs text-center">
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">Z (Protons)</div>
                  <div className="text-base font-bold text-rose-400">{res.protons}</div>
                </div>
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">N (Neutrons)</div>
                  <div className="text-base font-bold text-amber-400">{res.neutrons}</div>
                </div>
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">Electrons</div>
                  <div className="text-base font-bold text-cyan-400">{res.electrons}</div>
                </div>
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">Mass No. A</div>
                  <div className="text-base font-bold text-emerald-400">{res.massNumber}</div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-6 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Protons (Atomic Number Z)</span>
              <span className="font-bold text-rose-400">
                {protons} ({ATOMIC_ELEMENTS_1_TO_36[protons - 1]?.symbol ?? `Z=${protons}`})
              </span>
            </div>
            <input type="range" min={1} max={36} step={1} value={protons} onChange={(e) => setProtons(Number(e.target.value))} className="w-full accent-rose-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Neutrons N</span>
              <span className="font-bold text-amber-400">{neutrons}</span>
            </div>
            <input type="range" min={0} max={50} step={1} value={neutrons} onChange={(e) => setNeutrons(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Electrons (e⁻)</span>
              <span className="font-bold text-cyan-400">{electrons}</span>
            </div>
            <input type="range" min={0} max={36} step={1} value={electrons} onChange={(e) => setElectrons(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. RUTHERFORD COULOMB SCATTERING SIMULATOR (Topic 2 · Mod 2.2 & 2.6)
// ============================================================================
export const RutherfordScatteringSimulator: React.FC = () => {
  const st = useLabStyles();
  const [targetZ, setTargetZ] = useState(79); // Gold by default
  const [energyMeV, setEnergyMeV] = useState(5.5);
  const [impactFm, setImpactFm] = useState(40);

  const scat = useMemo(
    () =>
      computeRutherfordScattering({
        targetZ,
        alphaEnergyMeV: energyMeV,
        impactParamFm: impactFm,
      }),
    [targetZ, energyMeV, impactFm]
  );

  // Compute physical hyperbolic deflection asymptote in SVG space
  const nucX = 175;
  const nucY = 98;
  const bPx = Math.min(72, impactFm * 0.45);
  const thetaRad = (scat.thetaDeg * Math.PI) / 180;
  const startY = nucY - bPx;
  const turnX = nucX - Math.min(55, (scat.rClosestFm / 200) * 32);
  const outX = nucX + Math.cos(thetaRad) * 145;
  const outY = startY - Math.sin(thetaRad) * 145;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 04 · Classical Repulsive Coulomb Model
          </span>
          <h4 className="text-base font-bold font-heading">Rutherford α-Scattering Simulator</h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs">
          {[
            { lbl: 'Al (13)', z: 13 },
            { lbl: 'Cu (29)', z: 29 },
            { lbl: 'Ag (47)', z: 47 },
            { lbl: 'Au (79)', z: 79 },
          ].map((m) => (
            <button
              key={m.z}
              type="button"
              onClick={() => setTargetZ(m.z)}
              className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer border ${
                targetZ === m.z ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
              }`}
            >
              {m.lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 360 190" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Rutherford alpha particle Coulomb hyperbolic trajectory past nucleus">
            <rect x="0" y="0" width="360" height="190" fill={st.svgBg} />
            <line x1="15" y1={nucY} x2="345" y2={nucY} stroke={st.gridLine} strokeDasharray="4 4" />
            <circle cx={nucX} cy={nucY} r="7" fill="#f59e0b" />
            <text x={nucX} y={nucY + 18} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#f59e0b">
              Nucleus (+{targetZ}e)
            </text>
            {/* Impact parameter bracket */}
            <line x1="35" y1={startY} x2="35" y2={nucY} stroke="#10b981" strokeWidth="1.4" />
            <text x="40" y={(startY + nucY) / 2 + 3} fontSize="9" fill="#10b981" fontFamily="monospace">
              b={impactFm} fm
            </text>
            {/* Schematic trajectory */}
            {impactFm === 0 ? (
              <path d={`M 20 ${nucY} L ${turnX} ${nucY} L 20 ${nucY + 3}`} fill="none" stroke="#fb7185" strokeWidth="2.6" />
            ) : (
              <path
                d={`M 20 ${startY.toFixed(1)} Q ${nucX - 18} ${startY.toFixed(1)} ${outX.toFixed(1)} ${outY.toFixed(1)}`}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.6"
              />
            )}
            <text x="20" y="20" fontSize="10" fontWeight="bold" fill="#22d3ee">
              θ = {scat.thetaDeg.toFixed(1)}°
            </text>
          </svg>

          <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 font-mono text-xs">
            <div className={`p-2.5 ${st.inset}`}>
              <div className="text-[10px] opacity-70 uppercase">Scattering Angle θ</div>
              <div className="font-bold text-cyan-400">{scat.thetaDeg.toFixed(2)}°</div>
            </div>
            <div className={`p-2.5 ${st.inset}`}>
              <div className="text-[10px] opacity-70 uppercase">Head-On r_min</div>
              <div className="font-bold text-amber-400">{scat.rMinHeadOnFm.toFixed(1)} fm</div>
            </div>
            <div className={`p-2.5 ${st.inset}`}>
              <div className="text-[10px] opacity-70 uppercase">Trajectory Closest r</div>
              <div className="font-bold text-emerald-400">{scat.rClosestFm.toFixed(1)} fm</div>
            </div>
          </div>
          <p className="text-[12px] opacity-75">
            Trajectory shown uses classical Rutherford point-charge scattering (<InlineMath math="\cot(\theta/2) = 2b/r_{\min}" />), ignoring nuclear recoil and short-range nuclear forces.
          </p>
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Impact Parameter b</span>
              <span className="font-bold text-emerald-400">{impactFm} fm</span>
            </div>
            <input type="range" min={0} max={180} step={2} value={impactFm} onChange={(e) => setImpactFm(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>α Kinetic Energy K</span>
              <span className="font-bold text-cyan-400">{energyMeV.toFixed(1)} MeV</span>
            </div>
            <input type="range" min={2.0} max={12.0} step={0.5} value={energyMeV} onChange={(e) => setEnergyMeV(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Nuclear Charge Z</span>
              <span className="font-bold text-amber-400">Z = {targetZ}</span>
            </div>
            <input type="range" min={13} max={92} step={1} value={targetZ} onChange={(e) => setTargetZ(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
        </div>
      </div>
    </div>
  );
};
