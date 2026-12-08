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
  AlertTriangle
} from 'lucide-react';
import { InlineMath } from './MathView';

type VisualizerTab = 'fbd_block' | 'friction_curve' | 'incline' | 'circular' | 'atwood';

export function InteractiveForcesVisualizer() {
  const [tab, setTab] = useState<VisualizerTab>('fbd_block');

  // ── Mode 1: Horizontal Block & FBD State ──────────────────────────────────
  const [mass1, setMass1] = useState<number>(5); // kg
  const [force1, setForce1] = useState<number>(18); // N
  const [forceAngle1, setForceAngle1] = useState<number>(0); // deg (-60 to +60)
  const [muS1, setMuS1] = useState<number>(0.4);
  const [muK1, setMuK1] = useState<number>(0.3);
  const g = 10; // m/s^2

  // ── Mode 3: Incline State ─────────────────────────────────────────────────
  const [inclineAngle, setInclineAngle] = useState<number>(30); // deg (0 to 75)
  const [inclineMass, setInclineMass] = useState<number>(5); // kg
  const [inclineMuS, setInclineMuS] = useState<number>(0.4);
  const [inclineMuK, setInclineMuK] = useState<number>(0.2);

  // ── Mode 4: Circular Dynamics / Banking State ─────────────────────────────
  const [circRadius, setCircRadius] = useState<number>(50); // m
  const [bankAngle, setBankAngle] = useState<number>(15); // deg
  const [roadMuS, setRoadMuS] = useState<number>(0.4);
  const [carSpeed, setCarSpeed] = useState<number>(15); // m/s (54 km/h)

  // ── Mode 5: Atwood Machine State ──────────────────────────────────────────
  const [atwoodM1, setAtwoodM1] = useState<number>(2); // kg
  const [atwoodM2, setAtwoodM2] = useState<number>(5); // kg

  // ── Mode 1 Computations ───────────────────────────────────────────────────
  const blockCalcs = useMemo(() => {
    const angleRad = (forceAngle1 * Math.PI) / 180;
    const Fx = force1 * Math.cos(angleRad);
    const Fy = force1 * Math.sin(angleRad); // positive if pulling up
    const weight = mass1 * g;
    const N = Math.max(0, weight - Fy);
    const isLiftOff = Fy >= weight;
    const fsMax = muS1 * N;
    let friction = 0;
    let accel = 0;
    let state: 'static' | 'kinetic' | 'liftoff' = 'static';

    if (isLiftOff) {
      state = 'liftoff';
      friction = 0;
      accel = Math.max(0, (Fy - weight) / mass1);
    } else if (Math.abs(Fx) <= fsMax) {
      state = 'static';
      friction = Math.abs(Fx);
      accel = 0;
    } else {
      state = 'kinetic';
      friction = muK1 * N;
      accel = (Math.abs(Fx) - friction) / mass1;
    }

    return {
      Fx,
      Fy,
      weight,
      N,
      isLiftOff,
      fsMax,
      friction,
      accel,
      state
    };
  }, [mass1, force1, forceAngle1, muS1, muK1]);

  // ── Mode 3 Computations (Incline) ─────────────────────────────────────────
  const inclineCalcs = useMemo(() => {
    const rad = (inclineAngle * Math.PI) / 180;
    const weight = inclineMass * g;
    const F_perp = weight * Math.cos(rad);
    const F_parallel = weight * Math.sin(rad);
    const N = F_perp;
    const thetaR = Math.atan(inclineMuS) * (180 / Math.PI);
    const fsMax = inclineMuS * N;

    let state: 'rest' | 'sliding' = 'rest';
    let friction = 0;
    let accel = 0;

    if (inclineAngle <= thetaR) {
      state = 'rest';
      friction = F_parallel; // self-adjusting
      accel = 0;
    } else {
      state = 'sliding';
      friction = inclineMuK * N;
      accel = g * (Math.sin(rad) - inclineMuK * Math.cos(rad));
    }

    return {
      weight,
      F_perp,
      F_parallel,
      N,
      thetaR,
      fsMax,
      friction,
      accel,
      state
    };
  }, [inclineAngle, inclineMass, inclineMuS, inclineMuK]);

  // ── Mode 4 Computations (Circular Dynamics) ───────────────────────────────
  const circCalcs = useMemo(() => {
    const rad = (bankAngle * Math.PI) / 180;
    const vDesign = Math.sqrt(circRadius * g * Math.tan(rad));
    const vFlatMax = Math.sqrt(roadMuS * circRadius * g);

    // Max banked speed with friction
    const denomMax = 1 - roadMuS * Math.tan(rad);
    const vBankMax =
      denomMax > 0.001
        ? Math.sqrt(circRadius * g * ((roadMuS + Math.tan(rad)) / denomMax))
        : Infinity;

    // Min banked speed (if tan theta > mu_s)
    let vBankMin = 0;
    if (Math.tan(rad) > roadMuS) {
      const denomMin = 1 + roadMuS * Math.tan(rad);
      vBankMin = Math.sqrt(circRadius * g * ((Math.tan(rad) - roadMuS) / denomMin));
    }

    const speedKmH = carSpeed * 3.6;
    const requiredAc = (carSpeed * carSpeed) / circRadius;

    let safetyStatus: 'safe_ideal' | 'safe_friction' | 'danger_skid' | 'danger_slide_in' = 'safe_friction';
    if (Math.abs(carSpeed - vDesign) < 0.5) {
      safetyStatus = 'safe_ideal';
    } else if (carSpeed > vBankMax) {
      safetyStatus = 'danger_skid';
    } else if (carSpeed < vBankMin) {
      safetyStatus = 'danger_slide_in';
    }

    return {
      vDesign,
      vFlatMax,
      vBankMax,
      vBankMin,
      speedKmH,
      requiredAc,
      safetyStatus
    };
  }, [circRadius, bankAngle, roadMuS, carSpeed]);

  // ── Mode 5 Computations (Atwood Machine) ───────────────────────────────────
  const atwoodCalcs = useMemo(() => {
    const totalM = atwoodM1 + atwoodM2;
    const diffM = Math.abs(atwoodM2 - atwoodM1);
    const accel = (diffM / totalM) * g;
    const tension = (2 * atwoodM1 * atwoodM2 * g) / totalM;
    const supportForce = 2 * tension;
    const staticWeight = totalM * g;

    return {
      totalM,
      diffM,
      accel,
      tension,
      supportForce,
      staticWeight
    };
  }, [atwoodM1, atwoodM2]);

  // Presets
  const applyPreset = (preset: string) => {
    if (preset === 'test_a') {
      setTab('fbd_block');
      setMass1(5);
      setForce1(20);
      setForceAngle1(0);
      setMuS1(0);
      setMuK1(0);
    } else if (preset === 'test_e') {
      setTab('fbd_block');
      setMass1(5);
      setForce1(12);
      setForceAngle1(0);
      setMuS1(0.4);
      setMuK1(0.3);
    } else if (preset === 'test_f') {
      setTab('incline');
      setInclineMass(5);
      setInclineAngle(30);
      setInclineMuS(0.4);
      setInclineMuK(0.2);
    } else if (preset === 'test_g') {
      setTab('circular');
      setCircRadius(50);
      setBankAngle(0);
      setRoadMuS(0.4);
      setCarSpeed(14.14);
    } else if (preset === 'test_h') {
      setTab('circular');
      setCircRadius(50);
      setBankAngle(11.31); // tan(theta) = 0.2
      setRoadMuS(0.4);
      setCarSpeed(10);
    } else if (preset === 'atwood_standard') {
      setTab('atwood');
      setAtwoodM1(2);
      setAtwoodM2(5);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-6">
      {/* Top Header & Visualizer Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Interactive Newtonian Dynamics Lab</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Laws of Motion & Force Decomposition Studio
          </h3>
          <p className="text-xs text-white/60">
            Real-time Free-Body Diagrams (FBD), self-adjusting static friction, inclined plane decomposition, and banked curves.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#040611] border border-white/10 shrink-0">
          <button
            onClick={() => setTab('fbd_block')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'fbd_block'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            FBD & Pull/Push
          </button>
          <button
            onClick={() => setTab('friction_curve')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'friction_curve'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Friction Curve (f vs F)
          </button>
          <button
            onClick={() => setTab('incline')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'incline'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Inclined Plane
          </button>
          <button
            onClick={() => setTab('circular')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'circular'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Banked Road
          </button>
          <button
            onClick={() => setTab('atwood')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              tab === 'atwood'
                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Atwood Machine
          </button>
        </div>
      </div>

      {/* Quick Verified Presets Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs">
        <span className="text-white/40 font-mono shrink-0">IAT Presets:</span>
        <button
          onClick={() => applyPreset('test_e')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test E (Static Friction 12 N)
        </button>
        <button
          onClick={() => applyPreset('test_f')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test F (Rough Incline 30°)
        </button>
        <button
          onClick={() => applyPreset('test_g')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test G (Flat Track 14.14 m/s)
        </button>
        <button
          onClick={() => applyPreset('test_h')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Test H (Banked 10 m/s)
        </button>
        <button
          onClick={() => applyPreset('atwood_standard')}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-purple-300 border border-white/10 whitespace-nowrap cursor-pointer transition-all"
        >
          Atwood 2 kg & 5 kg
        </button>
      </div>

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 1: FBD & PULL/PUSH BLOCK SIMULATOR */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'fbd_block' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase">Block Parameters</span>
              <button
                onClick={() => {
                  setMass1(5);
                  setForce1(18);
                  setForceAngle1(0);
                  setMuS1(0.4);
                  setMuK1(0.3);
                }}
                className="text-white/40 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Mass Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Block Mass (m):</span>
                <span className="font-mono text-amber-300 font-bold">{mass1} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={mass1}
                onChange={(e) => setMass1(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Applied Force Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Applied Force (F):</span>
                <span className="font-mono text-cyan-300 font-bold">{force1} N</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                step="1"
                value={force1}
                onChange={(e) => setForce1(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Force Angle Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Force Angle (θ):</span>
                <span className="font-mono text-purple-300 font-bold">
                  {forceAngle1 > 0 ? `+${forceAngle1}° (Pull up)` : forceAngle1 < 0 ? `${forceAngle1}° (Push down)` : '0° (Horizontal)'}
                </span>
              </div>
              <input
                type="range"
                min="-60"
                max="60"
                step="5"
                value={forceAngle1}
                onChange={(e) => setForceAngle1(parseFloat(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer"
              />
            </div>

            {/* Friction Coefficients */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/60">Static Coeff (μ_s):</span>
                  <span className="font-mono text-amber-300">{muS1}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="0.8"
                  step="0.05"
                  value={muS1}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setMuS1(val);
                    if (val < muK1) setMuK1(val);
                  }}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/60">Kinetic Coeff (μ_k):</span>
                  <span className="font-mono text-rose-300">{muK1}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="0.8"
                  step="0.05"
                  value={muK1}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setMuK1(Math.min(val, muS1));
                  }}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Live Readouts */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Normal Reaction (N)</div>
                <div className="text-cyan-300 font-bold text-sm">{blockCalcs.N.toFixed(2)} N</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Max Static (f_s,max)</div>
                <div className="text-amber-300 font-bold text-sm">{blockCalcs.fsMax.toFixed(2)} N</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Actual Friction (f)</div>
                <div className="text-emerald-300 font-bold text-sm">{blockCalcs.friction.toFixed(2)} N</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">Acceleration (a)</div>
                <div className="text-rose-300 font-bold text-sm">{blockCalcs.accel.toFixed(2)} m/s²</div>
              </div>
            </div>
          </div>

          {/* SVG Diagram Canvas */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative overflow-hidden flex items-center justify-center p-2">
              <svg viewBox="0 0 460 300" className="w-full h-full select-none">
                {/* Background grid */}
                <defs>
                  <pattern id="fbd-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  </pattern>
                  {/* Arrow markers */}
                  <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                  <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                  </marker>
                  <marker id="arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#FB7185" />
                  </marker>
                  <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#34D399" />
                  </marker>
                  <marker id="arrow-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#C084FC" />
                  </marker>
                </defs>
                <rect width="460" height="300" fill="url(#fbd-grid)" />

                {/* Ground plane */}
                <line x1="20" y1="210" x2="440" y2="210" stroke="#475569" strokeWidth="3" />
                {/* Hatching under ground */}
                {Array.from({ length: 21 }).map((_, i) => (
                  <line
                    key={i}
                    x1={30 + i * 20}
                    y1={210}
                    x2={20 + i * 20}
                    y2={222}
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                ))}

                {/* The Block */}
                <rect
                  x="180"
                  y="130"
                  width="100"
                  height="80"
                  rx="6"
                  fill="#1E293B"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />
                <text x="230" y="175" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
                  m = {mass1} kg
                </text>

                {/* Center of Mass point */}
                <circle cx="230" cy="170" r="4" fill="#F59E0B" />

                {/* Weight Vector (W = mg downward) */}
                <line
                  x1="230"
                  y1="170"
                  x2="230"
                  y2={170 + Math.min(80, blockCalcs.weight * 1.2)}
                  stroke="#FB7185"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow-rose)"
                />
                <text x="242" y={200 + Math.min(50, blockCalcs.weight * 0.8)} fill="#FB7185" fontSize="11" fontWeight="bold">
                  W = {blockCalcs.weight} N
                </text>

                {/* Normal Reaction Vector (N upward) */}
                {blockCalcs.N > 0 && (
                  <>
                    <line
                      x1="230"
                      y1="170"
                      x2="230"
                      y2={170 - Math.min(90, blockCalcs.N * 1.2)}
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                      markerEnd="url(#arrow-cyan)"
                    />
                    <text x="240" y={150 - Math.min(60, blockCalcs.N * 0.9)} fill="#38BDF8" fontSize="11" fontWeight="bold">
                      N = {blockCalcs.N.toFixed(1)} N
                    </text>
                  </>
                )}

                {/* Applied Force Vector (F at angle theta) */}
                {force1 > 0 && (
                  (() => {
                    const rad = (forceAngle1 * Math.PI) / 180;
                    const len = Math.min(100, force1 * 1.4 + 20);
                    const fxEnd = 230 + len * Math.cos(rad);
                    const fyEnd = 170 - len * Math.sin(rad); // up is negative in SVG
                    return (
                      <>
                        {/* Force arrow */}
                        <line
                          x1="230"
                          y1="170"
                          x2={fxEnd}
                          y2={fyEnd}
                          stroke="#C084FC"
                          strokeWidth="2.5"
                          markerEnd="url(#arrow-purple)"
                        />
                        <text
                          x={fxEnd + (fxEnd > 230 ? 6 : -30)}
                          y={fyEnd - 4}
                          fill="#C084FC"
                          fontSize="11"
                          fontWeight="bold"
                        >
                          F = {force1} N ({forceAngle1}°)
                        </text>
                      </>
                    );
                  })()
                )}

                {/* Friction Force Vector (f along contact interface) */}
                {blockCalcs.friction > 0 && (
                  (() => {
                    const fLen = Math.min(80, blockCalcs.friction * 2 + 15);
                    return (
                      <>
                        <line
                          x1="230"
                          y1="210"
                          x2={230 - fLen}
                          y2="210"
                          stroke="#34D399"
                          strokeWidth="3"
                          markerEnd="url(#arrow-emerald)"
                        />
                        <text x={230 - fLen - 8} y="228" textAnchor="end" fill="#34D399" fontSize="11" fontWeight="bold">
                          {blockCalcs.state === 'static' ? 'f_s' : 'f_k'} = {blockCalcs.friction.toFixed(1)} N
                        </text>
                      </>
                    );
                  })()
                )}

                {/* Acceleration Arrow (if accelerating) */}
                {blockCalcs.accel > 0 && (
                  <g transform="translate(230, 80)">
                    <line
                      x1="0"
                      y1="0"
                      x2={Math.min(70, blockCalcs.accel * 15 + 20)}
                      y2="0"
                      stroke="#F59E0B"
                      strokeWidth="3"
                      markerEnd="url(#arrow-amber)"
                    />
                    <text
                      x={Math.min(70, blockCalcs.accel * 15 + 20) / 2}
                      y="-8"
                      textAnchor="middle"
                      fill="#F59E0B"
                      fontSize="11"
                      fontWeight="bold"
                    >
                      a = {blockCalcs.accel.toFixed(2)} m/s²
                    </text>
                  </g>
                )}
              </svg>

              {/* Status Overlay Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                {blockCalcs.state === 'static' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Static Rest (f_s balances F_x)
                  </span>
                )}
                {blockCalcs.state === 'kinetic' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Kinetic Motion (a = {blockCalcs.accel.toFixed(2)} m/s²)
                  </span>
                )}
                {blockCalcs.state === 'liftoff' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Lift-Off (F_y ≥ mg)
                  </span>
                )}
              </div>
            </div>

            {/* Scientific Explanation Note */}
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <Info className="w-3.5 h-3.5" />
                <span>Crucial IISER Concept: Self-Adjusting Static Friction</span>
              </div>
              <p>
                Static friction is <strong className="text-white">self-adjusting</strong>:{' '}
                <InlineMath math="|f_s| \le \mu_s N" />. It does <em>not</em> blindly equal <InlineMath math="\mu_s N" />.
                Here, <InlineMath math="f_{s,\max}" /> is {blockCalcs.fsMax.toFixed(2)} N. When you pull with {blockCalcs.Fx.toFixed(1)} N,
                the friction force is exactly <strong className="text-emerald-300">{blockCalcs.friction.toFixed(2)} N</strong>, yielding zero acceleration!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 2: FRICTION CURVE (f vs F_applied) */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'friction_curve' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Interactive Curve Controls</span>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Applied Force (F_applied):</span>
                <span className="font-mono text-cyan-300 font-bold">{force1} N</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="1"
                value={force1}
                onChange={(e) => setForce1(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Block Mass (m):</span>
                <span className="font-mono text-amber-300 font-bold">{mass1} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                step="0.5"
                value={mass1}
                onChange={(e) => setMass1(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">μ_s (Static)</div>
                <div className="text-amber-300 font-mono font-bold">{muS1}</div>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <div className="text-white/50 text-[10px]">μ_k (Kinetic)</div>
                <div className="text-rose-300 font-mono font-bold">{muK1}</div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs space-y-2 font-mono">
              <div className="text-white/70 flex justify-between">
                <span>Limiting Threshold (f_s,max):</span>
                <span className="text-amber-300 font-bold">{(muS1 * mass1 * 10).toFixed(1)} N</span>
              </div>
              <div className="text-white/70 flex justify-between">
                <span>Kinetic Value (f_k):</span>
                <span className="text-rose-300 font-bold">{(muK1 * mass1 * 10).toFixed(1)} N</span>
              </div>
              <div className="text-white/70 flex justify-between">
                <span>Current Friction (f):</span>
                <span className="text-emerald-300 font-bold">
                  {force1 <= muS1 * mass1 * 10 ? `${force1.toFixed(1)} N (Static)` : `${(muK1 * mass1 * 10).toFixed(1)} N (Kinetic)`}
                </span>
              </div>
            </div>
          </div>

          {/* SVG Plot */}
          <div className="lg:col-span-8 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 p-3 relative">
              <svg viewBox="0 0 500 280" className="w-full h-full select-none">
                {/* Axes */}
                <line x1="50" y1="230" x2="470" y2="230" stroke="#64748B" strokeWidth="2" />
                <line x1="50" y1="230" x2="50" y2="30" stroke="#64748B" strokeWidth="2" />
                <text x="470" y="246" textAnchor="end" fill="#94A3B8" fontSize="11" fontWeight="bold">
                  Applied Force F (N) →
                </text>
                <text x="40" y="24" textAnchor="end" fill="#94A3B8" fontSize="11" fontWeight="bold">
                  Friction f (N) ↑
                </text>

                {(() => {
                  const N = mass1 * 10;
                  const fsMax = muS1 * N;
                  const fk = muK1 * N;
                  // Scales: 50 N max on axis -> 350px; 40 N on y -> 180px
                  const xScale = 350 / 50;
                  const yScale = 170 / 40;

                  const xLim = 50 + Math.min(300, fsMax * xScale);
                  const yLim = 230 - Math.min(170, fsMax * yScale);
                  const yK = 230 - Math.min(170, fk * yScale);

                  // Current operating point
                  const currentF = force1;
                  let curX = 50 + Math.min(400, currentF * xScale);
                  let curY = currentF <= fsMax ? 230 - Math.min(170, currentF * yScale) : yK;

                  return (
                    <>
                      {/* Static ramp (slope 1) */}
                      <line x1="50" y1="230" x2={xLim} y2={yLim} stroke="#34D399" strokeWidth="3" />
                      {/* Vertical drop */}
                      <line x1={xLim} y1={yLim} x2={xLim} y2={yK} stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
                      {/* Kinetic plateau */}
                      <line x1={xLim} y1={yK} x2="460" y2={yK} stroke="#FB7185" strokeWidth="3" />

                      {/* Threshold labels */}
                      <circle cx={xLim} cy={yLim} r="4" fill="#F59E0B" />
                      <text x={xLim} y={yLim - 10} textAnchor="middle" fill="#F59E0B" fontSize="10" fontWeight="bold">
                        f_s,max = {fsMax.toFixed(1)} N
                      </text>

                      <circle cx={xLim} cy={yK} r="4" fill="#FB7185" />
                      <text x={xLim + 20} y={yK - 8} fill="#FB7185" fontSize="10" fontWeight="bold">
                        f_k = {fk.toFixed(1)} N
                      </text>

                      {/* Region labels */}
                      <text x={(50 + xLim) / 2} y="220" textAnchor="middle" fill="#34D399" fontSize="10" opacity="0.8">
                        STATIC (f_s = F)
                      </text>
                      <text x={(xLim + 460) / 2} y="220" textAnchor="middle" fill="#FB7185" fontSize="10" opacity="0.8">
                        KINETIC SLIDING (f_k = const)
                      </text>

                      {/* Active Cursor / Dot */}
                      <circle cx={curX} cy={curY} r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                      <line x1={curX} y1={curY} x2={curX} y2="230" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" />
                      <text x={curX} y="246" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">
                        F = {currentF} N
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              Notice the abrupt drop from limiting friction <InlineMath math="f_{s,\max} = \mu_s N" /> to kinetic friction <InlineMath math="f_k = \mu_k N" />.
              This difference explains why starting motion requires more force than maintaining it.
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 3: INCLINED PLANE DECOMPOSITION */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'incline' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Incline Controls</span>

            {/* Incline Angle */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Incline Angle (θ):</span>
                <span className="font-mono text-cyan-300 font-bold">{inclineAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="75"
                step="1"
                value={inclineAngle}
                onChange={(e) => setInclineAngle(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Mass */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Block Mass (m):</span>
                <span className="font-mono text-amber-300 font-bold">{inclineMass} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={inclineMass}
                onChange={(e) => setInclineMass(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Coefficients */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/60">μ_s:</span>
                  <span className="font-mono text-amber-300">{inclineMuS}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.8"
                  step="0.05"
                  value={inclineMuS}
                  onChange={(e) => setInclineMuS(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-white/60">μ_k:</span>
                  <span className="font-mono text-rose-300">{inclineMuK}</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.8"
                  step="0.05"
                  value={inclineMuK}
                  onChange={(e) => setInclineMuK(parseFloat(e.target.value))}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Incline Readouts */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Angle of Repose (θ_r):</span>
                <span className="text-purple-300 font-bold">{inclineCalcs.thetaR.toFixed(1)}°</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Normal Force (N = mg cos θ):</span>
                <span className="text-cyan-300 font-bold">{inclineCalcs.N.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Parallel Gravity (mg sin θ):</span>
                <span className="text-amber-300 font-bold">{inclineCalcs.F_parallel.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Friction Force (f):</span>
                <span className="text-emerald-300 font-bold">{inclineCalcs.friction.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Downhill Accel (a):</span>
                <span className="text-rose-300 font-bold">{inclineCalcs.accel.toFixed(2)} m/s²</span>
              </div>
            </div>
          </div>

          {/* SVG Incline Drawing */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative overflow-hidden flex items-center justify-center p-2">
              <svg viewBox="0 0 460 300" className="w-full h-full select-none">
                <defs>
                  <marker id="incline-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                  <marker id="incline-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#FB7185" />
                  </marker>
                  <marker id="incline-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                  </marker>
                  <marker id="incline-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#34D399" />
                  </marker>
                </defs>

                {(() => {
                  const rad = (inclineAngle * Math.PI) / 180;
                  const rampLen = 320;
                  const startX = 60;
                  const startY = 240;
                  const endX = startX + rampLen * Math.cos(rad);
                  const endY = startY - rampLen * Math.sin(rad);

                  // Midpoint of ramp for block
                  const midX = startX + 0.55 * rampLen * Math.cos(rad);
                  const midY = startY - 0.55 * rampLen * Math.sin(rad);

                  return (
                    <>
                      {/* Incline triangle */}
                      <polygon
                        points={`${startX},${startY} ${endX},${startY} ${endX},${endY}`}
                        fill="#1E293B"
                        stroke="#475569"
                        strokeWidth="2"
                      />
                      {/* Ground line */}
                      <line x1="20" y1={startY} x2="440" y2={startY} stroke="#64748B" strokeWidth="2" />

                      {/* Incline angle arc */}
                      <path
                        d={`M ${startX + 40} ${startY} A 40 40 0 0 0 ${startX + 40 * Math.cos(rad)} ${startY - 40 * Math.sin(rad)}`}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2"
                      />
                      <text x={startX + 50} y={startY - 10} fill="#F59E0B" fontSize="12" fontWeight="bold">
                        θ = {inclineAngle}°
                      </text>

                      {/* Block resting on slope (transformed) */}
                      <g transform={`translate(${midX}, ${midY}) rotate(${-inclineAngle})`}>
                        <rect x="-35" y="-40" width="70" height="40" rx="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
                        <text x="0" y="-15" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                          {inclineMass} kg
                        </text>
                        {/* Center of Mass dot */}
                        <circle cx="0" cy="-20" r="3" fill="#F59E0B" />

                        {/* Normal force arrow (perpendicular upward) */}
                        <line x1="0" y1="-20" x2="0" y2="-75" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#incline-cyan)" />
                        <text x="8" y="-70" fill="#38BDF8" fontSize="10" fontWeight="bold">
                          N
                        </text>

                        {/* Friction arrow (up the slope) */}
                        {inclineCalcs.friction > 0 && (
                          <>
                            <line x1="-35" y1="0" x2="25" y2="0" stroke="#34D399" strokeWidth="2.5" markerEnd="url(#incline-emerald)" />
                            <text x="35" y="12" fill="#34D399" fontSize="10" fontWeight="bold">
                              f = {inclineCalcs.friction.toFixed(1)} N
                            </text>
                          </>
                        )}

                        {/* Parallel gravity component mg sin theta (down the slope) */}
                        <line x1="0" y1="-20" x2="-65" y2="-20" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#incline-amber)" />
                        <text x="-70" y="-25" textAnchor="end" fill="#F59E0B" fontSize="10" fontWeight="bold">
                          mg sin θ
                        </text>

                        {/* Perpendicular gravity component mg cos theta (into the slope) */}
                        <line x1="0" y1="-20" x2="0" y2="35" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
                        <text x="8" y="30" fill="#94A3B8" fontSize="10">
                          mg cos θ
                        </text>
                      </g>

                      {/* True Weight vector (straight down from midX, midY) */}
                      <line
                        x1={midX}
                        y1={midY - 20 * Math.cos(rad)}
                        x2={midX}
                        y2={midY - 20 * Math.cos(rad) + 70}
                        stroke="#FB7185"
                        strokeWidth="2.5"
                        markerEnd="url(#incline-rose)"
                      />
                      <text x={midX + 8} y={midY + 45} fill="#FB7185" fontSize="10" fontWeight="bold">
                        W = {inclineCalcs.weight} N
                      </text>
                    </>
                  );
                })()}
              </svg>

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                {inclineCalcs.state === 'rest' ? (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    At Rest (θ ≤ θ_r = {inclineCalcs.thetaR.toFixed(1)}°)
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Accelerating Downward (a = {inclineCalcs.accel.toFixed(2)} m/s²)
                  </span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              When <InlineMath math="\theta \le \theta_r = \arctan(\mu_s)" />, the block remains stationary and static friction is exactly <InlineMath math="mg\sin\theta" /> (NOT <InlineMath math="\mu_s mg\cos\theta" />).
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 4: CIRCULAR DYNAMICS & HIGHWAY BANKING */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'circular' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Circular Turn Parameters</span>

            {/* Radius */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Curve Radius (r):</span>
                <span className="font-mono text-cyan-300 font-bold">{circRadius} m</span>
              </div>
              <input
                type="range"
                min="10"
                max="150"
                step="5"
                value={circRadius}
                onChange={(e) => setCircRadius(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Banking Angle */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Bank Angle (θ):</span>
                <span className="font-mono text-amber-300 font-bold">{bankAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="45"
                step="1"
                value={bankAngle}
                onChange={(e) => setBankAngle(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Static Friction */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Tire Friction (μ_s):</span>
                <span className="font-mono text-emerald-300 font-bold">{roadMuS}</span>
              </div>
              <input
                type="range"
                min="0"
                max="0.8"
                step="0.05"
                value={roadMuS}
                onChange={(e) => setRoadMuS(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            {/* Vehicle Speed */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Car Speed (v):</span>
                <span className="font-mono text-purple-300 font-bold">
                  {carSpeed} m/s ({circCalcs.speedKmH.toFixed(0)} km/h)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                step="1"
                value={carSpeed}
                onChange={(e) => setCarSpeed(parseFloat(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer"
              />
            </div>

            {/* Circular Readouts */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Design Speed (v_0, μ=0):</span>
                <span className="text-amber-300 font-bold">{circCalcs.vDesign.toFixed(1)} m/s ({(circCalcs.vDesign * 3.6).toFixed(0)} km/h)</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Max Speed Limit (v_max):</span>
                <span className="text-emerald-300 font-bold">
                  {isFinite(circCalcs.vBankMax) ? `${circCalcs.vBankMax.toFixed(1)} m/s (${(circCalcs.vBankMax * 3.6).toFixed(0)} km/h)` : 'No Skid Limit'}
                </span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Flat Road Max (θ=0°):</span>
                <span className="text-cyan-300 font-bold">{circCalcs.vFlatMax.toFixed(1)} m/s ({(circCalcs.vFlatMax * 3.6).toFixed(0)} km/h)</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Centripetal Accel (v²/r):</span>
                <span className="text-rose-300 font-bold">{circCalcs.requiredAc.toFixed(2)} m/s²</span>
              </div>
            </div>
          </div>

          {/* SVG Banking Cross-Section */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative overflow-hidden flex items-center justify-center p-2">
              <svg viewBox="0 0 460 300" className="w-full h-full select-none">
                <defs>
                  <marker id="circ-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                  <marker id="circ-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#FB7185" />
                  </marker>
                  <marker id="circ-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F59E0B" />
                  </marker>
                </defs>

                {(() => {
                  const rad = (bankAngle * Math.PI) / 180;
                  const rampLen = 280;
                  const startX = 80;
                  const startY = 230;
                  const endX = startX + rampLen * Math.cos(rad);
                  const endY = startY - rampLen * Math.sin(rad);

                  const midX = startX + 0.5 * rampLen * Math.cos(rad);
                  const midY = startY - 0.5 * rampLen * Math.sin(rad);

                  return (
                    <>
                      {/* Banked road profile */}
                      <polygon points={`${startX},${startY} ${endX},${startY} ${endX},${endY}`} fill="#1E293B" stroke="#475569" strokeWidth="2" />
                      <line x1="40" y1={startY} x2="420" y2={startY} stroke="#64748B" strokeWidth="2" />

                      {/* Bank angle label */}
                      <path
                        d={`M ${startX + 35} ${startY} A 35 35 0 0 0 ${startX + 35 * Math.cos(rad)} ${startY - 35 * Math.sin(rad)}`}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2"
                      />
                      <text x={startX + 45} y={startY - 8} fill="#F59E0B" fontSize="11" fontWeight="bold">
                        θ = {bankAngle}°
                      </text>

                      {/* Car / Vehicle on Bank */}
                      <g transform={`translate(${midX}, ${midY}) rotate(${-bankAngle})`}>
                        <rect x="-30" y="-30" width="60" height="30" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                        <circle cx="-18" cy="0" r="5" fill="#334155" />
                        <circle cx="18" cy="0" r="5" fill="#334155" />
                        <text x="0" y="-12" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                          Vehicle
                        </text>

                        {/* Normal force perpendicular to road */}
                        <line x1="0" y1="-15" x2="0" y2="-80" stroke="#38BDF8" strokeWidth="2.5" markerEnd="url(#circ-cyan)" />
                        <text x="8" y="-75" fill="#38BDF8" fontSize="11" fontWeight="bold">
                          N
                        </text>
                      </g>

                      {/* Weight straight down */}
                      <line x1={midX} y1={midY - 15} x2={midX} y2={midY + 65} stroke="#FB7185" strokeWidth="2.5" markerEnd="url(#circ-rose)" />
                      <text x={midX + 8} y={midY + 50} fill="#FB7185" fontSize="11" fontWeight="bold">
                        mg
                      </text>

                      {/* Resultant horizontal centripetal acceleration arrow towards center of circle */}
                      <line x1={midX} y1={midY - 15} x2={midX - 70} y2={midY - 15} stroke="#F59E0B" strokeWidth="3" markerEnd="url(#circ-amber)" />
                      <text x={midX - 75} y={midY - 22} textAnchor="end" fill="#F59E0B" fontSize="11" fontWeight="bold">
                        F_c = m v² / r
                      </text>
                    </>
                  );
                })()}
              </svg>

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                {circCalcs.safetyStatus === 'safe_ideal' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Perfect Rated Speed (Zero Tire Friction Needed)
                  </span>
                )}
                {circCalcs.safetyStatus === 'safe_friction' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    Safe Turning (Static Friction Assists)
                  </span>
                )}
                {circCalcs.safetyStatus === 'danger_skid' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    SKID DANGER: Speed ({carSpeed} m/s) Exceeds v_max ({circCalcs.vBankMax.toFixed(1)} m/s)
                  </span>
                )}
                {circCalcs.safetyStatus === 'danger_slide_in' && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    SLIDE DANGER: Speed too low on steep bank (v &lt; v_min)
                  </span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              Centripetal force is <strong>supplied by the horizontal component of the normal reaction</strong> (<InlineMath math="N\sin\theta" />) plus lateral static friction.
              At design speed <InlineMath math="v_0 = \sqrt{rg\tan\theta}" />, no friction is needed at all!
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 5: ATWOOD MACHINE */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {tab === 'atwood' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4 rounded-xl bg-[#040611] border border-white/10 p-4">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Atwood Parameters</span>

            {/* Mass 1 */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Mass 1 (m1):</span>
                <span className="font-mono text-cyan-300 font-bold">{atwoodM1} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={atwoodM1}
                onChange={(e) => setAtwoodM1(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Mass 2 */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Mass 2 (m2):</span>
                <span className="font-mono text-rose-300 font-bold">{atwoodM2} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={atwoodM2}
                onChange={(e) => setAtwoodM2(parseFloat(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
            </div>

            {/* Atwood Readouts */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono">
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">System Acceleration (a):</span>
                <span className="text-amber-300 font-bold">{atwoodCalcs.accel.toFixed(2)} m/s²</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">String Tension (T):</span>
                <span className="text-cyan-300 font-bold">{atwoodCalcs.tension.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Axle Support Force (2T):</span>
                <span className="text-emerald-300 font-bold">{atwoodCalcs.supportForce.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between p-1.5 rounded bg-white/5">
                <span className="text-white/60">Total Static Weight (m1+m2)g:</span>
                <span className="text-white/40">{atwoodCalcs.staticWeight.toFixed(2)} N</span>
              </div>
            </div>
          </div>

          {/* SVG Atwood Drawing */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="w-full h-[320px] rounded-xl bg-[#040611] border border-white/10 relative overflow-hidden flex items-center justify-center p-2">
              <svg viewBox="0 0 460 300" className="w-full h-full select-none">
                {/* Ceiling */}
                <line x1="160" y1="30" x2="300" y2="30" stroke="#64748B" strokeWidth="4" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <line key={i} x1={170 + i * 16} y1="30" x2={160 + i * 16} y2="20" stroke="#475569" strokeWidth="2" />
                ))}

                {/* Pulley support bracket */}
                <line x1="230" y1="30" x2="230" y2="70" stroke="#CBD5E1" strokeWidth="4" />

                {/* Pulley circle */}
                <circle cx="230" cy="70" r="28" fill="#1E293B" stroke="#F59E0B" strokeWidth="3" />
                <circle cx="230" cy="70" r="5" fill="#CBD5E1" />

                {/* Strings */}
                <line x1="202" y1="70" x2="202" y2="180" stroke="#F8FAFC" strokeWidth="2" />
                <line x1="258" y1="70" x2="258" y2="150" stroke="#F8FAFC" strokeWidth="2" />

                {/* Mass 1 (Left block) */}
                <rect x="182" y="180" width="40" height="40" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                <text x="202" y="205" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">
                  {atwoodM1} kg
                </text>
                {/* T arrow on m1 */}
                <line x1="202" y1="180" x2="202" y2="140" stroke="#38BDF8" strokeWidth="2" markerEnd="url(#incline-cyan)" />
                <text x="180" y="155" fill="#38BDF8" fontSize="10" fontWeight="bold">
                  T
                </text>

                {/* Mass 2 (Right block) */}
                <rect x="238" y="150" width="40" height="50" rx="4" fill="#0F172A" stroke="#FB7185" strokeWidth="2" />
                <text x="258" y="180" textAnchor="middle" fill="#FB7185" fontSize="10" fontWeight="bold">
                  {atwoodM2} kg
                </text>
                {/* T arrow on m2 */}
                <line x1="258" y1="150" x2="258" y2="110" stroke="#FB7185" strokeWidth="2" markerEnd="url(#incline-rose)" />
                <text x="278" y="125" fill="#FB7185" fontSize="10" fontWeight="bold">
                  T
                </text>

                {/* Acceleration markers */}
                {atwoodM2 > atwoodM1 && (
                  <>
                    <text x="160" y="205" fill="#34D399" fontSize="11" fontWeight="bold">
                      ↑ a
                    </text>
                    <text x="290" y="180" fill="#F59E0B" fontSize="11" fontWeight="bold">
                      ↓ a
                    </text>
                  </>
                )}
                {atwoodM1 > atwoodM2 && (
                  <>
                    <text x="160" y="205" fill="#F59E0B" fontSize="11" fontWeight="bold">
                      ↓ a
                    </text>
                    <text x="290" y="180" fill="#34D399" fontSize="11" fontWeight="bold">
                      ↑ a
                    </text>
                  </>
                )}
              </svg>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              Notice that the axle support force <InlineMath math="F_{\mathrm{support}} = 2T" /> ({atwoodCalcs.supportForce.toFixed(1)} N) is{' '}
              <strong className="text-white">strictly less</strong> than the static weight of the two blocks ({atwoodCalcs.staticWeight.toFixed(1)} N).
              This occurs because the center of mass of the system accelerates downwards!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
