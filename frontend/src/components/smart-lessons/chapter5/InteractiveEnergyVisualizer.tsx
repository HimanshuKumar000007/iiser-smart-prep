import React, { useState, useMemo } from 'react';
import {
  Activity,
  RotateCcw,
  Sliders,
  Compass,
  Info,
  Layers,
  ArrowRight,
  Maximize2,
  TrendingUp,
  CircleDot,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  Zap,
  BarChart3
} from 'lucide-react';
import { InlineMath } from './MathView';

type VisualizerTab = 'collisions' | 'variable_work' | 'spring' | 'mechanical' | 'work_angle';

export function InteractiveEnergyVisualizer() {
  const [tab, setTab] = useState<VisualizerTab>('collisions');

  // ── Mode 1: Collisions State ───────────────────────────────────────────────
  const [colM1, setColM1] = useState<number>(2); // kg
  const [colM2, setColM2] = useState<number>(1); // kg
  const [colU1, setColU1] = useState<number>(3); // m/s
  const [colU2, setColU2] = useState<number>(0); // m/s
  const [colE, setColE] = useState<number>(1); // restitution (0 to 1)

  // ── Mode 2: Variable Work State ───────────────────────────────────────────
  const [forceLawType, setForceLawType] = useState<'linear' | 'spring' | 'step'>('linear');
  const [workXi, setWorkXi] = useState<number>(0); // m
  const [workXf, setWorkXf] = useState<number>(2); // m
  const [linearSlope, setLinearSlope] = useState<number>(2); // N/m
  const [linearIntercept, setLinearIntercept] = useState<number>(3); // N

  // ── Mode 3: Spring State ──────────────────────────────────────────────────
  const [springK, setSpringK] = useState<number>(200); // N/m
  const [springX, setSpringX] = useState<number>(0.10); // m (-0.25 to +0.25)

  // ── Mode 4: Mechanical Energy State ───────────────────────────────────────
  const [mechMass, setMechMass] = useState<number>(2); // kg
  const [mechH0, setMechH0] = useState<number>(5); // m total drop
  const [mechCurrentY, setMechCurrentY] = useState<number>(2.5); // m current height
  const g = 10; // m/s^2

  // ── Mode 5: Work & Power Vector Angle State ────────────────────────────────
  const [angleF, setAngleF] = useState<number>(20); // N
  const [angleS, setAngleS] = useState<number>(5); // m
  const [angleV, setAngleV] = useState<number>(3); // m/s
  const [angleTheta, setAngleTheta] = useState<number>(60); // deg (0 to 180)

  // ── Mode 1 Computations (Collisions) ──────────────────────────────────────
  const colCalcs = useMemo(() => {
    const totalMass = colM1 + colM2;
    const initialP = colM1 * colU1 + colM2 * colU2;
    const initialK = 0.5 * colM1 * colU1 * colU1 + 0.5 * colM2 * colU2 * colU2;
    const reducedMass = (colM1 * colM2) / totalMass;

    // Master 1D Restitution Velocity Formulas
    const v1 = ((colM1 - colE * colM2) * colU1 + (1 + colE) * colM2 * colU2) / totalMass;
    const v2 = ((1 + colE) * colM1 * colU1 + (colM2 - colE * colM1) * colU2) / totalMass;

    const finalP = colM1 * v1 + colM2 * v2;
    const finalK = 0.5 * colM1 * v1 * v1 + 0.5 * colM2 * v2 * v2;
    const kLoss = Math.max(0, initialK - finalK);

    const relativeApproach = colU1 - colU2;
    const relativeSeparation = v2 - v1;

    let category: 'elastic' | 'partially_inelastic' | 'perfectly_inelastic' = 'partially_inelastic';
    if (Math.abs(colE - 1) < 0.001) category = 'elastic';
    else if (Math.abs(colE) < 0.001) category = 'perfectly_inelastic';

    return {
      v1,
      v2,
      initialP,
      finalP,
      initialK,
      finalK,
      kLoss,
      reducedMass,
      relativeApproach,
      relativeSeparation,
      category
    };
  }, [colM1, colM2, colU1, colU2, colE]);

  // ── Mode 2 Computations (Variable Work) ────────────────────────────────────
  const variableWorkCalcs = useMemo(() => {
    let work = 0;
    if (forceLawType === 'linear') {
      // W = a/2 (xf^2 - xi^2) + b(xf - xi)
      work = 0.5 * linearSlope * (workXf * workXf - workXi * workXi) + linearIntercept * (workXf - workXi);
    } else if (forceLawType === 'spring') {
      // F = -100 x => W = -50 (xf^2 - xi^2)
      const k = 100;
      work = -0.5 * k * (workXf * workXf - workXi * workXi);
    } else if (forceLawType === 'step') {
      // F = +20 for x in [0, 2]; F = -10 for x in [2, 4]
      const evalF = (x: number) => (x < 2 ? 20 : -10);
      const steps = 100;
      const dx = (workXf - workXi) / steps;
      let sum = 0;
      for (let i = 0; i < steps; i++) {
        const x = workXi + (i + 0.5) * dx;
        sum += evalF(x) * dx;
      }
      work = sum;
    }
    return { work };
  }, [forceLawType, workXi, workXf, linearSlope, linearIntercept]);

  // ── Mode 3 Computations (Spring) ──────────────────────────────────────────
  const springCalcs = useMemo(() => {
    const restoringForce = -springK * springX;
    const potentialEnergy = 0.5 * springK * springX * springX;
    const returnWork = potentialEnergy; // work done by spring when returning to x = 0
    return { restoringForce, potentialEnergy, returnWork };
  }, [springK, springX]);

  // ── Mode 4 Computations (Mechanical Energy) ────────────────────────────────
  const mechCalcs = useMemo(() => {
    const totalE = mechMass * g * mechH0;
    const safeY = Math.max(0, Math.min(mechH0, mechCurrentY));
    const potentialU = mechMass * g * safeY;
    const kineticK = Math.max(0, totalE - potentialU);
    const speed = Math.sqrt((2 * kineticK) / mechMass);
    return { totalE, potentialU, kineticK, speed, safeY };
  }, [mechMass, mechH0, mechCurrentY]);

  // ── Mode 5 Computations (Work & Power Angle) ───────────────────────────────
  const angleCalcs = useMemo(() => {
    const rad = (angleTheta * Math.PI) / 180;
    const cosVal = Math.cos(rad);
    const work = angleF * angleS * cosVal;
    const power = angleF * angleV * cosVal;
    let signType: 'positive' | 'zero' | 'negative' = 'positive';
    if (Math.abs(angleTheta - 90) < 0.1) signType = 'zero';
    else if (angleTheta > 90) signType = 'negative';

    return { work, power, cosVal, signType };
  }, [angleF, angleS, angleV, angleTheta]);

  // Presets
  const applyPreset = (preset: string) => {
    if (preset === 'test_h') {
      setTab('collisions');
      setColM1(2);
      setColM2(1);
      setColU1(3);
      setColU2(0);
      setColE(1);
    } else if (preset === 'test_i') {
      setTab('collisions');
      setColM1(2);
      setColM2(1);
      setColU1(3);
      setColU2(0);
      setColE(0);
    } else if (preset === 'test_j') {
      setTab('collisions');
      setColM1(2);
      setColM2(1);
      setColU1(3);
      setColU2(0);
      setColE(0.5);
    } else if (preset === 'equal_masses') {
      setTab('collisions');
      setColM1(1);
      setColM2(1);
      setColU1(4);
      setColU2(0);
      setColE(1);
    } else if (preset === 'heavy_striker') {
      setTab('collisions');
      setColM1(10);
      setColM2(0.5);
      setColU1(3);
      setColU2(0);
      setColE(1);
    } else if (preset === 'test_c') {
      setTab('variable_work');
      setForceLawType('linear');
      setLinearSlope(2);
      setLinearIntercept(3);
      setWorkXi(0);
      setWorkXf(2);
    } else if (preset === 'test_f') {
      setTab('spring');
      setSpringK(200);
      setSpringX(0.10);
    } else if (preset === 'test_g') {
      setTab('work_angle');
      setAngleF(20);
      setAngleS(5);
      setAngleV(3);
      setAngleTheta(60);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-6">
      {/* Top Header & Visualizer Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Interactive Energy & Collision Studio</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Work, Energy Conservation & Collision Dynamics Engine
          </h3>
          <p className="text-xs text-white/60">
            Real-time collision restitution simulation, variable-force signed integrals, spring potential parabolas, and mechanical energy exchange.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#040611] border border-white/10 shrink-0">
          <button
            onClick={() => setTab('collisions')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'collisions'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            1D Collision Explorer
          </button>
          <button
            onClick={() => setTab('variable_work')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'variable_work'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            F-x Graph & Work
          </button>
          <button
            onClick={() => setTab('spring')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'spring'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Spring Energy (1/2 kx²)
          </button>
          <button
            onClick={() => setTab('mechanical')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'mechanical'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Mechanical Energy (K + U)
          </button>
          <button
            onClick={() => setTab('work_angle')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'work_angle'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Work & Power Angle
          </button>
        </div>
      </div>

      {/* Quick Verified Presets Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs">
        <span className="text-white/40 font-mono shrink-0">IAT Benchmark Presets:</span>
        <button
          onClick={() => applyPreset('test_h')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test H (Elastic Collision e=1)
        </button>
        <button
          onClick={() => applyPreset('test_i')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-rose-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test I (Perfect Inelastic e=0)
        </button>
        <button
          onClick={() => applyPreset('test_j')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test J (Restitution e=0.5)
        </button>
        <button
          onClick={() => applyPreset('equal_masses')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Equal Masses (Velocity Swap)
        </button>
        <button
          onClick={() => applyPreset('test_c')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-purple-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test C (F = 2x+3 Integral)
        </button>
        <button
          onClick={() => applyPreset('test_f')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test F (Spring 200 N/m)
        </button>
        <button
          onClick={() => applyPreset('test_g')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test G (Power 60°)
        </button>
      </div>

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 1: 1D COLLISION EXPLORER & RESTITUTION ENGINE */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'collisions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase">Collision Parameters</span>
              <button
                onClick={() => {
                  setColM1(2);
                  setColM2(1);
                  setColU1(3);
                  setColU2(0);
                  setColE(1);
                }}
                className="text-white/40 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Masses Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Mass 1 (m1):</span>
                  <span className="font-mono text-cyan-300 font-bold">{colM1} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={colM1}
                  onChange={(e) => setColM1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Mass 2 (m2):</span>
                  <span className="font-mono text-purple-300 font-bold">{colM2} kg</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={colM2}
                  onChange={(e) => setColM2(parseFloat(e.target.value))}
                  className="w-full accent-purple-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Initial Velocities Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Initial u1:</span>
                  <span className="font-mono text-cyan-300 font-bold">{colU1} m/s</span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="8"
                  step="0.5"
                  value={colU1}
                  onChange={(e) => setColU1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Initial u2:</span>
                  <span className="font-mono text-purple-300 font-bold">{colU2} m/s</span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="8"
                  step="0.5"
                  value={colU2}
                  onChange={(e) => setColU2(parseFloat(e.target.value))}
                  className="w-full accent-purple-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Restitution e Slider */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Coefficient of Restitution (e):</span>
                <span className="font-mono text-amber-300 font-bold">{colE.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={colE}
                onChange={(e) => setColE(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono">
                <span>e = 0 (Perfect Inelastic)</span>
                <span>e = 0.5</span>
                <span>e = 1 (Elastic)</span>
              </div>
            </div>

            {/* Live Readouts */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Final Velocity v1</div>
                <div className="text-cyan-300 font-bold text-sm">{colCalcs.v1.toFixed(2)} m/s</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Final Velocity v2</div>
                <div className="text-purple-300 font-bold text-sm">{colCalcs.v2.toFixed(2)} m/s</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Total Momentum (P)</div>
                <div className="text-emerald-300 font-bold text-sm">
                  {colCalcs.finalP.toFixed(2)} kg·m/s
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Kinetic Energy Loss</div>
                <div className={`font-bold text-sm ${colCalcs.kLoss > 0.01 ? 'text-rose-300' : 'text-emerald-300'}`}>
                  {colCalcs.kLoss.toFixed(2)} J
                </div>
              </div>
            </div>
          </div>

          {/* SVG Diagram Canvas */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative overflow-hidden flex items-center justify-center p-2">
              <svg viewBox="0 0 460 300" className="w-full h-full select-none">
                <defs>
                  <marker id="arrow-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                  <marker id="arrow-c2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#C084FC" />
                  </marker>
                  <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                  </marker>
                </defs>

                {/* Track 1: Initial State */}
                <text x="30" y="30" fill="#94A3B8" fontSize="11" fontWeight="bold">
                  BEFORE COLLISION:
                </text>
                <line x1="30" y1="100" x2="430" y2="100" stroke="#334155" strokeWidth="2" />

                {/* Mass 1 Before */}
                <rect x="110" y="60" width="50" height="40" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <text x="135" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                  {colM1} kg
                </text>
                {colU1 !== 0 && (
                  <line
                    x1="135"
                    y1="50"
                    x2={135 + colU1 * 12}
                    y2="50"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    markerEnd="url(#arrow-c1)"
                  />
                )}
                <text x="135" y="42" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">
                  u1 = {colU1} m/s
                </text>

                {/* Mass 2 Before */}
                <rect x="260" y="60" width="50" height="40" rx="4" fill="#0F172A" stroke="#C084FC" strokeWidth="2" />
                <text x="285" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                  {colM2} kg
                </text>
                {colU2 !== 0 && (
                  <line
                    x1="285"
                    y1="50"
                    x2={285 + colU2 * 12}
                    y2="50"
                    stroke="#C084FC"
                    strokeWidth="2.5"
                    markerEnd="url(#arrow-c2)"
                  />
                )}
                <text x="285" y="42" textAnchor="middle" fill="#C084FC" fontSize="10" fontWeight="bold">
                  u2 = {colU2} m/s
                </text>

                {/* Track 2: Final State */}
                <text x="30" y="160" fill="#94A3B8" fontSize="11" fontWeight="bold">
                  AFTER COLLISION (e = {colE.toFixed(2)}):
                </text>
                <line x1="30" y1="230" x2="430" y2="230" stroke="#334155" strokeWidth="2" />

                {/* Mass 1 After */}
                <rect x="110" y="190" width="50" height="40" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <text x="135" y="215" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                  {colM1} kg
                </text>
                {Math.abs(colCalcs.v1) > 0.05 && (
                  <line
                    x1="135"
                    y1="180"
                    x2={135 + colCalcs.v1 * 12}
                    y2="180"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    markerEnd="url(#arrow-c1)"
                  />
                )}
                <text x="135" y="172" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">
                  v1 = {colCalcs.v1.toFixed(2)} m/s
                </text>

                {/* Mass 2 After */}
                <rect x="260" y="190" width="50" height="40" rx="4" fill="#0F172A" stroke="#C084FC" strokeWidth="2" />
                <text x="285" y="215" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                  {colM2} kg
                </text>
                {Math.abs(colCalcs.v2) > 0.05 && (
                  <line
                    x1="285"
                    y1="180"
                    x2={285 + colCalcs.v2 * 12}
                    y2="180"
                    stroke="#C084FC"
                    strokeWidth="2.5"
                    markerEnd="url(#arrow-c2)"
                  />
                )}
                <text x="285" y="172" textAnchor="middle" fill="#C084FC" fontSize="10" fontWeight="bold">
                  v2 = {colCalcs.v2.toFixed(2)} m/s
                </text>

                {/* Kinetic Energy Comparison Bar */}
                <g transform="translate(30, 260)">
                  <text x="0" y="15" fill="#64748B" fontSize="10" fontFamily="monospace">
                    Kinetic Energy:
                  </text>
                  <text x="100" y="15" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    Initial = {colCalcs.initialK.toFixed(2)} J
                  </text>
                  <text x="220" y="15" fill="#38BDF8" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    Final = {colCalcs.finalK.toFixed(2)} J
                  </text>
                  <text x="340" y="15" fill={colCalcs.kLoss > 0.01 ? '#FB7185' : '#34D399'} fontSize="10" fontWeight="bold" fontFamily="monospace">
                    Loss = {colCalcs.kLoss.toFixed(2)} J
                  </text>
                </g>
              </svg>

              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                {colCalcs.category === 'elastic' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Perfect Elastic (e = 1, ΔK = 0)
                  </span>
                )}
                {colCalcs.category === 'perfectly_inelastic' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    Perfect Inelastic (e = 0, Coalescent)
                  </span>
                )}
                {colCalcs.category === 'partially_inelastic' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    Partially Inelastic (0 &lt; e &lt; 1)
                  </span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              Notice that total linear momentum is strictly conserved (<InlineMath math="P_i = P_f" /> = {colCalcs.finalP.toFixed(2)} kg·m/s) in ALL collisions.
              Kinetic energy is conserved only when <InlineMath math="e = 1" />. When <InlineMath math="e < 1" />, the kinetic energy loss is exactly{' '}
              <InlineMath math="\frac{1}{2}\mu_r(1-e^2)(u_1-u_2)^2" /> = {colCalcs.kLoss.toFixed(2)} J.
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 2: FORCE–DISPLACEMENT GRAPH & SIGNED WORK AREA */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'variable_work' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Force Law & Limits</span>

            {/* Force Law Type Selector */}
            <div className="flex gap-2 text-xs">
              <button
                onClick={() => setForceLawType('linear')}
                className={`flex-1 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  forceLawType === 'linear'
                    ? 'bg-amber-500 text-black border-amber-500'
                    : 'bg-white/5 text-white/60 border-white/10'
                }`}
              >
                Linear (ax + b)
              </button>
              <button
                onClick={() => setForceLawType('spring')}
                className={`flex-1 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  forceLawType === 'spring'
                    ? 'bg-amber-500 text-black border-amber-500'
                    : 'bg-white/5 text-white/60 border-white/10'
                }`}
              >
                Spring (-kx)
              </button>
              <button
                onClick={() => setForceLawType('step')}
                className={`flex-1 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  forceLawType === 'step'
                    ? 'bg-amber-500 text-black border-amber-500'
                    : 'bg-white/5 text-white/60 border-white/10'
                }`}
              >
                Piecewise Step
              </button>
            </div>

            {/* Position Limits */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Initial Position (x_i):</span>
                <span className="font-mono text-cyan-300 font-bold">{workXi} m</span>
              </div>
              <input
                type="range"
                min="0"
                max="3"
                step="0.5"
                value={workXi}
                onChange={(e) => setWorkXi(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Final Position (x_f):</span>
                <span className="font-mono text-amber-300 font-bold">{workXf} m</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.5"
                value={workXf}
                onChange={(e) => setWorkXf(Math.max(workXi + 0.5, parseFloat(e.target.value)))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {forceLawType === 'linear' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-white/60">Slope (a):</span>
                    <span className="font-mono text-amber-300">{linearSlope} N/m</span>
                  </div>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="1"
                    value={linearSlope}
                    onChange={(e) => setLinearSlope(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-white/60">Intercept (b):</span>
                    <span className="font-mono text-cyan-300">{linearIntercept} N</span>
                  </div>
                  <input
                    type="range"
                    min="-5"
                    max="10"
                    step="1"
                    value={linearIntercept}
                    onChange={(e) => setLinearIntercept(parseFloat(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Work Calculation Readout */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex justify-between items-center">
                <span className="text-white/70">Definite Integral Work (W):</span>
                <span className="text-amber-300 font-bold text-base">
                  {variableWorkCalcs.work.toFixed(2)} J
                </span>
              </div>
              <div className="p-2 rounded bg-black/40 text-center text-white/50 text-[11px]">
                Change in Kinetic Energy: ΔK = {variableWorkCalcs.work.toFixed(2)} J
              </div>
            </div>
          </div>

          {/* SVG F-x Graph */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative p-3">
              <svg viewBox="0 0 460 280" className="w-full h-full select-none">
                {/* Axes */}
                <line x1="40" y1="140" x2="430" y2="140" stroke="#64748B" strokeWidth="2" />
                <line x1="40" y1="20" x2="40" y2="260" stroke="#64748B" strokeWidth="2" />
                <text x="430" y="156" textAnchor="end" fill="#94A3B8" fontSize="11" fontWeight="bold">
                  Position x (m) →
                </text>
                <text x="35" y="25" textAnchor="end" fill="#94A3B8" fontSize="11" fontWeight="bold">
                  Force F_x (N) ↑
                </text>

                {(() => {
                  // Coordinate transforms: x in [0, 5] -> px in [40, 420]
                  const toPxX = (x: number) => 40 + (x / 5) * 380;
                  // F in [-20, +20] -> py in [260, 20]
                  const toPxY = (F: number) => 140 - (F / 20) * 110;

                  const getF = (x: number) => {
                    if (forceLawType === 'linear') return linearSlope * x + linearIntercept;
                    if (forceLawType === 'spring') return -4 * x; // scaled for display
                    if (forceLawType === 'step') return x < 2 ? 12 : -8;
                    return 0;
                  };

                  // Build polygon points for shaded integral between workXi and workXf
                  const steps = 40;
                  const dx = (workXf - workXi) / steps;
                  let pathD = `M ${toPxX(workXi)} 140`;
                  for (let i = 0; i <= steps; i++) {
                    const x = workXi + i * dx;
                    pathD += ` L ${toPxX(x)} ${toPxY(getF(x))}`;
                  }
                  pathD += ` L ${toPxX(workXf)} 140 Z`;

                  // Full curve path
                  let curveD = `M ${toPxX(0)} ${toPxY(getF(0))}`;
                  for (let i = 1; i <= 50; i++) {
                    const x = (i / 50) * 5;
                    curveD += ` L ${toPxX(x)} ${toPxY(getF(x))}`;
                  }

                  return (
                    <>
                      {/* Shaded Work Area */}
                      <path d={pathD} fill="rgba(245, 158, 11, 0.25)" stroke="none" />

                      {/* Continuous Force Curve */}
                      <path d={curveD} fill="none" stroke="#F59E0B" strokeWidth="3" />

                      {/* Limits Markers */}
                      <line x1={toPxX(workXi)} y1="130" x2={toPxX(workXi)} y2="150" stroke="#38BDF8" strokeWidth="2" />
                      <text x={toPxX(workXi)} y="162" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">
                        x_i = {workXi} m
                      </text>

                      <line x1={toPxX(workXf)} y1="130" x2={toPxX(workXf)} y2="150" stroke="#38BDF8" strokeWidth="2" />
                      <text x={toPxX(workXf)} y="162" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">
                        x_f = {workXf} m
                      </text>

                      {/* Shaded Area Label */}
                      <text
                        x={(toPxX(workXi) + toPxX(workXf)) / 2}
                        y="100"
                        textAnchor="middle"
                        fill="#F59E0B"
                        fontSize="12"
                        fontWeight="bold"
                      >
                        W = {variableWorkCalcs.work.toFixed(2)} J
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              The <strong className="text-white">signed area</strong> under the <InlineMath math="F_x\text{-}x" /> curve gives the total work done.
              Area above the axis represents positive work (+), while area below represents negative work (-).
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 3: SPRING POTENTIAL ENERGY & RESTORING FORCE */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'spring' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Spring Parameters</span>

            {/* Spring Constant */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Spring Constant (k):</span>
                <span className="font-mono text-cyan-300 font-bold">{springK} N/m</span>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                step="25"
                value={springK}
                onChange={(e) => setSpringK(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Displacement Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Deformation (x):</span>
                <span className="font-mono text-amber-300 font-bold">
                  {springX > 0 ? `+${springX.toFixed(2)} m (Stretched)` : springX < 0 ? `${springX.toFixed(2)} m (Compressed)` : '0.00 m (Relaxed)'}
                </span>
              </div>
              <input
                type="range"
                min="-0.2"
                max="0.2"
                step="0.01"
                value={springX}
                onChange={(e) => setSpringX(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Spring Readouts */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Restoring Force (F = -kx):</span>
                <span className="text-rose-300 font-bold">{springCalcs.restoringForce.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Potential Energy (U_s = 1/2 k x²):</span>
                <span className="text-amber-300 font-bold">{springCalcs.potentialEnergy.toFixed(2)} J</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Work Done on Release to x=0:</span>
                <span className="text-emerald-300 font-bold">+{springCalcs.returnWork.toFixed(2)} J</span>
              </div>
            </div>
          </div>

          {/* SVG Spring & Energy Parabola */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative p-3">
              <svg viewBox="0 0 460 280" className="w-full h-full select-none">
                {/* Sub-view 1: Physical Spring (Top half) */}
                <text x="30" y="24" fill="#94A3B8" fontSize="10" fontWeight="bold">
                  PHYSICAL SPRING STATE:
                </text>
                {/* Wall on left */}
                <line x1="40" y1="40" x2="40" y2="100" stroke="#64748B" strokeWidth="4" />
                {Array.from({ length: 6 }).map((_, i) => (
                  <line key={i} x1="40" y1={45 + i * 10} x2="30" y2={55 + i * 10} stroke="#475569" strokeWidth="2" />
                ))}

                {/* Spring Coils */}
                {(() => {
                  const relaxedLen = 140;
                  const currentLen = relaxedLen + springX * 300;
                  const startX = 40;
                  const endX = startX + currentLen;
                  const coils = 10;
                  const coilWidth = (endX - startX) / coils;

                  let coilPath = `M ${startX} 70`;
                  for (let i = 0; i < coils; i++) {
                    const cx1 = startX + i * coilWidth + coilWidth * 0.25;
                    const cx2 = startX + i * coilWidth + coilWidth * 0.75;
                    coilPath += ` Q ${cx1} 50, ${startX + i * coilWidth + coilWidth * 0.5} 70 Q ${cx2} 90, ${startX + (i + 1) * coilWidth} 70`;
                  }

                  return (
                    <>
                      <path d={coilPath} fill="none" stroke="#F59E0B" strokeWidth="2.5" />
                      {/* Attached block */}
                      <rect x={endX} y="50" width="40" height="40" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                      <text x={endX + 20} y="75" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                        m
                      </text>

                      {/* Natural length reference dashed line */}
                      <line x1={startX + relaxedLen} y1="35" x2={startX + relaxedLen} y2="105" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
                      <text x={startX + relaxedLen} y="118" textAnchor="middle" fill="#64748B" fontSize="9">
                        x = 0
                      </text>

                      {/* Restoring Force Vector */}
                      {Math.abs(springX) > 0.01 && (
                        <line
                          x1={endX + 20}
                          y1="40"
                          x2={endX + 20 + (springCalcs.restoringForce > 0 ? 30 : -30)}
                          y2="40"
                          stroke="#FB7185"
                          strokeWidth="2.5"
                          markerEnd="url(#arrow-c1)"
                        />
                      )}
                    </>
                  );
                })()}

                {/* Sub-view 2: Energy Parabola U(x) = 1/2 k x^2 (Bottom half) */}
                <line x1="60" y1="240" x2="420" y2="240" stroke="#475569" strokeWidth="1.5" />
                <line x1="240" y1="140" x2="240" y2="250" stroke="#475569" strokeWidth="1.5" />
                <text x="420" y="252" textAnchor="end" fill="#94A3B8" fontSize="10">
                  x →
                </text>
                <text x="235" y="145" textAnchor="end" fill="#94A3B8" fontSize="10">
                  U_s ↑
                </text>

                {(() => {
                  // Parabola from x = -0.25 to +0.25 m
                  // Center is at px = 240, bottom at py = 240
                  let parabolaD = '';
                  for (let i = -25; i <= 25; i++) {
                    const xVal = i / 100;
                    const px = 240 + xVal * 650;
                    const uVal = 0.5 * springK * xVal * xVal;
                    const py = 240 - Math.min(90, uVal * 15);
                    if (i === -25) parabolaD = `M ${px} ${py}`;
                    else parabolaD += ` L ${px} ${py}`;
                  }

                  const curPx = 240 + springX * 650;
                  const curPy = 240 - Math.min(90, springCalcs.potentialEnergy * 15);

                  return (
                    <>
                      <path d={parabolaD} fill="none" stroke="#38BDF8" strokeWidth="2.5" />
                      {/* Current operating point on parabola */}
                      <circle cx={curPx} cy={curPy} r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                      <text x={curPx} y={curPy - 8} textAnchor="middle" fill="#F59E0B" fontSize="10" fontWeight="bold">
                        U_s = {springCalcs.potentialEnergy.toFixed(2)} J
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              Notice that the potential energy parabola <InlineMath math="U_s = \frac{1}{2}kx^2" /> is strictly symmetric:{' '}
              <strong className="text-white">compression (-x) and elongation (+x) store the exact same positive energy!</strong>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 4: MECHANICAL ENERGY CONSERVATION (K + U) */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'mechanical' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Mechanical Energy Parameters</span>

            {/* Mass */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Body Mass (m):</span>
                <span className="font-mono text-cyan-300 font-bold">{mechMass} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={mechMass}
                onChange={(e) => setMechMass(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Release Height */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Initial Drop Height (h0):</span>
                <span className="font-mono text-amber-300 font-bold">{mechH0} m</span>
              </div>
              <input
                type="range"
                min="2"
                max="10"
                step="0.5"
                value={mechH0}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setMechH0(val);
                  setMechCurrentY(val / 2);
                }}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Current Position Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Current Height (y):</span>
                <span className="font-mono text-emerald-300 font-bold">{mechCalcs.safeY.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="0"
                max={mechH0}
                step="0.25"
                value={mechCalcs.safeY}
                onChange={(e) => setMechCurrentY(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            {/* Energy Readouts */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Potential Energy (U = mgy):</span>
                <span className="text-amber-300 font-bold">{mechCalcs.potentialU.toFixed(1)} J</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Kinetic Energy (K = 1/2 mv²):</span>
                <span className="text-cyan-300 font-bold">{mechCalcs.kineticK.toFixed(1)} J</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                <span className="text-emerald-300 font-bold">Total Mechanical Energy (E):</span>
                <span className="text-emerald-300 font-bold">{mechCalcs.totalE.toFixed(1)} J</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Current Speed (v = √(2gΔh)):</span>
                <span className="text-purple-300 font-bold">{mechCalcs.speed.toFixed(2)} m/s</span>
              </div>
            </div>
          </div>

          {/* SVG Energy Bar & Falling Body */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative p-3">
              <svg viewBox="0 0 460 280" className="w-full h-full select-none">
                {/* Ground */}
                <line x1="40" y1="240" x2="220" y2="240" stroke="#64748B" strokeWidth="3" />
                <text x="130" y="258" textAnchor="middle" fill="#64748B" fontSize="10">
                  Ground (y = 0)
                </text>

                {/* Drop tower line */}
                <line x1="130" y1="40" x2="130" y2="240" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />

                {/* Falling mass ball */}
                {(() => {
                  const ballPy = 240 - (mechCalcs.safeY / mechH0) * 190;
                  return (
                    <>
                      <circle cx="130" cy={ballPy} r="16" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                      <text x="130" y={ballPy + 4} textAnchor="middle" fill="#000000" fontSize="10" fontWeight="bold">
                        {mechMass}k
                      </text>
                      <text x="160" y={ballPy + 4} fill="#F59E0B" fontSize="11" fontWeight="bold">
                        y = {mechCalcs.safeY.toFixed(1)} m (v = {mechCalcs.speed.toFixed(1)} m/s)
                      </text>
                    </>
                  );
                })()}

                {/* Side-by-Side Energy Meters (Stacked Bar on right) */}
                <g transform="translate(280, 40)">
                  <text x="50" y="0" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="bold">
                    ENERGY BAR METERS
                  </text>

                  {/* Meter Background */}
                  <rect x="25" y="15" width="50" height="180" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />

                  {/* Potential Energy Fill (Top orange) */}
                  {(() => {
                    const fracU = mechCalcs.totalE > 0 ? mechCalcs.potentialU / mechCalcs.totalE : 0;
                    const heightU = fracU * 180;
                    const fracK = mechCalcs.totalE > 0 ? mechCalcs.kineticK / mechCalcs.totalE : 0;
                    const heightK = fracK * 180;

                    return (
                      <>
                        {/* Kinetic (bottom cyan) */}
                        <rect x="25" y={15 + heightU} width="50" height={heightK} rx="2" fill="#38BDF8" />
                        {/* Potential (top amber) */}
                        <rect x="25" y="15" width="50" height={heightU} rx="2" fill="#F59E0B" />

                        {/* Labels */}
                        <text x="85" y={15 + heightU / 2 + 4} fill="#F59E0B" fontSize="10" fontWeight="bold">
                          U = {mechCalcs.potentialU.toFixed(0)} J
                        </text>
                        <text x="85" y={15 + heightU + heightK / 2 + 4} fill="#38BDF8" fontSize="10" fontWeight="bold">
                          K = {mechCalcs.kineticK.toFixed(0)} J
                        </text>
                      </>
                    );
                  })()}

                  <text x="50" y="212" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="bold">
                    Total E = {mechCalcs.totalE.toFixed(0)} J (Constant)
                  </text>
                </g>
              </svg>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              As the body falls, <strong className="text-amber-300">potential energy U decreases</strong> while{' '}
              <strong className="text-cyan-300">kinetic energy K increases</strong> by the exact same amount. Total mechanical energy{' '}
              <strong className="text-emerald-300">E = K + U remains perfectly constant!</strong>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 5: WORK & POWER VECTOR ANGLE EXPLORER */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'work_angle' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Vector Parameters</span>

            {/* Angle Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Angle Between F and s/v (θ):</span>
                <span className="font-mono text-amber-300 font-bold">{angleTheta}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={angleTheta}
                onChange={(e) => setAngleTheta(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Force Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Force Magnitude (F):</span>
                <span className="font-mono text-cyan-300 font-bold">{angleF} N</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={angleF}
                onChange={(e) => setAngleF(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Readouts */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">cos θ:</span>
                <span className="text-purple-300 font-bold">{angleCalcs.cosVal.toFixed(3)}</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Work (W = F s cos θ):</span>
                <span className={`font-bold ${angleCalcs.work > 0 ? 'text-emerald-300' : angleCalcs.work < 0 ? 'text-rose-300' : 'text-white/50'}`}>
                  {angleCalcs.work.toFixed(1)} J
                </span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Power (P = F v cos θ):</span>
                <span className={`font-bold ${angleCalcs.power > 0 ? 'text-emerald-300' : angleCalcs.power < 0 ? 'text-rose-300' : 'text-white/50'}`}>
                  {angleCalcs.power.toFixed(1)} W
                </span>
              </div>
            </div>
          </div>

          {/* SVG Vector Angle Diagram */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative p-3 flex items-center justify-center">
              <svg viewBox="0 0 460 280" className="w-full h-full select-none">
                <defs>
                  <marker id="arrow-force" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                  </marker>
                  <marker id="arrow-disp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                </defs>

                {/* Origin point */}
                <circle cx="180" cy="160" r="4" fill="#FFFFFF" />

                {/* Displacement vector (horizontal to the right) */}
                <line x1="180" y1="160" x2="320" y2="160" stroke="#38BDF8" strokeWidth="3" markerEnd="url(#arrow-disp)" />
                <text x="325" y="165" fill="#38BDF8" fontSize="12" fontWeight="bold">
                  s⃗ (Displacement)
                </text>

                {/* Force vector at angle theta */}
                {(() => {
                  const rad = (angleTheta * Math.PI) / 180;
                  const fLen = 110;
                  const endPx = 180 + fLen * Math.cos(rad);
                  const endPy = 160 - fLen * Math.sin(rad);

                  return (
                    <>
                      <line x1="180" y1="160" x2={endPx} y2={endPy} stroke="#F59E0B" strokeWidth="3" markerEnd="url(#arrow-force)" />
                      <text x={endPx + (endPx > 180 ? 8 : -40)} y={endPy - 6} fill="#F59E0B" fontSize="12" fontWeight="bold">
                        F⃗ ({angleTheta}°)
                      </text>

                      {/* Angle arc */}
                      <path
                        d={`M 220 160 A 40 40 0 0 0 ${180 + 40 * Math.cos(rad)} ${160 - 40 * Math.sin(rad)}`}
                        fill="none"
                        stroke="#C084FC"
                        strokeWidth="2"
                      />
                      <text x="225" y="145" fill="#C084FC" fontSize="11" fontWeight="bold">
                        θ = {angleTheta}°
                      </text>
                    </>
                  );
                })()}
              </svg>

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                {angleCalcs.signType === 'positive' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Positive Work (0° ≤ θ &lt; 90°: Energy Added)
                  </span>
                )}
                {angleCalcs.signType === 'zero' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/80 border border-white/20">
                    Zero Work (θ = 90°: Perpendicular Force)
                  </span>
                )}
                {angleCalcs.signType === 'negative' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    Negative Work (90° &lt; θ ≤ 180°: Energy Removed)
                  </span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              When <InlineMath math="\theta = 90^\circ" />, <InlineMath math="\cos 90^\circ = 0" />: forces perpendicular to motion (such as centripetal force) do <strong className="text-white">zero work and deliver zero instantaneous power</strong>.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
