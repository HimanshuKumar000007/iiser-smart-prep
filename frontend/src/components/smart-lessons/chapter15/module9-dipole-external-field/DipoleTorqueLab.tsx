import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { RotateCw, RefreshCw, Compass, Gauge, Zap, Info } from 'lucide-react';

export const DipoleTorqueLab: React.FC = () => {
  const [dipoleAngleDeg, setDipoleAngleDeg] = useState<number>(30); // deg
  const [dipoleMoment, setDipoleMoment] = useState<number>(2.0); // p (arb units)
  const [electricField, setElectricField] = useState<number>(500); // V/m
  const [fieldMode, setFieldMode] = useState<'uniform' | 'non-uniform'>('uniform');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const angleRad = (dipoleAngleDeg * Math.PI) / 180;
  // Torque magnitude
  const torque = dipoleMoment * (electricField / 100) * Math.sin(angleRad);
  // Potential energy: -p*E*cos(theta)
  const potentialEnergy = -dipoleMoment * (electricField / 100) * Math.cos(angleRad);

  const handleReset = () => {
    setDipoleAngleDeg(30);
    setDipoleMoment(2.0);
    setElectricField(500);
    setFieldMode('uniform');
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

      // Draw subtle grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Draw Background Electric Field Lines
      if (fieldMode === 'uniform') {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.fillStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.lineWidth = 1.5;

        for (let y = 40; y < h; y += 45) {
          ctx.beginPath();
          ctx.moveTo(30, y);
          ctx.lineTo(w - 50, y);
          ctx.stroke();

          // Arrowhead
          ctx.beginPath();
          ctx.moveTo(w - 50, y);
          ctx.lineTo(w - 58, y - 4);
          ctx.lineTo(w - 58, y + 4);
          ctx.closePath();
          ctx.fill();
        }

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = '#f59e0b';
        ctx.textAlign = 'left';
        ctx.fillText(`Uniform Field Ē = ${electricField} V/m →`, 30, 24);
      } else {
        // Non-Uniform Field (lines converging toward right)
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.fillStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.lineWidth = 1.5;

        for (let i = -3; i <= 3; i++) {
          const yStart = cy + i * 40;
          const yEnd = cy + i * 16;
          ctx.beginPath();
          ctx.moveTo(30, yStart);
          ctx.lineTo(w - 50, yEnd);
          ctx.stroke();

          // Arrowhead
          ctx.beginPath();
          ctx.moveTo(w - 50, yEnd);
          ctx.lineTo(w - 58, yEnd - 4);
          ctx.lineTo(w - 58, yEnd + 4);
          ctx.closePath();
          ctx.fill();
        }

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = '#f59e0b';
        ctx.textAlign = 'left';
        ctx.fillText(`Non-Uniform Field (∂E/∂x > 0, Field Gradient Active)`, 30, 24);
      }

      // Dipole rod geometry
      const armLen = 65;
      const qPosX = cx + armLen * Math.cos(angleRad);
      const qPosY = cy + armLen * Math.sin(angleRad);
      const qNegX = cx - armLen * Math.cos(angleRad);
      const qNegY = cy - armLen * Math.sin(angleRad);

      // Draw Center Pivot
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // Draw Connecting Rod
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(qNegX, qNegY);
      ctx.lineTo(qPosX, qPosY);
      ctx.stroke();

      // Dipole vector p arrow along the rod (from -q to +q)
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 20 * Math.cos(angleRad), cy - 20 * Math.sin(angleRad));
      ctx.lineTo(cx + 20 * Math.cos(angleRad), cy + 20 * Math.sin(angleRad));
      ctx.stroke();

      // Arrow head for p
      ctx.beginPath();
      const pTipX = cx + 20 * Math.cos(angleRad);
      const pTipY = cy + 20 * Math.sin(angleRad);
      ctx.arc(pTipX, pTipY, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = 'bold 11px monospace';
      ctx.fillText('p̄', cx - 14 * Math.sin(angleRad), cy + 14 * Math.cos(angleRad));

      // Draw Charges: Negative (-q) at (qNegX, qNegY)
      ctx.save();
      ctx.shadowColor = '#3b82f6';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(qNegX, qNegY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('−', qNegX, qNegY);

      // Draw Positive (+q) at (qPosX, qPosY)
      ctx.save();
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(qPosX, qPosY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('+', qPosX, qPosY);
      ctx.textBaseline = 'alphabetic';

      // Force Vector on +q: points right (along E)
      const fLen = 42;
      ctx.strokeStyle = '#ef4444';
      ctx.fillStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(qPosX, qPosY);
      ctx.lineTo(qPosX + fLen, qPosY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(qPosX + fLen, qPosY);
      ctx.lineTo(qPosX + fLen - 6, qPosY - 4);
      ctx.lineTo(qPosX + fLen - 6, qPosY + 4);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px monospace';
      ctx.fillText('F₊ = +qĒ', qPosX + fLen + 6, qPosY + 4);

      // Force Vector on -q: points left (opposite to E)
      ctx.strokeStyle = '#3b82f6';
      ctx.fillStyle = '#3b82f6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(qNegX, qNegY);
      ctx.lineTo(qNegX - fLen, qNegY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(qNegX - fLen, qNegY);
      ctx.lineTo(qNegX - fLen + 6, qNegY - 4);
      ctx.lineTo(qNegX - fLen + 6, qNegY + 4);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px monospace';
      ctx.fillText('F₋ = −qĒ', qNegX - fLen - 56, qNegY + 4);

      // Angle indicator from horizontal axis
      ctx.save();
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy); ctx.lineTo(cx + 80, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 32, 0, angleRad, angleRad < 0);
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(`θ = ${dipoleAngleDeg}°`, cx + 38 * Math.cos(angleRad / 2), cy + 38 * Math.sin(angleRad / 2) + 4);
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [dipoleAngleDeg, dipoleMoment, electricField, fieldMode, angleRad]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <RotateCw className="w-3.5 h-3.5" /> Interactive Laboratory 09
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Dipole Torque, Potential Energy & Equilibrium States
          </h3>
          <p className="text-sm text-slate-400">
            Rotate the dipole across <InlineMath math="\theta \in [0^\circ, 360^\circ]" /> to observe restoring torque <InlineMath math="\vec{\tau} = \vec{p} \times \vec{E}" /> and trace stable vs unstable energy minima.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFieldMode(fieldMode === 'uniform' ? 'non-uniform' : 'uniform')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition border ${
              fieldMode === 'non-uniform'
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {fieldMode === 'uniform' ? 'Switch to Non-Uniform Field' : 'Switch to Uniform Field'}
          </button>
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

          {/* Live Dynamic Readings */}
          <div className="w-full mt-3 p-3 bg-slate-900/90 rounded-lg border border-slate-800 grid grid-cols-3 text-center text-xs gap-2">
            <div className="border-r border-slate-800 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase">Net Force <InlineMath math="\vec{F}_{\text{net}}" /></span>
              <strong className="font-mono text-emerald-400 text-sm">
                {fieldMode === 'uniform' ? '0.00 N (Zero)' : '≠ 0 (Translates Right)'}
              </strong>
            </div>
            <div className="border-r border-slate-800 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase">Torque <InlineMath math="|\vec{\tau}| = pE\sin\theta" /></span>
              <strong className="font-mono text-amber-400 text-sm">
                {Math.abs(torque).toFixed(2)} N·m
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Energy <InlineMath math="U = -pE\cos\theta" /></span>
              <strong className={`font-mono text-sm ${potentialEnergy < 0 ? 'text-cyan-400 font-bold' : 'text-rose-400 font-bold'}`}>
                {potentialEnergy.toFixed(2)} J
              </strong>
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Angle Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Dipole Angle <InlineMath math="\theta" /></span>
              <span className="font-mono font-bold text-amber-400">{dipoleAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={dipoleAngleDeg}
              onChange={(e) => setDipoleAngleDeg(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-3"
            />

            <div className="grid grid-cols-3 gap-1 text-[11px]">
              <button
                onClick={() => setDipoleAngleDeg(0)}
                className={`py-1 rounded border transition ${dipoleAngleDeg === 0 ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
              >
                0° (Stable)
              </button>
              <button
                onClick={() => setDipoleAngleDeg(90)}
                className={`py-1 rounded border transition ${dipoleAngleDeg === 90 ? 'bg-amber-500/20 text-amber-300 border-amber-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
              >
                90° (Max τ)
              </button>
              <button
                onClick={() => setDipoleAngleDeg(180)}
                className={`py-1 rounded border transition ${dipoleAngleDeg === 180 ? 'bg-rose-500/20 text-rose-300 border-rose-500' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
              >
                180° (Unstable)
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

          {/* Dipole Moment Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Dipole Moment <InlineMath math="p" /></span>
              <span className="font-mono font-bold text-emerald-400">{dipoleMoment.toFixed(1)} units</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.5"
              value={dipoleMoment}
              onChange={(e) => setDipoleMoment(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Uniform vs Non-Uniform Fundamental Distinction:</strong> In a uniform field, <InlineMath math="\vec{F}_{\text{net}} = \vec{0}" /> and the dipole undergoes pure angular rotation without translation. In a non-uniform field, because <InlineMath math="|\vec{E}_+| \neq |\vec{E}_-|" />, the dipole experiences <strong className="text-white">both a net torque and a net translational force</strong>, pulling it toward regions of stronger field strength!
          </p>
        </div>
      </div>
    </div>
  );
};
