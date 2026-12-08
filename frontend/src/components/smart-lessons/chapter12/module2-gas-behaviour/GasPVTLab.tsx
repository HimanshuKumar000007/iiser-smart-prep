import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Compass, Activity, CheckCircle, BarChart3 } from 'lucide-react';
import { InlineMath } from '../MathView';

type GasLawMode = 'boyle' | 'charles' | 'gay_lussac' | 'ideal';

export function GasPVTLab() {
  const [mode, setMode] = useState<GasLawMode>('boyle');
  const [volumeL, setVolumeL] = useState<number>(4.0); // Litres
  const [temperatureK, setTemperatureK] = useState<number>(300); // Kelvin
  const [moles, setMoles] = useState<number>(1.0); // mol
  const [isRealGas, setIsRealGas] = useState<boolean>(false); // van der Waals

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  const R = 0.082057; // L·atm/(mol·K)
  const R_SI = 8.31446; // J/(mol·K)

  // Calculate Ideal Pressure
  // P = nRT / V (in atm)
  const idealPressureAtm = (moles * R * temperatureK) / Math.max(0.2, volumeL);

  // van der Waals Parameters for N2:
  // a = 1.39 L²·atm/mol², b = 0.0391 L/mol
  const a_vdW = 1.39;
  const b_vdW = 0.0391;
  const vMinusNb = Math.max(0.1, volumeL - moles * b_vdW);
  const vdwPressureAtm = isRealGas
    ? (moles * R * temperatureK) / vMinusNb - (a_vdW * moles * moles) / (volumeL * volumeL)
    : idealPressureAtm;

  const displayPressureAtm = isRealGas ? Math.max(0.01, vdwPressureAtm) : idealPressureAtm;

  // Particle positions ref
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number }>>([]);

  useEffect(() => {
    // Generate particles
    const count = 35;
    const newP = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.sqrt(temperatureK / 300) * 2.5;
      newP.push({
        x: 20 + Math.random() * 160,
        y: 20 + Math.random() * 160,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed
      });
    }
    particlesRef.current = newP;
  }, []);

  // Animation render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.fillStyle = '#060814';
      ctx.fillRect(0, 0, width, height);

      // Piston bounds
      // Volume scales chamber height from 60px (min V) to 200px (max V)
      const chamberLeft = 30;
      const chamberWidth = 140;
      const chamberBottom = height - 30;
      const chamberHeight = 40 + (volumeL / 10.0) * 160;
      const pistonTop = chamberBottom - chamberHeight;

      // Draw cylinder walls
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(chamberLeft, 20);
      ctx.lineTo(chamberLeft, chamberBottom);
      ctx.lineTo(chamberLeft + chamberWidth, chamberBottom);
      ctx.lineTo(chamberLeft + chamberWidth, 20);
      ctx.stroke();

      // Draw movable piston head
      ctx.fillStyle = '#3B82F6';
      ctx.fillRect(chamberLeft + 2, pistonTop - 12, chamberWidth - 4, 12);
      ctx.strokeStyle = '#60A5FA';
      ctx.strokeRect(chamberLeft + 2, pistonTop - 12, chamberWidth - 4, 12);

      // Piston rod
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(chamberLeft + chamberWidth / 2 - 4, 15, 8, pistonTop - 27);

      // Draw particles inside the volume below piston
      const thermalFactor = Math.sqrt(temperatureK / 300);
      const particles = particlesRef.current;

      particles.forEach((p) => {
        p.x += p.vx * thermalFactor;
        p.y += p.vy * thermalFactor;

        // Boundaries
        if (p.x <= chamberLeft + 6) { p.x = chamberLeft + 6; p.vx = Math.abs(p.vx); }
        if (p.x >= chamberLeft + chamberWidth - 6) { p.x = chamberLeft + chamberWidth - 6; p.vx = -Math.abs(p.vx); }
        if (p.y >= chamberBottom - 6) { p.y = chamberBottom - 6; p.vy = -Math.abs(p.vy); }
        if (p.y <= pistonTop + 6) { p.y = pistonTop + 6; p.vy = Math.abs(p.vy); }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#F59E0B';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Right half: Live P-V Curve Plot
      const graphLeft = 205;
      const graphTop = 30;
      const graphWidth = 145;
      const graphHeight = 150;
      const graphBottom = graphTop + graphHeight;

      // Axes
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(graphLeft, graphTop);
      ctx.lineTo(graphLeft, graphBottom);
      ctx.lineTo(graphLeft + graphWidth, graphBottom);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '9px monospace';
      ctx.fillText('P (atm)', graphLeft - 5, graphTop - 8);
      ctx.fillText('V (L)', graphLeft + graphWidth - 10, graphBottom + 14);

      // Draw theoretical Isotherm curve: P = nRT/V
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let v = 1.0; v <= 10.0; v += 0.2) {
        const p = (moles * R * temperatureK) / v;
        const gx = graphLeft + (v / 10.0) * graphWidth;
        const gy = graphBottom - (Math.min(p, 6.0) / 6.0) * graphHeight;
        if (v === 1.0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      // Current state dot on P-V graph
      const currentGx = graphLeft + (volumeL / 10.0) * graphWidth;
      const currentGy = graphBottom - (Math.min(displayPressureAtm, 6.0) / 6.0) * graphHeight;
      ctx.beginPath();
      ctx.arc(currentGx, currentGy, 5, 0, Math.PI * 2);
      ctx.fillStyle = isRealGas ? '#EC4899' : '#10B981';
      ctx.shadowColor = isRealGas ? '#EC4899' : '#10B981';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [volumeL, temperatureK, moles, isRealGas, displayPressureAtm]);

  const handleModeChange = (newMode: GasLawMode) => {
    setMode(newMode);
    if (newMode === 'boyle') {
      setTemperatureK(300);
      setMoles(1.0);
    } else if (newMode === 'charles') {
      setVolumeL(4.0);
      setMoles(1.0);
    } else if (newMode === 'gay_lussac') {
      setVolumeL(4.0);
      setMoles(1.0);
    }
  };

  const handleReset = () => {
    setVolumeL(4.0);
    setTemperatureK(300);
    setMoles(1.0);
    setIsRealGas(false);
    setMode('ideal');
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Gas Behaviour & P–V–T State Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive piston chamber verifying Boyle, Charles, Gay-Lussac, and van der Waals real-gas deviations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRealGas(!isRealGas)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition cursor-pointer border ${
              isRealGas
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'
            }`}
          >
            <span>{isRealGas ? 'Real Gas (van der Waals)' : 'Ideal Gas Model'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mode Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => handleModeChange('boyle')}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
            mode === 'boyle'
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
              : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
          }`}
        >
          <span>Boyle (T const)</span>
        </button>
        <button
          onClick={() => handleModeChange('charles')}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
            mode === 'charles'
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-sm'
              : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
          }`}
        >
          <span>Charles (P const)</span>
        </button>
        <button
          onClick={() => handleModeChange('gay_lussac')}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
            mode === 'gay_lussac'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm'
              : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
          }`}
        >
          <span>Pressure Law (V const)</span>
        </button>
        <button
          onClick={() => handleModeChange('ideal')}
          className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
            mode === 'ideal'
              ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-sm'
              : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
          }`}
        >
          <span>General PV=nRT</span>
        </button>
      </div>

      {/* Main Simulation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative rounded-xl overflow-hidden border border-amber-500/30 shadow-inner bg-[#060814] w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={380}
              height={260}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-amber-300">
              P = {displayPressureAtm.toFixed(2)} atm • V = {volumeL.toFixed(1)} L
            </div>
            <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-300">
              T = {temperatureK} K ({moles.toFixed(1)} mol)
            </div>
          </div>
        </div>

        {/* Control Sliders & Telemetry */}
        <div className="lg:col-span-5 space-y-3 font-sans text-xs">
          {/* Volume Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Volume (V):</span>
              <span className="text-cyan-400 font-bold">{volumeL.toFixed(1)} L</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={10.0}
              step={0.2}
              value={volumeL}
              disabled={mode === 'gay_lussac'}
              onChange={(e) => setVolumeL(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer disabled:opacity-40"
            />
          </div>

          {/* Temperature Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Temperature (T):</span>
              <span className="text-amber-400 font-bold">{temperatureK} K</span>
            </div>
            <input
              type="range"
              min={100}
              max={700}
              step={10}
              value={temperatureK}
              disabled={mode === 'boyle'}
              onChange={(e) => setTemperatureK(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
            />
          </div>

          {/* Moles Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Quantity of Gas (n):</span>
              <span className="text-emerald-400 font-bold">{moles.toFixed(1)} mol</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={3.0}
              step={0.1}
              value={moles}
              onChange={(e) => setMoles(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Telemetry Display Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Ideal Pressure</span>
              <span className="text-sm font-bold font-mono text-emerald-400">
                {idealPressureAtm.toFixed(2)} atm
              </span>
              <p className="text-[10.5px] text-white/50">{(idealPressureAtm * 101.325).toFixed(1)} kPa</p>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">
                {isRealGas ? 'vdW Difference' : 'Compressibility (Z)'}
              </span>
              <span className={`text-sm font-bold font-mono ${isRealGas ? 'text-rose-400' : 'text-amber-300'}`}>
                {isRealGas ? `${((vdwPressureAtm - idealPressureAtm) / idealPressureAtm * 100).toFixed(1)}%` : 'Z = 1.000'}
              </span>
              <p className="text-[10.5px] text-white/50">
                {isRealGas ? 'Intermolecular dip' : 'Exact ideal adherence'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
