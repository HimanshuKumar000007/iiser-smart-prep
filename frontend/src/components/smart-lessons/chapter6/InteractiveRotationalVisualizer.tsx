import React, { useState, useMemo } from 'react';
import {
  Compass,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
  TrendingUp,
  Maximize2,
  Sliders,
  Scale,
  Activity,
  Layers,
  ArrowRight
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type VisMode =
  | 'com'
  | 'cross_product'
  | 'torque'
  | 'equilibrium'
  | 'moi'
  | 'kinematics'
  | 'dynamics'
  | 'angular_momentum';

export function InteractiveRotationalVisualizer() {
  const [activeMode, setActiveMode] = useState<VisMode>('com');

  // ── Mode 1: Centre of Mass Explorer ──────────────────────────────────────
  const [comM1, setComM1] = useState(2.0);
  const [comX1, setComX1] = useState(0.0);
  const [comM2, setComM2] = useState(3.0);
  const [comX2, setComX2] = useState(10.0);
  const [comM3, setComM3] = useState(0.0); // 0 = 2-particle mode
  const [comX3, setComX3] = useState(5.0);

  const comResults = useMemo(() => {
    const totalMass = comM1 + comM2 + comM3;
    if (totalMass <= 0) return { totalMass: 0, xCom: 0, d1: 0, d2: 0 };
    const xCom = (comM1 * comX1 + comM2 * comX2 + comM3 * comX3) / totalMass;
    return {
      totalMass,
      xCom: Number(xCom.toFixed(2)),
      d1: Number(Math.abs(xCom - comX1).toFixed(2)),
      d2: Number(Math.abs(xCom - comX2).toFixed(2))
    };
  }, [comM1, comX1, comM2, comX2, comM3, comX3]);

  // ── Mode 2: Vector Cross Product ─────────────────────────────────────────
  const [vecAx, setVecAx] = useState(2.0);
  const [vecAy, setVecAy] = useState(0.0);
  const [vecBx, setVecBx] = useState(0.0);
  const [vecBy, setVecBy] = useState(3.0);

  const crossResults = useMemo(() => {
    const magA = Math.sqrt(vecAx * vecAx + vecAy * vecAy);
    const magB = Math.sqrt(vecBx * vecBx + vecBy * vecBy);
    const cz = vecAx * vecBy - vecAy * vecBx;
    let angleDeg = 0;
    if (magA > 0 && magB > 0) {
      const dot = vecAx * vecBx + vecAy * vecBy;
      const cosVal = Math.max(-1, Math.min(1, dot / (magA * magB)));
      angleDeg = Number(((Math.acos(cosVal) * 180) / Math.PI).toFixed(1));
    }
    return {
      magA: Number(magA.toFixed(2)),
      magB: Number(magB.toFixed(2)),
      cz: Number(cz.toFixed(2)),
      angleDeg,
      dirText: cz > 0 ? '+z (Out of screen ⊙)' : cz < 0 ? '-z (Into screen ⊗)' : 'Zero vector 0⃗'
    };
  }, [vecAx, vecAy, vecBx, vecBy]);

  // ── Mode 3: Torque & Lever Arm ───────────────────────────────────────────
  const [trqF, setTrqF] = useState(10.0);
  const [trqR, setTrqR] = useState(1.0);
  const [trqAngleDeg, setTrqAngleDeg] = useState(30.0);

  const torqueResults = useMemo(() => {
    const rad = (trqAngleDeg * Math.PI) / 180;
    const leverArm = trqR * Math.sin(rad);
    const tau = trqF * leverArm;
    return {
      leverArm: Number(leverArm.toFixed(3)),
      tau: Number(tau.toFixed(2)),
      direction: trqAngleDeg > 0 ? 'Counter-Clockwise (CCW +k̂)' : 'None (Collinear)'
    };
  }, [trqF, trqR, trqAngleDeg]);

  // ── Mode 4: Rigid-Body Equilibrium (Beam Balance) ────────────────────────
  const [eqF1, setEqF1] = useState(4.0); // N
  const [eqD1, setEqD1] = useState(1.0); // m left
  const [eqF2, setEqF2] = useState(4.0); // N
  const [eqD2, setEqD2] = useState(1.0); // m right
  const [beamWeight, setBeamWeight] = useState(2.0); // N at center

  const eqResults = useMemo(() => {
    const tauCCW = eqF1 * eqD1;
    const tauCW = eqF2 * eqD2;
    const netTorque = Number((tauCCW - tauCW).toFixed(2));
    const normalReaction = Number((eqF1 + eqF2 + beamWeight).toFixed(2));
    const isBalanced = Math.abs(netTorque) < 0.01;
    return {
      tauCCW: Number(tauCCW.toFixed(2)),
      tauCW: Number(tauCW.toFixed(2)),
      netTorque,
      normalReaction,
      status: isBalanced
        ? 'PERFECT ROTATIONAL EQUILIBRIUM (Στ = 0)'
        : netTorque > 0
        ? 'UNBALANCED: Tilting Counter-Clockwise (Left)'
        : 'UNBALANCED: Tilting Clockwise (Right)'
    };
  }, [eqF1, eqD1, eqF2, eqD2, beamWeight]);

  // ── Mode 5: Moment of Inertia Comparison ─────────────────────────────────
  const [moiMass, setMoiMass] = useState(2.0);
  const [moiRadius, setMoiRadius] = useState(0.5);

  const moiComparison = useMemo(() => {
    const M = moiMass;
    const R = moiRadius;
    const ring = M * R * R;
    const disc = 0.5 * M * R * R;
    const hollowSphere = (2 / 3) * M * R * R;
    const solidSphere = 0.4 * M * R * R;
    const rodCenter = (1 / 12) * M * (2 * R) * (2 * R); // L = 2R comparison

    return [
      { name: 'Thin Ring (Hoop)', formula: 'M R²', val: ring, frac: '1.00', rank: 4 },
      { name: 'Hollow Spherical Shell', formula: '2/3 M R²', val: hollowSphere, frac: '0.67', rank: 3 },
      { name: 'Solid Cylinder / Disc', formula: '1/2 M R²', val: disc, frac: '0.50', rank: 2 },
      { name: 'Solid Sphere', formula: '2/5 M R²', val: solidSphere, frac: '0.40', rank: 1 }
    ];
  }, [moiMass, moiRadius]);

  // ── Mode 6: Rotational Kinematics ─────────────────────────────────────────
  const [kinW0, setKinW0] = useState(2.0);
  const [kinAlpha, setKinAlpha] = useState(3.0);
  const [kinTime, setKinTime] = useState(4.0);

  const kinResults = useMemo(() => {
    const wFinal = kinW0 + kinAlpha * kinTime;
    const deltaTheta = kinW0 * kinTime + 0.5 * kinAlpha * kinTime * kinTime;
    const revolutions = deltaTheta / (2 * Math.PI);
    return {
      wFinal: Number(wFinal.toFixed(2)),
      deltaTheta: Number(deltaTheta.toFixed(2)),
      revolutions: Number(revolutions.toFixed(2))
    };
  }, [kinW0, kinAlpha, kinTime]);

  // ── Mode 7: Rotational Dynamics ───────────────────────────────────────────
  const [dynI, setDynI] = useState(2.0);
  const [dynTau, setDynTau] = useState(6.0);
  const [dynW0, setDynW0] = useState(0.0);
  const [dynTime, setDynTime] = useState(3.0);

  const dynResults = useMemo(() => {
    if (dynI <= 0) return { alpha: 0, wFinal: 0, kRot: 0, power: 0 };
    const alpha = dynTau / dynI;
    const wFinal = dynW0 + alpha * dynTime;
    const kRot = 0.5 * dynI * wFinal * wFinal;
    const power = dynTau * wFinal;
    return {
      alpha: Number(alpha.toFixed(2)),
      wFinal: Number(wFinal.toFixed(2)),
      kRot: Number(kRot.toFixed(2)),
      power: Number(power.toFixed(2))
    };
  }, [dynI, dynTau, dynW0, dynTime]);

  // ── Mode 8: Angular Momentum Conservation ─────────────────────────────────
  const [angI1, setAngI1] = useState(4.0);
  const [angW1, setAngW1] = useState(2.0);
  const [angI2, setAngI2] = useState(2.0);

  const angMomResults = useMemo(() => {
    const L1 = angI1 * angW1;
    const w2 = angI2 > 0 ? L1 / angI2 : 0;
    const k1 = 0.5 * angI1 * angW1 * angW1;
    const k2 = 0.5 * angI2 * w2 * w2;
    const deltaK = k2 - k1;
    return {
      conservedL: Number(L1.toFixed(2)),
      w2: Number(w2.toFixed(2)),
      k1: Number(k1.toFixed(2)),
      k2: Number(k2.toFixed(2)),
      deltaK: Number(deltaK.toFixed(2)),
      speedRatio: angI2 > 0 ? Number((angI1 / angI2).toFixed(2)) : 0
    };
  }, [angI1, angW1, angI2]);

  return (
    <div className="rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-6 shadow-2xl">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4 animate-spin text-amber-400" style={{ animationDuration: '8s' }} />
            <span>Interactive Rotational Mechanics Laboratory</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading mt-1">
            Visual Exploration &amp; Scientific Presets
          </h3>
          <p className="text-xs text-white/60">
            Real-time mathematical simulations verifying all 8 core mechanics scenarios with zero approximation.
          </p>
        </div>

        {/* Preset Button for Current Mode */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (activeMode === 'com') {
                setComM1(2.0); setComX1(0.0); setComM2(3.0); setComX2(10.0); setComM3(0.0);
              } else if (activeMode === 'cross_product') {
                setVecAx(2.0); setVecAy(0.0); setVecBx(0.0); setVecBy(3.0);
              } else if (activeMode === 'torque') {
                setTrqF(10.0); setTrqR(1.0); setTrqAngleDeg(30.0);
              } else if (activeMode === 'equilibrium') {
                setEqF1(4.0); setEqD1(1.0); setEqF2(4.0); setEqD2(1.0); setBeamWeight(2.0);
              } else if (activeMode === 'moi') {
                setMoiMass(2.0); setMoiRadius(0.5);
              } else if (activeMode === 'kinematics') {
                setKinW0(2.0); setKinAlpha(3.0); setKinTime(4.0);
              } else if (activeMode === 'dynamics') {
                setDynI(2.0); setDynTau(6.0); setDynW0(0.0); setDynTime(3.0);
              } else if (activeMode === 'angular_momentum') {
                setAngI1(4.0); setAngW1(2.0); setAngI2(2.0);
              }
            }}
            className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold font-mono flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Benchmark Test</span>
          </button>
        </div>
      </div>

      {/* Mode Navigation Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'com', label: '1. Centre of Mass', testTag: 'Test A' },
          { id: 'cross_product', label: '2. Vector Cross Product', testTag: 'Test D' },
          { id: 'torque', label: '3. Torque & Lever Arm', testTag: 'Test E' },
          { id: 'equilibrium', label: '4. Rigid-Body Balance', testTag: 'Test N' },
          { id: 'moi', label: '5. Moment of Inertia', testTag: 'Test F/G' },
          { id: 'kinematics', label: '6. Rotational Kinematics', testTag: 'Test I' },
          { id: 'dynamics', label: '7. Rotational Dynamics', testTag: 'Test K' },
          { id: 'angular_momentum', label: '8. Angular Momentum', testTag: 'Test M' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveMode(tab.id as VisMode)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-heading flex items-center gap-1.5 ${
              activeMode === tab.id
                ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md ${
                activeMode === tab.id ? 'bg-black/20 text-black font-bold' : 'bg-white/10 text-amber-300'
              }`}
            >
              {tab.testTag}
            </span>
          </button>
        ))}
      </div>

      {/* Active Mode Display */}
      <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-6">
        {/* ── MODE 1: CENTRE OF MASS ────────────────────────────────────────── */}
        {activeMode === 'com' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Centre of Mass Coordinate Explorer (Benchmark Test A)
                </h4>
                <p className="text-xs text-white/60">
                  Observe how changing individual particle masses and positions shifts the mass-weighted centroid.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Formula: x_CM = (m₁x₁ + m₂x₂ + m₃x₃) / M
              </div>
            </div>

            {/* Visual Axis Representation */}
            <div className="relative w-full h-32 bg-[#050814] rounded-xl border border-white/10 p-4 flex flex-col justify-center overflow-hidden">
              <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-1 bg-white/20 rounded-full" />
              {/* Ticks */}
              <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                {[0, 2, 4, 6, 8, 10, 12].map((val) => (
                  <div key={val} className="flex flex-col items-center">
                    <div className="w-0.5 h-3 bg-white/30" />
                    <span className="text-[9px] font-mono text-white/40 mt-1">{val}m</span>
                  </div>
                ))}
              </div>

              {/* Particle 1 Marker */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-200"
                style={{ left: `calc(32px + (100% - 64px) * ${Math.max(0, Math.min(12, comX1)) / 12})` }}
              >
                <div
                  className="rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-lg"
                  style={{ width: `${Math.max(20, comM1 * 8)}px`, height: `${Math.max(20, comM1 * 8)}px` }}
                >
                  m₁
                </div>
                <span className="text-[10px] font-mono text-blue-300 mt-1">{comM1}kg</span>
              </div>

              {/* Particle 2 Marker */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-200"
                style={{ left: `calc(32px + (100% - 64px) * ${Math.max(0, Math.min(12, comX2)) / 12})` }}
              >
                <div
                  className="rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-lg"
                  style={{ width: `${Math.max(20, comM2 * 8)}px`, height: `${Math.max(20, comM2 * 8)}px` }}
                >
                  m₂
                </div>
                <span className="text-[10px] font-mono text-emerald-300 mt-1">{comM2}kg</span>
              </div>

              {/* Centre of Mass Marker */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-10 transition-all duration-200"
                style={{ left: `calc(32px + (100% - 64px) * ${Math.max(0, Math.min(12, comResults.xCom)) / 12})` }}
              >
                <div className="w-5 h-5 rounded-full bg-amber-400 border-2 border-black flex items-center justify-center shadow-xl animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-black" />
                </div>
                <div className="px-1.5 py-0.5 rounded bg-amber-500 text-black text-[9px] font-mono font-bold mt-1">
                  COM: {comResults.xCom}m
                </div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-blue-300">m₁ (Mass 1)</span>
                  <span className="text-white font-bold">{comM1} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={comM1}
                  onChange={(e) => setComM1(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-blue-300">x₁ (Position 1)</span>
                  <span className="text-white font-bold">{comX1} m</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="12"
                  step="0.5"
                  value={comX1}
                  onChange={(e) => setComX1(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-emerald-300">m₂ (Mass 2)</span>
                  <span className="text-white font-bold">{comM2} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={comM2}
                  onChange={(e) => setComM2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-emerald-300">x₂ (Position 2)</span>
                  <span className="text-white font-bold">{comX2} m</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="12"
                  step="0.5"
                  value={comX2}
                  onChange={(e) => setComX2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Numerical Results Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Total Mass M</span>
                <span className="text-base font-bold text-white font-mono">{comResults.totalMass} kg</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-amber-500/30 bg-amber-500/5">
                <span className="text-[10px] font-mono text-amber-300 uppercase block">COM Position x_CM</span>
                <span className="text-base font-bold text-amber-400 font-mono">{comResults.xCom} m</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Distance d₁ from m₁</span>
                <span className="text-base font-bold text-white font-mono">{comResults.d1} m</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Lever Check: m₁d₁ = m₂d₂</span>
                <span className="text-xs font-bold text-emerald-400 font-mono">
                  {(comM1 * comResults.d1).toFixed(1)} ≈ {(comM2 * comResults.d2).toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 2: VECTOR CROSS PRODUCT ──────────────────────────────────── */}
        {activeMode === 'cross_product' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Vector Cross Product &amp; Right-Hand Rule (Benchmark Test D)
                </h4>
                <p className="text-xs text-white/60">
                  C⃗ = A⃗ × B⃗ = A B sinθ n̂. Observe direction inversion when vector order is swapped.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Determinant: C_z = A_x B_y - A_y B_x
              </div>
            </div>

            {/* Vector Visualizer Canvas */}
            <div className="relative w-full h-44 bg-[#050814] rounded-xl border border-white/10 flex items-center justify-center p-4">
              <svg className="w-full h-full" viewBox="-120 -80 240 160">
                {/* Axes */}
                <line x1="-100" y1="0" x2="100" y2="0" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                <line x1="0" y1="-70" x2="0" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                <text x="95" y="15" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">+x</text>
                <text x="5" y="-60" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">+y</text>

                {/* Vector A (Blue) */}
                <line
                  x1="0"
                  y1="0"
                  x2={vecAx * 20}
                  y2={-vecAy * 20}
                  stroke="#60A5FA"
                  strokeWidth="3"
                  markerEnd="url(#arrow-blue)"
                />
                <circle cx={vecAx * 20} cy={-vecAy * 20} r="4" fill="#60A5FA" />
                <text x={vecAx * 20 + 8} y={-vecAy * 20 - 4} fill="#60A5FA" fontSize="11" fontWeight="bold">
                  A⃗ ({vecAx}, {vecAy})
                </text>

                {/* Vector B (Emerald) */}
                <line
                  x1="0"
                  y1="0"
                  x2={vecBx * 20}
                  y2={-vecBy * 20}
                  stroke="#34D399"
                  strokeWidth="3"
                  markerEnd="url(#arrow-green)"
                />
                <circle cx={vecBx * 20} cy={-vecBy * 20} r="4" fill="#34D399" />
                <text x={vecBx * 20 + 8} y={-vecBy * 20 - 4} fill="#34D399" fontSize="11" fontWeight="bold">
                  B⃗ ({vecBx}, {vecBy})
                </text>

                {/* Origin Marker */}
                <circle cx="0" cy="0" r="3" fill="#F59E0B" />
              </svg>

              {/* Z-Direction Indicator Badge */}
              <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/70 border border-white/20 text-xs font-mono flex items-center gap-2">
                <span className="text-white/60">C_z Result:</span>
                <span className={crossResults.cz >= 0 ? 'text-amber-400 font-bold' : 'text-rose-400 font-bold'}>
                  {crossResults.cz > 0 ? `+${crossResults.cz} k̂` : `${crossResults.cz} k̂`}
                </span>
              </div>
            </div>

            {/* Vector Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-blue-300">A_x: {vecAx}</span>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="1"
                  value={vecAx}
                  onChange={(e) => setVecAx(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-blue-300">A_y: {vecAy}</span>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="1"
                  value={vecAy}
                  onChange={(e) => setVecAy(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-emerald-300">B_x: {vecBx}</span>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="1"
                  value={vecBx}
                  onChange={(e) => setVecBx(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-emerald-300">B_y: {vecBy}</span>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="1"
                  value={vecBy}
                  onChange={(e) => setVecBy(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Readout Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Magnitudes |A|, |B|</span>
                <span className="text-sm font-bold text-white font-mono">
                  |A| = {crossResults.magA}, |B| = {crossResults.magB}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Enclosed Angle θ</span>
                <span className="text-sm font-bold text-white font-mono">{crossResults.angleDeg}°</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <span className="text-[10px] font-mono text-amber-300 uppercase block">Direction &amp; Sign</span>
                <span className="text-xs font-bold text-amber-400 font-mono">{crossResults.dirText}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 3: TORQUE & LEVER ARM ────────────────────────────────────── */}
        {activeMode === 'torque' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Torque, Moment Arm &amp; Wrench Mechanics (Benchmark Test E)
                </h4>
                <p className="text-xs text-white/60">
                  |τ⃗| = r F sinθ = F · d_perp. Notice how torque vanishes when pulling radially along the handle.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Formula: τ = F · d_perp
              </div>
            </div>

            {/* Torque Diagram Canvas */}
            <div className="relative w-full h-44 bg-[#050814] rounded-xl border border-white/10 flex items-center justify-center p-4">
              <svg className="w-full h-full" viewBox="0 -80 260 160">
                {/* Wrench / Rod from Pivot (0,0) */}
                <rect x="0" y="-6" width={trqR * 140} height="12" rx="4" fill="#374151" stroke="#4B5563" />
                <circle cx="0" cy="0" r="10" fill="#1F2937" stroke="#F59E0B" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="#F59E0B" />
                <text x="-5" y="25" fill="#F59E0B" fontSize="10" fontFamily="monospace">Pivot O</text>

                {/* Point of Application */}
                <circle cx={trqR * 140} cy="0" r="5" fill="#60A5FA" />

                {/* Force Vector Arrow */}
                {(() => {
                  const endX = trqR * 140;
                  const rad = (trqAngleDeg * Math.PI) / 180;
                  const fx = trqF * 4 * Math.cos(rad);
                  const fy = -trqF * 4 * Math.sin(rad);
                  return (
                    <g>
                      <line
                        x1={endX}
                        y1="0"
                        x2={endX + fx}
                        y2={fy}
                        stroke="#F87171"
                        strokeWidth="3"
                      />
                      <polygon
                        points={`${endX + fx},${fy} ${endX + fx - 6},${fy - 4} ${endX + fx - 6},${fy + 4}`}
                        fill="#F87171"
                        transform={`rotate(${-trqAngleDeg}, ${endX + fx}, ${fy})`}
                      />
                      <text x={endX + fx + 5} y={fy - 5} fill="#F87171" fontSize="11" fontWeight="bold">
                        F⃗ = {trqF}N
                      </text>
                    </g>
                  );
                })()}

                {/* Lever Arm Line (d_perp) */}
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={-torqueResults.leverArm * 140}
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Force Magnitude F:</span>
                  <span className="text-rose-400 font-bold">{trqF} N</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={trqF}
                  onChange={(e) => setTrqF(parseFloat(e.target.value))}
                  className="w-full accent-rose-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Position Radius r:</span>
                  <span className="text-blue-400 font-bold">{trqR} m</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="1.5"
                  step="0.1"
                  value={trqR}
                  onChange={(e) => setTrqR(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Angle θ with Rod:</span>
                  <span className="text-amber-400 font-bold">{trqAngleDeg}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="180"
                  step="5"
                  value={trqAngleDeg}
                  onChange={(e) => setTrqAngleDeg(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Perpendicular Lever Arm d</span>
                <span className="text-base font-bold text-amber-300 font-mono">{torqueResults.leverArm} m</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <span className="text-[10px] font-mono text-amber-300 uppercase block">Net Torque Magnitude |τ|</span>
                <span className="text-base font-bold text-amber-400 font-mono">{torqueResults.tau} N·m</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Rotational Tendency</span>
                <span className="text-xs font-bold text-white font-mono">{torqueResults.direction}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 4: RIGID-BODY EQUILIBRIUM ────────────────────────────────── */}
        {activeMode === 'equilibrium' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Rigid-Body Equilibrium &amp; Principle of Moments (Benchmark Test N)
                </h4>
                <p className="text-xs text-white/60">
                  Translational balance (ΣF = 0) and Rotational balance (Στ = 0) must both hold simultaneously.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Balance: F₁ d₁ = F₂ d₂
              </div>
            </div>

            {/* Seesaw Graphic */}
            <div className="relative w-full h-36 bg-[#050814] rounded-xl border border-white/10 flex items-center justify-center p-4">
              <svg className="w-full h-full" viewBox="-120 -50 240 100">
                {/* Pivot Triangle */}
                <polygon points="0,10 -15,40 15,40" fill="#4B5563" stroke="#9CA3AF" />
                <circle cx="0" cy="10" r="3" fill="#F59E0B" />

                {/* Beam */}
                {(() => {
                  const tiltAngle = Math.max(-15, Math.min(15, -eqResults.netTorque * 3));
                  return (
                    <g transform={`rotate(${tiltAngle}, 0, 10)`}>
                      <rect x="-100" y="5" width="200" height="8" rx="2" fill="#1F2937" stroke="#60A5FA" strokeWidth="1.5" />
                      {/* Left Load */}
                      <circle cx={-eqD1 * 40} cy="0" r={Math.max(6, eqF1 * 2)} fill="#EF4444" />
                      <text x={-eqD1 * 40 - 10} y="-12" fill="#EF4444" fontSize="9" fontFamily="monospace">
                        F₁ = {eqF1}N
                      </text>
                      {/* Right Load */}
                      <circle cx={eqD2 * 40} cy="0" r={Math.max(6, eqF2 * 2)} fill="#10B981" />
                      <text x={eqD2 * 40 - 10} y="-12" fill="#10B981" fontSize="9" fontFamily="monospace">
                        F₂ = {eqF2}N
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-rose-300">Left Load F₁: {eqF1} N</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={eqF1}
                  onChange={(e) => setEqF1(parseFloat(e.target.value))}
                  className="w-full accent-rose-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-rose-300">Left Arm d₁: {eqD1} m</span>
                <input
                  type="range"
                  min="0.2"
                  max="2.0"
                  step="0.1"
                  value={eqD1}
                  onChange={(e) => setEqD1(parseFloat(e.target.value))}
                  className="w-full accent-rose-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-emerald-300">Right Load F₂: {eqF2} N</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={eqF2}
                  onChange={(e) => setEqF2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-emerald-300">Right Arm d₂: {eqD2} m</span>
                <input
                  type="range"
                  min="0.2"
                  max="2.0"
                  step="0.1"
                  value={eqD2}
                  onChange={(e) => setEqD2(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Readouts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Clockwise vs Counter Torques</span>
                <span className="text-xs font-bold text-white font-mono">
                  CCW: {eqResults.tauCCW} N·m | CW: {eqResults.tauCW} N·m
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Pivot Reaction Force R</span>
                <span className="text-base font-bold text-white font-mono">{eqResults.normalReaction} N (Upward)</span>
              </div>
              <div
                className={`p-3 rounded-xl border ${
                  eqResults.netTorque === 0
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}
              >
                <span className="text-[10px] font-mono uppercase block">System State</span>
                <span className="text-xs font-bold font-mono">{eqResults.status}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 5: MOMENT OF INERTIA COMPARISON ──────────────────────────── */}
        {activeMode === 'moi' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Standard Bodies Moment of Inertia Comparison (Benchmark Test G &amp; Race)
                </h4>
                <p className="text-xs text-white/60">
                  Equal mass M and radius R across different geometric distributions. Lowest inertia rolls fastest!
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Incline Race: Solid Sphere Wins
              </div>
            </div>

            {/* Comparative Bar Meters */}
            <div className="space-y-3">
              {moiComparison.map((item) => (
                <div key={item.name} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{item.name}</span>
                    <span className="font-mono text-amber-300 font-bold">
                      {item.val.toFixed(3)} kg·m² ({item.formula})
                    </span>
                  </div>
                  <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.rank === 1
                          ? 'bg-emerald-400'
                          : item.rank === 2
                          ? 'bg-blue-400'
                          : item.rank === 3
                          ? 'bg-amber-400'
                          : 'bg-rose-400'
                      }`}
                      style={{ width: `${(item.val / (moiMass * moiRadius * moiRadius)) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Parameter Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Common Mass M:</span>
                  <span className="text-amber-300 font-bold">{moiMass} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={moiMass}
                  onChange={(e) => setMoiMass(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Common Radius R:</span>
                  <span className="text-amber-300 font-bold">{moiRadius} m</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="2.0"
                  step="0.1"
                  value={moiRadius}
                  onChange={(e) => setMoiRadius(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 6: ROTATIONAL KINEMATICS ─────────────────────────────────── */}
        {activeMode === 'kinematics' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Fixed-Axis Rotational Kinematics Equations (Benchmark Test I)
                </h4>
                <p className="text-xs text-white/60">
                  Constant angular acceleration: ω = ω₀ + αt, Δθ = ω₀t + ½αt², ω² = ω₀² + 2αΔθ.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Test I: ω = 14 rad/s, Δθ = 32 rad
              </div>
            </div>

            {/* Kinematics Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Initial Velocity ω₀:</span>
                  <span className="text-blue-300 font-bold">{kinW0} rad/s</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={kinW0}
                  onChange={(e) => setKinW0(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Angular Accel α:</span>
                  <span className="text-amber-300 font-bold">{kinAlpha} rad/s²</span>
                </div>
                <input
                  type="range"
                  min="-5"
                  max="10"
                  step="0.5"
                  value={kinAlpha}
                  onChange={(e) => setKinAlpha(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Elapsed Time t:</span>
                  <span className="text-emerald-300 font-bold">{kinTime} s</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={kinTime}
                  onChange={(e) => setKinTime(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Numerical Readout Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Final Angular Velocity ω</span>
                <span className="text-xl font-bold text-white font-mono">{kinResults.wFinal} rad/s</span>
              </div>
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <span className="text-[10px] font-mono text-amber-300 uppercase block">Angular Displacement Δθ</span>
                <span className="text-xl font-bold text-amber-400 font-mono">{kinResults.deltaTheta} rad</span>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Total Revolutions N</span>
                <span className="text-xl font-bold text-emerald-400 font-mono">{kinResults.revolutions} rev</span>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 7: ROTATIONAL DYNAMICS ───────────────────────────────────── */}
        {activeMode === 'dynamics' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Rotational Dynamics &amp; Kinetic Energy (Benchmark Test K)
                </h4>
                <p className="text-xs text-white/60">
                  τ_net = I α → α = τ/I, K_rot = ½ I ω², and instantaneous power P = τ ω.
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Test K: α = 3.0 rad/s²
              </div>
            </div>

            {/* Dynamics Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-white/60">Inertia I: {dynI} kg·m²</span>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={dynI}
                  onChange={(e) => setDynI(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-white/60">Torque τ: {dynTau} N·m</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={dynTau}
                  onChange={(e) => setDynTau(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-white/60">Initial ω₀: {dynW0} rad/s</span>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={dynW0}
                  onChange={(e) => setDynW0(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-mono text-white/60">Time t: {dynTime} s</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={dynTime}
                  onChange={(e) => setDynTime(parseFloat(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <span className="text-[10px] font-mono text-amber-300 uppercase block">Angular Accel α</span>
                <span className="text-base font-bold text-amber-400 font-mono">{dynResults.alpha} rad/s²</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Final Spin ω</span>
                <span className="text-base font-bold text-white font-mono">{dynResults.wFinal} rad/s</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Rotational Energy K</span>
                <span className="text-base font-bold text-emerald-400 font-mono">{dynResults.kRot} J</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Inst. Power P</span>
                <span className="text-base font-bold text-purple-300 font-mono">{dynResults.power} W</span>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 8: ANGULAR MOMENTUM CONSERVATION ─────────────────────────── */}
        {activeMode === 'angular_momentum' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Angular Momentum Conservation &amp; Kinetic Energy Paradox (Benchmark Test M)
                </h4>
                <p className="text-xs text-white/60">
                  I₁ ω₁ = I₂ ω₂ = L (constant). Reducing inertia speeds up spin and INCREASES kinetic energy via internal work!
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold">
                Test M: L = 8.0 kg·m²/s, K₁ = 8J → K₂ = 16J
              </div>
            </div>

            {/* Interactive Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Initial Inertia I₁:</span>
                  <span className="text-blue-300 font-bold">{angI1} kg·m²</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={angI1}
                  onChange={(e) => setAngI1(parseFloat(e.target.value))}
                  className="w-full accent-blue-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Initial Spin ω₁:</span>
                  <span className="text-emerald-300 font-bold">{angW1} rad/s</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={angW1}
                  onChange={(e) => setAngW1(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-amber-500/30 bg-amber-500/5 space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-amber-300">Final Inertia I₂ (Arms pulled in):</span>
                  <span className="text-amber-400 font-bold">{angI2} kg·m²</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={angI2}
                  onChange={(e) => setAngI2(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>

            {/* Side-by-Side Comparison */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <span className="text-[10px] font-mono text-emerald-300 uppercase block">Conserved L_z</span>
                <span className="text-base font-bold text-emerald-400 font-mono">{angMomResults.conservedL} kg·m²/s</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <span className="text-[10px] font-mono text-amber-300 uppercase block">Final Spin Speed ω₂</span>
                <span className="text-base font-bold text-amber-400 font-mono">{angMomResults.w2} rad/s</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-mono text-white/50 uppercase block">Initial vs Final Energy</span>
                <span className="text-xs font-bold text-white font-mono">
                  K₁ = {angMomResults.k1}J → K₂ = {angMomResults.k2}J
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-purple-500/30 bg-purple-500/5">
                <span className="text-[10px] font-mono text-purple-300 uppercase block">Internal Work ΔK</span>
                <span className="text-base font-bold text-purple-400 font-mono">+{angMomResults.deltaK} J</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
