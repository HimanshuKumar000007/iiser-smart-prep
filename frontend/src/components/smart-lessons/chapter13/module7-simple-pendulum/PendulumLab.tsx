import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

interface GravityPreset {
  name: string;
  g: number;
}

const GRAVITY_PRESETS: GravityPreset[] = [
  { name: 'Earth (9.8 m/s²)', g: 9.8 },
  { name: 'Moon (1.62 m/s²)', g: 1.62 },
  { name: 'Mars (3.72 m/s²)', g: 3.72 },
  { name: 'Jupiter (24.79 m/s²)', g: 24.79 },
  { name: 'Zero-g (Freefall)', g: 0.001 },
];

export function PendulumLab() {
  const [lengthM, setLengthM] = useState<number>(1.0); // m
  const [initialAngleDeg, setInitialAngleDeg] = useState<number>(15); // degrees
  const [selectedGravity, setSelectedGravity] = useState<number>(9.8);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const theta0Rad = (initialAngleDeg * Math.PI) / 180;
  const smallAngleOmega = Math.sqrt(selectedGravity / lengthM);
  const smallAnglePeriod = (2 * Math.PI) / smallAngleOmega;

  // 1st order nonlinear period correction: T ≈ T0 * (1 + 1/16 * theta0^2)
  const nonLinearPeriod = smallAnglePeriod * (1 + (1 / 16) * Math.pow(theta0Rad, 2));
  const errorPercent = ((nonLinearPeriod - smallAnglePeriod) / smallAnglePeriod) * 100;

  // Actual angular frequency for the simulation loop
  const actualOmega = (2 * Math.PI) / nonLinearPeriod;
  const currentTheta = theta0Rad * Math.cos(actualOmega * time);

  // Bob mass 0.5 kg for energy calculation
  const bobMass = 0.5; // kg
  const currentSpeed = lengthM * actualOmega * theta0Rad * Math.abs(Math.sin(actualOmega * time));
  const currentKinetic = 0.5 * bobMass * Math.pow(currentSpeed, 2);
  const currentPotential = bobMass * selectedGravity * lengthM * (1 - Math.cos(currentTheta));
  const maxEnergy = bobMass * selectedGravity * lengthM * (1 - Math.cos(theta0Rad));

  // Animation frame loop
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const dt = Math.min((stamp - lastStamp) / 1000, 0.05);
      lastStamp = stamp;

      if (isRunning) {
        setTime((prev) => prev + dt);
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isRunning]);

  // Render Pendulum Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const pivotX = w / 2;
    const pivotY = 22;
    // Scale length: 1m maps to 105px
    const drawLength = lengthM * 105;

    // Draw Support Ceiling
    ctx.fillStyle = '#475569';
    ctx.fillRect(pivotX - 60, pivotY - 8, 120, 8);

    // Mean vertical dashed line
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX, pivotY + drawLength + 25);
    ctx.stroke();
    ctx.setLineDash([]);

    // Bob Coordinates
    const bobX = pivotX + drawLength * Math.sin(currentTheta);
    const bobY = pivotY + drawLength * Math.cos(currentTheta);

    // Extreme Turning Arc
    const leftArcX = pivotX - drawLength * Math.sin(theta0Rad);
    const leftArcY = pivotY + drawLength * Math.cos(theta0Rad);
    const rightArcX = pivotX + drawLength * Math.sin(theta0Rad);
    const rightArcY = pivotY + drawLength * Math.cos(theta0Rad);

    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, drawLength, Math.PI / 2 - theta0Rad, Math.PI / 2 + theta0Rad);
    ctx.stroke();
    ctx.setLineDash([]);

    // String
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bobX, bobY);
    ctx.stroke();

    // Pivot Pin
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 4.5, 0, 2 * Math.PI);
    ctx.fill();

    // Bob
    const grad = ctx.createRadialGradient(bobX - 3, bobY - 3, 2, bobX, bobY, 13);
    grad.addColorStop(0, '#fde047');
    grad.addColorStop(1, '#ca8a04');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bobX, bobY, 12, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Angular Readout Arc
    if (Math.abs(currentTheta) > 0.05) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const startA = Math.PI / 2;
      const endA = Math.PI / 2 + currentTheta;
      ctx.arc(pivotX, pivotY, 35, Math.min(startA, endA), Math.max(startA, endA));
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = '9px monospace';
      ctx.fillText(`${(Math.abs(currentTheta) * (180 / Math.PI)).toFixed(1)}°`, pivotX + (currentTheta > 0 ? 12 : -32), pivotY + 48);
    }
  }, [lengthM, currentTheta, theta0Rad]);

  const handleReset = () => {
    setTime(0);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Header & Celestial Gravity Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              Simple Pendulum Physics Simulator
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Investigate small-angle SHM, non-linear large amplitude corrections, and gravitational field scaling.
          </p>
        </div>

        {/* Gravity Preset Dropdown / Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {GRAVITY_PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => {
                setSelectedGravity(p.g);
                handleReset();
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono whitespace-nowrap transition-all cursor-pointer ${
                selectedGravity === p.g
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-black/40 text-white/60 hover:text-white border border-white/10'
              }`}
            >
              {p.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Viewport: Canvas Simulation + Precision Period Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Physical Pendulum Animation */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Harmonic Pendulum Visualizer</span>
            <span className="text-sky-400 font-mono">L = {lengthM.toFixed(2)} m</span>
          </div>
          <canvas
            ref={canvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Small-Angle vs Non-Linear Comparison Card */}
        <div className="flex flex-col justify-between rounded-xl bg-black/50 border border-white/5 p-3.5 space-y-3 text-xs font-mono">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-amber-400 font-bold uppercase">Small-Angle Approximation Audit</span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                initialAngleDeg <= 10
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : initialAngleDeg <= 20
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}
            >
              {initialAngleDeg <= 10 ? 'Exact SHM (θ ≤ 10°)' : initialAngleDeg <= 20 ? 'Mild Anharmonicity' : 'Severe Non-Linear Drag'}
            </span>
          </div>

          <div className="space-y-2 text-white/80">
            <div className="flex justify-between">
              <span>Small-Angle Period (T₀ = 2π√(L/g)):</span>
              <span className="text-sky-400 font-bold">{smallAnglePeriod.toFixed(3)} s</span>
            </div>
            <div className="flex justify-between">
              <span>Non-Linear Period (T ≈ T₀(1 + θ₀²/16)):</span>
              <span className="text-purple-400 font-bold">{nonLinearPeriod.toFixed(3)} s</span>
            </div>
            <div className="flex justify-between border-t border-white/5 pt-1.5">
              <span>Approximation Discrepancy:</span>
              <span className={`font-bold ${errorPercent > 2 ? 'text-rose-400' : 'text-emerald-400'}`}>
                +{errorPercent.toFixed(2)}%
              </span>
            </div>
          </div>

          {/* Energy Bar */}
          <div className="space-y-1 pt-1 border-t border-white/5">
            <div className="flex justify-between text-[10.5px]">
              <span className="text-white/60">Energy Balance:</span>
              <span className="text-emerald-400">K: {(currentKinetic * 1000).toFixed(0)}mJ | U: {(currentPotential * 1000).toFixed(0)}mJ</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-black/60 overflow-hidden flex border border-white/10">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${(currentKinetic / (maxEnergy || 1)) * 100}%` }}
              />
              <div
                className="h-full bg-amber-500 transition-all duration-75"
                style={{ width: `${(currentPotential / (maxEnergy || 1)) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Pendulum Length Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Pendulum Length (L):</span>
              <span className="text-amber-400 font-bold">{lengthM.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.0"
              step="0.05"
              value={lengthM}
              onChange={(e) => setLengthM(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          {/* Initial Angular Amplitude Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Initial Angle (θ₀):</span>
              <span className="text-sky-400 font-bold">{initialAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="2"
              max="45"
              step="1"
              value={initialAngleDeg}
              onChange={(e) => {
                setInitialAngleDeg(Number(e.target.value));
                handleReset();
              }}
              className="w-full accent-sky-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isRunning ? 'Pause' : 'Resume'}</span>
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer"
              title="Reset Time"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="text-xs text-white/40 hover:text-amber-400 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pendulum Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>Key Simple Pendulum Principles:</strong>
            <br />
            1. <strong>Mass Independence:</strong> The period <InlineMath math="T = 2\pi\sqrt{L/g}" /> is completely independent of the mass of the bob! A lead bob and a hollow wooden bob of the same dimensions oscillate with identical period.
            <br />
            2. <strong>Small-Angle Validity:</strong> The restoring torque is <InlineMath math="\tau = -mgL\sin\theta" />. Only when <InlineMath math="\sin\theta \approx \theta" /> does the motion become true SHM. For <InlineMath math="\theta_0 \le 10^\circ" />, the error in the period formula is less than <InlineMath math="0.2\%" />!
            <br />
            3. <strong>Second’s Pendulum:</strong> A pendulum with a period of exactly <InlineMath math="2.0\text{ s}" /> (1 tick per second) has length <InlineMath math="L \approx 0.993\text{ m} \approx 1\text{ m}" /> on Earth.
          </div>
        )}
      </div>
    </div>
  );
}
