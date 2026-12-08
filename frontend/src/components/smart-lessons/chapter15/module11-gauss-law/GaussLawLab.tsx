import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Shield, RefreshCw, Layers, Compass, Sparkles, Info } from 'lucide-react';

interface DraggableCharge {
  id: string;
  x: number; // px from center
  y: number;
  q: number; // microC
  col: string;
}

export const GaussLawLab: React.FC = () => {
  const [surfaceRadius, setSurfaceRadius] = useState<number>(100); // px
  const [charges, setCharges] = useState<DraggableCharge[]>([
    { id: 'q1', x: -30, y: -20, q: 4, col: '#ef4444' },
    { id: 'q2', x: 25, y: 35, q: -2, col: '#3b82f6' },
    { id: 'q3', x: 180, y: -40, q: 6, col: '#f59e0b' },
  ]);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Compute enclosed charges
  const enclosedCharges = charges.filter((c) => Math.hypot(c.x, c.y) <= surfaceRadius);
  const qEnclosed = enclosedCharges.reduce((acc, c) => acc + c.q, 0);

  // Constants: eps0 = 8.85e-12 C^2/(N m^2)
  // Flux = Q_enc / eps0
  const fluxVal = (qEnclosed * 1e-6) / 8.854e-12; // in N m^2 / C

  const handleReset = () => {
    setSurfaceRadius(100);
    setCharges([
      { id: 'q1', x: -30, y: -20, q: 4, col: '#ef4444' },
      { id: 'q2', x: 25, y: 35, q: -2, col: '#3b82f6' },
      { id: 'q3', x: 180, y: -40, q: 6, col: '#f59e0b' },
    ]);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      // Subtle grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Draw Closed Gaussian Surface (Translucent Green Bubble)
      ctx.save();
      ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, surfaceRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Gaussian Surface (R = ${surfaceRadius}px)`, cx, cy - surfaceRadius - 10);

      // Draw Field vectors penetrating boundary for visual illustration
      const numPts = 16;
      for (let i = 0; i < numPts; i++) {
        const ang = (i / numPts) * Math.PI * 2;
        const bx = cx + surfaceRadius * Math.cos(ang);
        const by = cy + surfaceRadius * Math.sin(ang);

        // Sum field at boundary point from ALL charges
        let ex = 0;
        let ey = 0;
        charges.forEach((c) => {
          const dx = bx - (cx + c.x);
          const dy = by - (cy + c.y);
          const rSq = dx * dx + dy * dy;
          const r = Math.sqrt(rSq);
          if (r < 6) return;
          const mag = (c.q * 1200) / rSq;
          ex += mag * (dx / r);
          ey += mag * (dy / r);
        });

        const eMag = Math.hypot(ex, ey);
        if (eMag > 0.01) {
          const arrLen = Math.min(22, Math.max(6, eMag * 0.8));
          const uex = ex / eMag;
          const uey = ey / eMag;

          ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + arrLen * uex, by + arrLen * uey);
          ctx.stroke();

          // Arrow tip
          ctx.fillStyle = 'rgba(245, 158, 11, 0.8)';
          ctx.beginPath();
          ctx.arc(bx + arrLen * uex, by + arrLen * uey, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Charges
      charges.forEach((c) => {
        const sx = cx + c.x;
        const sy = cy + c.y;
        const isInside = Math.hypot(c.x, c.y) <= surfaceRadius;

        ctx.save();
        ctx.shadowColor = c.col;
        ctx.shadowBlur = isInside ? 16 : 8;
        ctx.fillStyle = c.col;
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.q > 0 ? '+' : '−', sx, sy);
        ctx.textBaseline = 'alphabetic';

        ctx.font = 'bold 10px monospace';
        ctx.fillStyle = c.col;
        ctx.fillText(`${c.id}: ${c.q > 0 ? `+${c.q}` : c.q}μC`, sx, sy - 18);

        ctx.fillStyle = isInside ? '#34d399' : '#94a3b8';
        ctx.font = '9px sans-serif';
        ctx.fillText(isInside ? 'IN' : 'OUT', sx, sy + 22);
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [surfaceRadius, charges]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Shield className="w-3.5 h-3.5" /> Interactive Laboratory 11
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Gauss&apos;s Law Enclosed Charge Sandbox & Flux Invariance
          </h3>
          <p className="text-sm text-slate-400">
            Drag charges inside and outside the Gaussian surface or adjust its radius to observe real-time flux calculation and verify that external charges yield zero net flux.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Positions
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-2 flex flex-col items-center bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative select-none">
          <canvas
            ref={canvasRef}
            width={580}
            height={320}
            className="w-full max-w-[580px] h-[320px] rounded-lg bg-slate-950 cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const scaleX = 580 / rect.width;
              const scaleY = 320 / rect.height;
              const mx = (e.clientX - rect.left) * scaleX - 290;
              const my = (e.clientY - rect.top) * scaleY - 160;

              for (const c of charges) {
                if (Math.hypot(mx - c.x, my - c.y) < 22) {
                  setDraggedId(c.id);
                  break;
                }
              }
            }}
            onMouseMove={(e) => {
              if (!draggedId) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const scaleX = 580 / rect.width;
              const scaleY = 320 / rect.height;
              const mx = (e.clientX - rect.left) * scaleX - 290;
              const my = (e.clientY - rect.top) * scaleY - 160;

              setCharges((prev) =>
                prev.map((c) => (c.id === draggedId ? { ...c, x: Math.round(mx), y: Math.round(my) } : c))
              );
            }}
            onMouseUp={() => setDraggedId(null)}
            onMouseLeave={() => setDraggedId(null)}
          />
          <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400 px-2">
            <span>Click and drag any charge bubble to move it</span>
            <span className="font-mono text-emerald-400">
              Enclosed: {enclosedCharges.length} / {charges.length} charges
            </span>
          </div>
        </div>

        {/* Calculations Column */}
        <div className="flex flex-col gap-4">
          {/* Surface Radius Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Surface Radius <InlineMath math="R" /></span>
              <span className="font-mono font-bold text-emerald-400">{surfaceRadius} px</span>
            </div>
            <input
              type="range"
              min="50"
              max="160"
              step="5"
              value={surfaceRadius}
              onChange={(e) => setSurfaceRadius(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500 mb-2"
            />
            <p className="text-[11px] text-slate-400">
              Notice that expanding or shrinking the surface does NOT alter total flux as long as the same charges remain enclosed!
            </p>
          </div>

          {/* Real-Time Flux Ledger */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 text-xs space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] border-b border-slate-700/60 pb-1.5">
              Live Gauss&apos;s Law Ledger
            </h4>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Net Enclosed Charge (<InlineMath math="Q_{\text{enc}}" />):</span>
              <span className={`font-mono font-bold text-sm ${qEnclosed > 0 ? 'text-red-400' : qEnclosed < 0 ? 'text-blue-400' : 'text-slate-400'}`}>
                {qEnclosed > 0 ? `+${qEnclosed}` : qEnclosed} μC
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Total Net Flux (<InlineMath math="\Phi_E" />):</span>
              <span className="font-mono font-bold text-emerald-400 text-sm">
                {fluxVal.toExponential(3)} N·m²/C
              </span>
            </div>
            <div className="pt-2 border-t border-slate-700/60 text-[11px] text-slate-400">
              Formula: <InlineMath math="\Phi_E = \oiint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Crucial Distinction — Local Field vs Net Flux:</strong> Charges outside the surface (<InlineMath math="q_3" />) contribute strongly to the local electric field <InlineMath math="\vec{E}" /> at individual surface boundary points! However, every line from an outside charge entering one side exits the other side, contributing exactly <strong className="text-white">zero net integrated flux</strong> across the closed surface!
          </p>
        </div>
      </div>
    </div>
  );
};
