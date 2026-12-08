import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Layers, RefreshCw, Compass, RotateCw, Info } from 'lucide-react';

export const ElectricFluxLab: React.FC = () => {
  const [electricField, setElectricField] = useState<number>(400); // V/m
  const [area, setArea] = useState<number>(2.0); // m^2
  const [angleDeg, setAngleDeg] = useState<number>(45); // degrees between E and n

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const angleRad = (angleDeg * Math.PI) / 180;
  const flux = electricField * area * Math.cos(angleRad);
  const effectiveArea = area * Math.cos(angleRad);

  const handleReset = () => {
    setElectricField(400);
    setArea(2.0);
    setAngleDeg(45);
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
      const cx = w / 2 - 30;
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

      // Draw Uniform Electric Field Lines (Horizontal Gold Arrows pointing right)
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
      ctx.fillStyle = 'rgba(245, 158, 11, 0.6)';
      ctx.lineWidth = 1.5;

      const numLines = 7;
      for (let i = 0; i < numLines; i++) {
        const fy = cy - 100 + i * 33;
        ctx.beginPath();
        ctx.moveTo(40, fy);
        ctx.lineTo(w - 70, fy);
        ctx.stroke();

        // Arrow head
        ctx.beginPath();
        ctx.moveTo(w - 70, fy);
        ctx.lineTo(w - 78, fy - 4);
        ctx.lineTo(w - 78, fy + 4);
        ctx.closePath();
        ctx.fill();
      }

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = '#f59e0b';
      ctx.textAlign = 'left';
      ctx.fillText(`Ē Field (${electricField} V/m) →`, 40, cy - 115);

      // Rotating Surface Tile
      // Tile length in 2D projection
      const tileHalfLen = 40 + area * 18;

      // Surface orientation: tilt angle relative to vertical is angleDeg
      // Normal vector is at angle angleDeg relative to horizontal E
      const normRad = angleRad;
      // The surface plane itself is perpendicular to its normal: angle normRad + PI/2
      const surfAngle = normRad + Math.PI / 2;

      const p1x = cx - tileHalfLen * Math.cos(surfAngle);
      const p1y = cy - tileHalfLen * Math.sin(surfAngle);
      const p2x = cx + tileHalfLen * Math.cos(surfAngle);
      const p2y = cy + tileHalfLen * Math.sin(surfAngle);

      // Draw Surface plane (thick cyan line with perspective thickness)
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 6;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.lineTo(p2x, p2y);
      ctx.stroke();
      ctx.restore();

      // Normal Area Vector n (from center of tile)
      const normLen = 80;
      const nx = cx + normLen * Math.cos(normRad);
      const ny = cy + normLen * Math.sin(normRad);

      ctx.save();
      ctx.strokeStyle = '#34d399';
      ctx.fillStyle = '#34d399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      // Arrow head for n
      const nHeadSize = 8;
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(
        nx - nHeadSize * Math.cos(normRad - Math.PI / 6),
        ny - nHeadSize * Math.sin(normRad - Math.PI / 6)
      );
      ctx.lineTo(
        nx - nHeadSize * Math.cos(normRad + Math.PI / 6),
        ny - nHeadSize * Math.sin(normRad + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 12px monospace';
      ctx.fillText('n̂ (Area Vector Ā)', nx + 8, ny + 4);
      ctx.restore();

      // Horizontal reference axis for angle
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 90, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angle arc between horizontal (E direction) and n
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 38, 0, normRad, normRad < 0);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px sans-serif';
      const textArcAngle = normRad / 2;
      ctx.fillText(`θ = ${angleDeg}°`, cx + 46 * Math.cos(textArcAngle), cy + 46 * Math.sin(textArcAngle) + 4);
      ctx.restore();

      // Effective Perpendicular Area Projection (dashed red vertical shadow)
      if (Math.abs(Math.cos(normRad)) > 0.05) {
        ctx.save();
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
        ctx.lineWidth = 3;
        ctx.setLineDash([3, 3]);
        const projHalf = Math.abs(tileHalfLen * Math.cos(normRad));
        ctx.beginPath();
        ctx.moveTo(cx + 110, cy - projHalf);
        ctx.lineTo(cx + 110, cy + projHalf);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ef4444';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`A⊥ = A·cosθ`, cx + 118, cy + 4);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [electricField, area, angleDeg, angleRad]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Layers className="w-3.5 h-3.5" /> Interactive Laboratory 07
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Electric Flux Vector Surface Integral Explorer
          </h3>
          <p className="text-sm text-slate-400">
            Rotate the surface normal vector <InlineMath math="\hat{n}" /> relative to the electric field <InlineMath math="\vec{E}" /> to inspect dot-product projection and flux polarity.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Orientation
        </button>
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

          {/* Live Dynamic Flux Display */}
          <div className="w-full mt-3 p-3 bg-slate-900/90 rounded-lg border border-slate-800 flex flex-wrap items-center justify-between text-xs gap-3">
            <div>
              <span className="text-slate-400">Effective Area <InlineMath math="A_\perp = A\cos\theta" />: </span>
              <strong className="font-mono text-cyan-400">{effectiveArea.toFixed(2)} m²</strong>
            </div>
            <div>
              <span className="text-slate-400">Total Flux <InlineMath math="\Phi_E = \vec{E}\cdot\vec{A}" />: </span>
              <span className={`font-mono font-bold text-sm ${flux > 0 ? 'text-emerald-400' : flux < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                {flux.toFixed(1)} N·m²/C (V·m)
              </span>
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Angle Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Angle <InlineMath math="\theta" /> (<InlineMath math="\vec{E}" /> to <InlineMath math="\hat{n}" />)</span>
              <span className="font-mono font-bold text-amber-400">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-3"
            />

            <div className="grid grid-cols-3 gap-1 text-[11px]">
              <button
                onClick={() => setAngleDeg(0)}
                className={`py-1 rounded border transition ${angleDeg === 0 ? 'bg-amber-500/20 text-amber-300 border-amber-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
              >
                0° (Max +)
              </button>
              <button
                onClick={() => setAngleDeg(90)}
                className={`py-1 rounded border transition ${angleDeg === 90 ? 'bg-amber-500/20 text-amber-300 border-amber-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
              >
                90° (Zero)
              </button>
              <button
                onClick={() => setAngleDeg(180)}
                className={`py-1 rounded border transition ${angleDeg === 180 ? 'bg-amber-500/20 text-amber-300 border-amber-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
              >
                180° (Max −)
              </button>
            </div>
          </div>

          {/* Electric Field Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Field Strength <InlineMath math="E" /></span>
              <span className="font-mono font-bold text-sky-400">{electricField} V/m</span>
            </div>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={electricField}
              onChange={(e) => setElectricField(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
            />
          </div>

          {/* Area Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Surface Area <InlineMath math="A" /></span>
              <span className="font-mono font-bold text-emerald-400">{area.toFixed(1)} m²</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.5"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Geometric Essence of Dot Product:</strong> Flux does not simply measure the field passing near a surface; it measures the number of field lines piercing <strong className="text-white">perpendicularly</strong> through it. At <InlineMath math="\theta = 90^\circ" />, field lines glide parallel to the surface without crossing it, yielding identically zero electric flux (<InlineMath math="\Phi_E = 0" />).
          </p>
        </div>
      </div>
    </div>
  );
};
