import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

interface GasPreset {
  name: string;
  gamma: number;
  molarMassKg: number; // kg/mol
}

const GAS_PRESETS: GasPreset[] = [
  { name: 'Dry Air', gamma: 1.40, molarMassKg: 0.02897 },
  { name: 'Helium (He)', gamma: 1.667, molarMassKg: 0.00400 },
  { name: 'Hydrogen (H₂)', gamma: 1.40, molarMassKg: 0.002016 },
  { name: 'Carbon Dioxide (CO₂)', gamma: 1.30, molarMassKg: 0.04401 },
];

export function WaveSpeedLab() {
  const [mediumMode, setMediumMode] = useState<'string' | 'gas'>('string');

  // String parameters
  const [tension, setTension] = useState<number>(64); // N
  const [linearDensity, setLinearDensity] = useState<number>(0.004); // kg/m (4 g/m)

  // Gas parameters
  const [selectedGasIndex, setSelectedGasIndex] = useState<number>(0);
  const [tempC, setTempC] = useState<number>(20); // Celsius

  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [pulsePos, setPulsePos] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Physical calculations
  // String speed: v = sqrt(T / mu)
  const vString = Math.sqrt(tension / linearDensity);

  // Gas speed: v = sqrt(gamma * R * T / M)
  const R_CONST = 8.314;
  const tempK = tempC + 273.15;
  const activeGas = GAS_PRESETS[selectedGasIndex];
  const vGasLaplace = Math.sqrt((activeGas.gamma * R_CONST * tempK) / activeGas.molarMassKg);
  const vGasNewton = Math.sqrt((1.0 * R_CONST * tempK) / activeGas.molarMassKg);

  const currentSpeed = mediumMode === 'string' ? vString : vGasLaplace;

  // Animation of pulse traversing string or fluid
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isRunning) {
        // Speed in px/s mapped from physical speed
        const speedPx = Math.min(600, Math.max(80, currentSpeed * 0.7));
        setPulsePos((prev) => (prev + speedPx * dt) % 700);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawLab(ctx, canvas.width, canvas.height);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isRunning, mediumMode, currentSpeed, pulsePos]);

  const drawLab = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Background track
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 35) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    const startX = 40;
    const endX = width - 40;
    const trackLen = endX - startX;
    const centerY = height * 0.5;

    if (mediumMode === 'string') {
      // Draw string under tension
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.setLineDash([4, 4]);
      ctx.moveTo(startX, centerY);
      ctx.lineTo(endX, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Gaussian pulse propagating along string
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;

      const pX = startX + (pulsePos % trackLen);
      const sigma = 22; // pulse width

      for (let x = startX; x <= endX; x += 2) {
        const dx = x - pX;
        const pulseY = -45 * Math.exp(-(dx * dx) / (2 * sigma * sigma));
        const y = centerY + pulseY;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // End supports
      ctx.fillStyle = '#475569';
      ctx.fillRect(startX - 8, centerY - 25, 8, 50);
      ctx.fillRect(endX, centerY - 25, 8, 50);

      // Tension indicator arrows at boundary
      ctx.fillStyle = '#f59e0b';
      ctx.font = '11px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`Tension FT = ${tension} N`, endX - 10, centerY - 35);

      ctx.textAlign = 'left';
      ctx.fillText(`Linear Density μ = ${(linearDensity * 1000).toFixed(1)} g/m`, startX + 10, centerY - 35);
    } else {
      // Sound tube in fluid
      const tubeTop = centerY - 35;
      const tubeBottom = centerY + 35;

      ctx.fillStyle = 'rgba(14, 165, 233, 0.05)';
      ctx.fillRect(startX, tubeTop, trackLen, 70);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.strokeRect(startX, tubeTop, trackLen, 70);

      // Acoustic compression pulse travelling across the tube
      const pX = startX + (pulsePos % trackLen);
      const numLines = 65;
      const step = trackLen / numLines;

      for (let i = 0; i < numLines; i++) {
        const x0 = startX + i * step;
        const dist = Math.abs(x0 - pX);
        const compression = Math.max(0, 1 - dist / 60);

        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.15 + compression * 0.8})`;
        ctx.lineWidth = 1 + compression * 2;
        ctx.moveTo(x0 + (x0 < pX ? compression * 8 : -compression * 8), tubeTop + 2);
        ctx.lineTo(x0 + (x0 < pX ? compression * 8 : -compression * 8), tubeBottom - 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#38bdf8';
      ctx.font = '11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Gas: ${activeGas.name} (γ = ${activeGas.gamma})`, startX + 10, tubeTop - 12);
      ctx.textAlign = 'right';
      ctx.fillText(`Temp: ${tempC} °C (${tempK.toFixed(1)} K)`, endX - 10, tubeTop - 12);
    }

    // Speed readout overlay
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Calculated Wave Speed: v = ${currentSpeed.toFixed(1)} m/s`, width / 2, height - 20);
  };

  const handleReset = () => {
    setTension(64);
    setLinearDensity(0.004);
    setSelectedGasIndex(0);
    setTempC(20);
    setIsRunning(true);
    setPulsePos(0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 my-6 shadow-xl font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Wave Propagation Speed Laboratory
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Investigate the physical balance of elastic restoring forces vs medium inertia.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Mode Switcher */}
          <div className="flex p-0.5 rounded-xl bg-[#040611] border border-white/10 text-xs">
            <button
              onClick={() => setMediumMode('string')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mediumMode === 'string'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Stretched String
            </button>
            <button
              onClick={() => setMediumMode('gas')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mediumMode === 'gas'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Gas Sound Speed
            </button>
          </div>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 cursor-pointer"
            title={isRunning ? 'Pause' : 'Play'}
          >
            {isRunning ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-400 border border-white/10 cursor-pointer"
            title="Lab Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showGuide && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1 font-sans">
          <p>
            <strong>Fundamental Principle:</strong> Wave speed is governed strictly by the intrinsic properties of the transmission medium: <InlineMath math="v = \sqrt{\text{Elastic Factor} / \text{Inertial Factor}}" />. Notice how sound travels nearly 3 times faster in low-density Helium (<InlineMath math="M = 4\text{ g/mol}" />) compared to Dry Air (<InlineMath math="M = 29\text{ g/mol}" />)!
          </p>
        </div>
      )}

      {/* Canvas */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 overflow-hidden flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={760}
          height={180}
          className="w-full max-w-full h-auto block select-none"
        />
      </div>

      {/* Parameter Controls */}
      {mediumMode === 'string' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>String Tension (FT)</span>
              <span className="font-mono text-amber-300 font-bold">{tension} N</span>
            </div>
            <input
              type="range"
              min={10}
              max={250}
              step={2}
              value={tension}
              onChange={(e) => setTension(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10.5px] text-white/40 block">Restoring factor: Higher tension accelerates transverse return.</span>
          </div>

          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Linear Mass Density (μ)</span>
              <span className="font-mono text-cyan-300 font-bold">{(linearDensity * 1000).toFixed(1)} g/m</span>
            </div>
            <input
              type="range"
              min={0.001}
              max={0.020}
              step={0.0005}
              value={linearDensity}
              onChange={(e) => setLinearDensity(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <span className="text-[10.5px] text-white/40 block">Inertial factor: Heavier strings respond slower to transverse forces.</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Gas Composition</span>
              <span className="font-mono text-cyan-300 font-bold">{activeGas.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {GAS_PRESETS.map((gas, idx) => (
                <button
                  key={gas.name}
                  onClick={() => setSelectedGasIndex(idx)}
                  className={`p-1.5 rounded-lg text-[11px] border text-center transition-all cursor-pointer ${
                    selectedGasIndex === idx
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                      : 'bg-[#060916] text-white/60 border-white/5 hover:text-white'
                  }`}
                >
                  {gas.name}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Gas Temperature (T)</span>
              <span className="font-mono text-amber-300 font-bold">{tempC} °C ({tempK.toFixed(1)} K)</span>
            </div>
            <input
              type="range"
              min={-50}
              max={150}
              step={1}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10.5px] text-white/40 pt-1 font-mono">
              <span>Newton (Isothermal): {vGasNewton.toFixed(0)} m/s</span>
              <span className="text-emerald-400 font-bold">Laplace (Adiabatic): {vGasLaplace.toFixed(0)} m/s</span>
            </div>
          </div>
        </div>
      )}

      {/* Formula & Comparison Footer */}
      <div className="p-3 rounded-xl bg-[#040611] border border-white/5 text-center text-xs text-white/80 font-mono">
        {mediumMode === 'string' ? (
          <span>
            <InlineMath
              math={`v = \\sqrt{\\frac{F_T}{\\mu}} = \\sqrt{\\frac{${tension}}{${linearDensity}}} = ${vString.toFixed(1)}\\text{ m/s}`}
            />
          </span>
        ) : (
          <span>
            <InlineMath
              math={`v = \\sqrt{\\frac{\\gamma RT}{M}} = \\sqrt{\\frac{(${activeGas.gamma}) \\cdot (8.314) \\cdot (${tempK.toFixed(1)})}{${activeGas.molarMassKg}}} = ${vGasLaplace.toFixed(1)}\\text{ m/s}`}
            />
          </span>
        )}
      </div>
    </div>
  );
}
