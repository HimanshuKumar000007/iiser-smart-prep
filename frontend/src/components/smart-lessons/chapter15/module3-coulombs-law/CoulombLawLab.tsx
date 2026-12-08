import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Sliders, RefreshCw, Layers, Zap, Info } from 'lucide-react';

export const CoulombLawLab: React.FC = () => {
  const [q1, setQ1] = useState<number>(4); // in microCoulombs
  const [q2, setQ2] = useState<number>(-3); // in microCoulombs
  const [distance, setDistance] = useState<number>(5); // in cm
  const [dielectric, setDielectric] = useState<{ name: string; er: number }>({ name: 'Vacuum / Air', er: 1.0 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Constants
  const k0 = 8.98755e9; // N m^2 / C^2
  const rInMeters = distance * 0.01;
  const q1C = q1 * 1e-6;
  const q2C = q2 * 1e-6;
  const forceMagnitude = (k0 / dielectric.er) * (Math.abs(q1C * q2C) / (rInMeters * rInMeters));
  const isAttractive = (q1 * q2) < 0;

  const handleReset = () => {
    setQ1(4);
    setQ2(-3);
    setDistance(5);
    setDielectric({ name: 'Vacuum / Air', er: 1.0 });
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
      const cy = h / 2 - 10;

      // Draw subtle grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Medium tint overlay
      if (dielectric.er > 1.0) {
        ctx.fillStyle = dielectric.er > 50 ? 'rgba(14, 165, 233, 0.08)' : 'rgba(168, 85, 247, 0.06)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`Medium: ${dielectric.name} (εᵣ = ${dielectric.er})`, 16, 24);
      }

      // Positions of q1 and q2 on screen
      // Pixel distance scales smoothly with distance slider (3cm to 10cm)
      const pxDist = 120 + ((distance - 3) / 7) * 220;
      const x1 = w / 2 - pxDist / 2;
      const x2 = w / 2 + pxDist / 2;

      // Draw distance measure ruler
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x1, cy + 45);
      ctx.lineTo(x2, cy + 45);
      ctx.stroke();

      // Tick marks on ruler ends
      ctx.beginPath();
      ctx.moveTo(x1, cy + 38); ctx.lineTo(x1, cy + 52);
      ctx.moveTo(x2, cy + 38); ctx.lineTo(x2, cy + 52);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`r = ${distance.toFixed(1)} cm (${rInMeters.toFixed(3)} m)`, (x1 + x2) / 2, cy + 62);

      // Force Vector Length (capped for visual clarity)
      const rawForceLog = Math.log10(Math.max(1, forceMagnitude));
      const vectorLen = Math.min(80, Math.max(18, rawForceLog * 18));

      // Draw Charge 1
      const r1 = Math.min(24, Math.max(14, 12 + Math.abs(q1) * 1.2));
      const col1 = q1 > 0 ? '#ef4444' : q1 < 0 ? '#3b82f6' : '#94a3b8';

      ctx.save();
      ctx.shadowColor = col1;
      ctx.shadowBlur = 12;
      ctx.fillStyle = col1;
      ctx.beginPath();
      ctx.arc(x1, cy, r1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(q1 > 0 ? '+' : q1 < 0 ? '−' : '0', x1, cy);
      ctx.textBaseline = 'alphabetic';

      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(`q₁ = ${q1 > 0 ? `+${q1}` : q1} μC`, x1, cy - r1 - 8);

      // Draw Charge 2
      const r2 = Math.min(24, Math.max(14, 12 + Math.abs(q2) * 1.2));
      const col2 = q2 > 0 ? '#ef4444' : q2 < 0 ? '#3b82f6' : '#94a3b8';

      ctx.save();
      ctx.shadowColor = col2;
      ctx.shadowBlur = 12;
      ctx.fillStyle = col2;
      ctx.beginPath();
      ctx.arc(x2, cy, r2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(q2 > 0 ? '+' : q2 < 0 ? '−' : '0', x2, cy);
      ctx.textBaseline = 'alphabetic';

      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = '#93c5fd';
      ctx.fillText(`q₂ = ${q2 > 0 ? `+${q2}` : q2} μC`, x2, cy - r2 - 8);

      // Draw Force Vectors on charges
      if (q1 !== 0 && q2 !== 0) {
        // Vector on q1: if attractive, points right (+x). If repulsive, points left (-x).
        const dir1 = isAttractive ? 1 : -1;
        const arrowX1 = x1 + dir1 * (r1 + vectorLen);
        ctx.strokeStyle = '#10b981';
        ctx.fillStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1 + dir1 * r1, cy);
        ctx.lineTo(arrowX1, cy);
        ctx.stroke();

        // Arrow head 1
        ctx.beginPath();
        ctx.moveTo(arrowX1, cy);
        ctx.lineTo(arrowX1 - dir1 * 8, cy - 5);
        ctx.lineTo(arrowX1 - dir1 * 8, cy + 5);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 11px monospace';
        ctx.fillText('F₁₂', x1 + dir1 * (r1 + vectorLen / 2), cy - 10);

        // Vector on q2: if attractive, points left (-x). If repulsive, points right (+x).
        const dir2 = isAttractive ? -1 : 1;
        const arrowX2 = x2 + dir2 * (r2 + vectorLen);
        ctx.strokeStyle = '#10b981';
        ctx.fillStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x2 + dir2 * r2, cy);
        ctx.lineTo(arrowX2, cy);
        ctx.stroke();

        // Arrow head 2
        ctx.beginPath();
        ctx.moveTo(arrowX2, cy);
        ctx.lineTo(arrowX2 - dir2 * 8, cy - 5);
        ctx.lineTo(arrowX2 - dir2 * 8, cy + 5);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 11px monospace';
        ctx.fillText('F₂₁', x2 + dir2 * (r2 + vectorLen / 2), cy - 10);
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [q1, q2, distance, dielectric, forceMagnitude, isAttractive, rInMeters]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Zap className="w-3.5 h-3.5" /> Interactive Laboratory 03
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Coulomb&apos;s Law Inverse-Square Dynamics & Dielectrics
          </h3>
          <p className="text-sm text-slate-400">
            Dynamically adjust charge magnitudes, distance, and medium permittivity to inspect equal-and-opposite electrostatic force vectors.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Parameters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-2 flex flex-col items-center bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative">
          <canvas
            ref={canvasRef}
            width={580}
            height={280}
            className="w-full max-w-[580px] h-[280px] rounded-lg bg-slate-950"
          />

          {/* Real-time Force Readout Box */}
          <div className="w-full mt-3 p-3 bg-slate-900/90 rounded-lg border border-slate-800 flex flex-wrap items-center justify-between text-xs gap-3">
            <div>
              <span className="text-slate-400">Interaction Type: </span>
              <strong className={isAttractive ? 'text-cyan-400' : 'text-amber-400'}>
                {q1 === 0 || q2 === 0 ? 'Zero Interaction' : isAttractive ? 'MUTUAL ATTRACTION' : 'MUTUAL REPULSION'}
              </strong>
            </div>
            <div>
              <span className="text-slate-400">Calculated Force Magnitude: </span>
              <span className="font-mono text-emerald-400 font-bold text-sm">
                {forceMagnitude.toExponential(3)} N ({forceMagnitude.toFixed(2)} N)
              </span>
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Charge 1 Slider */}
          <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Charge <InlineMath math="q_1" /></span>
              <span className="font-mono font-bold text-red-400">{q1 > 0 ? `+${q1}` : q1} μC</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              step="1"
              value={q1}
              onChange={(e) => setQ1(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          {/* Charge 2 Slider */}
          <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Charge <InlineMath math="q_2" /></span>
              <span className="font-mono font-bold text-blue-400">{q2 > 0 ? `+${q2}` : q2} μC</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              step="1"
              value={q2}
              onChange={(e) => setQ2(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {/* Distance Slider */}
          <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Separation <InlineMath math="r" /></span>
              <span className="font-mono font-bold text-amber-400">{distance.toFixed(1)} cm</span>
            </div>
            <input
              type="range"
              min="3"
              max="10"
              step="0.5"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Medium Selector */}
          <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
              Intervening Dielectric Medium (<InlineMath math="\varepsilon_r" />)
            </label>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {[
                { name: 'Vacuum / Air', er: 1.0 },
                { name: 'Transformer Oil', er: 2.2 },
                { name: 'Glass', er: 5.0 },
                { name: 'Pure Water', er: 80.4 },
              ].map((m) => (
                <button
                  key={m.name}
                  onClick={() => setDielectric(m)}
                  className={`p-1.5 rounded-lg border text-left transition ${
                    dielectric.er === m.er
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                      : 'bg-slate-800/60 text-slate-400 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <div className="font-semibold truncate">{m.name}</div>
                  <div className="text-[10px] text-slate-400">εᵣ = {m.er}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Physics Formula Explanation */}
      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Third Law Invariance:</strong> Regardless of whether <InlineMath math="|q_1| \gg |q_2|" /> or vice-versa, <InlineMath math="\vec{F}_{12} = -\vec{F}_{21}" />. A <InlineMath math="+10\ \mu\text{C}" /> charge exerts precisely the same magnitude of force on a <InlineMath math="+1\ \mu\text{C}" /> charge as the <InlineMath math="+1\ \mu\text{C}" /> charge exerts back on the <InlineMath math="+10\ \mu\text{C}" /> charge. Notice also how immersion in water (<InlineMath math="\varepsilon_r \approx 80" />) suppresses electrostatic force by an eighty-fold factor!
          </p>
        </div>
      </div>
    </div>
  );
};
