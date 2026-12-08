import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Compass, RefreshCw, Layers, Sparkles, Activity, Info } from 'lucide-react';

export const GaussApplicationsLab: React.FC = () => {
  const [appType, setAppType] = useState<'wire' | 'sheet' | 'shell' | 'solid-sphere'>('shell');
  const [radialR, setRadialR] = useState<number>(75); // px
  const [boundaryRadius, setBoundaryRadius] = useState<number>(60); // shell/sphere R in px

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleReset = () => {
    setRadialR(75);
    setBoundaryRadius(60);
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
      const cx = 150;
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

      // Draw diagram on left, graph on right
      const R = boundaryRadius;
      const r = radialR;

      if (appType === 'shell' || appType === 'solid-sphere') {
        const isShell = appType === 'shell';

        // Draw physical sphere/shell
        ctx.save();
        if (isShell) {
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 4;
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.stroke();

          // Charge markers on shell boundary
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.fillText('+', cx + (R - 2) * Math.cos(ang), cy + (R - 2) * Math.sin(ang) + 3);
          }
        } else {
          // Solid Sphere (shaded volume)
          const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, R);
          grad.addColorStop(0, 'rgba(245, 158, 11, 0.4)');
          grad.addColorStop(1, 'rgba(245, 158, 11, 0.15)');
          ctx.fillStyle = grad;
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('Uniform ρ', cx, cy - 8);
          ctx.fillText('Volume', cx, cy + 8);
        }
        ctx.restore();

        // Draw Gaussian Surface of radius r (dashed emerald line)
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Observation point on Gaussian surface
        const ptX = cx + r;
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.arc(ptX, cy, 5, 0, Math.PI * 2); ctx.fill();

        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#34d399';
        ctx.textAlign = 'center';
        ctx.fillText(`P (r = ${r}px)`, ptX, cy + 18);

        // Electric field arrow at P
        let eMag = 0;
        if (isShell) {
          eMag = r < R ? 0 : (2000 / (r * r)) * 14;
        } else {
          eMag = r < R ? ((r / R) * 22) : (2000 / (r * r)) * 14;
        }

        if (eMag > 0.5) {
          ctx.save();
          ctx.strokeStyle = '#10b981';
          ctx.fillStyle = '#10b981';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(ptX, cy);
          ctx.lineTo(ptX + eMag, cy);
          ctx.stroke();

          // Arrow head
          ctx.beginPath();
          ctx.moveTo(ptX + eMag, cy);
          ctx.lineTo(ptX + eMag - 6, cy - 3.5);
          ctx.lineTo(ptX + eMag - 6, cy + 3.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          ctx.font = 'bold 10px monospace';
          ctx.fillText('Ē(r)', ptX + eMag + 6, cy - 4);
        } else if (isShell && r < R) {
          ctx.fillStyle = '#f87171';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText('E = 0 (Shielded)', cx, cy + 4);
        }

        // Draw Live E(r) Curve Plot on the Right
        const gx = 320;
        const gy = h - 50;
        const gw = 220;
        const gh = 180;

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); // r-axis
        ctx.moveTo(gx, gy); ctx.lineTo(gx, gy - gh); // E-axis
        ctx.stroke();

        ctx.font = '10px monospace';
        ctx.fillStyle = '#94a3b8';
        ctx.textAlign = 'right';
        ctx.fillText('E', gx - 8, gy - gh + 10);
        ctx.textAlign = 'center';
        ctx.fillText('r', gx + gw + 10, gy + 4);
        ctx.fillText('R', gx + (R / 150) * gw, gy + 16);

        // Dashed line at r = R
        const rPosOnGraph = gx + (R / 150) * gw;
        ctx.save();
        ctx.strokeStyle = '#64748b';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(rPosOnGraph, gy); ctx.lineTo(rPosOnGraph, gy - gh);
        ctx.stroke();
        ctx.restore();

        // Draw function curve
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();

        if (isShell) {
          // r < R: E = 0
          ctx.moveTo(gx, gy);
          ctx.lineTo(rPosOnGraph, gy);
          // discontinuity jump at R
          const peakY = gy - 130;
          ctx.moveTo(rPosOnGraph, peakY);
          // r >= R: E ~ 1/r^2
          for (let px = R; px <= 150; px++) {
            const curGraphX = gx + (px / 150) * gw;
            const curveY = gy - (130 * (R * R)) / (px * px);
            ctx.lineTo(curGraphX, curveY);
          }
        } else {
          // Solid sphere: linear from 0 to R
          ctx.moveTo(gx, gy);
          const peakY = gy - 130;
          ctx.lineTo(rPosOnGraph, peakY);
          // r >= R: 1/r^2 decay
          for (let px = R; px <= 150; px++) {
            const curGraphX = gx + (px / 150) * gw;
            const curveY = gy - (130 * (R * R)) / (px * px);
            ctx.lineTo(curGraphX, curveY);
          }
        }
        ctx.stroke();

        // Live marker dot on curve
        const curRPos = gx + (r / 150) * gw;
        let curEPlotY = gy;
        if (isShell) {
          curEPlotY = r < R ? gy : gy - (130 * (R * R)) / (r * r);
        } else {
          curEPlotY = r < R ? gy - 130 * (r / R) : gy - (130 * (R * R)) / (r * r);
        }

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(curRPos, curEPlotY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 10px sans-serif';
        ctx.fillStyle = '#34d399';
        ctx.textAlign = 'left';
        ctx.fillText(`Current: r = ${r}px (${r < R ? 'Inside' : r === R ? 'Surface' : 'Outside'})`, gx + 10, gy - gh + 20);
      } else if (appType === 'wire') {
        // Infinite Wire
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(cx - 3, 20, 6, h - 40);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Line Charge (+λ)', cx, 30);

        // Coaxial Gaussian cylinder preview
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(cx - r, 60, 2 * r, 160);
        ctx.setLineDash([]);

        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#34d399';
        ctx.fillText(`Cylindrical Gaussian Surface (r = ${r}px)`, cx, 245);

        // Field vectors
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx + r, cy); ctx.lineTo(cx + r + 35, cy);
        ctx.stroke();
      } else {
        // Infinite Sheet
        ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.fillRect(cx - 6, 30, 12, h - 60);
        ctx.strokeRect(cx - 6, 30, 12, h - 60);

        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Infinite Plane Sheet (+σ)', cx, 22);

        // Pillbox
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(cx - r, cy - 35, 2 * r, 70);
        ctx.setLineDash([]);

        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#34d399';
        ctx.fillText(`Gaussian Pillbox (E = σ/2ε₀ is constant!)`, cx, cy + 65);
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [appType, radialR, boundaryRadius]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Compass className="w-3.5 h-3.5" /> Interactive Laboratory 12
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Applications of Gauss&apos;s Law & Radial <InlineMath math="E(r)" /> Profiles
          </h3>
          <p className="text-sm text-slate-400">
            Compare cylindrical, planar, shell, and solid sphere symmetries. Slide <InlineMath math="r" /> to trace internal vs external fields and spot discontinuous boundary jumps.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'shell', label: 'Spherical Shell' },
            { id: 'solid-sphere', label: 'Solid Sphere' },
            { id: 'wire', label: 'Infinite Wire' },
            { id: 'sheet', label: 'Infinite Sheet' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setAppType(item.id as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition border ${
                appType === item.id
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {item.label}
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
          {/* Radial Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Radial Distance <InlineMath math="r" /></span>
              <span className="font-mono font-bold text-amber-400">{radialR} px</span>
            </div>
            <input
              type="range"
              min="15"
              max="140"
              step="2"
              value={radialR}
              onChange={(e) => setRadialR(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-2"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Internal (<InlineMath math="r < R" />)</span>
              <span className="text-emerald-400 font-bold">Surface (<InlineMath math="r = R = 60" />)</span>
              <span>External (<InlineMath math="r > R" />)</span>
            </div>
          </div>

          {/* Theoretical Summary Box */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60 text-xs space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] border-b border-slate-700/60 pb-1.5">
              Current Governing Equation
            </h4>
            {appType === 'shell' && (
              <div className="space-y-1 text-slate-300">
                <div>Inside (<InlineMath math="r < R" />): <strong className="text-emerald-400">E = 0</strong></div>
                <div>Outside (<InlineMath math="r \ge R" />): <strong className="text-amber-400 font-mono"><InlineMath math="E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}" /></strong></div>
              </div>
            )}
            {appType === 'solid-sphere' && (
              <div className="space-y-1 text-slate-300">
                <div>Inside (<InlineMath math="r \le R" />): <strong className="text-emerald-400 font-mono"><InlineMath math="E = \frac{\rho r}{3\varepsilon_0} \propto r" /></strong></div>
                <div>Outside (<InlineMath math="r > R" />): <strong className="text-amber-400 font-mono"><InlineMath math="E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2} \propto \frac{1}{r^2}" /></strong></div>
              </div>
            )}
            {appType === 'wire' && (
              <div className="space-y-1 text-slate-300">
                <div>At distance <InlineMath math="r" />: <strong className="text-amber-400 font-mono"><InlineMath math="E = \frac{\lambda}{2\pi\varepsilon_0 r} \propto \frac{1}{r}" /></strong></div>
              </div>
            )}
            {appType === 'sheet' && (
              <div className="space-y-1 text-slate-300">
                <div>At any distance <InlineMath math="x" />: <strong className="text-amber-400 font-mono"><InlineMath math="E = \frac{\sigma}{2\varepsilon_0} = \text{const}" /></strong></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Shell vs Solid Sphere Contrast:</strong> In a hollow shell, all charge resides on the perimeter, creating absolute zero field throughout the interior (<InlineMath math="E_{\text{in}} = 0" />). In a solid uniformly charged sphere, enclosed charge scales cubically with radius (<InlineMath math="Q_{\text{enc}} \propto r^3" />), causing the field to rise <strong className="text-white">linearly</strong> from zero at the center to a maximum at the surface (<InlineMath math="E \propto r" />) before transitioning into inverse-square decay (<InlineMath math="E \propto 1/r^2" />)!
          </p>
        </div>
      </div>
    </div>
  );
};
