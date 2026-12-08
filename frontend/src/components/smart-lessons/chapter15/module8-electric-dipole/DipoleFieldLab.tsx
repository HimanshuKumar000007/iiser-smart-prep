import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Compass, RefreshCw, Layers, Sparkles, Info } from 'lucide-react';

export const DipoleFieldLab: React.FC = () => {
  const [positionType, setPositionType] = useState<'axial' | 'equatorial' | 'arbitrary'>('axial');
  const [distanceR, setDistanceR] = useState<number>(140); // distance in px from center
  const [arbitraryAngleDeg, setArbitraryAngleDeg] = useState<number>(45); // deg
  const [dipoleSeparation, setDipoleSeparation] = useState<number>(30); // half-separation 'a' in px

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleReset = () => {
    setPositionType('axial');
    setDistanceR(140);
    setArbitraryAngleDeg(45);
    setDipoleSeparation(30);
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

      // Draw coordinate reference axes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(w, cy); // x-axis (axial)
      ctx.moveTo(cx, 0); ctx.lineTo(cx, h); // y-axis (equatorial)
      ctx.stroke();

      const a = dipoleSeparation;
      // Dipole charges along x-axis: -q at (cx - a, cy), +q at (cx + a, cy)
      const qNegX = cx - a;
      const qPosX = cx + a;
      const qY = cy;

      // Draw Dipole connection bar
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(qNegX, qY);
      ctx.lineTo(qPosX, qY);
      ctx.stroke();

      // Dipole moment vector p (from -q to +q, pointing right)
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - a / 2, cy - 14);
      ctx.lineTo(cx + a / 2, cy - 14);
      ctx.stroke();

      // Arrow head for p
      ctx.beginPath();
      ctx.moveTo(cx + a / 2, cy - 14);
      ctx.lineTo(cx + a / 2 - 6, cy - 18);
      ctx.lineTo(cx + a / 2 - 6, cy - 10);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px monospace';
      ctx.fillText('p̄ = q(2a)', cx - 20, cy - 22);

      // Draw Negative Charge (-q)
      ctx.save();
      ctx.shadowColor = '#3b82f6';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(qNegX, qY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('−', qNegX, qY);
      ctx.font = '10px monospace';
      ctx.fillStyle = '#93c5fd';
      ctx.fillText('−q', qNegX, qY + 20);

      // Draw Positive Charge (+q)
      ctx.save();
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(qPosX, qY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('+', qPosX, qY);
      ctx.font = '10px monospace';
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('+q', qPosX, qY + 20);

      // Compute observation point P coordinates
      let px = cx;
      let py = cy;
      if (positionType === 'axial') {
        px = cx + distanceR;
        py = cy;
      } else if (positionType === 'equatorial') {
        px = cx;
        py = cy - distanceR;
      } else {
        const rad = (arbitraryAngleDeg * Math.PI) / 180;
        px = cx + distanceR * Math.cos(rad);
        py = cy - distanceR * Math.sin(rad);
      }

      // Draw point P
      ctx.save();
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = '#34d399';
      ctx.fillText('P (Field Point)', px, py - 14);

      // Measure line r from center to P
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Compute individual fields at P
      const dPosSq = Math.hypot(px - qPosX, py - qY) ** 2;
      const dNegSq = Math.hypot(px - qNegX, py - qY) ** 2;
      const dPos = Math.sqrt(dPosSq);
      const dNeg = Math.sqrt(dNegSq);

      const kScale = 50000;
      const ePosMag = kScale / dPosSq;
      const eNegMag = kScale / dNegSq;

      // E+ points directly away from +q
      const ePosUx = (px - qPosX) / dPos;
      const ePosUy = (py - qY) / dPos;
      const ePosVx = ePosMag * ePosUx;
      const ePosVy = ePosMag * ePosUy;

      // E- points directly toward -q
      const eNegUx = (qNegX - px) / dNeg;
      const eNegUy = (qY - py) / dNeg;
      const eNegVx = eNegMag * eNegUx;
      const eNegVy = eNegMag * eNegUy;

      // Resultant Field
      const eNetVx = ePosVx + eNegVx;
      const eNetVy = ePosVy + eNegVy;
      const eNetMag = Math.hypot(eNetVx, eNetVy);

      // Draw E+ vector arrow (red)
      ctx.strokeStyle = '#f87171';
      ctx.fillStyle = '#f87171';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + ePosVx, py + ePosVy);
      ctx.stroke();

      // Draw E- vector arrow (blue)
      ctx.strokeStyle = '#60a5fa';
      ctx.fillStyle = '#60a5fa';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + eNegVx, py + eNegVy);
      ctx.stroke();

      // Draw E_net vector arrow (bold emerald green)
      ctx.save();
      ctx.strokeStyle = '#10b981';
      ctx.fillStyle = '#10b981';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + eNetVx, py + eNetVy);
      ctx.stroke();

      // Arrow head for E_net
      const eNetAngle = Math.atan2(eNetVy, eNetVx);
      const arrHead = 8;
      ctx.beginPath();
      ctx.moveTo(px + eNetVx, py + eNetVy);
      ctx.lineTo(
        px + eNetVx - arrHead * Math.cos(eNetAngle - Math.PI / 6),
        py + eNetVy - arrHead * Math.sin(eNetAngle - Math.PI / 6)
      );
      ctx.lineTo(
        px + eNetVx - arrHead * Math.cos(eNetAngle + Math.PI / 6),
        py + eNetVy - arrHead * Math.sin(eNetAngle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('Ē_net', px + eNetVx + 8, py + eNetVy + 4);

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [positionType, distanceR, arbitraryAngleDeg, dipoleSeparation]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Compass className="w-3.5 h-3.5" /> Interactive Laboratory 08
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Electric Dipole Field Geometry & <InlineMath math="1/r^3" /> Falloff
          </h3>
          <p className="text-sm text-slate-400">
            Compare axial vs equatorial orientations to verify that <InlineMath math="E_{\text{axial}} = 2 E_{\text{equatorial}}" /> and observe the anti-parallel nature of equatorial fields.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['axial', 'equatorial', 'arbitrary'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setPositionType(t)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg uppercase tracking-wider transition border ${
                positionType === t
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {t}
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
            height={320}
            className="w-full max-w-[580px] h-[320px] rounded-lg bg-slate-950"
          />
          <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400 px-2">
            <span>Orientation: <strong className="text-amber-400 uppercase">{positionType} Line</strong></span>
            <span>Radial Distance <InlineMath math="r" />: <strong className="font-mono text-emerald-400">{distanceR} units</strong></span>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Radial Distance */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Observation Distance <InlineMath math="r" /></span>
              <span className="font-mono font-bold text-amber-400">{distanceR} px</span>
            </div>
            <input
              type="range"
              min="80"
              max="240"
              step="5"
              value={distanceR}
              onChange={(e) => setDistanceR(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-2"
            />
            <p className="text-[11px] text-slate-400">
              Increase <InlineMath math="r" /> to verify the far-field regime where <InlineMath math="r \gg a" />.
            </p>
          </div>

          {/* Arbitrary Angle Slider */}
          {positionType === 'arbitrary' && (
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-slate-300">Angle <InlineMath math="\theta" /> from Dipole Axis</span>
                <span className="font-mono font-bold text-sky-400">{arbitraryAngleDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={arbitraryAngleDeg}
                onChange={(e) => setArbitraryAngleDeg(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>
          )}

          {/* Half-Separation a */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Half-Length <InlineMath math="a" /></span>
              <span className="font-mono font-bold text-emerald-400">{dipoleSeparation} px</span>
            </div>
            <input
              type="range"
              min="15"
              max="50"
              step="5"
              value={dipoleSeparation}
              onChange={(e) => setDipoleSeparation(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">The 2:1 Ratio & Directional Anti-Parallelism:</strong> At any large distance <InlineMath math="r \gg a" />, the axial field is exactly twice the magnitude of the equatorial field (<InlineMath math="E_{\text{axial}} = 2 E_{\text{eq}}" />). Furthermore, while <InlineMath math="\vec{E}_{\text{axial}}" /> points parallel to <InlineMath math="\vec{p}" />, <InlineMath math="\vec{E}_{\text{eq}}" /> points strictly <strong className="text-white">anti-parallel</strong> to <InlineMath math="\vec{p}" />!
          </p>
        </div>
      </div>
    </div>
  );
};
