import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Magnet,
  Compass,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Thermometer,
  ShieldAlert,
  ArrowRight,
  CircleDot,
  Clock,
  Waves,
  RefreshCw,
  Box,
  Disc,
  Spline,
  Sliders,
  Scale,
  Zap,
  Split,
  Atom,
  Wind,
  Gauge,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type MagnetismSimMode =
  | 'bar_magnet'           // Sim A: Interactive Bar Magnet (Poles, m vector S->N, lines)
  | 'closed_loops'         // Sim B: Continuous Closed Loops & Monopole Impossibility
  | 'dipole_field_vector'  // Sim C: Dipole Field Explorer (2D vectors, Br, Btheta, net)
  | 'axial_vs_equatorial'  // Sim D: Axial vs Equatorial Field (2:1 ratio, direction)
  | 'dipole_torque_energy' // Sim E: Vector Torque & Potential Energy (tau = m x B, U = -m.B)
  | 'magnetic_flux'        // Sim F: Magnetic Flux Calculator (Phi = B A cos theta)
  | 'gauss_law'            // Sim G: Gauss's Law for Magnetism (oint B.dA = 0)
  | 'electric_vs_magnetic' // Sim H: Electric vs Magnetic Gauss's Law Dual View
  | 'magnetisation_explorer'// Sim I: Magnetisation Explorer (M = m_net / V)
  | 'b_h_m_vectors'        // Sim J: B, H, and M Vector Addition (B = mu_0(H + M))
  | 'linear_materials'     // Sim K: Linear Material Comparison (B-H slopes)
  | 'material_force'       // Sim L: Material Response in Non-Uniform Field
  | 'curies_law'           // Sim M: Curie's Law Explorer (chi = C/T, thermal agitation)
  | 'ferro_domains'        // Sim N: Ferromagnetic Domain Dynamics (Wall motion & rotation)
  | 'hysteresis_loop'      // Sim O: B-H Hysteresis Loop (H in A/m, B in T, Br, Hc)
  | 'soft_vs_hard'         // Sim P: Soft vs Hard Magnetic Materials Comparison
  | 'hysteresis_loss';     // Sim Q: Energy Loss & Thermal Heat Calculator

interface InteractiveMagnetismVisualizerProps {
  initialMode?: MagnetismSimMode;
  onModeChange?: (mode: MagnetismSimMode) => void;
  className?: string;
}

export const InteractiveMagnetismVisualizer: React.FC<InteractiveMagnetismVisualizerProps> = ({
  initialMode = 'bar_magnet',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<MagnetismSimMode>(initialMode);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [animTime, setAnimTime] = useState<number>(0);

  // Animation frame loop
  useEffect(() => {
    let animId: number;
    if (isRunning) {
      const loop = () => {
        setAnimTime(t => t + 0.03);
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(animId);
  }, [isRunning]);

  // Mode Selection Handler
  const handleSelectMode = (mode: MagnetismSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // ── Mode A: Bar Magnet ──────────────────────────────────────────────
  const [magnetAngleA, setMagnetAngleA] = useState<number>(0); // degrees
  const [poleStrengthA, setPoleStrengthA] = useState<number>(10); // A.m
  const [magnetLengthA, setMagnetLengthA] = useState<number>(0.10); // m

  // ── Mode B: Closed Loops & Monopole Impossibility ────────────────────
  const [isCutB, setIsCutB] = useState<boolean>(false);

  // ── Mode C: Dipole Field Explorer ───────────────────────────────────
  const [radiusC, setRadiusC] = useState<number>(0.15); // m
  const [thetaDegC, setThetaDegC] = useState<number>(45); // degrees
  const [dipoleMomC, setDipoleMomC] = useState<number>(1.2); // A.m^2

  // ── Mode D: Axial vs Equatorial ─────────────────────────────────────
  const [distanceD, setDistanceD] = useState<number>(0.20); // m
  const [dipoleMomD, setDipoleMomD] = useState<number>(0.8); // A.m^2

  // ── Mode E: Dipole Torque & Potential Energy ────────────────────────
  const [dipoleAngleE, setDipoleAngleE] = useState<number>(30); // degrees
  const [fieldBE, setFieldBE] = useState<number>(0.4); // Tesla
  const [dipoleMomE, setDipoleMomE] = useState<number>(1.5); // A.m^2

  // ── Mode F: Magnetic Flux Calculator ────────────────────────────────
  const [loopAngleF, setLoopAngleF] = useState<number>(30); // degrees with normal
  const [loopAreaF, setLoopAreaF] = useState<number>(0.05); // m^2
  const [fieldBF, setFieldBF] = useState<number>(0.8); // Tesla

  // ── Mode G: Gauss's Law for Magnetism ───────────────────────────────
  const [surfaceTypeG, setSurfaceTypeG] = useState<'box' | 'cylinder' | 'sphere'>('box');

  // ── Mode H: Electric vs Magnetic Gauss Dual ─────────────────────────
  const [chargeSignH, setChargeSignH] = useState<1 | -1>(1);

  // ── Mode I: Magnetisation Explorer ──────────────────────────────────
  const [dipoleDensityI, setDipoleDensityI] = useState<number>(80); // % aligned
  const [tempKelvinI, setTempKelvinI] = useState<number>(300); // K

  // ── Mode J: B, H, M Vectors ─────────────────────────────────────────
  const [intensityHJ, setIntensityHJ] = useState<number>(2000); // A/m
  const [susceptibilityJ, setSusceptibilityJ] = useState<number>(500); // dimensionless

  // ── Mode K: Linear Material Comparison ──────────────────────────────
  const [matTypeK, setMatTypeK] = useState<'vacuum' | 'diamagnetic' | 'paramagnetic'>('paramagnetic');

  // ── Mode L: Material Force in Inhomogeneous Field ───────────────────
  const [matTypeL, setMatTypeL] = useState<'diamagnetic' | 'paramagnetic' | 'ferromagnetic'>('diamagnetic');

  // ── Mode M: Curie's Law Explorer ────────────────────────────────────
  const [curieTempM, setCurieTempM] = useState<number>(300); // K
  const [curieFieldM, setCurieFieldM] = useState<number>(0.5); // T

  // ── Mode N: Ferromagnetic Domain Dynamics ───────────────────────────
  const [domainFieldN, setDomainFieldN] = useState<number>(0); // applied H (0 to 100)

  // ── Mode O: B-H Hysteresis Loop Explorer ────────────────────────────
  const [driveHO, setDriveHO] = useState<number>(0); // -100 to +100

  // ── Mode P: Soft vs Hard Magnets ────────────────────────────────────
  const [compareMatP, setCompareMatP] = useState<'soft_iron' | 'alnico' | 'both'>('both');

  // ── Mode Q: Magnetic Energy Loss & Thermal Heat ─────────────────────
  const [coreVolQ, setCoreVolQ] = useState<number>(0.002); // m^3
  const [freqQ, setFreqQ] = useState<number>(50); // Hz
  const [loopAreaQ, setLoopAreaQ] = useState<number>(250); // J/m^3
  const [durationSecQ, setDurationSecQ] = useState<number>(3600); // seconds (1 hr)

  return (
    <div className={`bg-[#080C1F] border border-white/10 rounded-2xl p-4 sm:p-6 text-white shadow-2xl ${className}`}>
      {/* Visualizer Studio Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-heading text-white flex items-center gap-2">
              Magnetism & Matter Visualizer Studio
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold">
                17 Simulations Active
              </span>
            </h2>
          </div>
          <p className="text-xs text-white/60 mt-1">
            Real-time interactive bar magnets, dipole fields, Gauss’s law flux conservation, B-H-M vectors, Curie’s law, domains, and B-H hysteresis loss.
          </p>
        </div>

        <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
              isRunning
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30'
            }`}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isRunning ? 'Pause Sim' : 'Play Sim'}
          </button>
          <button
            onClick={() => setAnimTime(0)}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer"
            title="Reset Time"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 17 Simulation Mode Selection Chips */}
      <div className="py-3 overflow-x-auto scrollbar-thin flex gap-1.5 border-b border-white/10">
        {[
          { id: 'bar_magnet', label: 'A: Bar Magnet', icon: Magnet },
          { id: 'closed_loops', label: 'B: Closed Loops & Monopoles', icon: RefreshCw },
          { id: 'dipole_field_vector', label: 'C: Dipole Field (r, θ)', icon: Spline },
          { id: 'axial_vs_equatorial', label: 'D: Axial vs Equatorial', icon: Split },
          { id: 'dipole_torque_energy', label: 'E: Torque & Energy', icon: Compass },
          { id: 'magnetic_flux', label: 'F: Magnetic Flux', icon: Waves },
          { id: 'gauss_law', label: "G: Gauss's Law ∮B·dA=0", icon: Box },
          { id: 'electric_vs_magnetic', label: 'H: Electric vs Magnetic', icon: Scale },
          { id: 'magnetisation_explorer', label: 'I: Magnetisation M', icon: Layers },
          { id: 'b_h_m_vectors', label: 'J: B, H, and M Vectors', icon: Activity },
          { id: 'linear_materials', label: 'K: Linear Media B-H', icon: TrendingUp },
          { id: 'material_force', label: 'L: Force in Gradient', icon: Wind },
          { id: 'curies_law', label: "M: Curie's Law χ=C/T", icon: Thermometer },
          { id: 'ferro_domains', label: 'N: Magnetic Domains', icon: Disc },
          { id: 'hysteresis_loop', label: 'O: B-H Hysteresis Loop', icon: Gauge },
          { id: 'soft_vs_hard', label: 'P: Soft vs Hard Magnets', icon: ShieldAlert },
          { id: 'hysteresis_loss', label: 'Q: Energy Loss Calculator', icon: Zap }
        ].map(item => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectMode(item.id as MagnetismSimMode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition cursor-pointer ${
                isActive
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-950/40'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Viewport & Controls Grid */}
      <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left/Center: Visual Stage (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950/80 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
          
          {/* SIM A: Bar Magnet */}
          {activeMode === 'bar_magnet' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                <defs>
                  <marker id="arrow-n" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
                  </marker>
                  <marker id="arrow-s" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
                  </marker>
                  <marker id="arrow-m" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
                  </marker>
                </defs>

                {/* Closed Magnetic Field Lines (Outer loops) */}
                <g opacity="0.45" stroke="#f59e0b" strokeWidth="1.5" fill="none">
                  {[-60, -35, 35, 60].map((dy, i) => (
                    <path
                      key={i}
                      d={`M ${200 + 70 * Math.cos(magnetAngleA * Math.PI/180)}, ${150 + 70 * Math.sin(magnetAngleA * Math.PI/180)} C ${200 + dy * 2}, ${150 + dy * 2.5} ${200 - dy * 2}, ${150 - dy * 2.5} ${200 - 70 * Math.cos(magnetAngleA * Math.PI/180)}, ${150 - 70 * Math.sin(magnetAngleA * Math.PI/180)}`}
                    />
                  ))}
                </g>

                {/* Rotating Bar Magnet */}
                <g transform={`translate(200, 150) rotate(${magnetAngleA})`}>
                  {/* South Pole (Blue) */}
                  <rect x="-80" y="-20" width="80" height="40" rx="4" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
                  <text x="-40" y="6" textAnchor="middle" fill="#93c5fd" fontWeight="bold" fontSize="16">S</text>

                  {/* North Pole (Red) */}
                  <rect x="0" y="-20" width="80" height="40" rx="4" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
                  <text x="40" y="6" textAnchor="middle" fill="#fca5a5" fontWeight="bold" fontSize="16">N</text>

                  {/* Internal Dipole Moment Vector (m from S to N) */}
                  <line x1="-50" y1="0" x2="50" y2="0" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow-m)" />
                  <text x="0" y="-8" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="bold">m (S → N)</text>
                </g>

                {/* Compass Needle (Sampled at x=320, y=100) */}
                <g transform="translate(320, 100)">
                  <circle cx="0" cy="0" r="18" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
                  <path d="M 0 -14 L 4 0 L -4 0 Z" fill="#ef4444" />
                  <path d="M 0 14 L 4 0 L -4 0 Z" fill="#3b82f6" />
                  <circle cx="0" cy="0" r="2" fill="#fff" />
                  <text x="0" y="28" textAnchor="middle" fill="#94a3b8" fontSize="9">Compass</text>
                </g>
              </svg>
              <div className="text-[11px] text-amber-400 font-mono text-center">
                Magnetic Dipole Moment: m = q_m(2l) = {(poleStrengthA * magnetLengthA).toFixed(3)} A·m²
              </div>
            </div>
          )}

          {/* SIM B: Closed Loops & Monopole Impossibility */}
          {activeMode === 'closed_loops' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                {!isCutB ? (
                  // Intact Bar Magnet
                  <g transform="translate(200, 150)">
                    <rect x="-90" y="-22" width="90" height="44" rx="4" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
                    <text x="-45" y="6" textAnchor="middle" fill="#93c5fd" fontWeight="bold" fontSize="18">S</text>
                    <rect x="0" y="-22" width="90" height="44" rx="4" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
                    <text x="45" y="6" textAnchor="middle" fill="#fca5a5" fontWeight="bold" fontSize="18">N</text>
                    {/* Continuous Loop Paths */}
                    <path d="M 70 -22 C 70 -80, -70 -80, -70 -22" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />
                    <path d="M 70 22 C 70 80, -70 80, -70 22" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />
                    {/* Internal line from S to N */}
                    <line x1="-70" y1="0" x2="70" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                    <text x="0" y="95" textAnchor="middle" fill="#94a3b8" fontSize="11">Single Dipole: Intact Magnet</text>
                  </g>
                ) : (
                  // Cut in Half: Two Separate Dipoles
                  <g transform="translate(200, 150)">
                    {/* Left Magnet */}
                    <g transform="translate(-60, 0)">
                      <rect x="-45" y="-20" width="45" height="40" rx="3" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
                      <text x="-22" y="5" textAnchor="middle" fill="#93c5fd" fontWeight="bold" fontSize="14">S</text>
                      <rect x="0" y="-20" width="45" height="40" rx="3" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
                      <text x="22" y="5" textAnchor="middle" fill="#fca5a5" fontWeight="bold" fontSize="14">N</text>
                    </g>
                    {/* Right Magnet */}
                    <g transform="translate(60, 0)">
                      <rect x="-45" y="-20" width="45" height="40" rx="3" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
                      <text x="-22" y="5" textAnchor="middle" fill="#93c5fd" fontWeight="bold" fontSize="14">S</text>
                      <rect x="0" y="-20" width="45" height="40" rx="3" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
                      <text x="22" y="5" textAnchor="middle" fill="#fca5a5" fontWeight="bold" fontSize="14">N</text>
                    </g>
                    {/* Cut Plane Indicator */}
                    <line x1="0" y1="-50" x2="0" y2="50" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
                    <text x="0" y="80" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="bold">Cut Face: New N & S Formed!</text>
                    <text x="0" y="98" textAnchor="middle" fill="#94a3b8" fontSize="10">Isolated monopoles CANNOT exist (∮B·dA = 0)</text>
                  </g>
                )}
              </svg>
              <button
                onClick={() => setIsCutB(!isCutB)}
                className="mt-2 px-4 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:bg-amber-500/30 transition cursor-pointer"
              >
                {isCutB ? 'Restore Intact Magnet' : 'Cut Magnet Transversely'}
              </button>
            </div>
          )}

          {/* SIM C: Dipole Field Explorer (r, theta) */}
          {activeMode === 'dipole_field_vector' && (() => {
            const rad = thetaDegC * Math.PI / 180;
            const Br = (1e-7 * 2 * dipoleMomC * Math.cos(rad)) / Math.pow(radiusC, 3);
            const Btheta = (1e-7 * dipoleMomC * Math.sin(rad)) / Math.pow(radiusC, 3);
            const Bnet = (1e-7 * dipoleMomC * Math.sqrt(1 + 3 * Math.pow(Math.cos(rad), 2))) / Math.pow(radiusC, 3);
            const tanAlpha = 0.5 * Math.tan(rad);
            const alphaDeg = Math.atan(tanAlpha) * 180 / Math.PI;

            // Coordinate mapping
            const scaleR = 120 / 0.25; // max radius 0.25m -> 120px
            const px = 200 + radiusC * scaleR * Math.cos(rad - Math.PI/2);
            const py = 150 + radiusC * scaleR * Math.sin(rad - Math.PI/2);

            return (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                  {/* Dipole at Center Aligned Along Vertical Axis */}
                  <g transform="translate(200, 150)">
                    <line x1="0" y1="25" x2="0" y2="-25" stroke="#f59e0b" strokeWidth="4" />
                    <circle cx="0" cy="25" r="5" fill="#3b82f6" />
                    <circle cx="0" cy="-25" r="5" fill="#ef4444" />
                    <text x="-12" y="28" fill="#93c5fd" fontSize="10" fontWeight="bold">S</text>
                    <text x="-12" y="-22" fill="#fca5a5" fontSize="10" fontWeight="bold">N</text>
                  </g>

                  {/* Position Vector r */}
                  <line x1="200" y1="150" x2={px} y2={py} stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />

                  {/* Field Point */}
                  <circle cx={px} cy={py} r="5" fill="#10b981" />
                  <text x={px + 8} y={py - 8} fill="#34d399" fontSize="10" fontWeight="bold">P(r, θ)</text>

                  {/* Net B Vector */}
                  <line
                    x1={px}
                    y1={py}
                    x2={px + 35 * Math.cos((thetaDegC + alphaDeg - 90) * Math.PI / 180)}
                    y2={py + 35 * Math.sin((thetaDegC + alphaDeg - 90) * Math.PI / 180)}
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />
                </svg>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-center w-full max-w-sm mt-1">
                  <div className="bg-slate-900 p-1.5 rounded border border-white/5">
                    B_r: {(Br * 1e6).toFixed(1)} µT
                  </div>
                  <div className="bg-slate-900 p-1.5 rounded border border-white/5">
                    B_θ: {(Btheta * 1e6).toFixed(1)} µT
                  </div>
                  <div className="bg-slate-900 p-1.5 rounded border border-white/5 col-span-2 text-amber-300 font-bold">
                    B_net: {(Bnet * 1e6).toFixed(1)} µT | tan(α) = 0.5 tan(θ) → α = {alphaDeg.toFixed(1)}°
                  </div>
                </div>
              </div>
            );
          })()}

          {/* SIM D: Axial vs Equatorial */}
          {activeMode === 'axial_vs_equatorial' && (() => {
            const Bax = (1e-7 * 2 * dipoleMomD) / Math.pow(distanceD, 3);
            const Beq = (1e-7 * dipoleMomD) / Math.pow(distanceD, 3);
            const ratio = Bax / Beq;

            return (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                  {/* Central Dipole */}
                  <g transform="translate(200, 150)">
                    <rect x="-8" y="-30" width="16" height="30" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1" />
                    <rect x="-8" y="0" width="16" height="30" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1" />
                    <text x="0" y="-12" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">N</text>
                    <text x="0" y="18" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">S</text>
                  </g>

                  {/* Axial Field Point (Top) */}
                  <circle cx="200" cy="50" r="4" fill="#ef4444" />
                  <line x1="200" y1="50" x2="200" y2="15" stroke="#ef4444" strokeWidth="3" />
                  <text x="210" y="35" fill="#fca5a5" fontSize="11" fontWeight="bold">B_axial (|| m)</text>
                  <text x="210" y="48" fill="#94a3b8" fontSize="9">{(Bax * 1e6).toFixed(1)} µT</text>

                  {/* Equatorial Field Point (Right) */}
                  <circle cx="320" cy="150" r="4" fill="#3b82f6" />
                  <line x1="320" y1="150" x2="320" y2="175" stroke="#3b82f6" strokeWidth="2.5" />
                  <text x="330" y="155" fill="#93c5fd" fontSize="11" fontWeight="bold">B_equatorial</text>
                  <text x="330" y="168" fill="#f87171" fontSize="9">Antiparallel (-m)</text>
                  <text x="330" y="180" fill="#94a3b8" fontSize="9">{(Beq * 1e6).toFixed(1)} µT</text>

                  {/* Distance Indicators */}
                  <line x1="190" y1="150" x2="190" y2="50" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="200" y1="160" x2="320" y2="160" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                </svg>
                <div className="bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-lg text-xs font-mono text-amber-300 text-center">
                  B_axial / B_equatorial = {(Bax*1e6).toFixed(1)} / {(Beq*1e6).toFixed(1)} = {ratio.toFixed(2)} (Exact Far-Field Ratio = 2.00)
                </div>
              </div>
            );
          })()}

          {/* SIM E: Dipole Torque & Potential Energy */}
          {activeMode === 'dipole_torque_energy' && (() => {
            const radE = dipoleAngleE * Math.PI / 180;
            const tau = dipoleMomE * fieldBE * Math.sin(radE);
            const U = -dipoleMomE * fieldBE * Math.cos(radE);

            return (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                  {/* Uniform External Magnetic Field Lines (Left to Right) */}
                  <g stroke="#334155" strokeWidth="1.5" markerEnd="url(#arrow-b)">
                    {[60, 100, 140, 180, 220].map(y => (
                      <line key={y} x1="40" y1={y} x2="360" y2={y} stroke="#475569" strokeWidth="1" strokeDasharray="5 3" />
                    ))}
                  </g>
                  <text x="340" y="50" fill="#94a3b8" fontSize="11" fontWeight="bold">B-field →</text>

                  {/* Inclined Dipole Needle */}
                  <g transform={`translate(200, 140) rotate(${dipoleAngleE})`}>
                    <line x1="-70" y1="0" x2="70" y2="0" stroke="#f59e0b" strokeWidth="4" />
                    <circle cx="-70" cy="0" r="6" fill="#3b82f6" />
                    <circle cx="70" cy="0" r="6" fill="#ef4444" />
                    <text x="-70" y="-10" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">S</text>
                    <text x="70" y="-10" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">N</text>
                  </g>

                  {/* Restoring Torque Arc */}
                  {Math.abs(dipoleAngleE) > 2 && (
                    <path
                      d="M 260 110 A 60 60 0 0 1 260 170"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      markerEnd="url(#arrow-m)"
                    />
                  )}
                </svg>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono text-center w-full max-w-sm mt-1">
                  <div className="bg-slate-900 border border-white/10 p-2 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Restoring Torque:</span>
                    <span className="text-amber-400 font-bold">{tau.toFixed(3)} N·m</span>
                  </div>
                  <div className="bg-slate-900 border border-white/10 p-2 rounded-lg">
                    <span className="text-slate-400 block text-[10px]">Potential Energy:</span>
                    <span className={U < 0 ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                      {U.toFixed(3)} J
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* SIM F: Magnetic Flux Calculator */}
          {activeMode === 'magnetic_flux' && (() => {
            const radF = loopAngleF * Math.PI / 180;
            const flux = fieldBF * loopAreaF * Math.cos(radF);

            return (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                  {/* Field Lines Entering Plane */}
                  <g stroke="#475569" strokeWidth="1" strokeDasharray="4 3">
                    {[70, 110, 150, 190, 230].map(y => (
                      <line key={y} x1="30" y1={y} x2="370" y2={y} />
                    ))}
                  </g>

                  {/* Tilted Planar Coil */}
                  <g transform={`translate(200, 150) rotate(${loopAngleF})`}>
                    <ellipse cx="0" cy="0" rx="15" ry="70" fill="#f59e0b22" stroke="#f59e0b" strokeWidth="3" />
                    {/* Normal Vector n */}
                    <line x1="0" y1="0" x2="60" y2="0" stroke="#10b981" strokeWidth="2.5" />
                    <text x="65" y="4" fill="#34d399" fontSize="11" fontWeight="bold">Â (Normal)</text>
                  </g>
                </svg>
                <div className="bg-slate-900 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-center w-full max-w-sm">
                  <div className="text-slate-400 text-[10px]">Φ_B = B A cos(θ)</div>
                  <div className="text-amber-400 font-bold text-sm mt-0.5">
                    Φ_B = {(flux * 1000).toFixed(2)} mWb
                  </div>
                  <div className="text-slate-500 text-[9px] mt-0.5">
                    {loopAngleF === 0 && 'Maximum Positive Flux (+BA)'}
                    {loopAngleF === 90 && 'Zero Flux (Coil Plane || B)'}
                    {loopAngleF === 180 && 'Maximum Negative Flux (-BA)'}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* SIM G: Gauss's Law for Magnetism */}
          {activeMode === 'gauss_law' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                {/* Magnetic Field Lines Piercing Surface */}
                <g stroke="#f59e0b" strokeWidth="1.5" opacity="0.6">
                  {[-40, -20, 0, 20, 40].map(offset => (
                    <path
                      key={offset}
                      d={`M 50 ${150 + offset} Q 200 ${150 + offset * 1.5} 350 ${150 + offset}`}
                      fill="none"
                    />
                  ))}
                </g>

                {/* Closed Gaussian Surface */}
                {surfaceTypeG === 'box' && (
                  <rect x="130" y="90" width="140" height="120" rx="6" fill="#3b82f615" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
                )}
                {surfaceTypeG === 'cylinder' && (
                  <g fill="#3b82f615" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2">
                    <rect x="130" y="95" width="140" height="110" />
                    <ellipse cx="130" cy="150" rx="15" ry="55" />
                    <ellipse cx="270" cy="150" rx="15" ry="55" />
                  </g>
                )}
                {surfaceTypeG === 'sphere' && (
                  <circle cx="200" cy="150" r="65" fill="#3b82f615" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
                )}

                <text x="200" y="145" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="bold">Closed Surface S</text>
                <text x="200" y="165" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="bold">∮ B · dA = 0</text>
              </svg>
              <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-lg text-xs font-mono text-emerald-300 text-center">
                Flux Inflow = Flux Outflow = 0. No isolated monopoles observed!
              </div>
            </div>
          )}

          {/* SIM H: Electric vs Magnetic Gauss Dual */}
          {activeMode === 'electric_vs_magnetic' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full">
                {/* Electric: Monopole Allowed */}
                <div className="bg-slate-900 border border-white/10 rounded-xl p-3 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Electrostatics</span>
                  <svg viewBox="0 0 150 140" className="w-[140px] h-[130px]">
                    <circle cx="75" cy="70" r="45" fill="#ef444415" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
                    <circle cx="75" cy="70" r="10" fill={chargeSignH > 0 ? "#ef4444" : "#3b82f6"} />
                    <text x="75" y="74" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
                      {chargeSignH > 0 ? "+q" : "-q"}
                    </text>
                    {/* Outward/inward arrows */}
                    {[0, 60, 120, 180, 240, 300].map(a => (
                      <line
                        key={a}
                        x1={75 + 15 * Math.cos(a * Math.PI/180)}
                        y1={70 + 15 * Math.sin(a * Math.PI/180)}
                        x2={75 + 40 * Math.cos(a * Math.PI/180)}
                        y2={70 + 40 * Math.sin(a * Math.PI/180)}
                        stroke={chargeSignH > 0 ? "#fca5a5" : "#93c5fd"}
                        strokeWidth="1.5"
                      />
                    ))}
                  </svg>
                  <span className="text-xs font-mono text-red-400 font-bold">∮ E · dA = q / ε₀ ≠ 0</span>
                </div>

                {/* Magnetic: Dipoles Only */}
                <div className="bg-slate-900 border border-white/10 rounded-xl p-3 flex flex-col items-center">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Magnetism</span>
                  <svg viewBox="0 0 150 140" className="w-[140px] h-[130px]">
                    <circle cx="75" cy="70" r="45" fill="#10b98115" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
                    {/* Mini dipole */}
                    <rect x="65" y="60" width="10" height="10" fill="#7f1d1d" />
                    <rect x="75" y="60" width="10" height="10" fill="#1e3a8a" />
                    <text x="70" y="68" fill="#fff" fontSize="8" fontWeight="bold">N</text>
                    <text x="80" y="68" fill="#fff" fontSize="8" fontWeight="bold">S</text>
                    {/* Closed loop */}
                    <ellipse cx="75" cy="70" rx="35" ry="25" fill="none" stroke="#34d399" strokeWidth="1.5" />
                  </svg>
                  <span className="text-xs font-mono text-emerald-400 font-bold">∮ B · dA = 0 Always</span>
                </div>
              </div>
            </div>
          )}

          {/* SIM I: Magnetisation Explorer */}
          {activeMode === 'magnetisation_explorer' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                {/* Material Boundary */}
                <rect x="80" y="50" width="240" height="200" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                <text x="95" y="75" fill="#94a3b8" fontSize="11" fontWeight="bold">Sample Volume V</text>

                {/* Grid of Microscopic Dipoles */}
                {[0, 1, 2, 3].map(row => (
                  [0, 1, 2, 3, 4].map(col => {
                    const cx = 110 + col * 45;
                    const cy = 100 + row * 38;
                    // Alignment angle based on dipoleDensityI
                    const isAligned = (row * 5 + col) < (dipoleDensityI / 5);
                    const ang = isAligned ? 0 : ((row * 37 + col * 59) % 360);

                    return (
                      <g key={`${row}-${col}`} transform={`translate(${cx}, ${cy}) rotate(${ang})`}>
                        <line x1="-12" y1="0" x2="12" y2="0" stroke="#f59e0b" strokeWidth="2" />
                        <circle cx="12" cy="0" r="3" fill="#ef4444" />
                        <circle cx="-12" cy="0" r="3" fill="#3b82f6" />
                      </g>
                    );
                  })
                ))}

                {/* Net Magnetisation Vector Arrow */}
                <g transform="translate(200, 260)">
                  <line x1="0" y1="0" x2={dipoleDensityI * 1.5} y2="0" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-m)" />
                  <text x="0" y="-8" fill="#34d399" fontSize="11" fontWeight="bold">Net Magnetisation M →</text>
                </g>
              </svg>
              <div className="text-xs font-mono text-center text-amber-300">
                M = m_net / V = {((dipoleDensityI / 100) * 1.2e6).toExponential(2)} A/m
              </div>
            </div>
          )}

          {/* SIM J: B, H, and M Vectors */}
          {activeMode === 'b_h_m_vectors' && (() => {
            const H = intensityHJ;
            const M = susceptibilityJ * H;
            const B = 4 * Math.PI * 1e-7 * (H + M);

            return (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                  {/* Axis line */}
                  <line x1="50" y1="150" x2="350" y2="150" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Vector H (Blue) */}
                  <line x1="60" y1="110" x2="160" y2="110" stroke="#3b82f6" strokeWidth="3" />
                  <text x="110" y="100" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="bold">H (Free)</text>

                  {/* Vector M (Orange) */}
                  <line x1="160" y1="110" x2="340" y2="110" stroke="#f59e0b" strokeWidth="3" />
                  <text x="250" y="100" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="bold">M (Bound)</text>

                  {/* Resultant B = mu_0(H + M) */}
                  <line x1="60" y1="180" x2="340" y2="180" stroke="#10b981" strokeWidth="4" />
                  <text x="200" y="205" textAnchor="middle" fill="#34d399" fontSize="12" fontWeight="bold">B = μ₀(H + M)</text>
                </svg>
                <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-center w-full max-w-sm mt-1">
                  <div className="bg-slate-900 p-1.5 rounded border border-white/5">
                    H = {H} A/m
                  </div>
                  <div className="bg-slate-900 p-1.5 rounded border border-white/5">
                    M = {(M/1e6).toFixed(2)} MA/m
                  </div>
                  <div className="bg-slate-900 p-1.5 rounded border border-white/5 text-emerald-400 font-bold">
                    B = {B.toFixed(2)} T
                  </div>
                </div>
              </div>
            );
          })()}

          {/* SIM K: Linear Material Comparison */}
          {activeMode === 'linear_materials' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                {/* Axes */}
                <line x1="60" y1="240" x2="360" y2="240" stroke="#64748b" strokeWidth="1.5" />
                <line x1="60" y1="240" x2="60" y2="40" stroke="#64748b" strokeWidth="1.5" />
                <text x="360" y="255" textAnchor="end" fill="#94a3b8" fontSize="11">H (A/m) →</text>
                <text x="50" y="45" textAnchor="end" fill="#94a3b8" fontSize="11">B (T) ↑</text>

                {/* Vacuum Line (slope = mu_0) */}
                <line x1="60" y1="240" x2="340" y2="120" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="345" y="125" fill="#94a3b8" fontSize="10">Vacuum (μ₀)</text>

                {/* Paramagnetic Line (slope > mu_0) */}
                <line x1="60" y1="240" x2="340" y2="70" stroke="#10b981" strokeWidth="2.5" />
                <text x="345" y="75" fill="#34d399" fontSize="10" fontWeight="bold">Paramagnetic (μ_r &gt; 1)</text>

                {/* Diamagnetic Line (slope < mu_0) */}
                <line x1="60" y1="240" x2="340" y2="140" stroke="#ef4444" strokeWidth="2" />
                <text x="345" y="145" fill="#fca5a5" fontSize="10">Diamagnetic (μ_r &lt; 1)</text>
              </svg>
              <div className="text-[11px] font-mono text-center text-amber-300">
                Linear Constitutive: B = μ₀ μ_r H = μ₀(1 + χ_m)H
              </div>
            </div>
          )}

          {/* SIM L: Material Response in Non-Uniform Field */}
          {activeMode === 'material_force' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 300" className="w-full max-w-[400px] h-[280px]">
                {/* Pointed Pole Tip (Strong Field Gradient) */}
                <path d="M 40 100 L 120 150 L 40 200 Z" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
                <text x="70" y="155" fill="#fff" fontSize="14" fontWeight="bold">N</text>

                {/* Flat Pole Piece (Weaker Field) */}
                <rect x="320" y="80" width="40" height="140" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
                <text x="340" y="155" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">S</text>

                {/* Field Lines converging strongly at tip */}
                <path d="M 120 150 Q 220 120 320 100" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />
                <path d="M 120 150 Q 220 150 320 150" fill="none" stroke="#475569" strokeWidth="1.5" />
                <path d="M 120 150 Q 220 180 320 200" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />

                {/* Sample Pellet */}
                {matTypeL === 'diamagnetic' && (
                  <g transform="translate(250, 150)">
                    <circle cx="0" cy="0" r="14" fill="#3b82f6" stroke="#93c5fd" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">Dia</text>
                    {/* Force arrow pointing right (away from strong field) */}
                    <line x1="16" y1="0" x2="45" y2="0" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrow-m)" />
                    <text x="30" y="-8" fill="#fcd34d" fontSize="10" fontWeight="bold">F (Repelled)</text>
                  </g>
                )}
                {matTypeL === 'paramagnetic' && (
                  <g transform="translate(220, 150)">
                    <circle cx="0" cy="0" r="14" fill="#10b981" stroke="#34d399" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">Para</text>
                    {/* Force arrow pointing left (toward strong tip) */}
                    <line x1="-16" y1="0" x2="-45" y2="0" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow-m)" />
                    <text x="-40" y="-8" fill="#34d399" fontSize="10" fontWeight="bold">F (Attracted)</text>
                  </g>
                )}
                {matTypeL === 'ferromagnetic' && (
                  <g transform="translate(180, 150)">
                    <circle cx="0" cy="0" r="16" fill="#ef4444" stroke="#fca5a5" strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">Ferro</text>
                    {/* Strong force arrow */}
                    <line x1="-18" y1="0" x2="-65" y2="0" stroke="#ef4444" strokeWidth="3.5" markerEnd="url(#arrow-m)" />
                    <text x="-55" y="-10" fill="#fca5a5" fontSize="10" fontWeight="bold">F (Strong Pull)</text>
                  </g>
                )}
              </svg>
              <div className="flex gap-2">
                {(['diamagnetic', 'paramagnetic', 'ferromagnetic'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setMatTypeL(t)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition cursor-pointer ${
                      matTypeL === t ? 'bg-amber-500 text-black font-bold' : 'bg-slate-900 text-slate-300 border border-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIM M: Curie's Law Explorer */}
          {activeMode === 'curies_law' && (() => {
            const chi = 0.0036 / (curieTempM / 300); // 1.2e-5 at 300K scaled

            return (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <svg viewBox="0 0 400 240" className="w-full max-w-[400px] h-[220px]">
                  {/* Axes */}
                  <line x1="60" y1="200" x2="360" y2="200" stroke="#64748b" strokeWidth="1.5" />
                  <line x1="60" y1="200" x2="60" y2="30" stroke="#64748b" strokeWidth="1.5" />
                  <text x="360" y="215" textAnchor="end" fill="#94a3b8" fontSize="10">T (Kelvin) →</text>
                  <text x="50" y="35" textAnchor="end" fill="#94a3b8" fontSize="10">χ_m ↑</text>

                  {/* 1/T Hyperbola */}
                  <path
                    d="M 80 40 Q 110 130 340 190"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />

                  {/* Current Operating Point */}
                  {(() => {
                    const px = 60 + ((curieTempM - 50) / 550) * 280;
                    const py = 200 - (150 / (curieTempM / 100));
                    return (
                      <g transform={`translate(${px}, ${py})`}>
                        <circle cx="0" cy="0" r="5" fill="#10b981" />
                        <text x="8" y="-4" fill="#34d399" fontSize="10" fontWeight="bold">
                          {curieTempM} K: χ = {(chi * 1000).toFixed(2)}×10⁻³
                        </text>
                      </g>
                    );
                  })()}
                </svg>
                <div className="text-xs font-mono text-center text-amber-300">
                  Curie's Law: χ_m = C_Curie / T | M ∝ B / T
                </div>
              </div>
            );
          })()}

          {/* SIM N: Ferromagnetic Domain Dynamics */}
          {activeMode === 'ferro_domains' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 260" className="w-full max-w-[400px] h-[240px]">
                <rect x="60" y="40" width="280" height="180" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="2" />
                
                {/* 4 Magnetic Domains with Wall Motion */}
                {/* Top-Left */}
                <rect x="60" y="40" width={140 + domainFieldN * 0.8} height={90} fill="#1e293b" stroke="#334155" strokeWidth="1" />
                <text x="100" y="90" fill="#f59e0b" fontSize="16" fontWeight="bold">→</text>

                {/* Top-Right */}
                <rect x={200 + domainFieldN * 0.8} y="40" width={140 - domainFieldN * 0.8} height={90} fill="#0f172a" stroke="#334155" strokeWidth="1" />
                <text x="280" y="90" fill="#94a3b8" fontSize="16" fontWeight="bold">←</text>

                {/* Bottom-Left */}
                <rect x="60" y="130" width={140 + domainFieldN * 0.8} height={90} fill="#1e293b" stroke="#334155" strokeWidth="1" />
                <text x="100" y="180" fill="#f59e0b" fontSize="16" fontWeight="bold">→</text>

                {/* Bottom-Right */}
                <rect x={200 + domainFieldN * 0.8} y="130" width={140 - domainFieldN * 0.8} height={90} fill="#0f172a" stroke="#334155" strokeWidth="1" />
                <text x="280" y="180" fill="#94a3b8" fontSize="16" fontWeight="bold">↑</text>
              </svg>
              <div className="text-xs font-mono text-center text-amber-300">
                {domainFieldN < 20 && 'Unmagnetized: Random domain orientations, net M ≈ 0'}
                {domainFieldN >= 20 && domainFieldN < 75 && 'Moderate H: Domain wall displacement (favorably oriented domains grow)'}
                {domainFieldN >= 75 && 'Strong H: Domain rotation towards field → Magnetic Saturation Ms'}
              </div>
            </div>
          )}

          {/* SIM O: B-H Hysteresis Loop */}
          {activeMode === 'hysteresis_loop' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 280" className="w-full max-w-[400px] h-[260px]">
                {/* Axes */}
                <line x1="50" y1="140" x2="350" y2="140" stroke="#64748b" strokeWidth="1.5" />
                <line x1="200" y1="30" x2="200" y2="250" stroke="#64748b" strokeWidth="1.5" />
                <text x="350" y="155" textAnchor="end" fill="#94a3b8" fontSize="11">H (A/m) →</text>
                <text x="190" y="35" textAnchor="end" fill="#94a3b8" fontSize="11">B (T) ↑</text>

                {/* S-Shaped Hysteresis Loop */}
                <path
                  d="M 100 210 C 130 210, 200 175, 200 90 C 200 65, 270 65, 300 65 C 270 65, 200 105, 200 190 C 200 210, 130 210, 100 210 Z"
                  fill="#f59e0b15"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />

                {/* Key Points Markers */}
                <circle cx="200" cy="90" r="4" fill="#10b981" />
                <text x="208" y="94" fill="#34d399" fontSize="10" fontWeight="bold">B_r (Retentivity)</text>

                <circle cx="165" cy="140" r="4" fill="#ef4444" />
                <text x="165" y="160" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">-H_c (Coercivity)</text>
              </svg>
              <div className="text-[11px] font-mono text-center text-amber-300">
                Loop Area = ∮ H dB (Energy Dissipated per m³ per cycle)
              </div>
            </div>
          )}

          {/* SIM P: Soft vs Hard Magnets */}
          {activeMode === 'soft_vs_hard' && (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <svg viewBox="0 0 400 260" className="w-full max-w-[400px] h-[240px]">
                {/* Axes */}
                <line x1="40" y1="130" x2="360" y2="130" stroke="#64748b" strokeWidth="1.5" />
                <line x1="200" y1="20" x2="200" y2="240" stroke="#64748b" strokeWidth="1.5" />

                {/* Narrow Loop: Soft Iron (Green) */}
                {(compareMatP === 'soft_iron' || compareMatP === 'both') && (
                  <path
                    d="M 180 200 C 185 200, 200 170, 200 70 C 200 60, 215 60, 220 60 C 215 60, 200 90, 200 190 C 200 200, 185 200, 180 200 Z"
                    fill="#10b98122"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                )}

                {/* Broad Loop: Hard Steel / Alnico (Orange) */}
                {(compareMatP === 'alnico' || compareMatP === 'both') && (
                  <path
                    d="M 90 200 C 120 200, 200 160, 200 80 C 200 70, 280 70, 310 70 C 280 70, 200 100, 200 180 C 200 200, 120 200, 90 200 Z"
                    fill="#f59e0b15"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />
                )}

                <text x="210" y="55" fill="#34d399" fontSize="10" fontWeight="bold">Soft Iron (Narrow)</text>
                <text x="280" y="85" fill="#fcd34d" fontSize="10" fontWeight="bold">Alnico (Broad)</text>
              </svg>
              <div className="flex gap-2 mt-1">
                {(['both', 'soft_iron', 'alnico'] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => setCompareMatP(m)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition cursor-pointer ${
                      compareMatP === m ? 'bg-amber-500 text-black font-bold' : 'bg-slate-900 text-slate-300 border border-white/10'
                    }`}
                  >
                    {m === 'both' ? 'Overlay Both' : m === 'soft_iron' ? 'Soft Iron Only' : 'Alnico Only'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIM Q: Magnetic Energy Loss Calculator */}
          {activeMode === 'hysteresis_loss' && (() => {
            const power = coreVolQ * freqQ * loopAreaQ;
            const energyJoules = power * durationSecQ;

            return (
              <div className="w-full h-full flex flex-col items-center justify-center p-2">
                <div className="w-full max-w-sm bg-slate-900 border border-white/10 rounded-xl p-4 text-center space-y-3">
                  <div className="text-amber-400 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-1.5">
                    <Zap className="w-4 h-4" /> Thermal Core Heat Dissipation
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-slate-950 p-2 rounded">
                      <span className="text-slate-400 block text-[10px]">Power Loss:</span>
                      <span className="text-amber-300 font-bold text-base">{power.toFixed(1)} W</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded">
                      <span className="text-slate-400 block text-[10px]">Total Energy Heat:</span>
                      <span className="text-emerald-400 font-bold text-base">{(energyJoules / 1000).toFixed(1)} kJ</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    Formula: P = V · f · ∮H dB | Q = P · t
                  </div>
                </div>
              </div>
            );
          })()}

        </div>

        {/* Right: Controls & Real-Time Math Parameters (5 cols) */}
        <div className="lg:col-span-5 bg-slate-950/60 border border-white/10 rounded-xl p-4 flex flex-col justify-between space-y-4">
          
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-white/10 pb-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              Dynamic Parameter Controls
            </h3>

            {/* Sliders for Mode A */}
            {activeMode === 'bar_magnet' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Orientation Angle θ:</span>
                    <span className="text-amber-400 font-mono">{magnetAngleA}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={magnetAngleA}
                    onChange={e => setMagnetAngleA(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Pole Strength q_m:</span>
                    <span className="text-amber-400 font-mono">{poleStrengthA} A·m</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={poleStrengthA}
                    onChange={e => setPoleStrengthA(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Magnetic Length 2l:</span>
                    <span className="text-amber-400 font-mono">{(magnetLengthA * 100).toFixed(0)} cm</span>
                  </div>
                  <input
                    type="range"
                    min="0.04"
                    max="0.25"
                    step="0.01"
                    value={magnetLengthA}
                    onChange={e => setMagnetLengthA(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode C */}
            {activeMode === 'dipole_field_vector' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Field Point Angle θ:</span>
                    <span className="text-amber-400 font-mono">{thetaDegC}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={thetaDegC}
                    onChange={e => setThetaDegC(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Radial Distance r:</span>
                    <span className="text-amber-400 font-mono">{(radiusC * 100).toFixed(0)} cm</span>
                  </div>
                  <input
                    type="range"
                    min="0.08"
                    max="0.25"
                    step="0.01"
                    value={radiusC}
                    onChange={e => setRadiusC(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode D */}
            {activeMode === 'axial_vs_equatorial' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Comparison Distance r:</span>
                    <span className="text-amber-400 font-mono">{(distanceD * 100).toFixed(0)} cm</span>
                  </div>
                  <input
                    type="range"
                    min="0.10"
                    max="0.40"
                    step="0.02"
                    value={distanceD}
                    onChange={e => setDistanceD(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode E */}
            {activeMode === 'dipole_torque_energy' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Deflection Angle θ:</span>
                    <span className="text-amber-400 font-mono">{dipoleAngleE}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    value={dipoleAngleE}
                    onChange={e => setDipoleAngleE(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Field Strength B:</span>
                    <span className="text-amber-400 font-mono">{fieldBE.toFixed(2)} T</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.5"
                    step="0.05"
                    value={fieldBE}
                    onChange={e => setFieldBE(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode F */}
            {activeMode === 'magnetic_flux' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Angle with Normal θ:</span>
                    <span className="text-amber-400 font-mono">{loopAngleF}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    value={loopAngleF}
                    onChange={e => setLoopAngleF(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Coil Area A:</span>
                    <span className="text-amber-400 font-mono">{loopAreaF.toFixed(3)} m²</span>
                  </div>
                  <input
                    type="range"
                    min="0.01"
                    max="0.10"
                    step="0.005"
                    value={loopAreaF}
                    onChange={e => setLoopAreaF(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode M */}
            {activeMode === 'curies_law' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Absolute Temperature T:</span>
                    <span className="text-amber-400 font-mono">{curieTempM} K</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="600"
                    step="10"
                    value={curieTempM}
                    onChange={e => setCurieTempM(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode N */}
            {activeMode === 'ferro_domains' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Applied Magnetizing Field H:</span>
                    <span className="text-amber-400 font-mono">{domainFieldN}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={domainFieldN}
                    onChange={e => setDomainFieldN(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Sliders for Mode Q */}
            {activeMode === 'hysteresis_loss' && (
              <div className="space-y-3 pt-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>Core Volume V:</span>
                    <span className="text-amber-400 font-mono">{coreVolQ.toFixed(4)} m³ ({(coreVolQ * 1000).toFixed(1)} L)</span>
                  </div>
                  <input
                    type="range"
                    min="0.0005"
                    max="0.0100"
                    step="0.0005"
                    value={coreVolQ}
                    onChange={e => setCoreVolQ(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-300">
                    <span>AC Frequency f:</span>
                    <span className="text-amber-400 font-mono">{freqQ} Hz</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="400"
                    step="10"
                    value={freqQ}
                    onChange={e => setFreqQ(Number(e.target.value))}
                    className="w-full accent-amber-500 mt-1 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Mathematical Grounding & Key Rules Box */}
          <div className="bg-slate-900/90 border border-white/5 rounded-xl p-3 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 text-amber-400 font-semibold uppercase text-[10px]">
              <Sparkles className="w-3.5 h-3.5" /> High-Yield Theory Summary
            </div>
            {activeMode === 'bar_magnet' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Magnetic length 2l ≈ 0.84 L_geom. Dipole moment m points strictly from South pole to North pole inside the magnet.
              </p>
            )}
            {activeMode === 'closed_loops' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Magnetic field lines form continuous closed loops. Unlike electric charges, cutting a magnet produces two dipoles, never isolated poles!
              </p>
            )}
            {activeMode === 'dipole_field_vector' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                tan(α) = 0.5 tan(θ). When tan(θ) = √2, tan(α) = 1/√2 and α + θ = 90° (B vector is perpendicular to magnetic dipole moment m).
              </p>
            )}
            {activeMode === 'axial_vs_equatorial' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                B_axial = 2 B_equatorial in far-field limit (r &gt;&gt; l). B_axial points parallel to m; B_equatorial points antiparallel to m.
              </p>
            )}
            {activeMode === 'dipole_torque_energy' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Stable equilibrium at θ = 0° (U = -mB, τ = 0). Unstable equilibrium at θ = 180° (U = +mB, τ = 0). Energy difference ΔU = 2mB.
              </p>
            )}
            {activeMode === 'gauss_law' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                ∮ B · dA = 0 strictly for all closed surfaces. Inward flux equals outward flux; zero net flux does NOT mean zero magnetic field!
              </p>
            )}
            {activeMode === 'b_h_m_vectors' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                B = μ₀(H + M) is ALWAYS valid, even in non-linear ferromagnets. Units: [B] = Tesla; [H] = A/m; [M] = A/m; [χ_m] = dimensionless.
              </p>
            )}
            {activeMode === 'curies_law' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Curie's law χ_m = C/T applies to paramagnets. Temperature MUST be in Kelvin. Diamagnetism is strictly temperature-independent.
              </p>
            )}
            {activeMode === 'hysteresis_loop' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Area of B-H loop = ∮ H dB = Energy dissipated per unit volume per cycle (J/m³). Soft iron has higher retentivity but much lower coercivity than steel.
              </p>
            )}
            {activeMode === 'hysteresis_loss' && (
              <p className="text-slate-300 text-[11px] leading-relaxed">
                P_loss = V · f · ∮ H dB. Hysteresis loss ∝ frequency f, whereas eddy current loss ∝ f².
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default InteractiveMagnetismVisualizer;
