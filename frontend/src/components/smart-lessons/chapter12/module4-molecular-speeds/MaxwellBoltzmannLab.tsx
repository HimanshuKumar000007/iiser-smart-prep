import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Compass, BarChart2, ShieldCheck, Globe } from 'lucide-react';
import { InlineMath } from '../MathView';

export function MaxwellBoltzmannLab() {
  const [gasType, setGasType] = useState<'H2' | 'He' | 'N2' | 'O2' | 'CO2'>('N2');
  const [temperatureK, setTemperatureK] = useState<number>(300);
  const [showEscapeVelocities, setShowEscapeVelocities] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const R = 8.31446; // J/(mol·K)

  const gasData = {
    H2: { name: 'Hydrogen (H2)', M: 0.002, color: '#F43F5E' },
    He: { name: 'Helium (He)', M: 0.004, color: '#38BDF8' },
    N2: { name: 'Nitrogen (N2)', M: 0.028, color: '#FBBF24' },
    O2: { name: 'Oxygen (O2)', M: 0.032, color: '#34D399' },
    CO2: { name: 'Carbon Dioxide (CO2)', M: 0.044, color: '#A855F7' }
  };

  const M = gasData[gasType].M;

  // Speeds:
  const cMp = Math.sqrt((2 * R * temperatureK) / M);
  const cAvg = Math.sqrt((8 * R * temperatureK) / (Math.PI * M));
  const cRms = Math.sqrt((3 * R * temperatureK) / M);

  // Maxwell-Boltzmann distribution function:
  // f(c) = 4 * pi * (M / (2 * pi * R * T))^(3/2) * c^2 * exp(-M * c^2 / (2 * R * T))
  const maxwellDist = (c: number) => {
    const factor = Math.pow(M / (2 * Math.PI * R * temperatureK), 1.5) * 4 * Math.PI;
    const exponent = -(M * c * c) / (2 * R * temperatureK);
    return factor * c * c * Math.exp(exponent);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Dark canvas background
    ctx.fillStyle = '#060814';
    ctx.fillRect(0, 0, width, height);

    const padLeft = 45;
    const padRight = 20;
    const padTop = 25;
    const padBottom = 35;

    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padTop - padBottom;

    // Max speed axis based on gas:
    // H2 needs up to 3500 m/s; CO2 needs up to 1200 m/s
    const maxSpeedAxis = gasType === 'H2' ? 4000 : gasType === 'He' ? 3000 : 1600;

    // Compute peak value f(c_mp) to scale vertical axis
    const peakProb = maxwellDist(cMp);
    const maxProbAxis = peakProb * 1.35;

    // Grid lines & Axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let s = 500; s < maxSpeedAxis; s += 500) {
      const gx = padLeft + (s / maxSpeedAxis) * plotWidth;
      ctx.beginPath();
      ctx.moveTo(gx, padTop);
      ctx.lineTo(gx, height - padBottom);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${s}`, gx, height - padBottom + 13);
    }

    // Axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padLeft, padTop);
    ctx.lineTo(padLeft, height - padBottom);
    ctx.lineTo(width - padRight, height - padBottom);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Speed c (m/s)', padLeft + plotWidth / 2, height - 8);

    ctx.save();
    ctx.translate(14, padTop + plotHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Probability f(c)', 0, 0);
    ctx.restore();

    // Plot Maxwell-Boltzmann Curve
    ctx.strokeStyle = gasData[gasType].color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const steps = 150;
    for (let i = 0; i <= steps; i++) {
      const c = (i / steps) * maxSpeedAxis;
      const prob = maxwellDist(c);
      const gx = padLeft + (c / maxSpeedAxis) * plotWidth;
      const gy = height - padBottom - (prob / maxProbAxis) * plotHeight;
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();

    // Fill curve with translucent gradient
    ctx.lineTo(padLeft + plotWidth, height - padBottom);
    ctx.lineTo(padLeft, height - padBottom);
    ctx.closePath();
    ctx.fillStyle = `${gasData[gasType].color}1A`;
    ctx.fill();

    // Draw Speed Markers: c_mp (Green), c_avg (Yellow), c_rms (Cyan)
    const drawMarker = (speed: number, color: string, label: string) => {
      if (speed > maxSpeedAxis) return;
      const gx = padLeft + (speed / maxSpeedAxis) * plotWidth;
      const gy = height - padBottom - (maxwellDist(speed) / maxProbAxis) * plotHeight;

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(gx, height - padBottom);
      ctx.lineTo(gx, gy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(gx, gy, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.fillStyle = color;
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, gx, gy - 7);
    };

    drawMarker(cMp, '#10B981', `c_mp (${cMp.toFixed(0)})`);
    drawMarker(cAvg, '#FBBF24', `c_avg (${cAvg.toFixed(0)})`);
    drawMarker(cRms, '#06B6D4', `c_rms (${cRms.toFixed(0)})`);

    // Moon Escape Velocity Marker (2380 m/s) if applicable
    if (showEscapeVelocities) {
      const vMoon = 2380;
      if (vMoon < maxSpeedAxis) {
        const gx = padLeft + (vMoon / maxSpeedAxis) * plotWidth;
        ctx.strokeStyle = '#E11D48';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(gx, padTop);
        ctx.lineTo(gx, height - padBottom);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#E11D48';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Moon v_esc (2.38 km/s)', gx + 4, padTop + 20);
      }
    }
  }, [gasType, temperatureK, showEscapeVelocities, cMp, cAvg, cRms, M]);

  const handleReset = () => {
    setGasType('N2');
    setTemperatureK(300);
    setShowEscapeVelocities(false);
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
              Maxwell-Boltzmann Speed Distribution Explorer
            </h4>
            <p className="text-[11.5px] text-white/50">
              Interactive distribution plot displaying <InlineMath math="c_{\text{mp}} < \langle c \rangle < c_{\text{rms}}" /> across gases and temperatures
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowEscapeVelocities(!showEscapeVelocities)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition cursor-pointer border ${
              showEscapeVelocities
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{showEscapeVelocities ? 'Escape Threshold ON' : 'Show Planetary Escape'}</span>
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

      {/* Main Simulation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative rounded-xl overflow-hidden border border-amber-500/30 shadow-inner bg-[#060814] w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={390}
              height={270}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-amber-300">
              {gasData[gasType].name} • T = {temperatureK} K
            </div>
          </div>
        </div>

        {/* Controls & Speed Indicators */}
        <div className="lg:col-span-5 space-y-3 font-sans text-xs">
          {/* Gas Selector */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-white/60 uppercase tracking-wider block">
              Gas Molecule
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {(['H2', 'He', 'N2', 'O2', 'CO2'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setGasType(g)}
                  className={`py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
                    gasType === g
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                      : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                  }`}
                >
                  <span>{g}</span>
                </button>
              ))}
            </div>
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
              max={1200}
              step={25}
              value={temperatureK}
              onChange={(e) => setTemperatureK(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>100 K (Cold)</span>
              <span>300 K (STP)</span>
              <span>1200 K (Furnace)</span>
            </div>
          </div>

          {/* Three Speeds Metric Cards */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-0.5 text-center">
              <span className="text-[9.5px] font-mono uppercase text-emerald-400 block font-bold">c_mp</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-white">
                {cMp.toFixed(0)} m/s
              </span>
              <p className="text-[10px] text-white/50">√(2RT/M)</p>
            </div>
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-0.5 text-center">
              <span className="text-[9.5px] font-mono uppercase text-amber-400 block font-bold">c_avg</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-white">
                {cAvg.toFixed(0)} m/s
              </span>
              <p className="text-[10px] text-white/50">√(8RT/πM)</p>
            </div>
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-0.5 text-center">
              <span className="text-[9.5px] font-mono uppercase text-cyan-400 block font-bold">c_rms</span>
              <span className="text-xs sm:text-sm font-bold font-mono text-white">
                {cRms.toFixed(0)} m/s
              </span>
              <p className="text-[10px] text-white/50">√(3RT/M)</p>
            </div>
          </div>

          {/* Speed Ratio Pill */}
          <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-[11px] font-mono text-white/80">
            <span className="text-white/50">Universal Ratio:</span>
            <span className="text-amber-300 font-bold">
              1 : 1.128 : 1.225
            </span>
          </div>

          {/* Planetary Retention Callout */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
            <strong className="text-amber-300 font-bold block mb-0.5">Atmospheric Retention Law:</strong>
            Notice how H2 speed extends beyond 2500 m/s at 300 K! Because the Moon has escape velocity <InlineMath math="v_e = 2.38\text{ km/s}" />, any light gas instantly leaks into space. Earth (<InlineMath math="v_e = 11.2\text{ km/s}" />) retains heavy N2 and O2, but lost primordial H2 and He.
          </div>
        </div>
      </div>
    </div>
  );
}
