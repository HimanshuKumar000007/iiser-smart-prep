import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RefreshCw, Compass, ArrowRight, Layers, Zap, Info } from 'lucide-react';

export const ChargeFlowLab: React.FC = () => {
  const [carrierDensity, setCarrierDensity] = useState<number>(4); // scale factor × 10²⁸ m⁻³
  const [driftSpeed, setDriftSpeed] = useState<number>(3); // mm/s visual scale
  const [areaScale, setAreaScale] = useState<number>(2); // mm² visual scale
  const [flowView, setFlowView] = useState<'both' | 'electrons' | 'conventional'>('both');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Compute live current: I = n * e * A * v_d (scaled for clear display)
  // Let real n = carrierDensity * 2e28 m^-3, A = areaScale * 1e-6 m^2, v = driftSpeed * 1e-4 m/s
  const currentAmpere = (carrierDensity * 1.5 * areaScale * driftSpeed * 0.12);

  const handleReset = () => {
    setCarrierDensity(4);
    setDriftSpeed(3);
    setAreaScale(2);
    setFlowView('both');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    // Generate electron positions
    const electronCount = carrierDensity * 12;
    const electrons: { x: number; yOffset: number; speedOffset: number }[] = [];
    for (let i = 0; i < 70; i++) {
      electrons.push({
        x: Math.random() * 580,
        yOffset: (Math.random() - 0.5) * 0.8,
        speedOffset: 0.8 + Math.random() * 0.4
      });
    }

    const render = () => {
      t += 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const cy = h / 2 - 10;

      // Subtle grid
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 25) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Wire cylinder dimensions
      const wireHeight = 40 + areaScale * 25;
      const wireTop = cy - wireHeight / 2;
      const wireBottom = cy + wireHeight / 2;
      const wireLeft = 50;
      const wireRight = w - 50;

      // Draw metallic wire body
      const wireGrad = ctx.createLinearGradient(0, wireTop, 0, wireBottom);
      wireGrad.addColorStop(0, 'rgba(30, 41, 59, 0.85)');
      wireGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.95)');
      wireGrad.addColorStop(1, 'rgba(30, 41, 59, 0.85)');
      ctx.fillStyle = wireGrad;
      ctx.fillRect(wireLeft, wireTop, wireRight - wireLeft, wireHeight);

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(wireLeft, wireTop, wireRight - wireLeft, wireHeight);

      // Wire terminal caps (ellipses)
      ctx.fillStyle = 'rgba(51, 65, 85, 0.9)';
      ctx.beginPath();
      ctx.ellipse(wireLeft, cy, 10, wireHeight / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(wireRight, cy, 10, wireHeight / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Battery polarities on sides
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ef4444';
      ctx.fillText('+ (High Potential)', wireLeft + 15, wireTop - 14);
      ctx.fillStyle = '#3b82f6';
      ctx.fillText('− (Low Potential)', wireRight - 15, wireTop - 14);

      // Internal Electric Field vector arrow (pointing Right to Left, High to Low)
      ctx.strokeStyle = '#f59e0b';
      ctx.fillStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wireLeft + 30, wireTop - 4);
      ctx.lineTo(wireRight - 30, wireTop - 4);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(wireRight - 30, wireTop - 4);
      ctx.lineTo(wireRight - 38, wireTop - 8);
      ctx.lineTo(wireRight - 38, wireTop);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px monospace';
      ctx.fillText('Electric Field Ē (From + to −) →', (wireLeft + wireRight) / 2, wireTop - 8);

      // Draw mobile electrons drifting leftward (against electric field)
      if (flowView === 'both' || flowView === 'electrons') {
        const activeElectrons = electrons.slice(0, electronCount);
        activeElectrons.forEach((el, idx) => {
          // Drifting from Right to Left: x decreases with time
          const currentX = wireLeft + ((el.x - t * driftSpeed * 15 * el.speedOffset) % (wireRight - wireLeft - 20) + (wireRight - wireLeft - 20)) % (wireRight - wireLeft - 20) + 10;
          const currentY = cy + el.yOffset * (wireHeight / 2 - 8);

          ctx.save();
          ctx.shadowColor = '#60a5fa';
          ctx.shadowBlur = 8;
          ctx.fillStyle = '#3b82f6';
          ctx.beginPath();
          ctx.arc(currentX, currentY, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('−', currentX, currentY);
          ctx.textBaseline = 'alphabetic';
        });

        // Direction label for electrons
        ctx.fillStyle = '#60a5fa';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('← Electron Drift Motion (Negative to Positive)', (wireLeft + wireRight) / 2, wireBottom + 20);
      }

      // Draw conventional current arrow (from Positive to Negative)
      if (flowView === 'both' || flowView === 'conventional') {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.fillStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(wireLeft + 50, wireBottom + 40);
        ctx.lineTo(wireRight - 50, wireBottom + 40);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(wireRight - 50, wireBottom + 40);
        ctx.lineTo(wireRight - 58, wireBottom + 36);
        ctx.lineTo(wireRight - 58, wireBottom + 44);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Conventional Current Direction (Positive to Negative) →', (wireLeft + wireRight) / 2, wireBottom + 54);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [carrierDensity, driftSpeed, areaScale, flowView]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Activity className="w-3.5 h-3.5" /> Interactive Laboratory 01
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Charge Flow Dynamics & Current Density Simulator
          </h3>
          <p className="text-sm text-slate-400">
            Dynamically adjust free electron carrier density <InlineMath math="n" />, drift speed <InlineMath math="v_d" />, and wire area <InlineMath math="A" /> to inspect the scalar current <InlineMath math="I = n e A v_d" />.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['both', 'electrons', 'conventional'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setFlowView(view)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg uppercase tracking-wider transition border ${
                flowView === view
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {view}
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

          {/* Real-Time Live Readout */}
          <div className="w-full mt-3 p-3 bg-slate-900/90 rounded-lg border border-slate-800 grid grid-cols-3 text-center text-xs gap-2">
            <div className="border-r border-slate-800 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase">Carrier Density <InlineMath math="n" /></span>
              <strong className="font-mono text-cyan-400 text-sm">
                {(carrierDensity * 2).toFixed(1)} × 10²⁸ m⁻³
              </strong>
            </div>
            <div className="border-r border-slate-800 pr-2">
              <span className="text-slate-400 block text-[10px] uppercase">Current Density <InlineMath math="J = I/A" /></span>
              <strong className="font-mono text-amber-400 text-sm">
                {(currentAmpere / areaScale).toFixed(2)} × 10⁶ A/m²
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Calculated Current <InlineMath math="I = n e A v_d" /></span>
              <strong className="font-mono text-emerald-400 text-sm">
                {currentAmpere.toFixed(2)} A
              </strong>
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Carrier Density Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Carrier Density <InlineMath math="n" /></span>
              <span className="font-mono font-bold text-cyan-400">Level {carrierDensity}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={carrierDensity}
              onChange={(e) => setCarrierDensity(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 mb-2"
            />
            <p className="text-[11px] text-slate-400">
              Higher valence electron density (e.g. Copper vs Iron) multiplies total charge transport.
            </p>
          </div>

          {/* Drift Speed Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Drift Speed <InlineMath math="v_d" /></span>
              <span className="font-mono font-bold text-amber-400">{driftSpeed} mm/s</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={driftSpeed}
              onChange={(e) => setDriftSpeed(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-2"
            />
            <p className="text-[11px] text-slate-400">
              Under an applied electric field, electrons drift at fractions of a mm/s.
            </p>
          </div>

          {/* Wire Cross-Sectional Area */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Cross-Sectional Area <InlineMath math="A" /></span>
              <span className="font-mono font-bold text-emerald-400">{areaScale} mm²</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              value={areaScale}
              onChange={(e) => setAreaScale(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500 mb-2"
            />
            <p className="text-[11px] text-slate-400">
              Doubling wire thickness doubles the number of lanes for electron transport.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Directional Convention Paradox:</strong> Notice that electrons (negative charge carriers) drift from negative potential to positive potential (opposite to <InlineMath math="\vec{E}" />). Historically, Benjamin Franklin assigned current direction to hypothetical positive charge carriers. Thus, <strong className="text-white">conventional current flows from positive to negative</strong>, exactly opposite to physical electron drift!
          </p>
        </div>
      </div>
    </div>
  );
};
