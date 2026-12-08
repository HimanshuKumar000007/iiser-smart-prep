import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function SHMEnergyLab() {
  const [amplitude, setAmplitude] = useState<number>(50); // mm
  const [kSpring, setKSpring] = useState<number>(40); // N/m
  const [mass, setMass] = useState<number>(0.8); // kg
  const [graphMode, setGraphMode] = useState<'displacement' | 'time'>('displacement');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const oscillatorCanvasRef = useRef<HTMLCanvasElement>(null);
  const energyCanvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<{ t: number; k: number; u: number }[]>([]);

  const omega = Math.sqrt(kSpring / mass);
  const aMeters = amplitude / 1000; // m
  const totalEnergy = 0.5 * kSpring * Math.pow(aMeters, 2); // Joules

  const currentX = amplitude * Math.cos(omega * time); // mm
  const xMeters = currentX / 1000;
  const currentU = 0.5 * kSpring * Math.pow(xMeters, 2); // Joules
  const currentK = Math.max(0, totalEnergy - currentU); // Joules

  // Animation frame loop
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const dt = Math.min((stamp - lastStamp) / 1000, 0.05);
      lastStamp = stamp;

      if (isRunning) {
        setTime((prev) => {
          const nextT = prev + dt;
          const xM = (amplitude * Math.cos(omega * nextT)) / 1000;
          const uInst = 0.5 * kSpring * Math.pow(xM, 2);
          const kInst = Math.max(0, totalEnergy - uInst);
          historyRef.current.push({ t: nextT, k: kInst, u: uInst });
          if (historyRef.current.length > 240) {
            historyRef.current.shift();
          }
          return nextT;
        });
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, omega, amplitude, kSpring, totalEnergy]);

  // Render Oscillator Canvas
  useEffect(() => {
    const canvas = oscillatorCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const scale = 1.3;

    // Track
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(25, cy + 28);
    ctx.lineTo(w - 25, cy + 28);
    ctx.stroke();

    // Wall
    ctx.fillStyle = '#475569';
    ctx.fillRect(25, cy - 35, 12, 63);

    // Mean line
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - 45);
    ctx.lineTo(cx, cy + 45);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '10px monospace';
    ctx.fillText('x = 0', cx - 12, cy - 48);

    // K = U boundary lines: x = ± A/√2
    const xEqui = (amplitude / Math.SQRT2) * scale;
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(cx + xEqui, cy - 30);
    ctx.lineTo(cx + xEqui, cy + 30);
    ctx.moveTo(cx - xEqui, cy - 30);
    ctx.lineTo(cx - xEqui, cy + 30);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#c084fc';
    ctx.font = '8px monospace';
    ctx.fillText('K=U', cx + xEqui - 8, cy + 38);
    ctx.fillText('K=U', cx - xEqui - 8, cy + 38);

    // Block
    const blockX = cx + currentX * scale;
    const blockW = 40;
    const blockH = 40;
    const blockY = cy + 28 - blockH;

    // Spring
    const springStart = 37;
    const springEnd = blockX - blockW / 2;
    const coils = 12;
    const coilStep = (springEnd - springStart) / coils;

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(springStart, cy + 8);
    for (let i = 0; i <= coils; i++) {
      const px = springStart + i * coilStep;
      const py = i % 2 === 0 ? cy + 8 - 12 : cy + 8 + 12;
      if (i === 0 || i === coils) ctx.lineTo(px, cy + 8);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Block fill colored based on energy balance
    // Pure green if K=E (x=0), pure amber if U=E (x=A)
    const kRatio = currentK / (totalEnergy || 1);
    const grad = ctx.createLinearGradient(blockX - blockW / 2, blockY, blockX + blockW / 2, blockY + blockH);
    grad.addColorStop(0, kRatio > 0.5 ? '#10b981' : '#f59e0b');
    grad.addColorStop(1, kRatio > 0.5 ? '#047857' : '#b45309');
    ctx.fillStyle = grad;
    ctx.fillRect(blockX - blockW / 2, blockY, blockW, blockH);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(blockX - blockW / 2, blockY, blockW, blockH);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9.5px monospace';
    ctx.fillText(`${(kRatio * 100).toFixed(0)}% K`, blockX - 16, blockY + 24);
  }, [amplitude, currentX, currentK, totalEnergy]);

  // Render Energy Curves Canvas
  useEffect(() => {
    const canvas = energyCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bottomY = h - 25;
    const topY = 25;
    const plotH = bottomY - topY;

    if (graphMode === 'displacement') {
      // Energy vs Displacement: U(x) and K(x) parabolas
      const cx = w / 2;
      const maxPlotX = 90;

      // Axes
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(20, bottomY);
      ctx.lineTo(w - 20, bottomY);
      ctx.moveTo(cx, topY - 10);
      ctx.lineTo(cx, bottomY);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '9px monospace';
      ctx.fillText('-A', cx - maxPlotX - 10, bottomY + 14);
      ctx.fillText('0', cx - 3, bottomY + 14);
      ctx.fillText('+A', cx + maxPlotX - 6, bottomY + 14);
      ctx.fillText('E (Total)', cx + 8, topY + 4);

      // Total Energy Line E = const
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 2]);
      ctx.beginPath();
      ctx.moveTo(cx - maxPlotX, topY);
      ctx.lineTo(cx + maxPlotX, topY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Potential Energy U(x) parabola: bowl opening UP
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = -maxPlotX; px <= maxPlotX; px += 2) {
        const normX = px / maxPlotX; // -1 to +1
        const uVal = Math.pow(normX, 2); // 0 at center, 1 at extreme
        const drawY = bottomY - uVal * plotH;
        if (px === -maxPlotX) ctx.moveTo(cx + px, drawY);
        else ctx.lineTo(cx + px, drawY);
      }
      ctx.stroke();

      // Kinetic Energy K(x) parabola: bowl opening DOWN
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let px = -maxPlotX; px <= maxPlotX; px += 2) {
        const normX = px / maxPlotX;
        const kVal = 1 - Math.pow(normX, 2); // 1 at center, 0 at extreme
        const drawY = bottomY - kVal * plotH;
        if (px === -maxPlotX) ctx.moveTo(cx + px, drawY);
        else ctx.lineTo(cx + px, drawY);
      }
      ctx.stroke();

      // Labels on curves
      ctx.fillStyle = '#f59e0b';
      ctx.font = '9.5px monospace';
      ctx.fillText('U(x) = ½kx²', cx + 45, bottomY - 30);
      ctx.fillStyle = '#10b981';
      ctx.fillText('K(x) = ½k(A²-x²)', cx - 85, topY + 35);

      // Current operating marker on U and K curves
      const curPx = (currentX / amplitude) * maxPlotX;
      const curUy = bottomY - (currentU / (totalEnergy || 1)) * plotH;
      const curKy = bottomY - (currentK / (totalEnergy || 1)) * plotH;

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx + curPx, curUy, 4.5, 0, 2 * Math.PI);
      ctx.fill();

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(cx + curPx, curKy, 4.5, 0, 2 * Math.PI);
      ctx.fill();

      // Vertical line through current x
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(cx + curPx, topY);
      ctx.lineTo(cx + curPx, bottomY);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Energy vs Time (shows 2ω frequency)
      const history = historyRef.current;
      if (history.length > 1) {
        const step = w / 240;

        // Total energy reference
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 2]);
        ctx.beginPath();
        ctx.moveTo(0, topY);
        ctx.lineTo(w, topY);
        ctx.stroke();
        ctx.setLineDash([]);

        // U(t) curve
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < history.length; i++) {
          const px = i * step;
          const py = bottomY - (history[i].u / (totalEnergy || 1)) * plotH;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // K(t) curve
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < history.length; i++) {
          const px = i * step;
          const py = bottomY - (history[i].k / (totalEnergy || 1)) * plotH;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.font = '9.5px monospace';
        ctx.fillText('U(t) [Freq = 2ω]', 8, bottomY - 8);
        ctx.fillStyle = '#10b981';
        ctx.fillText('K(t) [Freq = 2ω]', 8, topY + 16);
      }
    }
  }, [graphMode, currentX, currentU, currentK, totalEnergy, amplitude]);

  const handleReset = () => {
    setTime(0);
    historyRef.current = [];
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Header & Graph Mode Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              SHM Energy Conservation Laboratory
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Numerical proof: <span className="font-mono text-emerald-400">K</span> + <span className="font-mono text-amber-400">U</span> = <span className="font-mono text-sky-400">E</span> (invariant at all points).
          </p>
        </div>

        {/* Toggle between Energy vs x and Energy vs t */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => setGraphMode('displacement')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              graphMode === 'displacement' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Energy vs Displacement
          </button>
          <button
            onClick={() => setGraphMode('time')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              graphMode === 'time' ? 'bg-sky-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Energy vs Time (2ω)
          </button>
        </div>
      </div>

      {/* Dual Canvases: Physical Oscillator + Energy Curves */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Physical View */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Harmonic Oscillator with K=U Marks</span>
            <span className="text-purple-400 font-mono">x = ±A/√2</span>
          </div>
          <canvas
            ref={oscillatorCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Energy Curves View */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>{graphMode === 'displacement' ? 'Parabolic Energy Wells' : 'Energy Oscillation at 2ω'}</span>
            <span className="text-sky-400 font-mono">E = {(totalEnergy * 1000).toFixed(1)} mJ</span>
          </div>
          <canvas
            ref={energyCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>
      </div>

      {/* Live Energy Gauges (Bar Graphs) */}
      <div className="space-y-2 p-3.5 rounded-xl bg-[#040611] border border-white/5 text-xs font-mono">
        <div className="flex justify-between text-[11px] text-white/70">
          <span>Real-Time Mechanical Energy Partition:</span>
          <span className="text-sky-400 font-bold">Total E = {(totalEnergy * 1000).toFixed(2)} mJ (100%)</span>
        </div>

        {/* Stacked Energy Bar */}
        <div className="w-full h-5 rounded-lg bg-black/60 border border-white/10 overflow-hidden flex">
          <div
            className="h-full bg-emerald-500 transition-all duration-75 flex items-center justify-center text-[10px] font-bold text-black"
            style={{ width: `${(currentK / (totalEnergy || 1)) * 100}%` }}
          >
            {currentK / totalEnergy > 0.15 && `K: ${((currentK / totalEnergy) * 100).toFixed(0)}%`}
          </div>
          <div
            className="h-full bg-amber-500 transition-all duration-75 flex items-center justify-center text-[10px] font-bold text-black"
            style={{ width: `${(currentU / (totalEnergy || 1)) * 100}%` }}
          >
            {currentU / totalEnergy > 0.15 && `U: ${((currentU / totalEnergy) * 100).toFixed(0)}%`}
          </div>
        </div>

        {/* Numerical Badges */}
        <div className="grid grid-cols-3 gap-2 pt-1 text-center">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
            <span className="text-[9.5px] block opacity-70">Kinetic K = ½mv²</span>
            <span className="font-bold">{(currentK * 1000).toFixed(2)} mJ</span>
          </div>
          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300">
            <span className="text-[9.5px] block opacity-70">Potential U = ½kx²</span>
            <span className="font-bold">{(currentU * 1000).toFixed(2)} mJ</span>
          </div>
          <div className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-300">
            <span className="text-[9.5px] block opacity-70">Sum K + U</span>
            <span className="font-bold">{((currentK + currentU) * 1000).toFixed(2)} mJ</span>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Amplitude (A):</span>
              <span className="text-amber-400 font-bold">{amplitude} mm</span>
            </div>
            <input
              type="range"
              min="20"
              max="80"
              step="5"
              value={amplitude}
              onChange={(e) => setAmplitude(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Spring Constant (k):</span>
              <span className="text-sky-400 font-bold">{kSpring} N/m</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={kSpring}
              onChange={(e) => setKSpring(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Mass (m):</span>
              <span className="text-emerald-400 font-bold">{mass.toFixed(1)} kg</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.0"
              step="0.1"
              value={mass}
              onChange={(e) => setMass(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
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
            <span>Energy Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>Key Insights on Energy in SHM:</strong>
            <br />
            1. Total energy is proportional to the square of amplitude: <InlineMath math="E \propto A^2" />. Doubling the amplitude quadruples the energy!
            <br />
            2. Potential and kinetic energy interchange twice per complete cycle. Therefore, the frequency of <InlineMath math="K(t)" /> and <InlineMath math="U(t)" /> is <InlineMath math="2\omega" /> (or <InlineMath math="2f" />), while their time period is <InlineMath math="T_E = T/2" />.
            <br />
            3. Average values over one full period: <InlineMath math="\langle K \rangle = \langle U \rangle = \frac{1}{2}E = \frac{1}{4}kA^2" />.
          </div>
        )}
      </div>
    </div>
  );
}
