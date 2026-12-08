import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function SuperpositionLab() {
  const [labMode, setLabMode] = useState<'interference' | 'standing'>('standing');

  // Interference mode params
  const [amp1, setAmp1] = useState<number>(25);
  const [amp2, setAmp2] = useState<number>(25);
  const [phaseDiffDeg, setPhaseDiffDeg] = useState<number>(0);

  // Standing wave harmonic mode params
  const [harmonic, setHarmonic] = useState<number>(2); // n = 1, 2, 3, 4
  const [standingAmp, setStandingAmp] = useState<number>(25);

  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isRunning) {
        setTime((prev) => prev + dt);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawCanvas(ctx, canvas.width, canvas.height);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isRunning, labMode, amp1, amp2, phaseDiffDeg, harmonic, standingAmp, time]);

  const drawCanvas = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Background grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const startX = 35;
    const endX = width - 35;
    const length = endX - startX;
    const centerY = height * 0.5;

    if (labMode === 'interference') {
      const k = (2 * Math.PI) / 200;
      const omega = 2 * Math.PI * 1.0;
      const deltaPhi = (phaseDiffDeg * Math.PI) / 180;

      // Draw component wave 1 (cyan)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1.5;
      for (let x = startX; x <= endX; x += 2) {
        const y = centerY - amp1 * Math.sin(k * (x - startX) - omega * time);
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw component wave 2 (purple)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.4)';
      ctx.lineWidth = 1.5;
      for (let x = startX; x <= endX; x += 2) {
        const y = centerY - amp2 * Math.sin(k * (x - startX) - omega * time + deltaPhi);
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw Resultant Wave y_res = y1 + y2 (Amber Gold)
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      for (let x = startX; x <= endX; x += 2) {
        const y1 = amp1 * Math.sin(k * (x - startX) - omega * time);
        const y2 = amp2 * Math.sin(k * (x - startX) - omega * time + deltaPhi);
        const y = centerY - (y1 + y2);
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Calculated resultant amplitude
      const AR = Math.sqrt(amp1 * amp1 + amp2 * amp2 + 2 * amp1 * amp2 * Math.cos(deltaPhi));

      // Legend
      ctx.font = '11px monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`Wave 1: A₁ = ${amp1}px`, startX + 10, 25);
      ctx.fillStyle = '#c084fc';
      ctx.fillText(`Wave 2: A₂ = ${amp2}px`, startX + 160, 25);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`Resultant: AR = ${AR.toFixed(1)}px (Phase Diff: ${phaseDiffDeg}°)`, startX + 310, 25);
    } else {
      // Standing Wave on a fixed string
      const k = (harmonic * Math.PI) / length;
      const omega = 2 * Math.PI * 1.2;

      // Equilibrium line
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.setLineDash([4, 4]);
      ctx.moveTo(startX, centerY);
      ctx.lineTo(endX, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Standing envelope bounds
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let x = startX; x <= endX; x += 2) {
        const env = 2 * standingAmp * Math.sin(k * (x - startX));
        const y = centerY - env;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 2) {
        const env = -2 * standingAmp * Math.sin(k * (x - startX));
        const y = centerY - env;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Current standing wave profile: y(x,t) = [2A sin(kx)] * cos(omega t)
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      for (let x = startX; x <= endX; x += 2) {
        const disp = 2 * standingAmp * Math.sin(k * (x - startX)) * Math.cos(omega * time);
        const y = centerY - disp;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Clamped fixed boundary blocks
      ctx.fillStyle = '#64748b';
      ctx.fillRect(startX - 10, centerY - 30, 10, 60);
      ctx.fillRect(endX, centerY - 30, 10, 60);

      // Node and Antinode markers
      // Nodes occur where sin(kx) = 0 => x = m * length / harmonic (m = 0, 1, ..., harmonic)
      for (let m = 0; m <= harmonic; m++) {
        const nodeX = startX + (m * length) / harmonic;
        ctx.beginPath();
        ctx.arc(nodeX, centerY, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#f43f5e';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('N', nodeX, centerY + 20);
      }

      // Antinodes occur midway between nodes
      for (let m = 0; m < harmonic; m++) {
        const antinodeX = startX + ((m + 0.5) * length) / harmonic;
        ctx.beginPath();
        ctx.arc(antinodeX, centerY - 2 * standingAmp * Math.cos(omega * time), 4, 0, Math.PI * 2);
        ctx.fillStyle = '#10b981';
        ctx.fill();

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('A', antinodeX, centerY - 2 * standingAmp - 10);
      }

      ctx.fillStyle = '#f59e0b';
      ctx.font = '12px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        `Mode n = ${harmonic} (${harmonic === 1 ? 'Fundamental' : `${harmonic}th Harmonic`}) | Nodes: ${harmonic + 1} | Antinodes: ${harmonic}`,
        startX + 10,
        25
      );
    }
  };

  const handleReset = () => {
    setAmp1(25);
    setAmp2(25);
    setPhaseDiffDeg(0);
    setHarmonic(2);
    setStandingAmp(25);
    setTime(0);
    setIsRunning(true);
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
              Superposition & Standing Waves Laboratory
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Observe constructive/destructive interference and stationary standing wave harmonics.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Mode switch */}
          <div className="flex p-0.5 rounded-xl bg-[#040611] border border-white/10 text-xs">
            <button
              onClick={() => setLabMode('standing')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                labMode === 'standing'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Standing Waves
            </button>
            <button
              onClick={() => setLabMode('interference')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                labMode === 'interference'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Two-Wave Interference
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
            <strong>Standing Wave Properties:</strong> In a standing wave, energy does not propagate through space. <strong>Nodes (N, red)</strong> remain permanently at rest with zero displacement (<InlineMath math="y = 0" />). <strong>Antinodes (A, green)</strong> oscillate with maximum amplitude <InlineMath math="2A" />. The distance between two successive nodes is strictly <InlineMath math="\lambda / 2" />!
          </p>
        </div>
      )}

      {/* Canvas */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 overflow-hidden flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={760}
          height={240}
          className="w-full max-w-full h-auto block select-none"
        />
      </div>

      {/* Controls */}
      {labMode === 'standing' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <span className="text-white/70 block">Select Harmonic Mode (n):</span>
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => setHarmonic(n)}
                  className={`p-2 rounded-xl text-center font-mono font-bold transition-all cursor-pointer ${
                    harmonic === n
                      ? 'bg-amber-500 text-black shadow'
                      : 'bg-[#060916] text-white/60 border border-white/5 hover:text-white'
                  }`}
                >
                  n = {n}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Component Amplitude (A)</span>
              <span className="font-mono text-amber-300 font-bold">{standingAmp} px</span>
            </div>
            <input
              type="range"
              min={10}
              max={35}
              step={1}
              value={standingAmp}
              onChange={(e) => setStandingAmp(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10.5px] text-white/40 block">Max Antinode Amplitude = 2A = {2 * standingAmp} px</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Phase Difference (Δφ)</span>
              <span className="font-mono text-amber-300 font-bold">{phaseDiffDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              step={15}
              value={phaseDiffDeg}
              onChange={(e) => setPhaseDiffDeg(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Amplitude A₁ (Cyan)</span>
              <span className="font-mono text-cyan-300 font-bold">{amp1} px</span>
            </div>
            <input
              type="range"
              min={5}
              max={35}
              step={1}
              value={amp1}
              onChange={(e) => setAmp1(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
            <div className="flex justify-between text-white/70">
              <span>Amplitude A₂ (Purple)</span>
              <span className="font-mono text-purple-300 font-bold">{amp2} px</span>
            </div>
            <input
              type="range"
              min={5}
              max={35}
              step={1}
              value={amp2}
              onChange={(e) => setAmp2(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Equation Footer */}
      <div className="p-3 rounded-xl bg-[#040611] border border-white/5 text-center text-xs text-white/80 font-mono">
        {labMode === 'standing' ? (
          <span>
            <InlineMath math={`y(x,t) = [2(${standingAmp})\\sin(k_${harmonic} x)]\\cos(\\omega t)`} />
            <span className="mx-2 text-white/40">|</span>
            <InlineMath math={`f_${harmonic} = ${harmonic} \\cdot \\left(\\frac{v}{2L}\\right)`} />
          </span>
        ) : (
          <span>
            <InlineMath math={`A_R = \\sqrt{${amp1}^2 + ${amp2}^2 + 2(${amp1})(${amp2})\\cos(${phaseDiffDeg}^\\circ)} = ${(Math.sqrt(amp1 * amp1 + amp2 * amp2 + 2 * amp1 * amp2 * Math.cos((phaseDiffDeg * Math.PI) / 180))).toFixed(1)}\\text{ px}`} />
          </span>
        )}
      </div>
    </div>
  );
}
