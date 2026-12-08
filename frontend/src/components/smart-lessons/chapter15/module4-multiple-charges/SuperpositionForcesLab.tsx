import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { PlusCircle, RefreshCw, Crosshair, Sparkles, Layers, Info } from 'lucide-react';

interface ChargeSource {
  id: string;
  x: number; // coordinate relative to center in px
  y: number;
  q: number; // microCoulombs
  color: string;
}

export const SuperpositionForcesLab: React.FC = () => {
  const [preset, setPreset] = useState<'triangle' | 'square' | 'linear'>('triangle');
  const [testChargeQ, setTestChargeQ] = useState<number>(1); // microC
  const [testPos, setTestPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [sources, setSources] = useState<ChargeSource[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Set presets
  useEffect(() => {
    if (preset === 'triangle') {
      // Equilateral triangle around origin
      setSources([
        { id: 'q1', x: 0, y: -75, q: 3, color: '#ef4444' },
        { id: 'q2', x: -65, y: 45, q: 3, color: '#f59e0b' },
        { id: 'q3', x: 65, y: 45, q: -3, color: '#3b82f6' },
      ]);
      setTestPos({ x: 0, y: 15 });
    } else if (preset === 'square') {
      // Square 4 charges
      setSources([
        { id: 'q1', x: -60, y: -60, q: 4, color: '#ef4444' },
        { id: 'q2', x: 60, y: -60, q: 4, color: '#f59e0b' },
        { id: 'q3', x: 60, y: 60, q: -4, color: '#3b82f6' },
        { id: 'q4', x: -60, y: 60, q: -4, color: '#8b5cf6' },
      ]);
      setTestPos({ x: 0, y: 0 });
    } else {
      // Linear
      setSources([
        { id: 'q1', x: -100, y: 0, q: 4, color: '#ef4444' },
        { id: 'q2', x: 100, y: 0, q: 4, color: '#3b82f6' },
      ]);
      setTestPos({ x: 30, y: 0 });
    }
  }, [preset]);

  // Compute individual forces on test charge
  // Scale factor for visualization
  const kConst = 9e9;
  const pxToMeters = 0.001; // 1px = 1mm

  const forceComponents = sources.map((s) => {
    const dx = (testPos.x - s.x) * pxToMeters;
    const dy = (testPos.y - s.y) * pxToMeters;
    const r = Math.sqrt(dx * dx + dy * dy);
    if (r < 0.005) return { id: s.id, fx: 0, fy: 0, mag: 0, color: s.color };

    const q1C = s.q * 1e-6;
    const q0C = testChargeQ * 1e-6;
    const fMag = (kConst * Math.abs(q1C * q0C)) / (r * r);

    // Direction: like charges repel, opposite attract
    const isRepulsive = (s.q * testChargeQ) > 0;
    const sign = isRepulsive ? 1 : -1;
    const ux = dx / r;
    const uy = dy / r;

    return {
      id: s.id,
      fx: sign * fMag * ux,
      fy: sign * fMag * uy,
      mag: fMag,
      color: s.color,
    };
  });

  const netFx = forceComponents.reduce((acc, f) => acc + f.fx, 0);
  const netFy = forceComponents.reduce((acc, f) => acc + f.fy, 0);
  const netFMag = Math.sqrt(netFx * netFx + netFy * netFy);
  const netAngleDeg = (Math.atan2(netFy, netFx) * 180) / Math.PI;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 25) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 25) {
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Draw axis
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, 0); ctx.lineTo(cx, canvas.height);
      ctx.moveTo(0, cy); ctx.lineTo(canvas.width, cy);
      ctx.stroke();

      // Draw Source Charges
      sources.forEach((s, idx) => {
        const sx = cx + s.x;
        const sy = cy + s.y;

        ctx.save();
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.q > 0 ? '+' : '−', sx, sy);

        ctx.fillStyle = s.color;
        ctx.font = '10px monospace';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(`${s.id}: ${s.q > 0 ? `+${s.q}` : s.q}μC`, sx, sy - 18);
      });

      // Draw Test Charge q0
      const tx = cx + testPos.x;
      const ty = cy + testPos.y;

      ctx.save();
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(tx, ty, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#022c22';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('q₀', tx, ty);
      ctx.textBaseline = 'alphabetic';

      // Draw Individual Force Vectors
      const vecScale = 0.08; // scale N to canvas px
      forceComponents.forEach((f) => {
        const vLen = Math.min(80, Math.max(12, Math.sqrt(f.fx * f.fx + f.fy * f.fy) * vecScale));
        const theta = Math.atan2(f.fy, f.fx);
        const endX = tx + vLen * Math.cos(theta);
        const endY = ty + vLen * Math.sin(theta);

        ctx.strokeStyle = f.color;
        ctx.fillStyle = f.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Arrow head
        ctx.beginPath();
        ctx.arc(endX, endY, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Resultant Net Force Vector (Bold Glowing Green)
      if (netFMag > 0.001) {
        const netLen = Math.min(100, Math.max(16, netFMag * vecScale));
        const netTheta = (netAngleDeg * Math.PI) / 180;
        const netEndX = tx + netLen * Math.cos(netTheta);
        const netEndY = ty + netLen * Math.sin(netTheta);

        ctx.save();
        ctx.strokeStyle = '#34d399';
        ctx.fillStyle = '#34d399';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(netEndX, netEndY);
        ctx.stroke();

        // Draw arrow head
        const arrowSize = 9;
        ctx.beginPath();
        ctx.moveTo(netEndX, netEndY);
        ctx.lineTo(
          netEndX - arrowSize * Math.cos(netTheta - Math.PI / 6),
          netEndY - arrowSize * Math.sin(netTheta - Math.PI / 6)
        );
        ctx.lineTo(
          netEndX - arrowSize * Math.cos(netTheta + Math.PI / 6),
          netEndY - arrowSize * Math.sin(netTheta + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('F_net', netEndX + 8, netEndY + 4);
      } else {
        // Equilibrium indicator
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EQUILIBRIUM NULL POINT (F_net ≈ 0)', tx, ty - 18);
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [sources, testPos, testChargeQ, forceComponents, netFx, netFy, netFMag, netAngleDeg]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Crosshair className="w-3.5 h-3.5" /> Interactive Laboratory 04
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Superposition Principle & Vectorial Force Addition
          </h3>
          <p className="text-sm text-slate-400">
            Drag the probe test charge <InlineMath math="q_0" /> across 2D multi-charge configurations to observe component-wise vector addition and locate electrostatic null equilibrium points.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['triangle', 'square', 'linear'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPreset(p)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg uppercase tracking-wider transition border ${
                preset === p
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-2 flex flex-col items-center bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative">
          <canvas
            ref={canvasRef}
            width={580}
            height={320}
            className="w-full max-w-[580px] h-[320px] rounded-lg bg-slate-950 cursor-crosshair"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const scaleX = 580 / rect.width;
              const scaleY = 320 / rect.height;
              const clickX = (e.clientX - rect.left) * scaleX - 290;
              const clickY = (e.clientY - rect.top) * scaleY - 160;
              setTestPos({ x: Math.round(clickX), y: Math.round(clickY) });
            }}
          />
          <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400 px-2">
            <span>Click canvas to reposition probe charge <InlineMath math="q_0" /></span>
            <span className="font-mono text-emerald-400">
              Pos: ({testPos.x} mm, {testPos.y} mm)
            </span>
          </div>
        </div>

        {/* Vector Component Breakdown */}
        <div className="flex flex-col gap-4">
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Probe Charge <InlineMath math="q_0" /></span>
              <span className="font-mono text-emerald-400 font-bold">{testChargeQ > 0 ? `+${testChargeQ}` : testChargeQ} μC</span>
            </h4>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={testChargeQ}
              onChange={(e) => setTestChargeQ(Number(e.target.value) || 1)}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500 mb-3"
            />

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between border-b border-slate-700/50 pb-1">
                <span className="text-slate-400">Net Force <InlineMath math="|\vec{F}_{\text{net}}|" />:</span>
                <span className="font-mono font-bold text-emerald-400">{netFMag.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/50 pb-1">
                <span className="text-slate-400"><InlineMath math="F_{\text{net},x}" /> Component:</span>
                <span className="font-mono text-slate-200">{netFx.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/50 pb-1">
                <span className="text-slate-400"><InlineMath math="F_{\text{net},y}" /> Component:</span>
                <span className="font-mono text-slate-200">{netFy.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-slate-400">Resultant Angle <InlineMath math="\theta" />:</span>
                <span className="font-mono text-amber-400">{netAngleDeg.toFixed(1)}°</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60 text-xs">
            <h5 className="font-bold text-slate-300 mb-2">Individual Constituent Contributions:</h5>
            <div className="space-y-1">
              {forceComponents.map((f) => (
                <div key={f.id} className="flex justify-between items-center text-[11px]">
                  <span className="flex items-center gap-1.5" style={{ color: f.color }}>
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: f.color }} />
                    <InlineMath math={`\\vec{F}_{${f.id}}`} />
                  </span>
                  <span className="font-mono text-slate-300">{f.mag.toFixed(2)} N</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Independence of Pairwise Interactions:</strong> The force exerted by any charge <InlineMath math="q_i" /> on <InlineMath math="q_0" /> is totally unaffected by the presence of other charges <InlineMath math="q_j" />. The net interaction is strictly the vector sum <InlineMath math="\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n" />.
          </p>
        </div>
      </div>
    </div>
  );
};
