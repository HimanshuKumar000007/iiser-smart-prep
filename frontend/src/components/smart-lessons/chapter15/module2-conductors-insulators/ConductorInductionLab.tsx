import React, { useState, useEffect, useRef } from 'react';
import { Shield, Zap, RefreshCw, Cpu, Activity, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const ConductorInductionLab: React.FC = () => {
  const [materialType, setMaterialType] = useState<'conductor' | 'insulator'>('conductor');
  const [rodCharge, setRodCharge] = useState<'positive' | 'negative' | 'neutral'>('positive');
  const [rodDistance, setRodDistance] = useState<number>(120); // px from object
  const [isGrounded, setIsGrounded] = useState<boolean>(false);
  const [netCharge, setNetCharge] = useState<number>(0);
  const [showShielding, setShowShielding] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Reset charges
  const handleReset = () => {
    setNetCharge(0);
    setIsGrounded(false);
    setRodCharge('positive');
    setRodDistance(140);
    setShowShielding(false);
  };

  // If grounded while rod is near, charge transfers
  useEffect(() => {
    if (isGrounded && materialType === 'conductor') {
      if (rodCharge === 'positive') {
        // electrons flow from ground to conductor -> conductor gains net negative
        setNetCharge(-4);
      } else if (rodCharge === 'negative') {
        // electrons flow from conductor to ground -> conductor gains net positive
        setNetCharge(4);
      } else {
        setNetCharge(0);
      }
    }
  }, [isGrounded, rodCharge, materialType]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.04;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2 + 30;
      const cy = canvas.height / 2;
      const objWidth = 140;
      const objHeight = 110;

      // Draw background grid lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 25) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 25) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw Inducing Rod on the Left
      const rodX = cx - objWidth / 2 - rodDistance;
      const rodY = cy - 60;
      const rodW = 32;
      const rodH = 120;

      if (rodCharge !== 'neutral') {
        ctx.save();
        ctx.fillStyle = rodCharge === 'positive' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(59, 130, 246, 0.25)';
        ctx.strokeStyle = rodCharge === 'positive' ? '#ef4444' : '#3b82f6';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(rodX, rodY, rodW, rodH, 8);
        ctx.fill();
        ctx.stroke();

        // Rod charge signs
        ctx.fillStyle = rodCharge === 'positive' ? '#fca5a5' : '#93c5fd';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        for (let i = 0; i < 5; i++) {
          const sy = rodY + 20 + i * 20;
          ctx.fillText(rodCharge === 'positive' ? '+' : '−', rodX + rodW / 2, sy);
        }

        ctx.font = '11px sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(rodCharge === 'positive' ? 'Charged (+Q)' : 'Charged (−Q)', rodX + rodW / 2, rodY - 10);
        ctx.restore();
      }

      // Draw Grounding Wire if active
      if (isGrounded) {
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx + objWidth / 2, cy);
        ctx.lineTo(cx + objWidth / 2 + 50, cy);
        ctx.lineTo(cx + objWidth / 2 + 50, cy + 70);
        ctx.stroke();

        // Grounding symbol (3 parallel lines decreasing in width)
        const gx = cx + objWidth / 2 + 50;
        const gy = cy + 70;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(gx - 18, gy); ctx.lineTo(gx + 18, gy);
        ctx.moveTo(gx - 12, gy + 5); ctx.lineTo(gx + 12, gy + 5);
        ctx.moveTo(gx - 6, gy + 10); ctx.lineTo(gx + 6, gy + 10);
        ctx.stroke();

        ctx.fillStyle = '#10b981';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EARTH GROUND', gx, gy + 24);
        ctx.restore();
      }

      // Draw the Body (Conductor or Insulator)
      ctx.save();
      if (showShielding) {
        // Hollow conductor (Faraday Cage)
        ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(cx - objWidth / 2, cy - objHeight / 2, objWidth, objHeight, 20);
        ctx.fill();
        ctx.stroke();

        // Inner cavity
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('E = 0', cx, cy - 4);
        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('Shielded Cavity', cx, cy + 12);
      } else {
        // Solid body
        const isCond = materialType === 'conductor';
        ctx.fillStyle = isCond ? 'rgba(56, 189, 248, 0.12)' : 'rgba(168, 85, 247, 0.12)';
        ctx.strokeStyle = isCond ? '#38bdf8' : '#a855f7';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(cx - objWidth / 2, cy - objHeight / 2, objWidth, objHeight, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isCond ? '#38bdf8' : '#c084fc';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isCond ? 'METALLIC CONDUCTOR' : 'DIELECTRIC INSULATOR', cx, cy - objHeight / 2 - 10);
      }

      // Microscopic charges inside the body
      const isConductor = materialType === 'conductor';
      const inducedEffect = rodCharge === 'neutral' ? 0 : (rodCharge === 'positive' ? -1 : 1);
      const intensity = Math.max(0, (200 - rodDistance) / 200);

      if (isConductor && !showShielding) {
        // Conductor: free electrons migrate to surface!
        // Fixed positive lattice ions
        for (let row = -1; row <= 1; row++) {
          for (let col = -2; col <= 2; col++) {
            const ix = cx + col * 24;
            const iy = cy + row * 26;
            ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
            ctx.beginPath();
            ctx.arc(ix, iy, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#94a3b8';
            ctx.font = '9px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('+', ix, iy + 3);
          }
        }

        // Induced surface charge distribution
        if (inducedEffect !== 0) {
          // Left boundary charge (opposite to rod)
          const leftChargeSign = inducedEffect < 0 ? '−' : '+';
          const leftColor = inducedEffect < 0 ? '#3b82f6' : '#ef4444';
          ctx.fillStyle = leftColor;
          ctx.font = 'bold 14px sans-serif';
          ctx.textAlign = 'center';
          const count = Math.round(intensity * 5);
          for (let i = 0; i < count; i++) {
            const cyPos = cy - 35 + i * 18;
            ctx.fillText(leftChargeSign, cx - objWidth / 2 + 10, cyPos);
          }

          // Right boundary charge (like rod, unless grounded)
          if (!isGrounded && netCharge === 0) {
            const rightChargeSign = inducedEffect < 0 ? '+' : '−';
            const rightColor = inducedEffect < 0 ? '#ef4444' : '#3b82f6';
            ctx.fillStyle = rightColor;
            for (let i = 0; i < count; i++) {
              const cyPos = cy - 35 + i * 18;
              ctx.fillText(rightChargeSign, cx + objWidth / 2 - 10, cyPos);
            }
          }
        }

        // Display net charge ions if charged via induction
        if (netCharge !== 0) {
          const chgSign = netCharge < 0 ? '−' : '+';
          const chgColor = netCharge < 0 ? '#3b82f6' : '#ef4444';
          ctx.fillStyle = chgColor;
          ctx.font = 'bold 15px sans-serif';
          for (let i = 0; i < Math.abs(netCharge); i++) {
            const angle = (i / Math.abs(netCharge)) * Math.PI * 2 + time * 0.2;
            const px = cx + (objWidth / 2 - 12) * Math.cos(angle);
            const py = cy + (objHeight / 2 - 12) * Math.sin(angle);
            ctx.fillText(chgSign, px, py + 5);
          }
        }
      } else if (!isConductor && !showShielding) {
        // Insulator: Bound dipoles polarize in place
        for (let row = -1; row <= 1; row++) {
          for (let col = -2; col <= 2; col++) {
            const dx = cx + col * 26;
            const dy = cy + row * 26;
            ctx.save();
            ctx.translate(dx, dy);

            // Dipole tilt angle based on inducing rod
            const tilt = inducedEffect * intensity * 0.45;
            ctx.rotate(tilt);

            // Dipole oval
            ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
            ctx.strokeStyle = '#a855f7';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(0, 0, 11, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Negative and positive ends
            ctx.fillStyle = '#60a5fa';
            ctx.font = '8px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('−', -5, 3);
            ctx.fillStyle = '#f87171';
            ctx.fillText('+', 5, 3);

            ctx.restore();
          }
        }
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [materialType, rodCharge, rodDistance, isGrounded, netCharge, showShielding]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Cpu className="w-3.5 h-3.5" /> Interactive Laboratory 02
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Conductors vs Insulators & Electrostatic Induction
          </h3>
          <p className="text-sm text-slate-400">
            Investigate free electron mobility, polarization dipoles, grounding discharge, and Faraday cage cavity shielding.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Experiment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-2 flex flex-col items-center bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative">
          <canvas
            ref={canvasRef}
            width={580}
            height={320}
            className="w-full max-w-[580px] h-[320px] rounded-lg bg-slate-950"
          />
          <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400 px-2">
            <span>External Inducing Rod: <strong className={rodCharge === 'positive' ? 'text-red-400' : rodCharge === 'negative' ? 'text-blue-400' : 'text-slate-400'}>{rodCharge.toUpperCase()}</strong></span>
            <span>Net System Charge: <strong className={netCharge > 0 ? 'text-red-400' : netCharge < 0 ? 'text-blue-400' : 'text-emerald-400'}>{netCharge > 0 ? `+${netCharge}e` : netCharge < 0 ? `${netCharge}e` : 'Neutral (0e)'}</strong></span>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Material Selection */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Body Material Model
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setMaterialType('conductor'); setShowShielding(false); }}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition border ${
                  materialType === 'conductor' && !showShielding
                    ? 'bg-sky-500/20 text-sky-400 border-sky-500/40'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                Conductor (Metal)
              </button>
              <button
                onClick={() => { setMaterialType('insulator'); setShowShielding(false); }}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition border ${
                  materialType === 'insulator' && !showShielding
                    ? 'bg-purple-500/20 text-purple-400 border-purple-500/40'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                Insulator (Dielectric)
              </button>
            </div>
            <button
              onClick={() => setShowShielding(!showShielding)}
              className={`w-full mt-2 px-3 py-2 text-xs font-semibold rounded-lg transition border flex items-center justify-center gap-1.5 ${
                showShielding
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Toggle Faraday Cage Shielding
            </button>
          </div>

          {/* Inducing Rod Controls */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Inducing Rod Polarity
            </label>
            <div className="grid grid-cols-3 gap-1.5 mb-3">
              <button
                onClick={() => setRodCharge('positive')}
                className={`px-2 py-1.5 text-xs font-semibold rounded-lg transition border ${
                  rodCharge === 'positive'
                    ? 'bg-red-500/20 text-red-400 border-red-500/40'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                + Positive
              </button>
              <button
                onClick={() => setRodCharge('negative')}
                className={`px-2 py-1.5 text-xs font-semibold rounded-lg transition border ${
                  rodCharge === 'negative'
                    ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                − Negative
              </button>
              <button
                onClick={() => setRodCharge('neutral')}
                className={`px-2 py-1.5 text-xs font-semibold rounded-lg transition border ${
                  rodCharge === 'neutral'
                    ? 'bg-slate-700 text-white border-slate-600'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                Off (0)
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
              <span>Rod Distance:</span>
              <span className="font-mono text-amber-400">{rodDistance} px</span>
            </div>
            <input
              type="range"
              min="60"
              max="200"
              value={rodDistance}
              onChange={(e) => setRodDistance(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Grounding Toggle */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-400" /> Earth Grounding Wire
              </span>
              <button
                onClick={() => setIsGrounded(!isGrounded)}
                className={`px-3 py-1 text-xs font-bold rounded-full transition ${
                  isGrounded
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {isGrounded ? 'CONNECTED' : 'DISCONNECTED'}
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Grounding connects the conductor to the infinite reservoir of Earth. When a positive rod is near, electrons are drawn up from Earth. If you disconnect the ground before removing the rod, the conductor remains permanently negatively charged!
            </p>
          </div>
        </div>
      </div>

      {/* Physics Takeaway Box */}
      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Conductor vs Insulator Fundamental Mechanism:</strong> In metals, valence electrons are delocalized into a conduction Fermi sea and move freely across macroscopic distances until the interior electric field vanishes (<InlineMath math="\vec{E}_{\text{in}} = 0" />). In dielectrics (insulators), electrons are localized in covalent/ionic bonds; an external field merely produces microscopic molecular dipole alignment (polarization) without net macroscopic charge transport.
          </p>
        </div>
      </div>
    </div>
  );
};
