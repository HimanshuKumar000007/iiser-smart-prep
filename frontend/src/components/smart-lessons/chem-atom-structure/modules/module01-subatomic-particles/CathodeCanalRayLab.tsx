import React, { useState, useEffect } from 'react';
import { Zap, Play, Pause, RotateCcw, Atom } from 'lucide-react';
import {
  ATOM_CONSTANTS,
  computeAtomComposition,
  computeCathodeRayKinematics,
  formatSci,
} from '../../atomEngine';

type LabMode = 'cathode_ray' | 'particles' | 'atom_builder';

export const CathodeCanalRayLab: React.FC = () => {
  const [mode, setMode] = useState<LabMode>('cathode_ray');

  // Mode A: Cathode Ray controls
  const [eFieldKVPerM, setEFieldKVPerM] = useState(12); // -25 to +25 kV/m
  const [bFieldMT, setBFieldMT] = useState(0.8); // -2.5 to +2.5 mT
  const [isPlaying, setIsPlaying] = useState(true);
  const [pulsePhase, setPulsePhase] = useState(0);

  // Mode B: Particle selector
  const [selectedParticle, setSelectedParticle] = useState<'e' | 'p' | 'n' | 'alpha' | 'heplus'>('e');

  // Mode C: Atom & Ion builder
  const [protonsZ, setProtonsZ] = useState(6);
  const [neutronsN, setNeutronsN] = useState(6);
  const [chargeZ, setChargeZ] = useState(0);

  useEffect(() => {
    if (!isPlaying || mode !== 'cathode_ray') return;
    const t = setInterval(() => setPulsePhase((p) => (p + 0.06) % 1), 45);
    return () => clearInterval(t);
  }, [isPlaying, mode]);

  const kin = computeCathodeRayKinematics({
    electricFieldVPerM: eFieldKVPerM * 1000,
    magneticFieldTesla: bFieldMT * 1e-3,
  });

  // Normalized screen deflection in SVG coordinates (-45 .. +45 px)
  const netRatio = Math.max(-1, Math.min(1, (-eFieldKVPerM + bFieldMT * 15) / 28));
  const endY = 95 + netRatio * 42;

  const particles = {
    e: { label: 'Electron (e⁻)', chargeC: -ATOM_CONSTANTS.e, massKg: ATOM_CONSTANTS.m_e, relDeflect: 1.0, dir: 'Toward + plate (cathode ray)', qSign: '−e' },
    p: { label: 'Proton (p⁺ / H⁺)', chargeC: ATOM_CONSTANTS.e, massKg: ATOM_CONSTANTS.m_p, relDeflect: -ATOM_CONSTANTS.m_e / ATOM_CONSTANTS.m_p, dir: 'Toward − plate (1/1836 deflection of e⁻)', qSign: '+e' },
    n: { label: 'Neutron (n⁰)', chargeC: 0, massKg: ATOM_CONSTANTS.m_n, relDeflect: 0, dir: 'Undeflected (zero electric/magnetic force)', qSign: '0' },
    alpha: { label: 'Alpha particle (⁴He²⁺)', chargeC: 2 * ATOM_CONSTANTS.e, massKg: 4 * ATOM_CONSTANTS.m_p, relDeflect: -0.5 * (ATOM_CONSTANTS.m_e / ATOM_CONSTANTS.m_p), dir: 'Toward − plate (~1/3672 deflection of e⁻)', qSign: '+2e' },
    heplus: { label: 'Canal-ray ion (⁴He⁺)', chargeC: ATOM_CONSTANTS.e, massKg: 4 * ATOM_CONSTANTS.m_p, relDeflect: -0.25 * (ATOM_CONSTANTS.m_e / ATOM_CONSTANTS.m_p), dir: 'Toward − plate (gas-dependent q/m)', qSign: '+e' },
  };
  const activePart = particles[selectedParticle];

  const atomComp = computeAtomComposition({
    atomicNumber: protonsZ,
    massNumber: protonsZ + neutronsN,
    charge: chargeZ,
  });

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Zap className="w-4 h-4" />
            Interactive Lab 01 · Cathode &amp; Canal Ray Discovery Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore crossed electric/magnetic electron deflection, subatomic charge-to-mass ratios, and nuclide composition.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEFieldKVPerM(12);
            setBFieldMT(0.8);
            setSelectedParticle('e');
            setProtonsZ(6);
            setNeutronsN(6);
            setChargeZ(0);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[
          { id: 'cathode_ray' as const, label: 'Mode A · Cathode Ray Tube' },
          { id: 'particles' as const, label: 'Mode B · Charge & Mass Ratio' },
          { id: 'atom_builder' as const, label: 'Mode C · Atom & Ion Builder' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              mode === m.id
                ? 'bg-cyan-500 text-black font-bold shadow'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'cathode_ray' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050914] p-3">
            <svg viewBox="0 0 460 190" className="w-full h-auto block" role="img" aria-label="Cathode ray tube electric and magnetic deflection diagram">
              {/* Evacuated Glass Tube */}
              <rect x="20" y="38" width="420" height="114" rx="22" fill="rgba(14,165,233,0.04)" stroke="rgba(148,163,184,0.35)" strokeWidth="1.5" />
              {/* Cathode & Perforated Anode */}
              <rect x="44" y="64" width="10" height="62" rx="2" fill="#38bdf8" />
              <text x="49" y="56" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="monospace">Cathode (−)</text>
              <rect x="112" y="60" width="8" height="27" fill="#f59e0b" />
              <rect x="112" y="103" width="8" height="27" fill="#f59e0b" />
              <text x="116" y="53" fill="#f59e0b" fontSize="9" textAnchor="middle" fontFamily="monospace">Anode (+)</text>

              {/* Parallel Deflection Plates */}
              <rect x="170" y="48" width="120" height="7" rx="2" fill={eFieldKVPerM >= 0 ? '#f43f5e' : '#38bdf8'} opacity="0.8" />
              <rect x="170" y="135" width="120" height="7" rx="2" fill={eFieldKVPerM >= 0 ? '#38bdf8' : '#f43f5e'} opacity="0.8" />
              <text x="230" y="30" fill="#cbd5e1" fontSize="9" textAnchor="middle" fontFamily="monospace">
                E = {eFieldKVPerM} kV/m · B = {bFieldMT.toFixed(1)} mT
              </text>

              {/* Fluorescent ZnS Screen */}
              <path d="M 418 46 Q 434 95 418 144" fill="none" stroke="#4ade80" strokeWidth="4" />
              <text x="415" y="168" fill="#4ade80" fontSize="8.5" textAnchor="end" fontFamily="monospace">ZnS Screen</text>

              {/* Undeflected dashed axis */}
              <line x1="54" y1="95" x2="424" y2="95" stroke="rgba(255,255,255,0.16)" strokeDasharray="4 4" />

              {/* Beam trajectory */}
              <path
                d={`M 54 95 L 170 95 Q 245 95 290 ${(95 + endY) / 2} L 422 ${endY}`}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.5"
              />
              {/* Animated electron pulse */}
              <circle
                cx={54 + pulsePhase * 368}
                cy={
                  pulsePhase < 0.31
                    ? 95
                    : pulsePhase < 0.64
                    ? 95 + (endY - 95) * Math.pow((pulsePhase - 0.31) / 0.33, 1.5) * 0.55
                    : 95 + (endY - 95) * (0.55 + ((pulsePhase - 0.64) / 0.36) * 0.45)
                }
                r="4"
                fill="#67e8f9"
              />
              <circle cx="422" cy={endY} r="5.5" fill="#4ade80" />
            </svg>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1 pt-2">
              <span>Electron motion: Cathode → Anode (opposite conventional current)</span>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Electric Field E (kV/m)</span>
                  <span className="font-mono text-cyan-300">{eFieldKVPerM} kV/m</span>
                </div>
                <input
                  type="range"
                  min={-25}
                  max={25}
                  step={1}
                  value={eFieldKVPerM}
                  onChange={(e) => setEFieldKVPerM(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Crossed Magnetic Field B (mT)</span>
                  <span className="font-mono text-amber-300">{bFieldMT.toFixed(1)} mT</span>
                </div>
                <input
                  type="range"
                  min={-2.5}
                  max={2.5}
                  step={0.1}
                  value={bFieldMT}
                  onChange={(e) => setBFieldMT(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEFieldKVPerM((v) => -v)}
                  className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
                >
                  Reverse E Polarity
                </button>
                <button
                  type="button"
                  onClick={() => setBFieldMT((v) => -v)}
                  className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
                >
                  Reverse B Field
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3.5 text-xs space-y-1.5 font-mono">
              <div className="text-emerald-300 font-bold">Crossed-Field Velocity Selector</div>
              <div className="text-slate-300">e/m_e = {formatSci(kin.eOverM, 5)} C/kg</div>
              <div className="text-slate-300">
                Balanced speed |E/B| = {Math.abs(bFieldMT) > 0.05 ? `${formatSci(kin.balancedSpeed, 3)} m/s` : '∞ (B ≈ 0)'}
              </div>
              <div className="text-slate-400 text-[11px] font-sans">
                {Math.abs(netRatio) < 0.06
                  ? 'Electric and magnetic deflections nearly cancel (straight undeflected spot!).'
                  : netRatio < 0
                  ? 'Beam deflects upward toward the upper positive plate region.'
                  : 'Beam deflects downward toward the lower plate region.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'particles' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(particles) as (keyof typeof particles)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSelectedParticle(k)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                  selectedParticle === k
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {particles[k].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">Charge</div>
              <div className="text-white font-bold text-sm mt-1">
                {activePart.qSign} ({formatSci(activePart.chargeC, 4)} C)
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">Mass</div>
              <div className="text-cyan-300 font-bold text-sm mt-1">
                {formatSci(activePart.massKg, 5)} kg
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">|q|/m Ratio</div>
              <div className="text-amber-300 font-bold text-sm mt-1">
                {activePart.chargeC === 0 ? '0 C/kg' : `${formatSci(Math.abs(activePart.chargeC) / activePart.massKg, 4)} C/kg`}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="text-slate-400">Deflection Behaviour</div>
              <div className="text-emerald-300 font-semibold text-xs font-sans mt-1">
                {activePart.dir}
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            Note: Canal rays consist of positive gas ions formed by electron-impact ionization of residual gas — only hydrogen discharge yields predominantly protons (p⁺).
          </p>
        </div>
      )}

      {mode === 'atom_builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Protons Z (Atomic Number)</span>
                <span className="font-mono text-rose-300">{protonsZ}</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={protonsZ}
                onChange={(e) => setProtonsZ(Number(e.target.value))}
                className="w-full accent-rose-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Neutrons N</span>
                <span className="font-mono text-slate-300">{neutronsN}</span>
              </div>
              <input
                type="range"
                min={0}
                max={36}
                value={neutronsN}
                onChange={(e) => setNeutronsN(Number(e.target.value))}
                className="w-full accent-slate-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Ionic Charge z</span>
                <span className="font-mono text-cyan-300">
                  {chargeZ > 0 ? `+${chargeZ}` : chargeZ}
                </span>
              </div>
              <input
                type="range"
                min={-4}
                max={4}
                value={chargeZ}
                onChange={(e) => setChargeZ(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: '¹²C', z: 6, n: 6, c: 0 },
                { label: '¹⁴C (Isotope)', z: 6, n: 8, c: 0 },
                { label: '²³Na⁺', z: 11, n: 12, c: 1 },
                { label: '³⁵Cl⁻', z: 17, n: 18, c: -1 },
                { label: '²⁷Al³⁺', z: 13, n: 14, c: 3 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setProtonsZ(p.z);
                    setNeutronsN(p.n);
                    setChargeZ(p.c);
                  }}
                  className="px-2 py-1 rounded-md bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-[11px] text-slate-200 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#050914] p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center">
                <Atom className="w-8 h-8 text-cyan-300" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-mono">Nuclide Representation</div>
                <div className="text-2xl font-bold text-white font-mono">
                  {atomComp.valid ? atomComp.nuclideText : 'Invalid Ion'}
                </div>
                <div className="text-xs text-cyan-300">
                  {atomComp.valid ? atomComp.name : atomComp.error}
                </div>
              </div>
            </div>
            {atomComp.valid && (
              <div className="grid grid-cols-3 gap-2 pt-2 text-center font-mono text-xs">
                <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20">
                  <div className="text-rose-300 text-lg font-bold">{atomComp.protons}</div>
                  <div className="text-slate-400">Protons (Z)</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-500/10 border border-slate-500/20">
                  <div className="text-slate-200 text-lg font-bold">{atomComp.neutrons}</div>
                  <div className="text-slate-400">Neutrons (N)</div>
                </div>
                <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                  <div className="text-cyan-300 text-lg font-bold">{atomComp.electrons}</div>
                  <div className="text-slate-400">Electrons (Z−z)</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
