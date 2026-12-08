import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

type BoundaryType = 'fixed' | 'free' | 'light-to-heavy' | 'heavy-to-light';

export function WaveReflectionLab() {
  const [boundary, setBoundary] = useState<BoundaryType>('fixed');
  const [pulsePos, setPulsePos] = useState<number>(60); // px along string
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1.0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Trigger pulse reset
  const handleTriggerPulse = () => {
    setPulsePos(60);
    setIsRunning(true);
  };

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isRunning) {
        setPulsePos((prev) => {
          const next = prev + 180 * dt * speedMultiplier;
          // Loop between 60 and 800
          if (next > 780) return 60;
          return next;
        });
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
  }, [isRunning, boundary, pulsePos, speedMultiplier]);

  const drawLab = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Grid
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

    const centerY = height * 0.5;
    const startX = 40;
    const boundaryX = width - 80;

    // String equilibrium line
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.setLineDash([4, 4]);
    ctx.moveTo(startX, centerY);
    ctx.lineTo(width - 40, centerY);
    ctx.stroke();
    ctx.setLineDash([]);

    const A0 = 42; // incident amplitude (px)
    const sigma = 20; // pulse width (px)

    if (boundary === 'fixed' || boundary === 'free') {
      // Single string ending at boundaryX
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;

      for (let x = startX; x <= boundaryX; x += 2) {
        // Incident pulse travelling to right: +A0 exp(-(x - pulsePos)^2 / (2 sigma^2))
        const dInc = x - pulsePos;
        const yInc = -A0 * Math.exp(-(dInc * dInc) / (2 * sigma * sigma));

        // Reflected pulse travelling to left from boundaryX:
        // Position of reflected image pulse: 2*boundaryX - pulsePos
        const dRef = x - (2 * boundaryX - pulsePos);
        const signRef = boundary === 'fixed' ? 1 : -1; // fixed is inverted (+ screen y), free is upright (- screen y)
        const yRef = signRef * A0 * Math.exp(-(dRef * dRef) / (2 * sigma * sigma));

        const yTotal = centerY + yInc + yRef;
        if (x === startX) ctx.moveTo(x, yTotal);
        else ctx.lineTo(x, yTotal);
      }
      ctx.stroke();

      // Render boundary mechanism
      if (boundary === 'fixed') {
        // Rigid wall
        ctx.fillStyle = '#64748b';
        ctx.fillRect(boundaryX, centerY - 45, 16, 90);
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(boundaryX, centerY, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '11px monospace';
        ctx.fillStyle = '#f43f5e';
        ctx.textAlign = 'right';
        ctx.fillText('Fixed Boundary (y=0, π phase flip)', boundaryX - 10, centerY - 50);
      } else {
        // Free end: frictionless ring on rod
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(boundaryX, centerY - 60);
        ctx.lineTo(boundaryX, centerY + 60);
        ctx.stroke();

        // Ring position
        const dInc = boundaryX - pulsePos;
        const yInc = -A0 * Math.exp(-(dInc * dInc) / (2 * sigma * sigma));
        const dRef = boundaryX - (2 * boundaryX - pulsePos);
        const yRef = -A0 * Math.exp(-(dRef * dRef) / (2 * sigma * sigma));
        const ringY = centerY + yInc + yRef;

        ctx.beginPath();
        ctx.arc(boundaryX, ringY, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#10b981';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = '11px monospace';
        ctx.fillStyle = '#10b981';
        ctx.textAlign = 'right';
        ctx.fillText('Free End (Ring on Rod, 0 phase shift)', boundaryX - 10, centerY - 50);
      }
    } else {
      // Junction at junctionX = width / 2
      const junctionX = width / 2;
      const isLightToHeavy = boundary === 'light-to-heavy';

      // Amplitude ratios for junction:
      // r = (v2 - v1)/(v1 + v2), t = 2v2/(v1 + v2)
      // Light to Heavy: v1 = 200, v2 = 100 => r = -1/3 (inverted), t = 2/3 (upright)
      // Heavy to Light: v1 = 100, v2 = 200 => r = +1/3 (upright), t = 4/3 (upright)
      const r = isLightToHeavy ? -0.4 : 0.4;
      const t = isLightToHeavy ? 0.6 : 1.3;
      const vRatio = isLightToHeavy ? 0.6 : 1.5; // transmission speed ratio

      // Medium 1 (left of junction)
      ctx.beginPath();
      ctx.strokeStyle = isLightToHeavy ? '#38bdf8' : '#e2e8f0';
      ctx.lineWidth = isLightToHeavy ? 2 : 4.5;

      for (let x = startX; x <= junctionX; x += 2) {
        const dInc = x - pulsePos;
        const yInc = -A0 * Math.exp(-(dInc * dInc) / (2 * sigma * sigma));

        // Reflected pulse moving left:
        const dRef = x - (2 * junctionX - pulsePos);
        const yRef = -r * A0 * Math.exp(-(dRef * dRef) / (2 * sigma * sigma));

        const yTotal = centerY + (pulsePos < junctionX + 40 ? yInc : 0) + (pulsePos >= junctionX - 30 ? yRef : 0);
        if (x === startX) ctx.moveTo(x, yTotal);
        else ctx.lineTo(x, yTotal);
      }
      ctx.stroke();

      // Medium 2 (right of junction)
      ctx.beginPath();
      ctx.strokeStyle = isLightToHeavy ? '#e2e8f0' : '#38bdf8';
      ctx.lineWidth = isLightToHeavy ? 4.5 : 2;

      for (let x = junctionX; x <= width - 40; x += 2) {
        // Transmitted pulse moving right with speed v2
        let yTrans = 0;
        if (pulsePos >= junctionX - 30) {
          const transPos = junctionX + (pulsePos - junctionX) * vRatio;
          const dTrans = x - transPos;
          yTrans = -t * A0 * Math.exp(-(dTrans * dTrans) / (2 * sigma * sigma * (vRatio * vRatio)));
        }

        const yTotal = centerY + yTrans;
        if (x === junctionX) ctx.moveTo(x, yTotal);
        else ctx.lineTo(x, yTotal);
      }
      ctx.stroke();

      // Junction knot marker
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(junctionX, centerY, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '11px monospace';
      ctx.fillStyle = '#f59e0b';
      ctx.textAlign = 'center';
      ctx.fillText('String Junction', junctionX, centerY - 45);

      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'left';
      ctx.fillText(isLightToHeavy ? 'Medium 1: Light (v₁ high)' : 'Medium 1: Heavy (v₁ low)', startX + 10, 25);
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'right';
      ctx.fillText(isLightToHeavy ? 'Medium 2: Heavy (v₂ low)' : 'Medium 2: Light (v₂ high)', width - 45, 25);
    }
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
              Wave Boundary Reflection & Transmission Lab
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Observe phase changes and boundary conditions for fixed ends, free ends, and string junctions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleTriggerPulse}
            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs cursor-pointer shadow"
          >
            Send Pulse
          </button>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 cursor-pointer"
            title={isRunning ? 'Pause' : 'Play'}
          >
            {isRunning ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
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
            <strong>Rigid Boundary Rule:</strong> At a clamped rigid wall (<InlineMath math="y = 0" />), the wall exerts an equal and opposite reactionary downward force on the string segment, reflecting the crest as an inverted trough with a <InlineMath math="\pi\text{ rad } (180^\circ)" /> phase flip! At a free end, zero shear means the boundary reaches amplitude <InlineMath math="2A" /> and reflects upright with <InlineMath math="0\text{ rad}" /> phase shift.
          </p>
        </div>
      )}

      {/* Canvas */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 overflow-hidden flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={760}
          height={200}
          className="w-full max-w-full h-auto block select-none"
        />
      </div>

      {/* Boundary Preset Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs font-sans">
        {[
          { id: 'fixed', label: 'Fixed End (Rigid)', desc: 'π phase flip (inverted)' },
          { id: 'free', label: 'Free End (Open)', desc: '0 phase shift (upright)' },
          { id: 'light-to-heavy', label: 'Light → Heavy Junction', desc: 'Reflected pulse inverted' },
          { id: 'heavy-to-light', label: 'Heavy → Light Junction', desc: 'Reflected pulse upright' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setBoundary(item.id as BoundaryType);
              handleTriggerPulse();
            }}
            className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
              boundary === item.id
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-bold shadow'
                : 'bg-[#040611] border-white/5 text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="block font-heading text-xs">{item.label}</span>
            <span className="block text-[10.5px] text-white/40 mt-0.5">{item.desc}</span>
          </button>
        ))}
      </div>

      {/* Live Explanation Badge */}
      <div className="p-3 rounded-xl bg-[#040611] border border-white/5 text-center text-xs text-white/80 font-mono">
        {boundary === 'fixed' && (
          <span>
            Boundary condition: <InlineMath math="y(L,t) = 0 \implies y_{\text{reflected}} = -y_{\text{incident}}" /> (Phase shift <InlineMath math="\Delta\phi = \pi" /> rad)
          </span>
        )}
        {boundary === 'free' && (
          <span>
            Boundary condition: <InlineMath math="\left.\frac{\partial y}{\partial x}\right|_{L} = 0 \implies y_{\text{reflected}} = +y_{\text{incident}}" /> (Phase shift <InlineMath math="\Delta\phi = 0" /> rad)
          </span>
        )}
        {boundary === 'light-to-heavy' && (
          <span>
            Wave impedance <InlineMath math="Z_1 < Z_2 \implies r = \frac{v_2 - v_1}{v_1 + v_2} < 0" /> (Reflected pulse is inverted like a fixed end)
          </span>
        )}
        {boundary === 'heavy-to-light' && (
          <span>
            Wave impedance <InlineMath math="Z_1 > Z_2 \implies r = \frac{v_2 - v_1}{v_1 + v_2} > 0" /> (Reflected pulse is upright like a free end)
          </span>
        )}
      </div>
    </div>
  );
}
