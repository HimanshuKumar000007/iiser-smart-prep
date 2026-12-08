import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  Gauge,
  Sliders,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Info,
  Maximize2,
  Atom,
  Wind,
  Compass,
  Scale,
  Thermometer,
  ShieldAlert,
  ArrowRight,
  CircleDot,
  Clock,
  Waves,
  Eye,
  RefreshCw,
  Box,
  Disc,
  Spline,
  Magnet,
  Cable,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type MovingChargesSimMode =
  | 'force_explorer'       // Sim A: Magnetic Force on Charge
  | 'force_3d'             // Sim B: 3D Force Direction
  | 'wire_force'           // Sim C: Force on Current Wire
  | 'particle_motion'      // Sim D: Trajectory Explorer (Straight, Circular, Helical)
  | 'cyclotron'            // Sim E: Cyclotron Motion & Frequency
  | 'biot_savart'          // Sim F: Biot-Savart Current Element
  | 'straight_wire'        // Sim G: Straight Wire Magnetic Field
  | 'circular_loop'        // Sim H: Circular Loop Axis & Centre Field
  | 'amperes_law'          // Sim I: Ampere's Law Circulation
  | 'cylindrical_conductor'// Sim J: Uniform Solid Cylinder Field
  | 'solenoid'             // Sim K: Solenoid Turns & Field
  | 'parallel_currents'    // Sim L: Force Between Parallel Wires
  | 'dipole_torque'        // Sim M: Magnetic Dipole Torque
  | 'potential_energy'     // Sim N: Dipole Potential Energy & Stability
  | 'galvanometer'         // Sim O: Moving Coil Galvanometer
  | 'galv_ammeter'         // Sim P: Galvanometer to Ammeter
  | 'galv_voltmeter';       // Sim Q: Galvanometer to Voltmeter

interface InteractiveMovingChargesVisualizerProps {
  initialMode?: MovingChargesSimMode;
  onModeChange?: (mode: MovingChargesSimMode) => void;
  className?: string;
}

export const InteractiveMovingChargesVisualizer: React.FC<InteractiveMovingChargesVisualizerProps> = ({
  initialMode = 'force_explorer',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<MovingChargesSimMode>(initialMode);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [animTime, setAnimTime] = useState<number>(0);

  // Animation frame loop for dynamic simulations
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

  // ── Mode A: Magnetic Force Explorer ─────────────────────────────────
  const [chargeSign_A, setChargeSign_A] = useState<1 | -1>(1); // +1 or -1
  const [chargeQ_A, setChargeQ_A] = useState<number>(1.6);     // x 10^-19 C (or relative)
  const [speedV_A, setSpeedV_A] = useState<number>(2.0);        // x 10^6 m/s
  const [fieldB_A, setFieldB_A] = useState<number>(0.5);        // Tesla
  const [angleDeg_A, setAngleDeg_A] = useState<number>(90);     // degrees

  // ── Mode B: 3D Force Direction (Cross Product) ──────────────────────
  const [chargeSign_B, setChargeSign_B] = useState<1 | -1>(1);
  const [vAngleB, setVAngleB] = useState<number>(45); // angle in xy plane
  const [bAngleB, setBAngleB] = useState<number>(90); // angle in xy plane

  // ── Mode C: Current-Carrying Wire Force ─────────────────────────────
  const [current_C, setCurrent_C] = useState<number>(4.0);      // Amperes
  const [length_C, setLength_C] = useState<number>(0.5);        // Meters
  const [field_C, setField_C] = useState<number>(0.6);          // Tesla
  const [angle_C, setAngle_C] = useState<number>(90);           // degrees

  // ── Mode D: Charged-Particle Motion Explorer ────────────────────────
  const [chargeSign_D, setChargeSign_D] = useState<1 | -1>(1);
  const [massD, setMassD] = useState<number>(1.67);             // relative mass (1.67 for proton, 0.00091 for electron)
  const [speed_D, setSpeed_D] = useState<number>(2.0);          // x 10^6 m/s
  const [pitchAngle_D, setPitchAngle_D] = useState<number>(60); // degrees with B
  const [field_D, setField_D] = useState<number>(0.5);          // Tesla

  // ── Mode E: Cyclotron Motion ────────────────────────────────────────
  const [speed_E, setSpeed_E] = useState<number>(3.0);          // x 10^6 m/s
  const [field_E, setField_E] = useState<number>(0.8);          // Tesla
  const [ionType_E, setIonType_E] = useState<'proton' | 'deuteron' | 'alpha'>('proton');

  // ── Mode F: Biot–Savart Explorer ────────────────────────────────────
  const [current_F, setCurrent_F] = useState<number>(5.0);      // Amperes
  const [elemLength_F, setElemLength_F] = useState<number>(0.01);// meters (1 cm)
  const [dist_F, setDist_F] = useState<number>(0.05);           // meters (5 cm)
  const [angle_F, setAngle_F] = useState<number>(90);           // degrees

  // ── Mode G: Straight Wire Magnetic Field ────────────────────────────
  const [current_G, setCurrent_G] = useState<number>(10.0);     // Amperes
  const [dist_G, setDist_G] = useState<number>(0.04);           // meters (4 cm)

  // ── Mode H: Circular Current Loop Axis & Centre ─────────────────────
  const [current_H, setCurrent_H] = useState<number>(3.0);      // Amperes
  const [radius_H, setRadius_H] = useState<number>(0.1);        // meters (10 cm)
  const [turns_H, setTurns_H] = useState<number>(20);           // turns
  const [axisX_H, setAxisX_H] = useState<number>(0.08);         // meters (8 cm)

  // ── Mode I: Ampère's Law Explorer ───────────────────────────────────
  const [i1_I, setI1_I] = useState<number>(3.0); // Inside (+3 A)
  const [i2_I, setI2_I] = useState<number>(-1.5);// Inside (-1.5 A)
  const [i3_I, setI3_I] = useState<number>(5.0); // Outside (+5 A)

  // ── Mode J: Uniform Solid Cylinder Field ────────────────────────────
  const [totalI_J, setTotalI_J] = useState<number>(10.0);       // Amperes
  const [wireR_J, setWireR_J] = useState<number>(0.02);         // meters (2 cm)
  const [obsR_J, setObsR_J] = useState<number>(0.015);         // meters (1.5 cm)

  // ── Mode K: Solenoid Explorer ───────────────────────────────────────
  const [turnsN_K, setTurnsN_K] = useState<number>(800);        // turns
  const [lengthL_K, setLengthL_K] = useState<number>(0.4);      // meters (40 cm)
  const [currentI_K, setCurrentI_K] = useState<number>(2.5);    // Amperes

  // ── Mode L: Parallel Current Force ──────────────────────────────────
  const [i1_L, setI1_L] = useState<number>(6.0);                // Amperes
  const [i2_L, setI2_L] = useState<number>(8.0);                // Amperes
  const [direction_L, setDirection_L] = useState<'same' | 'opposite'>('same');
  const [sepD_L, setSepD_L] = useState<number>(0.03);           // meters (3 cm)
  const [wireLen_L, setWireLen_L] = useState<number>(1.0);      // meter

  // ── Mode M: Magnetic Dipole Torque ──────────────────────────────────
  const [turnsN_M, setTurnsN_M] = useState<number>(50);
  const [currentI_M, setCurrentI_M] = useState<number>(0.2);    // Amperes
  const [areaMm2_M, setAreaMm2_M] = useState<number>(2000);     // mm^2 (0.002 m^2)
  const [fieldB_M, setFieldB_M] = useState<number>(0.4);        // Tesla
  const [angleTheta_M, setAngleTheta_M] = useState<number>(30); // degrees

  // ── Mode N: Magnetic Potential Energy ───────────────────────────────
  const [dipoleM_N, setDipoleM_N] = useState<number>(0.02);     // A m^2
  const [fieldB_N, setFieldB_N] = useState<number>(0.5);        // Tesla
  const [angleTheta_N, setAngleTheta_N] = useState<number>(45); // degrees

  // ── Mode O: Moving Coil Galvanometer ────────────────────────────────
  const [turnsN_O, setTurnsN_O] = useState<number>(100);
  const [areaMm2_O, setAreaMm2_O] = useState<number>(2000);     // mm^2
  const [fieldB_O, setFieldB_O] = useState<number>(0.4);        // Tesla
  const [torsionK_O, setTorsionK_O] = useState<number>(2.0);    // x 10^-5 N m/rad
  const [appliedI_O, setAppliedI_O] = useState<number>(5.0);    // microamperes (x 10^-6 A)

  // ── Mode P: Galvanometer to Ammeter ─────────────────────────────────
  const [rg_P, setRg_P] = useState<number>(50.0);               // Ohms
  const [igMa_P, setIgMa_P] = useState<number>(2.0);            // mA
  const [targetAmp_P, setTargetAmp_P] = useState<number>(1.0);  // A

  // ── Mode Q: Galvanometer to Voltmeter ───────────────────────────────
  const [rg_Q, setRg_Q] = useState<number>(50.0);               // Ohms
  const [igMa_Q, setIgMa_Q] = useState<number>(2.0);            // mA
  const [targetVolt_Q, setTargetVolt_Q] = useState<number>(10.0);// Volts

  const handleSelectMode = (mode: MovingChargesSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  const MU_0 = 4 * Math.PI * 1e-7;

  return (
    <div className={`p-4 md:p-6 bg-slate-950/90 border border-amber-500/30 rounded-2xl shadow-2xl backdrop-blur-md text-white ${className}`}>
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Magnet className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Moving Charges & Magnetism Visualizer Studio
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold">
                17 Simulations Active
              </span>
            </h2>
          </div>
          <p className="text-xs text-white/60 mt-1">
            Real-time interactive 3D cross products, trajectories, Biot–Savart, Ampère circulation, solenoids, torques, and galvanometer conversions.
          </p>
        </div>

        <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition ${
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
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition"
            title="Reset Time"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 17 Simulation Mode Selection Chips */}
      <div className="py-4 overflow-x-auto scrollbar-thin flex gap-1.5 border-b border-white/10">
        {[
          { id: 'force_explorer', label: 'A: Magnetic Force', icon: Magnet },
          { id: 'force_3d', label: 'B: 3D Force Direction', icon: Box },
          { id: 'wire_force', label: 'C: Wire Force (ILB)', icon: Cable },
          { id: 'particle_motion', label: 'D: Helical & Circular Motion', icon: Atom },
          { id: 'cyclotron', label: 'E: Cyclotron Motion', icon: Disc },
          { id: 'biot_savart', label: 'F: Biot–Savart Law', icon: Spline },
          { id: 'straight_wire', label: 'G: Straight Wire Field', icon: CircleDot },
          { id: 'circular_loop', label: 'H: Circular Loop Axis', icon: Disc },
          { id: 'amperes_law', label: "I: Ampère's Law", icon: Compass },
          { id: 'cylindrical_conductor', label: 'J: Solid Conductor', icon: Layers },
          { id: 'solenoid', label: 'K: Solenoid', icon: Wind },
          { id: 'parallel_currents', label: 'L: Parallel Currents', icon: Scale },
          { id: 'dipole_torque', label: 'M: Loop Torque', icon: RefreshCw },
          { id: 'potential_energy', label: 'N: Dipole Potential Energy', icon: TrendingUp },
          { id: 'galvanometer', label: 'O: Moving Coil Galvanometer', icon: Gauge },
          { id: 'galv_ammeter', label: 'P: Galv to Ammeter', icon: Zap },
          { id: 'galv_voltmeter', label: 'Q: Galv to Voltmeter', icon: Activity }
        ].map(item => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectMode(item.id as MovingChargesSimMode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Main Studio Viewport */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Visual Canvas */}
        <div className="lg:col-span-7 bg-slate-900/60 rounded-xl border border-white/10 p-4 flex flex-col items-center justify-center min-h-[360px] relative overflow-hidden">
          {/* SIMULATION A: Magnetic Force on Point Charge */}
          {activeMode === 'force_explorer' && (() => {
            const angleRad = (angleDeg_A * Math.PI) / 180;
            const qReal = chargeSign_A * chargeQ_A * 1e-19; // Coulombs
            const vReal = speedV_A * 1e6;                   // m/s
            const fMag = Math.abs(qReal) * vReal * fieldB_A * Math.sin(angleRad); // N
            const isZero = angleDeg_A === 0 || angleDeg_A === 180 || speedV_A === 0 || fieldB_A === 0;
            const isMax = angleDeg_A === 90;

            // Vector lengths on 2D SVG
            const vLen = 90;
            const vx = vLen * Math.cos(angleRad);
            const vy = -vLen * Math.sin(angleRad);

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Lorentz Force Explorer: F = |q|vB sin(θ)</span>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                    {chargeSign_A > 0 ? 'Positive Ion (+q)' : 'Negative Ion / Electron (-q)'}
                  </span>
                </div>

                <svg className="w-full max-w-[380px] h-[220px]" viewBox="-150 -110 300 220">
                  {/* Grid / Magnetic Field Dots/Crosses (Pointing OUT of page) */}
                  {[-100, -50, 0, 50, 100].map(x =>
                    [-80, -40, 0, 40, 80].map(y => (
                      <g key={`${x}-${y}`} opacity="0.3">
                        <circle cx={x} cy={y} r="6" stroke="#38bdf8" strokeWidth="1" fill="none" />
                        <circle cx={x} cy={y} r="1.5" fill="#38bdf8" />
                      </g>
                    ))
                  )}

                  {/* Reference Axis (B direction in xy plane or horizontal reference) */}
                  <line x1="-120" y1="0" x2="120" y2="0" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="125" y="4" fill="#f59e0b" fontSize="10" fontWeight="bold">Field Reference</text>

                  {/* Center Origin (Charge Position) */}
                  <circle
                    cx="0"
                    cy="0"
                    r="12"
                    fill={chargeSign_A > 0 ? '#ef4444' : '#3b82f6'}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                    {chargeSign_A > 0 ? '+q' : '-q'}
                  </text>

                  {/* Velocity Vector */}
                  <line x1="0" y1="0" x2={vx} y2={vy} stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-v)" />
                  <circle cx={vx} cy={vy} r="3" fill="#10b981" />
                  <text x={vx + 10} y={vy} fill="#10b981" fontSize="11" fontWeight="bold">v</text>

                  {/* Angle Arc */}
                  <path
                    d={`M 35 0 A 35 35 0 ${angleDeg_A > 180 ? 1 : 0} 0 ${35 * Math.cos(angleRad)} ${-35 * Math.sin(angleRad)}`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                  />
                  <text x="42" y="-12" fill="#f59e0b" fontSize="10">θ = {angleDeg_A}°</text>

                  {/* Force Vector (Perpendicular to v in 2D projection) */}
                  {!isZero && (
                    <g>
                      {/* Normal to v: (-vy, vx) scaled */}
                      {(() => {
                        const perpX = (-vy / vLen) * 60 * chargeSign_A;
                        const perpY = (vx / vLen) * 60 * chargeSign_A;
                        return (
                          <>
                            <line x1="0" y1="0" x2={perpX} y2={perpY} stroke="#f43f5e" strokeWidth="3.5" />
                            <circle cx={perpX} cy={perpY} r="4" fill="#f43f5e" />
                            <text x={perpX + 8} y={perpY + 4} fill="#f43f5e" fontSize="11" fontWeight="bold">
                              F_B ({chargeSign_A > 0 ? 'RHR' : 'Inverted'})
                            </text>
                          </>
                        );
                      })()}
                    </g>
                  )}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Calculated Force: <strong className="text-rose-400 font-mono">{(fMag * 1e14).toFixed(4)} × 10⁻¹⁴ N</strong>
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    isZero ? 'bg-amber-500/20 text-amber-300' : isMax ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'
                  }`}>
                    {isZero ? 'Zero Force (v || B)' : isMax ? 'Maximum Force (v ⊥ B)' : 'Oblique Angle'}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION B: 3D Force Direction (Cross Product) */}
          {activeMode === 'force_3d' && (() => {
            const vRad = (vAngleB * Math.PI) / 180;
            const bRad = (bAngleB * Math.PI) / 180;
            const angleDiff = Math.abs(bAngleB - vAngleB);
            const crossZ = Math.sin(bRad - vRad) * chargeSign_B;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">3D Vector Cross Product: F = q(v × B)</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Right-Hand Rule Verification</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* 3D Coordinate Axes: x (right), y (up-left), z (vertical) */}
                  <line x1="-120" y1="40" x2="120" y2="-40" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="-80" x2="0" y2="80" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="125" y="-35" fill="#64748b" fontSize="10">+x</text>
                  <text x="5" y="-80" fill="#64748b" fontSize="10">+z (vertical)</text>

                  {/* Velocity Vector (in xy plane) */}
                  {(() => {
                    const vx = 80 * Math.cos(vRad);
                    const vy = -35 * Math.sin(vRad);
                    return (
                      <g>
                        <line x1="0" y1="0" x2={vx} y2={vy} stroke="#10b981" strokeWidth="3" />
                        <circle cx={vx} cy={vy} r="3" fill="#10b981" />
                        <text x={vx + 6} y={vy} fill="#10b981" fontSize="11" fontWeight="bold">v</text>
                      </g>
                    );
                  })()}

                  {/* Field Vector B (in xy plane) */}
                  {(() => {
                    const bx = 80 * Math.cos(bRad);
                    const by = -35 * Math.sin(bRad);
                    return (
                      <g>
                        <line x1="0" y1="0" x2={bx} y2={by} stroke="#38bdf8" strokeWidth="3" />
                        <circle cx={bx} cy={by} r="3" fill="#38bdf8" />
                        <text x={bx + 6} y={by} fill="#38bdf8" fontSize="11" fontWeight="bold">B</text>
                      </g>
                    );
                  })()}

                  {/* Force Vector along z axis */}
                  {(() => {
                    const fLen = 65 * crossZ;
                    return (
                      <g>
                        <line x1="0" y1="0" x2="0" y2={-fLen} stroke="#f43f5e" strokeWidth="4" />
                        <polygon
                          points={`0,${-fLen - (fLen >= 0 ? 8 : -8)} -5,${-fLen} 5,${-fLen}`}
                          fill="#f43f5e"
                        />
                        <text x="8" y={-fLen / 2} fill="#f43f5e" fontSize="11" fontWeight="bold">
                          F ({fLen >= 0 ? '+z' : '-z'})
                        </text>
                      </g>
                    );
                  })()}

                  {/* Center Particle */}
                  <circle cx="0" cy="0" r="8" fill={chargeSign_B > 0 ? '#ef4444' : '#3b82f6'} stroke="#fff" strokeWidth="1.5" />
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Separation Angle: <strong className="text-amber-300 font-mono">{angleDiff}°</strong>
                  </span>
                  <span className="text-rose-400 font-semibold text-[11px]">
                    Direction: {crossZ > 0.01 ? '+z Axis (Upward)' : crossZ < -0.01 ? '-z Axis (Downward)' : 'Zero Force'}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION C: Current-Carrying Wire Force (ILB) */}
          {activeMode === 'wire_force' && (() => {
            const rad = (angle_C * Math.PI) / 180;
            const force = current_C * length_C * field_C * Math.sin(rad);

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Force on Straight Wire: F = I L B sin(θ)</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Right-Hand Palm Rule</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Uniform Magnetic Field Lines (Horizontal cyan arrows) */}
                  {[-60, -20, 20, 60].map(y => (
                    <g key={y} opacity="0.35">
                      <line x1="-120" y1={y} x2="120" y2={y} stroke="#38bdf8" strokeWidth="1.5" />
                      <polygon points={`120,${y} 112,${y-3} 112,${y+3}`} fill="#38bdf8" />
                    </g>
                  ))}
                  <text x="80" y="-75" fill="#38bdf8" fontSize="10" fontWeight="bold">Field B →</text>

                  {/* Rotating Conductor Wire of length L */}
                  {(() => {
                    const wx = 100 * Math.cos(rad);
                    const wy = -100 * Math.sin(rad);
                    return (
                      <g>
                        <line x1={-wx/2} y1={-wy/2} x2={wx/2} y2={wy/2} stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
                        {/* Current Flow Arrow */}
                        <line x1={-wx/4} y1={-wy/4} x2={wx/4} y2={wy/4} stroke="#ffffff" strokeWidth="2" strokeDasharray="4 4" />
                        <text x={wx/2 + 6} y={wy/2} fill="#f59e0b" fontSize="11" fontWeight="bold">I = {current_C} A</text>

                        {/* Force Indicator (into or out of page or perpendicular) */}
                        <circle cx="0" cy="0" r="14" fill="#f43f5e" opacity="0.9" />
                        <circle cx="0" cy="0" r="3" fill="#ffffff" />
                        <text x="18" y="4" fill="#f43f5e" fontSize="10" fontWeight="bold">
                          F = {force.toFixed(3)} N (Normal to plane)
                        </text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Wire Length: <strong className="text-white font-mono">{length_C} m</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    Force = {force.toFixed(4)} N
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION D: Charged Particle Trajectory Explorer */}
          {activeMode === 'particle_motion' && (() => {
            const rad = (pitchAngle_D * Math.PI) / 180;
            const vPerp = speed_D * Math.sin(rad);
            const vPara = speed_D * Math.cos(rad);
            const qVal = Math.abs(chargeSign_D * 1.6e-19);
            const mVal = massD * 1.67e-27;
            const rOrbit = (mVal * vPerp * 1e6) / (qVal * field_D); // meters
            const period = (2 * Math.PI * mVal) / (qVal * field_D);
            const pitch = vPara * 1e6 * period;

            const isStraight = pitchAngle_D === 0 || pitchAngle_D === 180;
            const isCircle = pitchAngle_D === 90;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Trajectory: Straight vs Circular vs Helical</span>
                  <span className="text-rose-400 font-bold text-[11px]">Kinetic Energy is STRICTLY INVARIANT</span>
                </div>

                <svg className="w-full max-w-[380px] h-[220px]" viewBox="-160 -100 320 200">
                  {/* Magnetic Field Lines along horizontal axis */}
                  {[-60, -20, 20, 60].map(y => (
                    <line key={y} x1="-150" y1={y} x2="150" y2={y} stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
                  ))}
                  <text x="-140" y="-80" fill="#38bdf8" fontSize="10">Magnetic Field B →</text>

                  {/* Draw Trajectory Path based on angle */}
                  {isStraight && (
                    <line x1="-140" y1="0" x2="140" y2="0" stroke="#10b981" strokeWidth="3" />
                  )}

                  {isCircle && (
                    <circle cx="0" cy="0" r="60" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="3 2" />
                  )}

                  {!isStraight && !isCircle && (
                    /* Helical 3D Projection Path */
                    <path
                      d="M -140,0 Q -110,-45 -80,0 T -20,0 T 40,0 T 100,0 T 140,0"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="2.5"
                    />
                  )}

                  {/* Animated Particle Moving along the trajectory */}
                  {(() => {
                    let cx = 0, cy = 0;
                    if (isStraight) {
                      cx = -120 + ((animTime * 60) % 240);
                      cy = 0;
                    } else if (isCircle) {
                      const phi = animTime * 2 * chargeSign_D;
                      cx = 60 * Math.cos(phi);
                      cy = 60 * Math.sin(phi);
                    } else {
                      const phase = animTime * 2;
                      cx = -120 + ((animTime * 40) % 240);
                      cy = 40 * Math.sin(phase * chargeSign_D);
                    }
                    return (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="6"
                        fill={chargeSign_D > 0 ? '#ef4444' : '#3b82f6'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Radius: <strong className="text-amber-300 font-mono">{(rOrbit * 100).toFixed(2)} cm</strong>
                  </span>
                  <span className="text-white/70">
                    Pitch: <strong className="text-emerald-400 font-mono">{(pitch * 100).toFixed(2)} cm</strong>
                  </span>
                  <span className="text-white/50 text-[11px]">
                    Period: {(period * 1e9).toFixed(2)} ns
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION E: Cyclotron Motion */}
          {activeMode === 'cyclotron' && (() => {
            const massFactor = ionType_E === 'proton' ? 1.0 : ionType_E === 'deuteron' ? 2.0 : 4.0;
            const chargeFactor = ionType_E === 'alpha' ? 2.0 : 1.0;
            const omega = (chargeFactor * 1.6e-19 * field_E) / (massFactor * 1.67e-27);
            const fMhz = (omega / (2 * Math.PI)) / 1e6;
            const rCm = ((massFactor * 1.67e-27 * speed_E * 1e6) / (chargeFactor * 1.6e-19 * field_E)) * 100;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Cyclotron Dee Resonance (Isochronous Orbit)</span>
                  <span className="text-blue-400 font-mono text-[11px]">{ionType_E.toUpperCase()}</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -110 300 220">
                  {/* Two D-shaped chambers (Dees) */}
                  <path d="M -5,-80 A 80 80 0 0 0 -5,80 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
                  <path d="M 5,-80 A 80 80 0 0 1 5,80 Z" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
                  <line x1="0" y1="-85" x2="0" y2="85" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="-40" y="-88" fill="#38bdf8" fontSize="10">Dee 1</text>
                  <text x="25" y="-88" fill="#38bdf8" fontSize="10">Dee 2</text>

                  {/* Expanding Spiral Orbit */}
                  <circle cx="0" cy="0" r="50" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 2" />

                  {/* Particle in Dee orbit */}
                  {(() => {
                    const phi = animTime * 3;
                    const px = 50 * Math.cos(phi);
                    const py = 50 * Math.sin(phi);
                    return (
                      <g>
                        <circle cx={px} cy={py} r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
                        {/* Centripetal Force Vector pointing to center */}
                        <line x1={px} y1={py} x2={px * 0.5} y2={py * 0.5} stroke="#f43f5e" strokeWidth="2" />
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Resonance Frequency: <strong className="text-amber-300 font-mono">{fMhz.toFixed(2)} MHz</strong>
                  </span>
                  <span className="text-emerald-400 font-mono">
                    Orbit Radius: {rCm.toFixed(2)} cm
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION F: Biot–Savart Law */}
          {activeMode === 'biot_savart' && (() => {
            const rad = (angle_F * Math.PI) / 180;
            // dB = (μ₀ / 4π) * (I dl sin θ) / r²
            const dB = (1e-7 * current_F * elemLength_F * Math.sin(rad)) / (dist_F * dist_F);

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Biot–Savart Element: dB = (μ₀/4π) I dl sin(θ) / r²</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Field Point P</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Current Element Vector dl at origin */}
                  <line x1="0" y1="40" x2="0" y2="-40" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
                  <polygon points="0,-48 -5,-38 5,-38" fill="#f59e0b" />
                  <text x="-35" y="-10" fill="#f59e0b" fontSize="11" fontWeight="bold">I dl</text>

                  {/* Position Vector r to Observation Point */}
                  {(() => {
                    const px = 100 * Math.sin(rad);
                    const py = -100 * Math.cos(rad);
                    return (
                      <g>
                        <line x1="0" y1="0" x2={px} y2={py} stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
                        <circle cx={px} cy={py} r="6" fill="#10b981" />
                        <text x={px + 10} y={py + 4} fill="#10b981" fontSize="11" fontWeight="bold">Point P</text>

                        {/* Angle Arc */}
                        <text x="18" y="-20" fill="#f59e0b" fontSize="10">θ = {angle_F}°</text>

                        {/* dB Vector (pointing normal into page at P) */}
                        <circle cx={px} cy={py + 20} r="10" stroke="#f43f5e" strokeWidth="1.5" fill="none" />
                        <line x1={px - 6} y1={py + 14} x2={px + 6} y2={py + 26} stroke="#f43f5e" strokeWidth="1.5" />
                        <line x1={px + 6} y1={py + 14} x2={px - 6} y2={py + 26} stroke="#f43f5e" strokeWidth="1.5" />
                        <text x={px + 14} y={py + 24} fill="#f43f5e" fontSize="10">dB (Into page)</text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Distance r: <strong className="text-white font-mono">{dist_F * 100} cm</strong>
                  </span>
                  <span className="text-amber-300 font-bold font-mono">
                    dB = {(dB * 1e6).toFixed(4)} μT
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION G: Straight Wire Magnetic Field */}
          {activeMode === 'straight_wire' && (() => {
            const bField = (MU_0 * current_G) / (2 * Math.PI * dist_G); // Tesla

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Long Straight Wire: B = μ₀I / (2πr)</span>
                  <span className="text-blue-400 font-mono text-[11px]">Concentric Cylindrical Shells</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Concentric Circular Field Lines */}
                  {[30, 60, 90].map(r => (
                    <g key={r}>
                      <circle cx="0" cy="0" r={r} fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity={1.1 - r / 100} />
                      {/* Directional arrow on circle */}
                      <polygon points={`0,${-r} -4,${-r-3} -4,${-r+3}`} fill="#38bdf8" />
                    </g>
                  ))}

                  {/* Center Wire with Current Out of Page (⊙) */}
                  <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                  <circle cx="0" cy="0" r="3.5" fill="#f59e0b" />
                  <text x="-4" y="24" fill="#f59e0b" fontSize="10" fontWeight="bold">I = {current_G} A ⊙</text>

                  {/* Marker at current dist_G */}
                  {(() => {
                    const scaledR = (dist_G / 0.08) * 100;
                    return (
                      <g>
                        <circle cx={scaledR} cy="0" r="4" fill="#10b981" />
                        <line x1="0" y1="0" x2={scaledR} y2="0" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" />
                        <text x={scaledR} y="-8" fill="#10b981" fontSize="10">r = {(dist_G * 100).toFixed(1)} cm</text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Radial Distance: <strong className="text-white font-mono">{(dist_G * 100).toFixed(1)} cm</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    B = {(bField * 1e6).toFixed(2)} μT
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION H: Circular Loop Axis & Centre */}
          {activeMode === 'circular_loop' && (() => {
            const bCenter = (MU_0 * turns_H * current_H) / (2 * radius_H);
            const bAxis = (MU_0 * turns_H * current_H * radius_H * radius_H) /
                          (2 * Math.pow(radius_H * radius_H + axisX_H * axisX_H, 1.5));
            const ratio = (bAxis / bCenter) * 100;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Circular Coil: B(x) = μ₀ N I R² / [2(R² + x²)^(3/2)]</span>
                  <span className="text-emerald-400 font-mono text-[11px]">{ratio.toFixed(1)}% of B₀</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Central Axis */}
                  <line x1="-130" y1="0" x2="130" y2="0" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="135" y="4" fill="#64748b" fontSize="10">+x</text>

                  {/* Elliptical 3D Projection of Circular Coil at x = 0 */}
                  <ellipse cx="-40" cy="0" rx="15" ry="60" fill="none" stroke="#f59e0b" strokeWidth="4" />
                  <text x="-75" y="-65" fill="#f59e0b" fontSize="10">R = {(radius_H * 100).toFixed(0)} cm</text>

                  {/* Axis Field Vector at x */}
                  {(() => {
                    const scaledX = -40 + (axisX_H / 0.15) * 120;
                    return (
                      <g>
                        <circle cx={scaledX} cy="0" r="5" fill="#10b981" />
                        <line x1="-40" y1="0" x2={scaledX} y2="0" stroke="#10b981" strokeWidth="1.5" />
                        <line x1={scaledX} y1="0" x2={scaledX + 45 * (bAxis / bCenter)} y2="0" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
                        <text x={scaledX - 5} y="-12" fill="#10b981" fontSize="10">x = {(axisX_H * 100).toFixed(1)} cm</text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    B(center): <strong className="text-amber-300 font-mono">{(bCenter * 1e3).toFixed(3)} mT</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    B(axis): {(bAxis * 1e3).toFixed(3)} mT
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION I: Ampère's Law Explorer */}
          {activeMode === 'amperes_law' && (() => {
            const iEnc = i1_I + i2_I;
            const circ = MU_0 * iEnc;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Ampère's Law: ∮ B · dl = μ₀ I_enc</span>
                  <span className="text-rose-400 font-mono text-[11px]">External Currents Do NOT Affect Circulation</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Closed Amperian Loop C */}
                  <ellipse cx="-20" cy="0" rx="75" ry="60" fill="#1e293b" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="-90" y="-55" fill="#38bdf8" fontSize="10" fontWeight="bold">Amperian Loop C</text>

                  {/* Enclosed Wire 1 (+3 A ⊙) */}
                  <circle cx="-50" cy="-20" r="10" fill="#10b981" stroke="#fff" strokeWidth="1" />
                  <text x="-54" y="-16" fill="#fff" fontSize="10" fontWeight="bold">⊙</text>
                  <text x="-60" y="-35" fill="#10b981" fontSize="9">I₁ = +{i1_I} A</text>

                  {/* Enclosed Wire 2 (-1.5 A ⊗) */}
                  <circle cx="10" cy="15" r="10" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
                  <text x="7" y="19" fill="#fff" fontSize="10" fontWeight="bold">⊗</text>
                  <text x="2" y="38" fill="#f59e0b" fontSize="9">I₂ = {i2_I} A</text>

                  {/* External Wire 3 (Outside Loop) */}
                  <circle cx="95" cy="40" r="12" fill="#ef4444" stroke="#fff" strokeWidth="1" />
                  <text x="91" y="44" fill="#fff" fontSize="10" fontWeight="bold">⊙</text>
                  <text x="75" y="65" fill="#ef4444" fontSize="9">I₃ = +{i3_I} A (Outside)</text>
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Net Enclosed Current: <strong className="text-amber-300 font-mono">{iEnc.toFixed(1)} A</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    Circulation = {(circ * 1e6).toFixed(3)} μT·m
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION J: Uniform Solid Cylinder Field */}
          {activeMode === 'cylindrical_conductor' && (() => {
            const isInside = obsR_J <= wireR_J;
            const bVal = isInside
              ? (MU_0 * totalI_J * obsR_J) / (2 * Math.PI * wireR_J * wireR_J)
              : (MU_0 * totalI_J) / (2 * Math.PI * obsR_J);

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Solid Conductor: Inside (∝ r) vs Outside (∝ 1/r)</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${isInside ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'}`}>
                    {isInside ? 'Interior Point (r ≤ R)' : 'Exterior Point (r ≥ R)'}
                  </span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Conductor Cross Section */}
                  <circle cx="-50" cy="0" r="50" fill="#334155" stroke="#f59e0b" strokeWidth="2.5" />
                  <text x="-50" y="65" fill="#f59e0b" fontSize="10" textAnchor="middle">Radius R = {(wireR_J * 100).toFixed(0)} cm</text>

                  {/* Observation Radius Circle */}
                  {(() => {
                    const scaledObs = (obsR_J / wireR_J) * 50;
                    return (
                      <g>
                        <circle cx="-50" cy="0" r={scaledObs} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                        <circle cx={-50 + scaledObs} cy="0" r="4" fill="#10b981" />
                        <text x={-50 + scaledObs + 6} y="4" fill="#10b981" fontSize="10">r</text>
                      </g>
                    );
                  })()}

                  {/* B vs r Graph on Right */}
                  <g transform="translate(60, 40)">
                    <line x1="0" y1="0" x2="70" y2="0" stroke="#64748b" strokeWidth="1" />
                    <line x1="0" y1="0" x2="0" y2="-70" stroke="#64748b" strokeWidth="1" />
                    {/* Linear rising line inside R */}
                    <line x1="0" y1="0" x2="30" y2="-50" stroke="#f59e0b" strokeWidth="2" />
                    {/* 1/r decay outside R */}
                    <path d="M 30,-50 Q 45,-25 70,-15" fill="none" stroke="#38bdf8" strokeWidth="2" />
                    <text x="25" y="12" fill="#f59e0b" fontSize="8">R</text>
                    <text x="72" y="4" fill="#64748b" fontSize="8">r</text>
                    <text x="-15" y="-65" fill="#64748b" fontSize="8">B</text>
                  </g>
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Observation Radius: <strong className="text-white font-mono">{(obsR_J * 100).toFixed(2)} cm</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    B(r) = {(bVal * 1e6).toFixed(2)} μT
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION K: Solenoid Turns & Field */}
          {activeMode === 'solenoid' && (() => {
            const nTurnsPerM = turnsN_K / lengthL_K;
            const bInside = MU_0 * nTurnsPerM * currentI_K;
            const bEnd = 0.5 * bInside;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Long Solenoid: B = μ₀ n I (n = N/L)</span>
                  <span className="text-blue-400 font-mono text-[11px]">{nTurnsPerM.toFixed(0)} turns/m</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Solenoid Helical Coil Turns */}
                  {[-90, -70, -50, -30, -10, 10, 30, 50, 70, 90].map(x => (
                    <g key={x}>
                      <ellipse cx={x} cy="0" rx="8" ry="40" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                    </g>
                  ))}

                  {/* Uniform Axial Magnetic Field Lines Inside Solenoid */}
                  {[-20, 0, 20].map(y => (
                    <g key={y}>
                      <line x1="-110" y1={y} x2="110" y2={y} stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" />
                      <polygon points={`110,${y} 102,${y-3} 102,${y+3}`} fill="#38bdf8" />
                    </g>
                  ))}
                  <text x="30" y="-30" fill="#38bdf8" fontSize="11" fontWeight="bold">B_inside</text>
                  <text x="-120" y="55" fill="#f59e0b" fontSize="10">South Pole</text>
                  <text x="80" y="55" fill="#f59e0b" fontSize="10">North Pole</text>
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    B(Center): <strong className="text-amber-300 font-mono">{(bInside * 1e3).toFixed(3)} mT</strong>
                  </span>
                  <span className="text-emerald-400 font-mono">
                    B(End) = 1/2 B_center = {(bEnd * 1e3).toFixed(3)} mT
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION L: Force Between Parallel Wires */}
          {activeMode === 'parallel_currents' && (() => {
            const forcePerLen = (MU_0 * i1_L * i2_L) / (2 * Math.PI * sepD_L);
            const totalF = forcePerLen * wireLen_L;
            const isAttract = direction_L === 'same';

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Parallel Currents: F/L = μ₀ I₁ I₂ / (2πd)</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${isAttract ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                    {isAttract ? 'ATTRACTIVE (Same Direction)' : 'REPULSIVE (Opposite Direction)'}
                  </span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Two Parallel Vertical Wires */}
                  <line x1="-50" y1="-70" x2="-50" y2="70" stroke="#f59e0b" strokeWidth="5" />
                  <text x="-85" y="-50" fill="#f59e0b" fontSize="11" fontWeight="bold">I₁ = {i1_L} A ↑</text>

                  <line x1="50" y1="-70" x2="50" y2="70" stroke="#38bdf8" strokeWidth="5" />
                  <text x="60" y="-50" fill="#38bdf8" fontSize="11" fontWeight="bold">
                    I₂ = {i2_L} A {isAttract ? '↑' : '↓'}
                  </text>

                  {/* Mutual Force Vectors */}
                  {isAttract ? (
                    <>
                      {/* Wire 1 pulled toward Wire 2 (+x) */}
                      <line x1="-50" y1="0" x2="-10" y2="0" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow)" />
                      <text x="-40" y="-8" fill="#10b981" fontSize="10">F₁₂ →</text>
                      {/* Wire 2 pulled toward Wire 1 (-x) */}
                      <line x1="50" y1="0" x2="10" y2="0" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow)" />
                      <text x="20" y="-8" fill="#10b981" fontSize="10">← F₂₁</text>
                    </>
                  ) : (
                    <>
                      {/* Repelled outward */}
                      <line x1="-50" y1="0" x2="-90" y2="0" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
                      <text x="-95" y="-8" fill="#f43f5e" fontSize="10">← F₁₂</text>
                      <line x1="50" y1="0" x2="90" y2="0" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
                      <text x="65" y="-8" fill="#f43f5e" fontSize="10">F₂₁ →</text>
                    </>
                  )}

                  {/* Separation Distance Arrow */}
                  <line x1="-50" y1="50" x2="50" y2="50" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
                  <text x="-15" y="65" fill="#64748b" fontSize="10">d = {(sepD_L * 100).toFixed(1)} cm</text>
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Force per Unit Length: <strong className="text-amber-300 font-mono">{(forcePerLen * 1e3).toFixed(4)} mN/m</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    Total F ({wireLen_L} m) = {(totalF * 1e3).toFixed(4)} mN
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION M: Magnetic Dipole Torque */}
          {activeMode === 'dipole_torque' && (() => {
            const areaM2 = areaMm2_M * 1e-6;
            const dipoleM = turnsN_M * currentI_M * areaM2;
            const rad = (angleTheta_M * Math.PI) / 180;
            const torque = dipoleM * fieldB_M * Math.sin(rad);

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Torque on Loop: τ = m × B = m B sin(θ)</span>
                  <span className="text-emerald-400 font-mono text-[11px]">m = {dipoleM.toFixed(4)} A·m²</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Magnetic Field Lines B (horizontal right) */}
                  {[-50, -15, 20, 55].map(y => (
                    <line key={y} x1="-120" y1={y} x2="120" y2={y} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
                  ))}
                  <text x="100" y="-60" fill="#38bdf8" fontSize="10">B →</text>

                  {/* Rotating Current Loop Edge View */}
                  {(() => {
                    const loopLen = 70;
                    const lx = loopLen * Math.sin(rad);
                    const ly = loopLen * Math.cos(rad);
                    // Normal vector m (perpendicular to loop plane)
                    const mx = 60 * Math.cos(rad);
                    const my = -60 * Math.sin(rad);
                    return (
                      <g>
                        <line x1={-lx} y1={ly} x2={lx} y2={-ly} stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
                        {/* Normal / Dipole Vector m */}
                        <line x1="0" y1="0" x2={mx} y2={my} stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow)" />
                        <text x={mx + 8} y={my} fill="#10b981" fontSize="11" fontWeight="bold">m</text>
                        {/* Torque rotation indicator arrow */}
                        <path d="M 30,-30 A 40 40 0 0 1 45,5" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
                        <text x="50" y="-10" fill="#f43f5e" fontSize="10">τ (Restoring)</text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Dipole Moment: <strong className="text-amber-300 font-mono">{dipoleM.toFixed(4)} A·m²</strong>
                  </span>
                  <span className="text-rose-400 font-bold font-mono">
                    Torque = {(torque * 1e3).toFixed(3)} mN·m
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION N: Magnetic Potential Energy */}
          {activeMode === 'potential_energy' && (() => {
            const rad = (angleTheta_N * Math.PI) / 180;
            const uVal = -dipoleM_N * fieldB_N * Math.cos(rad);
            const tauVal = dipoleM_N * fieldB_N * Math.sin(rad);
            const isStable = angleTheta_N === 0;
            const isUnstable = angleTheta_N === 180;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Energy & Stability: U = -m · B = -m B cos(θ)</span>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                    isStable ? 'bg-emerald-500/20 text-emerald-300' : isUnstable ? 'bg-rose-500/20 text-rose-300' : 'bg-blue-500/20 text-blue-300'
                  }`}>
                    {isStable ? 'STABLE (θ = 0°, U_min)' : isUnstable ? 'UNSTABLE (θ = 180°, U_max)' : 'Intermediate State'}
                  </span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* U(θ) Curve from θ = 0 to 180 */}
                  <line x1="-120" y1="0" x2="120" y2="0" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
                  <line x1="-120" y1="-60" x2="-120" y2="60" stroke="#64748b" strokeWidth="1" />
                  <text x="-135" y="-55" fill="#64748b" fontSize="8">+mB</text>
                  <text x="-135" y="65" fill="#64748b" fontSize="8">-mB</text>

                  {/* Cosine Curve representing U(θ) = -mB cos θ */}
                  <path
                    d="M -120,50 Q -60,25 0,0 T 120,-50"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <text x="100" y="-35" fill="#10b981" fontSize="9">U(θ)</text>

                  {/* Current Operating Point */}
                  {(() => {
                    const px = -120 + (angleTheta_N / 180) * 240;
                    const py = -50 * Math.cos(rad);
                    return (
                      <g>
                        <circle cx={px} cy={py} r="6" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
                        <line x1={px} y1="0" x2={px} y2={py} stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
                        <text x={px - 10} y={py - 10} fill="#f59e0b" fontSize="9">θ = {angleTheta_N}°</text>
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Potential Energy: <strong className="text-emerald-400 font-mono">{(uVal * 1e3).toFixed(3)} mJ</strong>
                  </span>
                  <span className="text-amber-300 font-mono">
                    Torque: {(tauVal * 1e3).toFixed(3)} mN·m
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION O: Moving Coil Galvanometer */}
          {activeMode === 'galvanometer' && (() => {
            const areaM2 = areaMm2_O * 1e-6;
            const ktReal = torsionK_O * 1e-5; // N m / rad
            const iReal = appliedI_O * 1e-6;   // Amperes
            // Current sensitivity S_I = NAB / k_t
            const sI = (turnsN_O * areaM2 * fieldB_O) / ktReal; // rad / A
            const deflectionRad = sI * iReal;
            const deflectionDeg = (deflectionRad * 180) / Math.PI;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Radial Field Galvanometer: θ = (NAB/k_t) I</span>
                  <span className="text-emerald-400 font-mono text-[11px]">S_I = {sI.toFixed(0)} rad/A</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -110 300 220">
                  {/* Concave Cylindrical Magnetic Poles */}
                  <path d="M -90,-60 A 70 70 0 0 0 -90,60 L -120,60 L -120,-60 Z" fill="#ef4444" opacity="0.8" />
                  <text x="-115" y="4" fill="#fff" fontSize="12" fontWeight="bold">N</text>

                  <path d="M 90,-60 A 70 70 0 0 1 90,60 L 120,60 L 120,-60 Z" fill="#3b82f6" opacity="0.8" />
                  <text x="105" y="4" fill="#fff" fontSize="12" fontWeight="bold">S</text>

                  {/* Soft Iron Core (Cylinder in Center) */}
                  <circle cx="0" cy="0" r="28" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />

                  {/* Suspended Rectangular Coil & Pointer */}
                  {(() => {
                    const pointerAngle = -90 + Math.min(deflectionDeg, 70);
                    const pRad = (pointerAngle * Math.PI) / 180;
                    const px = 75 * Math.cos(pRad);
                    const py = 75 * Math.sin(pRad);
                    return (
                      <g>
                        <rect x="-18" y="-35" width="36" height="70" fill="none" stroke="#f59e0b" strokeWidth="2.5" rx="3" />
                        {/* Pointer Needle */}
                        <line x1="0" y1="0" x2={px} y2={py} stroke="#f43f5e" strokeWidth="2" />
                        <circle cx={px} cy={py} r="3" fill="#f43f5e" />
                        {/* Circular Scale Arc */}
                        <path d="M -60,-70 A 90 90 0 0 1 60,-70" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
                      </g>
                    );
                  })()}
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Deflection: <strong className="text-amber-300 font-mono">{deflectionRad.toFixed(4)} rad ({deflectionDeg.toFixed(2)}°)</strong>
                  </span>
                  <span className="text-emerald-400 font-mono">
                    Current: {appliedI_O} μA
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION P: Galvanometer to Ammeter */}
          {activeMode === 'galv_ammeter' && (() => {
            const igReal = igMa_P * 1e-3; // A
            const shuntS = targetAmp_P > igReal ? (igReal * rg_P) / (targetAmp_P - igReal) : 0;
            const rA = (rg_P * shuntS) / (rg_P + shuntS);

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Ammeter Conversion: Shunt S = I_g R_g / (I - I_g)</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Parallel Shunt Wiring</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Main Circuit Lines */}
                  <line x1="-130" y1="0" x2="-80" y2="0" stroke="#f59e0b" strokeWidth="3" />
                  <line x1="80" y1="0" x2="130" y2="0" stroke="#f59e0b" strokeWidth="3" />
                  <text x="-130" y="-10" fill="#f59e0b" fontSize="10">Total I = {targetAmp_P} A →</text>

                  {/* Branch to Galvanometer (Top) */}
                  <path d="M -80,0 L -80,-40 L -40,-40" fill="none" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M 40,-40 L 80,-40 L 80,0" fill="none" stroke="#f59e0b" strokeWidth="2" />
                  {/* Galvanometer Meter Box */}
                  <rect x="-40" y="-55" width="80" height="30" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
                  <text x="-32" y="-36" fill="#38bdf8" fontSize="10">Galv (R_g={rg_P}Ω)</text>
                  <text x="-30" y="-60" fill="#10b981" fontSize="9">I_g = {igMa_P} mA</text>

                  {/* Branch to Parallel Shunt (Bottom) */}
                  <path d="M -80,0 L -80,40 L -40,40" fill="none" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M 40,40 L 80,40 L 80,0" fill="none" stroke="#f59e0b" strokeWidth="2" />
                  {/* Shunt Resistor Box */}
                  <rect x="-40" y="25" width="80" height="30" fill="#1e293b" stroke="#f43f5e" strokeWidth="2" rx="4" />
                  <text x="-36" y="44" fill="#f43f5e" fontSize="10">Shunt S = {shuntS.toFixed(4)} Ω</text>
                  <text x="-30" y="70" fill="#f43f5e" fontSize="9">I_s = {(targetAmp_P - igReal).toFixed(3)} A</text>
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Required Shunt: <strong className="text-rose-400 font-mono">{shuntS.toFixed(4)} Ω</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    Ammeter Resistance R_A = {rA.toFixed(4)} Ω
                  </span>
                </div>
              </div>
            );
          })()}

          {/* SIMULATION Q: Galvanometer to Voltmeter */}
          {activeMode === 'galv_voltmeter' && (() => {
            const igReal = igMa_Q * 1e-3; // A
            const rSeries = (targetVolt_Q / igReal) - rg_Q;
            const rV = rg_Q + rSeries;

            return (
              <div className="w-full h-full flex flex-col items-center justify-between">
                <div className="w-full flex items-center justify-between text-xs text-white/60 mb-2">
                  <span className="font-semibold text-amber-300">Voltmeter Conversion: Series Multiplier R_s = (V / I_g) - R_g</span>
                  <span className="text-emerald-400 font-mono text-[11px]">Series Multiplier Wiring</span>
                </div>

                <svg className="w-full max-w-[360px] h-[220px]" viewBox="-150 -100 300 200">
                  {/* Series Wiring Diagram */}
                  <line x1="-120" y1="0" x2="-80" y2="0" stroke="#f59e0b" strokeWidth="2" />

                  {/* Galvanometer Meter Box */}
                  <rect x="-80" y="-20" width="70" height="40" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
                  <text x="-72" y="4" fill="#38bdf8" fontSize="10">Galv (R_g={rg_Q}Ω)</text>

                  {/* Connecting Line */}
                  <line x1="-10" y1="0" x2="15" y2="0" stroke="#f59e0b" strokeWidth="2" />

                  {/* Series Multiplier Resistor */}
                  <rect x="15" y="-20" width="85" height="40" fill="#1e293b" stroke="#f43f5e" strokeWidth="2" rx="4" />
                  <text x="20" y="4" fill="#f43f5e" fontSize="10">R_s = {rSeries.toFixed(0)} Ω</text>

                  <line x1="100" y1="0" x2="130" y2="0" stroke="#f59e0b" strokeWidth="2" />

                  {/* Total Voltage Across Terminals */}
                  <line x1="-120" y1="45" x2="130" y2="45" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
                  <text x="-25" y="62" fill="#10b981" fontSize="11" fontWeight="bold">Total Range V = {targetVolt_Q} V</text>
                </svg>

                <div className="w-full flex items-center justify-between text-xs px-2 pt-2 border-t border-white/10">
                  <span className="text-white/70">
                    Required Multiplier R_s: <strong className="text-rose-400 font-mono">{rSeries.toFixed(1)} Ω</strong>
                  </span>
                  <span className="text-emerald-400 font-bold font-mono">
                    Total Voltmeter R_V = {rV.toFixed(1)} Ω
                  </span>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Right Column: Controls, Readouts, KaTeX Equations & Takeaways */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-4 rounded-xl border border-white/10 bg-slate-900/50 space-y-3">
            <h3 className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" /> Interactive Parameters
            </h3>

            {/* CONTROLS FOR ACTIVE MODE */}
            {activeMode === 'force_explorer' && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Charge Sign:</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setChargeSign_A(1)}
                      className={`px-2 py-0.5 rounded text-xs font-bold ${chargeSign_A === 1 ? 'bg-rose-500 text-white' : 'bg-white/10 text-white/50'}`}
                    >
                      +q (Proton)
                    </button>
                    <button
                      onClick={() => setChargeSign_A(-1)}
                      className={`px-2 py-0.5 rounded text-xs font-bold ${chargeSign_A === -1 ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/50'}`}
                    >
                      -q (Electron)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Speed v:</span>
                    <span className="font-mono text-amber-300">{speedV_A} × 10⁶ m/s</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value={speedV_A}
                    onChange={e => setSpeedV_A(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Magnetic Field B:</span>
                    <span className="font-mono text-cyan-300">{fieldB_A} T</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="2.0"
                    step="0.05"
                    value={fieldB_A}
                    onChange={e => setFieldB_A(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Entry Angle θ:</span>
                    <span className="font-mono text-emerald-400">{angleDeg_A}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={angleDeg_A}
                    onChange={e => setAngleDeg_A(parseInt(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'wire_force' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Current I:</span>
                    <span className="font-mono text-amber-300">{current_C} A</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={current_C}
                    onChange={e => setCurrent_C(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Wire Length L:</span>
                    <span className="font-mono text-white">{length_C} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="2.0"
                    step="0.1"
                    value={length_C}
                    onChange={e => setLength_C(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Orientation Angle θ:</span>
                    <span className="font-mono text-emerald-400">{angle_C}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={angle_C}
                    onChange={e => setAngle_C(parseInt(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'straight_wire' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Current I:</span>
                    <span className="font-mono text-amber-300">{current_G} A</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    value={current_G}
                    onChange={e => setCurrent_G(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Distance r:</span>
                    <span className="font-mono text-cyan-300">{(dist_G * 100).toFixed(1)} cm</span>
                  </div>
                  <input
                    type="range"
                    min="0.01"
                    max="0.1"
                    step="0.005"
                    value={dist_G}
                    onChange={e => setDist_G(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'circular_loop' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Turns N:</span>
                    <span className="font-mono text-amber-300">{turns_H}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    step="1"
                    value={turns_H}
                    onChange={e => setTurns_H(parseInt(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Current I:</span>
                    <span className="font-mono text-white">{current_H} A</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={current_H}
                    onChange={e => setCurrent_H(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Axial Distance x:</span>
                    <span className="font-mono text-emerald-400">{(axisX_H * 100).toFixed(1)} cm</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="0.2"
                    step="0.01"
                    value={axisX_H}
                    onChange={e => setAxisX_H(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'solenoid' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Total Turns N:</span>
                    <span className="font-mono text-amber-300">{turnsN_K}</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="2000"
                    step="50"
                    value={turnsN_K}
                    onChange={e => setTurnsN_K(parseInt(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Length L:</span>
                    <span className="font-mono text-white">{lengthL_K} m</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={lengthL_K}
                    onChange={e => setLengthL_K(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Current I:</span>
                    <span className="font-mono text-cyan-300">{currentI_K} A</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={currentI_K}
                    onChange={e => setCurrentI_K(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'parallel_currents' && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-white/70">Current Flow:</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setDirection_L('same')}
                      className={`px-2 py-0.5 rounded text-xs font-bold ${direction_L === 'same' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white/50'}`}
                    >
                      Parallel (Attract)
                    </button>
                    <button
                      onClick={() => setDirection_L('opposite')}
                      className={`px-2 py-0.5 rounded text-xs font-bold ${direction_L === 'opposite' ? 'bg-rose-500 text-white' : 'bg-white/10 text-white/50'}`}
                    >
                      Antiparallel (Repel)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Current I₁:</span>
                    <span className="font-mono text-amber-300">{i1_L} A</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    value={i1_L}
                    onChange={e => setI1_L(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Current I₂:</span>
                    <span className="font-mono text-cyan-300">{i2_L} A</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    value={i2_L}
                    onChange={e => setI2_L(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Separation d:</span>
                    <span className="font-mono text-white">{(sepD_L * 100).toFixed(1)} cm</span>
                  </div>
                  <input
                    type="range"
                    min="0.01"
                    max="0.1"
                    step="0.005"
                    value={sepD_L}
                    onChange={e => setSepD_L(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'galvanometer' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Applied Current I:</span>
                    <span className="font-mono text-amber-300">{appliedI_O} μA</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="20.0"
                    step="0.5"
                    value={appliedI_O}
                    onChange={e => setAppliedI_O(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Number of Turns N:</span>
                    <span className="font-mono text-white">{turnsN_O}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="250"
                    step="10"
                    value={turnsN_O}
                    onChange={e => setTurnsN_O(parseInt(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Radial Field B:</span>
                    <span className="font-mono text-cyan-300">{fieldB_O} T</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={fieldB_O}
                    onChange={e => setFieldB_O(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'galv_ammeter' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Target Range I:</span>
                    <span className="font-mono text-amber-300">{targetAmp_P} A</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="10.0"
                    step="0.1"
                    value={targetAmp_P}
                    onChange={e => setTargetAmp_P(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Galv Resistance R_g:</span>
                    <span className="font-mono text-white">{rg_P} Ω</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="5"
                    value={rg_P}
                    onChange={e => setRg_P(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Full Scale I_g:</span>
                    <span className="font-mono text-rose-300">{igMa_P} mA</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={igMa_P}
                    onChange={e => setIgMa_P(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}

            {activeMode === 'galv_voltmeter' && (
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Target Voltage V:</span>
                    <span className="font-mono text-amber-300">{targetVolt_Q} V</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    step="1"
                    value={targetVolt_Q}
                    onChange={e => setTargetVolt_Q(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Galv Resistance R_g:</span>
                    <span className="font-mono text-white">{rg_Q} Ω</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="5"
                    value={rg_Q}
                    onChange={e => setRg_Q(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-white/70">
                    <span>Full Scale I_g:</span>
                    <span className="font-mono text-rose-300">{igMa_Q} mA</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={igMa_Q}
                    onChange={e => setIgMa_Q(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 h-1 bg-white/20 rounded"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Mathematical Card & Formula Display */}
          <div className="p-4 rounded-xl border border-white/10 bg-slate-900/50 space-y-2">
            <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Governing Equation
            </h4>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-center font-mono text-xs overflow-x-auto text-amber-300">
              {activeMode === 'force_explorer' && <BlockMath math={"\\vec{F}_B = q(\\vec{v}\\times\\vec{B}), \\quad F_B = |q|vB\\sin\\theta"} />}
              {activeMode === 'force_3d' && <BlockMath math={"\\vec{F}_B = q(v_x\\hat{i}+v_y\\hat{j})\\times(B_x\\hat{i}+B_y\\hat{j})"} />}
              {activeMode === 'wire_force' && <BlockMath math={"\\vec{F} = I(\\vec{L}\\times\\vec{B}) = ILB\\sin\\theta\\ \\hat{n}"} />}
              {activeMode === 'particle_motion' && <BlockMath math={"r = \\frac{mv\\sin\\theta}{|q|B}, \\quad h = \\frac{2\\pi mv\\cos\\theta}{|q|B}"} />}
              {activeMode === 'cyclotron' && <BlockMath math={"\\omega_c = \\frac{|q|B}{m}, \\quad f_c = \\frac{|q|B}{2\\pi m}, \\quad T = \\frac{2\\pi m}{|q|B}"} />}
              {activeMode === 'biot_savart' && <BlockMath math={"d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\hat{r})}{r^2}"} />}
              {activeMode === 'straight_wire' && <BlockMath math={"B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}"} />}
              {activeMode === 'circular_loop' && <BlockMath math={"B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_0 = \\frac{\\mu_0 N I}{2R}"} />}
              {activeMode === 'amperes_law' && <BlockMath math={"\\oint_C \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}} = \\mu_0(I_1 + I_2)"} />}
              {activeMode === 'cylindrical_conductor' && <BlockMath math={"B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}, \\quad B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}"} />}
              {activeMode === 'solenoid' && <BlockMath math={"B = \\mu_0 n I = \\frac{\\mu_0 N I}{L}, \\quad B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I"} />}
              {activeMode === 'parallel_currents' && <BlockMath math={"\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} \\quad (\\text{Attract if } \\uparrow\\uparrow, \\text{Repel if } \\uparrow\\downarrow)"} />}
              {activeMode === 'dipole_torque' && <BlockMath math={"\\vec{\\tau} = \\vec{m}\\times\\vec{B}, \\quad \\tau = NIAB\\sin\\theta"} />}
              {activeMode === 'potential_energy' && <BlockMath math={"U = -\\vec{m}\\cdot\\vec{B} = -mB\\cos\\theta, \\quad U_{\\min} = -mB"} />}
              {activeMode === 'galvanometer' && <BlockMath math={"\\tau_d = \\tau_r \\implies NIAB = k_t \\phi \\implies \\phi = \\left(\\frac{NAB}{k_t}\\right)I"} />}
              {activeMode === 'galv_ammeter' && <BlockMath math={"S = \\frac{I_g R_g}{I - I_g}, \\quad R_A = \\frac{R_g S}{R_g + S}"} />}
              {activeMode === 'galv_voltmeter' && <BlockMath math={"R_s = \\frac{V}{I_g} - R_g, \\quad R_V = R_g + R_s"} />}
            </div>

            {/* Exam Trap / Key Insight */}
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300">IISER IAT High-Yield Principle: </strong>
                {activeMode === 'force_explorer' && 'Magnetic forces can NEVER do mechanical work on a point charge because F_B ⊥ v at all times. Tangential acceleration is always zero.'}
                {activeMode === 'force_3d' && 'Positive and negative charges experience equal and opposite magnetic forces. Always invert the thumb for electrons!'}
                {activeMode === 'wire_force' && 'In a uniform magnetic field, the force on any curved wire depends ONLY on the straight-line displacement between its endpoints.'}
                {activeMode === 'particle_motion' && 'The period of helical motion does NOT depend on the pitch angle θ or speed v! Isochronism holds for all nonrelativistic orbits.'}
                {activeMode === 'cyclotron' && 'Maximum kinetic energy K_max = q²B²R²/(2m) depends on dee radius R and field B, completely independent of the alternating voltage V!'}
                {activeMode === 'biot_savart' && 'Along the line collinear with a straight current element, the magnetic field is identically ZERO because dl × r̂ = 0.'}
                {activeMode === 'straight_wire' && 'Notice the 2π in the denominator for straight wire; circular loop center has NO π (2R).'}
                {activeMode === 'circular_loop' && 'At distance x = R, the field drops to B_0 / (2√2) ≈ 35.4% of the center value.'}
                {activeMode === 'amperes_law' && 'Zero enclosed current does NOT mean zero magnetic field! It only means the line integral cancels out.'}
                {activeMode === 'cylindrical_conductor' && 'Inside a solid uniform wire, magnetic field increases LINEARLY from 0 at the axis to peak at the surface.'}
                {activeMode === 'solenoid' && 'Solenoid field depends on turns per unit length n = N/L, NOT on total turns N alone or radius R.'}
                {activeMode === 'parallel_currents' && 'Unlike charges repel, but parallel currents ATTRACT! Newton third law applies: force on 1 A by 100 A equals force on 100 A by 1 A.'}
                {activeMode === 'dipole_torque' && 'Be careful whether θ is the angle of the NORMAL to B (use sin θ) or the PLANE of the coil to B (use cos α).'}
                {activeMode === 'potential_energy' && 'θ = 0° is STABLE equilibrium (U = -mB); θ = 180° is UNSTABLE equilibrium (U = +mB). Work to flip is 2 mB.'}
                {activeMode === 'galvanometer' && 'Doubling turns doubles current sensitivity S_I, but does NOT increase voltage sensitivity S_V because coil resistance doubles.'}
                {activeMode === 'galv_ammeter' && 'Shunt resistor S is placed in PARALLEL with the coil, making ammeter resistance R_A extremely low.'}
                {activeMode === 'galv_voltmeter' && 'Multiplier resistor R_s is placed in SERIES with the coil, making voltmeter resistance R_V very high.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMovingChargesVisualizer;
