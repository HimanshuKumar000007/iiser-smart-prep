import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Layers, RefreshCw, Compass, Sparkles, Info } from 'lucide-react';

export const ContinuousChargeLab: React.FC = () => {
  const [geometry, setGeometry] = useState<'ring' | 'rod' | 'disk'>('ring');
  const [distX, setDistX] = useState<number>(60); // px along axis
  const [chargeQ, setChargeQ] = useState<number>(5); // microC
  const [radiusR, setRadiusR] = useState<number>(50); // px

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Constants for ring calculation
  const ringMaxX = Math.round(radiusR / Math.SQRT2);

  const handleReset = () => {
    setGeometry('ring');
    setDistX(60);
    setChargeQ(5);
    setRadiusR(50);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      t += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const cx = 160;
      const cy = h / 2;

      // Draw subtle grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Draw central axis line (x-axis)
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(40, cy);
      ctx.lineTo(w - 30, cy);
      ctx.stroke();

      if (geometry === 'ring') {
        const R = radiusR;
        const x = distX;
        const ptX = cx + x;

        // Draw Elliptical Ring (perspective 3D circle in yz plane)
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 14, R, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Plus signs along the ring
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('+', cx, cy - R + 8);
        ctx.fillText('+', cx, cy + R - 4);
        ctx.fillText('+', cx - 6, cy);
        ctx.fillText('+', cx + 6, cy);

        ctx.font = '11px monospace';
        ctx.fillStyle = '#f59e0b';
        ctx.fillText(`Ring (R = ${R}px)`, cx, cy - R - 12);

        // Top diametric element dq_top
        const topY = cy - R;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(cx, topY, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fca5a5';
        ctx.font = '10px monospace';
        ctx.fillText('dq₁', cx - 14, topY);

        // Bottom diametric element dq_bot
        const botY = cy + R;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(cx, botY, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('dq₂', cx - 14, botY + 8);

        // Field point P on axis
        ctx.save();
        ctx.fillStyle = '#10b981';
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(ptX, cy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#34d399';
        ctx.fillText(`P (x = ${x}px)`, ptX, cy + 18);

        // Field lines from top and bottom elements to P
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, topY); ctx.lineTo(ptX, cy);
        ctx.moveTo(cx, botY); ctx.lineTo(ptX, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Transverse cancellation and resultant E_x vector
        const hyp = Math.hypot(x, R);
        const cosTheta = x / hyp;
        const sinTheta = R / hyp;
        const dE = 35; // px vector scale

        // Vectors from top element
        const de1x = dE * cosTheta;
        const de1y = dE * sinTheta;
        ctx.strokeStyle = '#f87171';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ptX, cy); ctx.lineTo(ptX + de1x, cy + de1y);
        ctx.stroke();

        // Vectors from bottom element
        const de2x = dE * cosTheta;
        const de2y = -dE * sinTheta;
        ctx.beginPath();
        ctx.moveTo(ptX, cy); ctx.lineTo(ptX + de2x, cy + de2y);
        ctx.stroke();

        // Dashed lines showing vertical cancellation
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(ptX + de1x, cy + de1y);
        ctx.lineTo(ptX + de2x, cy + de2y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Resultant Axial Vector (Bold Emerald)
        const totalEx = Math.min(80, (x * 1400) / Math.pow(x * x + R * R, 1.2));
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.fillStyle = '#10b981';
        ctx.lineWidth = 3.5;
        ctx.shadowColor = '#10b981';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(ptX, cy);
        ctx.lineTo(ptX + totalEx, cy);
        ctx.stroke();

        // Arrow head
        ctx.beginPath();
        ctx.moveTo(ptX + totalEx, cy);
        ctx.lineTo(ptX + totalEx - 7, cy - 4);
        ctx.lineTo(ptX + totalEx - 7, cy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('Ē_x (Resultant)', ptX + totalEx + 6, cy - 8);

        // Small graph preview of E_x vs x on the right
        const gx = w - 170;
        const gy = cy + 40;
        const gw = 140;
        const gh = 70;

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.strokeRect(gx, gy - gh, gw, gh);

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let ix = 0; ix < gw; ix++) {
          const simX = (ix / gw) * 160;
          const simY = (simX * 1200) / Math.pow(simX * simX + R * R, 1.3);
          const py = gy - simY * 0.45;
          if (ix === 0) ctx.moveTo(gx + ix, py);
          else ctx.lineTo(gx + ix, py);
        }
        ctx.stroke();

        // Marker for current x on graph
        const currGraphX = gx + (x / 160) * gw;
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(currGraphX, gy - ((x * 1200) / Math.pow(x * x + R * R, 1.3)) * 0.45, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '9px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('E_x(x) Curve', gx, gy - gh - 5);
        ctx.fillText(`Peak at R/√2 ≈ ${ringMaxX}px`, gx, gy + 12);
      } else {
        // Uniform Rod / Disk
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(cx - 4, cy - 60, 8, 120);
        ctx.fillStyle = '#fef08a';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Uniform Rod (L = 120px)', cx, cy - 70);

        const ptX = cx + distX;
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.arc(ptX, cy, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillText(`P (d = ${distX}px)`, ptX, cy + 20);

        // Vector
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ptX, cy); ctx.lineTo(ptX + 45, cy); ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [geometry, distX, chargeQ, radiusR, ringMaxX]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Layers className="w-3.5 h-3.5" /> Interactive Laboratory 10
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Continuous Charge Integration & Axial Ring Dynamics
          </h3>
          <p className="text-sm text-slate-400">
            Slide the axial coordinate <InlineMath math="x" /> to observe how diametrically opposite transverse components cancel, yielding a purely axial field peaking at <InlineMath math="x = R/\sqrt{2}" />.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['ring', 'rod'] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGeometry(g)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg uppercase tracking-wider transition border ${
                geometry === g
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {g}
            </button>
          ))}
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-2 flex flex-col items-center bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative">
          <canvas
            ref={canvasRef}
            width={580}
            height={300}
            className="w-full max-w-[580px] h-[300px] rounded-lg bg-slate-950"
          />
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Axial Distance Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Axial Distance <InlineMath math="x" /></span>
              <span className="font-mono font-bold text-amber-400">{distX} px</span>
            </div>
            <input
              type="range"
              min="0"
              max="150"
              step="5"
              value={distX}
              onChange={(e) => setDistX(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-2"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Center (x=0)</span>
              <span className="text-emerald-400 font-bold">Peak (x=R/√2 ≈ {ringMaxX})</span>
              <span>Far (x»R)</span>
            </div>
          </div>

          {/* Ring Radius R */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Ring Radius <InlineMath math="R" /></span>
              <span className="font-mono font-bold text-sky-400">{radiusR} px</span>
            </div>
            <input
              type="range"
              min="30"
              max="80"
              step="5"
              value={radiusR}
              onChange={(e) => setRadiusR(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
            />
          </div>

          {/* Total Charge Q */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Total Charge <InlineMath math="Q" /></span>
              <span className="font-mono font-bold text-emerald-400">+{chargeQ} μC</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={chargeQ}
              onChange={(e) => setChargeQ(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Center Symmetry vs Maximum Condition:</strong> At <InlineMath math="x = 0" /> (the geometric center of the ring), the electric field is strictly zero because every charge element is cancelled by its diametrical opposite. As <InlineMath math="x" /> increases, <InlineMath math="E_x" /> grows until peaking at <InlineMath math="x = \frac{R}{\sqrt{2}}" /> with maximum value <InlineMath math="E_{\max} = \frac{2 Q}{3\sqrt{3}(4\pi\varepsilon_0 R^2)}" />, after which it decays asymptotically as <InlineMath math="1/x^2" />!
          </p>
        </div>
      </div>
    </div>
  );
};
