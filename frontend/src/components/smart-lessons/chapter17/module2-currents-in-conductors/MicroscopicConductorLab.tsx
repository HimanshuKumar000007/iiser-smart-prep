import React, { useState, useEffect, useRef } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RefreshCw, Zap, Sliders, Info, Shield } from 'lucide-react';

interface ElectronParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export const MicroscopicConductorLab: React.FC = () => {
  const [electricField, setElectricField] = useState<number>(300); // V/m
  const [temperature, setTemperature] = useState<number>(300); // Kelvin
  const [showSignalPulse, setShowSignalPulse] = useState<boolean>(false);
  const [pulseX, setPulseX] = useState<number>(-50);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleReset = () => {
    setElectricField(300);
    setTemperature(300);
    setShowSignalPulse(false);
    setPulseX(-50);
  };

  const triggerSignalPulse = () => {
    setPulseX(40);
    setShowSignalPulse(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    // Conductor dimensions
    const boxX = 40;
    const boxY = 40;
    const boxW = w - 80;
    const boxH = h - 90;

    // Fixed lattice ions
    const latticeIons: { x: number; y: number }[] = [];
    const rows = 4;
    const cols = 9;
    const xSpacing = boxW / (cols + 1);
    const ySpacing = boxH / (rows + 1);

    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        latticeIons.push({
          x: boxX + c * xSpacing,
          y: boxY + r * ySpacing
        });
      }
    }

    // Initialize electrons
    const thermalSpeedBase = Math.sqrt(temperature / 300) * 2.2;
    const electrons: ElectronParticle[] = [];
    for (let i = 0; i < 35; i++) {
      const theta = Math.random() * Math.PI * 2;
      electrons.push({
        x: boxX + 15 + Math.random() * (boxW - 30),
        y: boxY + 15 + Math.random() * (boxH - 30),
        vx: thermalSpeedBase * Math.cos(theta),
        vy: thermalSpeedBase * Math.sin(theta)
      });
    }

    let t = 0;
    let localPulseX = pulseX;

    const render = () => {
      t += 0.04;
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

      // Conductor boundary box
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      // Applied Electric Field (pointing right: pushes electrons left)
      if (electricField > 0) {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.fillStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.lineWidth = 1.5;

        for (let y = boxY + 25; y < boxY + boxH; y += 45) {
          ctx.beginPath();
          ctx.moveTo(boxX + 10, y);
          ctx.lineTo(boxX + boxW - 10, y);
          ctx.stroke();

          // Arrowhead
          ctx.beginPath();
          ctx.moveTo(boxX + boxW - 10, y);
          ctx.lineTo(boxX + boxW - 18, y - 4);
          ctx.lineTo(boxX + boxW - 18, y + 4);
          ctx.closePath();
          ctx.fill();
        }

        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#f59e0b';
        ctx.textAlign = 'left';
        ctx.fillText(`Applied Electric Field Ē (${electricField} V/m) →`, boxX + 6, boxY - 10);
      } else {
        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.textAlign = 'left';
        ctx.fillText(`No Field Applied (Ē = 0) • Pure Isotropic Thermal Motion`, boxX + 6, boxY - 10);
      }

      // Draw Lattice Positive Ions with thermal jitter
      const jitter = (temperature / 300) * 0.8;
      latticeIons.forEach((ion, idx) => {
        const jx = ion.x + Math.sin(t * 8 + idx) * jitter;
        const jy = ion.y + Math.cos(t * 8 + idx) * jitter;

        ctx.save();
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 6;
        ctx.fillStyle = 'rgba(245, 158, 11, 0.3)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(jx, jy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', jx, jy);
        ctx.textBaseline = 'alphabetic';
      });

      // Update and Draw Electrons
      // Drift acceleration: a_x = -eE/m (leftward acceleration if E is rightward)
      const driftAcc = -(electricField / 300) * 0.08;

      let avgVx = 0;
      electrons.forEach((el) => {
        // Accelerate due to field
        el.vx += driftAcc;

        // Move electron
        el.x += el.vx;
        el.y += el.vy;

        // Check collision with lattice ions
        for (const ion of latticeIons) {
          if (Math.hypot(el.x - ion.x, el.y - ion.y) < 10) {
            // Collision event: randomize velocity direction (scattering)
            const newTheta = Math.random() * Math.PI * 2;
            const curSpeed = Math.hypot(el.vx, el.vy);
            el.vx = curSpeed * Math.cos(newTheta);
            el.vy = curSpeed * Math.sin(newTheta);
            break;
          }
        }

        // Boundary walls bounce
        if (el.x < boxX + 5) {
          el.x = boxX + boxW - 10; // wrap around wire length
        } else if (el.x > boxX + boxW - 5) {
          el.x = boxX + 10;
        }
        if (el.y < boxY + 5) {
          el.y = boxY + 5;
          el.vy = -el.vy;
        } else if (el.y > boxY + boxH - 5) {
          el.y = boxY + boxH - 5;
          el.vy = -el.vy;
        }

        avgVx += el.vx;

        // Draw electron
        ctx.save();
        ctx.shadowColor = '#60a5fa';
        ctx.shadowBlur = 8;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(el.x, el.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 7px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('−', el.x, el.y);
        ctx.textBaseline = 'alphabetic';
      });

      avgVx /= electrons.length;

      // Draw Signal Wavefront Pulse if triggered
      if (showSignalPulse && localPulseX < boxX + boxW + 40) {
        localPulseX += 16; // speed of light simulation wave
        ctx.save();
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(localPulseX, boxY);
        ctx.lineTo(localPulseX, boxY + boxH);
        ctx.stroke();

        ctx.font = 'bold 10px monospace';
        ctx.fillStyle = '#34d399';
        ctx.textAlign = 'center';
        ctx.fillText('E-M Wave Pulse (v ≈ 10⁸ m/s)', localPulseX, boxY + boxH + 18);
        ctx.restore();
      }

      // Bottom Drift Indicator
      const driftPillY = h - 22;
      ctx.fillStyle = '#94a3b8';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        electricField === 0
          ? 'Thermal Equilibrium: Mean drift speed ⟨v_d⟩ = 0.00 mm/s (Zero net current)'
          : `Net Ordered Drift: ⟨v_d⟩ = ${Math.abs(avgVx * 0.1).toFixed(2)} mm/s (Leftward, opposing Ē)`,
        boxX,
        driftPillY
      );

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [electricField, temperature, showSignalPulse, pulseX]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 text-slate-100 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
            <Activity className="w-3.5 h-3.5" /> Interactive Laboratory 02
          </span>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Microscopic Conductor Laboratory: Thermal Motion vs Drift
          </h3>
          <p className="text-sm text-slate-400">
            Compare chaotic thermal scattering (<InlineMath math="v_{\text{th}} \sim 10^5\text{ m/s}" />) with electric-field-induced net drift (<InlineMath math="v_d \sim 10^{-4}\text{ m/s}" />) and electromagnetic signal propagation speed (<InlineMath math="c \sim 10^8\text{ m/s}" />).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={triggerSignalPulse}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" /> Pulse Signal Wavefront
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
            height={320}
            className="w-full max-w-[580px] h-[320px] rounded-lg bg-slate-950"
          />
        </div>

        {/* Controls Column */}
        <div className="flex flex-col gap-4">
          {/* Applied Electric Field Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Applied Electric Field <InlineMath math="E" /></span>
              <span className="font-mono font-bold text-amber-400">{electricField} V/m</span>
            </div>
            <input
              type="range"
              min="0"
              max="600"
              step="50"
              value={electricField}
              onChange={(e) => setElectricField(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500 mb-2"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span onClick={() => setElectricField(0)} className="cursor-pointer hover:text-white">0 (Equilibrium)</span>
              <span>Moderate</span>
              <span>High (600 V/m)</span>
            </div>
          </div>

          {/* Temperature Slider */}
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/60">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="font-semibold text-slate-300">Lattice Temperature <InlineMath math="T" /></span>
              <span className="font-mono font-bold text-rose-400">{temperature} K</span>
            </div>
            <input
              type="range"
              min="100"
              max="600"
              step="25"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500 mb-2"
            />
            <p className="text-[11px] text-slate-400">
              Higher temperatures intensify lattice ion vibrations (phonons), increasing collision frequency and scattering.
            </p>
          </div>

          {/* Velocity Comparison Table */}
          <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60 text-xs space-y-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              The 3 Speeds of Conduction:
            </span>
            <div className="flex justify-between border-b border-slate-700/50 pb-1">
              <span className="text-slate-300">1. Thermal Speed <InlineMath math="v_{\text{th}}" />:</span>
              <span className="font-mono text-cyan-400">~10⁵ m/s</span>
            </div>
            <div className="flex justify-between border-b border-slate-700/50 pb-1">
              <span className="text-slate-300">2. Drift Speed <InlineMath math="v_d" />:</span>
              <span className="font-mono text-amber-400">~10⁻⁴ m/s (0.1 mm/s)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">3. Signal Speed <InlineMath math="v_{\text{signal}}" />:</span>
              <span className="font-mono text-emerald-400">~10⁸ m/s (~c)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 space-y-1">
          <p>
            <strong className="text-amber-300">Why does a lightbulb turn on instantly?</strong> Even though individual electrons crawl at only <InlineMath math="0.1\text{ mm/s}" /> (taking hours to travel a meter of wire), pressing the switch launches an electromagnetic energy wavefront at roughly <InlineMath math="3 \times 10^8\text{ m/s}" />. This wave sets all electrons across the filament drifting in unison almost instantaneously!
          </p>
        </div>
      </div>
    </div>
  );
};
