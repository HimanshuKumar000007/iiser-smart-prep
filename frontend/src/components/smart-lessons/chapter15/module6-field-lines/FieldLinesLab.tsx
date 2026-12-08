import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Compass, RefreshCw, Zap, Layers, Info } from 'lucide-react';

export const FieldLinesLab: React.FC = () => {
  const [config, setConfig] = useState<'dipole' | 'like-charges' | 'unequal' | 'single-pos'>('dipole');
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    // Define source charges based on config
    let charges: { x: number; y: number; q: number; col: string }[] = [];
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    if (config === 'dipole') {
      charges = [
        { x: cx - 110, y: cy, q: 2, col: '#ef4444' },
        { x: cx + 110, y: cy, q: -2, col: '#3b82f6' },
      ];
    } else if (config === 'like-charges') {
      charges = [
        { x: cx - 110, y: cy, q: 2, col: '#ef4444' },
        { x: cx + 110, y: cy, q: 2, col: '#ef4444' },
      ];
    } else if (config === 'unequal') {
      charges = [
        { x: cx - 120, y: cy, q: 4, col: '#ef4444' },
        { x: cx + 100, y: cy, q: -2, col: '#3b82f6' },
      ];
    } else {
      charges = [{ x: cx, y: cy, q: 3, col: '#ef4444' }];
    }

    // Function to compute E vector at (x, y)
    const getField = (x: number, y: number) => {
      let ex = 0;
      let ey = 0;
      for (const chg of charges) {
        const dx = x - chg.x;
        const dy = y - chg.y;
        const r2 = dx * dx + dy * dy;
        const r = Math.sqrt(r2);
        if (r < 8) return { ex: 0, ey: 0, mag: 0 };
        const ef = chg.q / r2;
        ex += ef * (dx / r);
        ey += ef * (dy / r);
      }
      return { ex, ey, mag: Math.sqrt(ex * ex + ey * ey) };
    };

    const render = () => {
      t += 0.03;
      ctx.clearRect(0, 0, w, h);

      // Background grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Trace field lines via numerical Runge-Kutta / Euler integration
      ctx.lineWidth = 1.6;

      charges.forEach((chg) => {
        // Number of lines proportional to charge magnitude
        const lineCount = Math.abs(chg.q) * 8;
        const sign = chg.q > 0 ? 1 : -1;

        for (let i = 0; i < lineCount; i++) {
          const angle0 = (i / lineCount) * Math.PI * 2;
          let curX = chg.x + 16 * Math.cos(angle0);
          let curY = chg.y + 16 * Math.sin(angle0);

          ctx.strokeStyle = chg.q > 0 ? 'rgba(239, 68, 68, 0.45)' : 'rgba(59, 130, 246, 0.45)';
          ctx.beginPath();
          ctx.moveTo(curX, curY);

          let stepCount = 0;
          const ds = 4 * sign;

          while (stepCount < 160) {
            stepCount++;
            const f = getField(curX, curY);
            if (f.mag === 0) break;

            const nextX = curX + ds * (f.ex / f.mag);
            const nextY = curY + ds * (f.ey / f.mag);

            // Termination condition: near another charge or out of bounds
            let hit = false;
            for (const other of charges) {
              const dOther = Math.hypot(nextX - other.x, nextY - other.y);
              if (dOther < 14) {
                hit = true;
                break;
              }
            }

            ctx.lineTo(nextX, nextY);
            curX = nextX;
            curY = nextY;

            if (hit || curX < 0 || curX > w || curY < 0 || curY > h) break;
          }
          ctx.stroke();
        }
      });

      // Draw Source Charges
      charges.forEach((c) => {
        ctx.save();
        ctx.shadowColor = c.col;
        ctx.shadowBlur = 16;
        ctx.fillStyle = c.col;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.q > 0 ? '+' : '−', c.x, c.y);
        ctx.textBaseline = 'alphabetic';

        ctx.font = 'bold 11px monospace';
        ctx.fillStyle = c.col;
        ctx.fillText(`${c.q > 0 ? `+${c.q}` : c.q}Q`, c.x, c.y - 22);
      });

      // Draw hover inspection vector
      if (hoverPos) {
        const hf = getField(hoverPos.x, hoverPos.y);
        if (hf.mag > 0) {
          ctx.save();
          ctx.fillStyle = '#10b981';
          ctx.beginPath();
          ctx.arc(hoverPos.x, hoverPos.y, 4, 0, Math.PI * 2);
          ctx.fill();

          // Tangent Vector
          const tLen = 35;
          const tox = hoverPos.x + tLen * (hf.ex / hf.mag);
          const toy = hoverPos.y + tLen * (hf.ey / hf.mag);

          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(hoverPos.x, hoverPos.y);
          ctx.lineTo(tox, toy);
          ctx.stroke();

          // Arrow head
          ctx.beginPath();
          ctx.arc(tox, toy, 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = 'bold 10px monospace';
          ctx.fillText(`Ē Tangent`, tox + 6, toy + 3);
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [config, hoverPos]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Compass className="w-3.5 h-3.5" /> Interactive Laboratory 06
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Electric Field Lines: Faraday&apos;s Geometric Mapping
          </h3>
          <p className="text-sm text-slate-400">
            Examine continuous lines of force, charge proportionality (<InlineMath math="N \propto Q" />), and hover anywhere to inspect the instantaneous tangent vector <InlineMath math="\vec{E}" />.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'dipole', label: 'Dipole (+q, −q)' },
            { id: 'like-charges', label: 'Like Pair (+q, +q)' },
            { id: 'unequal', label: 'Unequal (+2q, −q)' },
            { id: 'single-pos', label: 'Single Point (+q)' },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setConfig(c.id as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition border ${
                config === c.id
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative">
        <canvas
          ref={canvasRef}
          width={760}
          height={340}
          className="w-full max-w-[760px] h-[340px] rounded-lg bg-slate-950 cursor-crosshair"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const scaleX = 760 / rect.width;
            const scaleY = 340 / rect.height;
            const hx = (e.clientX - rect.left) * scaleX;
            const hy = (e.clientY - rect.top) * scaleY;
            setHoverPos({ x: hx, y: hy });
          }}
          onMouseLeave={() => setHoverPos(null)}
        />
        <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400 px-2">
          <span>Move mouse cursor over the canvas to display tangent <InlineMath math="\vec{E}" /> vector</span>
          <span>Configuration: <strong className="text-amber-400 uppercase">{config.replace('-', ' ')}</strong></span>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Notice the Unequal Charge Pattern (<InlineMath math="+2Q" /> and <InlineMath math="-Q" />):</strong> Exactly twice as many field lines emerge from the <InlineMath math="+2Q" /> charge as terminate on the <InlineMath math="-Q" /> charge. Half of the lines terminating from <InlineMath math="+2Q" /> loop into <InlineMath math="-Q" />, while the remaining half escape into distant outer space!
          </p>
        </div>
      </div>
    </div>
  );
};
