import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Compass, Play, RefreshCw, Layers, Zap, Info } from 'lucide-react';

export const ElectricFieldLab: React.FC = () => {
  const [mode, setMode] = useState<'point-charge' | 'uniform-deflection'>('uniform-deflection');
  // Point charge mode states
  const [sourceQ, setSourceQ] = useState<number>(3); // microC

  // Deflection mode states
  const [particleType, setParticleType] = useState<'electron' | 'proton' | 'alpha'>('electron');
  const [electricFieldStrength, setElectricFieldStrength] = useState<number>(500); // V/m
  const [initVelocity, setInitVelocity] = useState<number>(4); // scaled 10^5 m/s

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleReset = () => {
    setSourceQ(3);
    setElectricFieldStrength(500);
    setInitVelocity(4);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      t += 0.04;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Draw subtle grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      if (mode === 'point-charge') {
        const cx = w / 2;
        const cy = h / 2;

        // Draw Vector Field Arrows grid
        const step = 40;
        for (let gx = step; gx < w; gx += step) {
          for (let gy = step; gy < h; gy += step) {
            const dx = gx - cx;
            const dy = gy - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 30 || dist > 220) continue;

            const angle = Math.atan2(dy, dx);
            // Direction: outward if positive, inward if negative
            const dirAngle = sourceQ > 0 ? angle : angle + Math.PI;

            // Arrow length based on 1/r^2
            const intensity = Math.min(22, Math.max(8, (8000 * Math.abs(sourceQ)) / (dist * dist)));
            const endX = gx + intensity * Math.cos(dirAngle);
            const endY = gy + intensity * Math.sin(dirAngle);

            const alpha = Math.min(0.9, Math.max(0.2, (60 / dist) * Math.abs(sourceQ) * 0.4));
            ctx.strokeStyle = sourceQ > 0 ? `rgba(239, 68, 68, ${alpha})` : `rgba(59, 130, 246, ${alpha})`;
            ctx.fillStyle = ctx.strokeStyle;
            ctx.lineWidth = 1.5;

            ctx.beginPath();
            ctx.moveTo(gx, gy);
            ctx.lineTo(endX, endY);
            ctx.stroke();

            // Tiny arrowhead
            ctx.beginPath();
            ctx.arc(endX, endY, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Central Source Charge
        const col = sourceQ > 0 ? '#ef4444' : '#3b82f6';
        ctx.save();
        ctx.shadowColor = col;
        ctx.shadowBlur = 20;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sourceQ > 0 ? '+' : '−', cx, cy);
        ctx.textBaseline = 'alphabetic';

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(`Q = ${sourceQ > 0 ? `+${sourceQ}` : sourceQ} μC`, cx, cy - 26);
      } else {
        // Uniform Deflection Mode (Parallel Plates)
        const plateStartX = 80;
        const plateEndX = 480;
        const topPlateY = 60;
        const botPlateY = 240;

        // Top Positive Plate
        ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.fillRect(plateStartX, topPlateY - 12, plateEndX - plateStartX, 12);
        ctx.strokeRect(plateStartX, topPlateY - 12, plateEndX - plateStartX, 12);

        // Bottom Negative Plate
        ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
        ctx.strokeStyle = '#3b82f6';
        ctx.fillRect(plateStartX, botPlateY, plateEndX - plateStartX, 12);
        ctx.strokeRect(plateStartX, botPlateY, plateEndX - plateStartX, 12);

        // Signs on plates
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        for (let px = plateStartX + 20; px < plateEndX; px += 45) {
          ctx.fillStyle = '#fca5a5';
          ctx.fillText('+', px, topPlateY - 2);
          ctx.fillStyle = '#93c5fd';
          ctx.fillText('−', px, botPlateY + 10);
        }

        // Downward Electric Field Lines between plates
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
        ctx.fillStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.lineWidth = 1.2;
        for (let fx = plateStartX + 25; fx < plateEndX; fx += 50) {
          ctx.beginPath();
          ctx.moveTo(fx, topPlateY + 6);
          ctx.lineTo(fx, botPlateY - 6);
          ctx.stroke();

          // Arrowhead pointing downward
          ctx.beginPath();
          ctx.moveTo(fx, botPlateY - 6);
          ctx.lineTo(fx - 4, botPlateY - 14);
          ctx.lineTo(fx + 4, botPlateY - 14);
          ctx.closePath();
          ctx.fill();
        }

        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#f59e0b';
        ctx.textAlign = 'left';
        ctx.fillText(`Uniform Field Ē = ${electricFieldStrength} V/m (Downward)`, plateStartX, topPlateY - 20);

        // Parabolic Particle Trajectory Simulation
        // Scaling constants:
        // Electron: q = -1, m = 1 (very light, deflected upward strongly)
        // Proton: q = +1, m = 1836 (deflected downward slightly)
        // Alpha: q = +2, m = 7344 (deflected downward very slightly)
        let qSign = -1;
        let relativeAcc = 0;
        let pColor = '#38bdf8';
        let pLabel = 'e⁻';

        if (particleType === 'electron') {
          qSign = -1; // upward toward positive plate
          relativeAcc = -(electricFieldStrength / 400) * 0.0016;
          pColor = '#38bdf8';
          pLabel = 'e⁻';
        } else if (particleType === 'proton') {
          qSign = 1; // downward toward negative plate
          relativeAcc = (electricFieldStrength / 400) * 0.00018;
          pColor = '#f87171';
          pLabel = 'p⁺';
        } else {
          qSign = 2;
          relativeAcc = (electricFieldStrength / 400) * 0.00009;
          pColor = '#a855f7';
          pLabel = 'α²⁺';
        }

        const startX = 30;
        const startY = (topPlateY + botPlateY) / 2;
        const vx = initVelocity * 1.5;

        // Trace trajectory curve
        ctx.strokeStyle = pColor;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(startX, startY);

        let curX = startX;
        let curY = startY;
        const points: { x: number; y: number }[] = [{ x: startX, y: startY }];

        for (let timeStep = 0; timeStep < 200; timeStep++) {
          curX = startX + vx * timeStep;
          if (curX > plateStartX && curX < plateEndX) {
            const plateT = (curX - plateStartX) / vx;
            curY = startY + 0.5 * relativeAcc * plateT * plateT * 350;
          } else if (curX >= plateEndX) {
            const totalPlateT = (plateEndX - plateStartX) / vx;
            const endPlateY = startY + 0.5 * relativeAcc * totalPlateT * totalPlateT * 350;
            const vyEnd = relativeAcc * totalPlateT * 350;
            const postT = (curX - plateEndX) / vx;
            curY = endPlateY + vyEnd * postT;
          }
          if (curX > w || curY < 20 || curY > h - 20) break;
          points.push({ x: curX, y: curY });
          ctx.lineTo(curX, curY);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated moving particle along trajectory
        const animIdx = Math.floor((t * 25) % points.length);
        const movingP = points[animIdx] || points[0];

        ctx.save();
        ctx.shadowColor = pColor;
        ctx.shadowBlur = 12;
        ctx.fillStyle = pColor;
        ctx.beginPath();
        ctx.arc(movingP.x, movingP.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pLabel, movingP.x, movingP.y);
        ctx.textBaseline = 'alphabetic';
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [mode, sourceQ, particleType, electricFieldStrength, initVelocity]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Compass className="w-3.5 h-3.5" /> Interactive Laboratory 05
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Electric Field Mapping & Charged Particle Kinematics
          </h3>
          <p className="text-sm text-slate-400">
            Switch between point-charge vector fields and uniform deflection plates to contrast <InlineMath math="q/m" /> trajectories.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('uniform-deflection')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition border ${
              mode === 'uniform-deflection'
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Uniform Field Deflection
          </button>
          <button
            onClick={() => setMode('point-charge')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition border ${
              mode === 'point-charge'
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Point Charge Field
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
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {mode === 'uniform-deflection' ? (
            <>
              {/* Particle Selector */}
              <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                  Injected Particle Specie
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'electron', label: 'Electron (e⁻)', color: 'text-sky-400' },
                    { id: 'proton', label: 'Proton (p⁺)', color: 'text-red-400' },
                    { id: 'alpha', label: 'Alpha (α²⁺)', color: 'text-purple-400' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setParticleType(p.id as any)}
                      className={`px-2 py-2 text-xs font-semibold rounded-lg border transition ${
                        particleType === p.id
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                          : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      <div className={p.color}>{p.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Field Strength */}
              <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">Field Strength <InlineMath math="E" /></span>
                  <span className="font-mono text-amber-400 font-bold">{electricFieldStrength} V/m</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1000"
                  step="50"
                  value={electricFieldStrength}
                  onChange={(e) => setElectricFieldStrength(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Initial Velocity */}
              <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">Initial Horizontal Velocity <InlineMath math="v_x" /></span>
                  <span className="font-mono text-emerald-400 font-bold">{initVelocity} × 10⁵ m/s</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="8"
                  step="0.5"
                  value={initVelocity}
                  onChange={(e) => setInitVelocity(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </>
          ) : (
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-slate-300">Source Charge <InlineMath math="Q" /></span>
                <span className="font-mono text-amber-400 font-bold">{sourceQ > 0 ? `+${sourceQ}` : sourceQ} μC</span>
              </div>
              <input
                type="range"
                min="-6"
                max="6"
                step="1"
                value={sourceQ}
                onChange={(e) => setSourceQ(Number(e.target.value) || 1)}
                className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Specific Charge (<InlineMath math="q/m" />) Scaling:</strong> The transverse deflection <InlineMath math="y = \frac{1}{2}\left(\frac{q}{m}\right)\frac{E L^2}{v_x^2}" /> is directly proportional to the specific charge <InlineMath math="q/m" />. Because an electron&apos;s <InlineMath math="e/m_e \approx 1.76 \times 10^{11}\ \text{C/kg}" /> is nearly 1836 times larger than a proton&apos;s, electrons undergo dramatic parabolic deflection while heavy protons and alpha particles barely curve under the same field!
          </p>
        </div>
      </div>
    </div>
  );
};
