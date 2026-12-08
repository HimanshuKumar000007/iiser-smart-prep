import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Compass, Activity, Zap, Layers, Cpu } from 'lucide-react';
import { InlineMath } from '../MathView';

type MoleculeType = 'monatomic' | 'diatomic' | 'polyatomic';

export function EnergyPartitionLab() {
  const [moleculeType, setMoleculeType] = useState<MoleculeType>('diatomic');
  const [temperatureK, setTemperatureK] = useState<number>(300);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  // Degrees of freedom calculation based on temperature (Quantum Freezing)
  let fTrans = 3;
  let fRot = 0;
  let fVib = 0; // vibrational quadratic modes (each normal mode has 2)

  if (moleculeType === 'monatomic') {
    fTrans = 3;
    fRot = 0;
    fVib = 0;
  } else if (moleculeType === 'diatomic') {
    fTrans = 3;
    if (temperatureK < 70) {
      fRot = 0; // Quantum freezing of rotation!
      fVib = 0;
    } else if (temperatureK < 850) {
      fRot = 2; // Rigid rotator
      fVib = 0;
    } else {
      fRot = 2;
      fVib = 2; // 1 vibrational mode = 2 quadratic terms (KE + PE)
    }
  } else {
    // Non-linear polyatomic
    fTrans = 3;
    fRot = 3;
    if (temperatureK > 700) {
      fVib = 2;
    } else {
      fVib = 0;
    }
  }

  const fTotal = fTrans + fRot + fVib;
  const R = 8.31446;
  const cvTheory = (fTotal / 2) * R;
  const gammaTheory = (fTotal + 2) / fTotal;

  // Animation angles
  const angleRef = useRef({ theta: 0, vibOffset: 0, transX: 190, transY: 135, vx: 1.2, vy: 0.9 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.03;
      const width = canvas.width;
      const height = canvas.height;

      ctx.fillStyle = '#060814';
      ctx.fillRect(0, 0, width, height);

      // Border bounds
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(15, 15, width - 30, height - 30);

      // Translation motion
      const st = angleRef.current;
      const speedFactor = Math.sqrt(temperatureK / 300);

      st.transX += st.vx * speedFactor;
      st.transY += st.vy * speedFactor;

      if (st.transX < 45 || st.transX > width - 45) st.vx *= -1;
      if (st.transY < 45 || st.transY > height - 45) st.vy *= -1;

      // Rotation angle
      const rotSpeed = fRot > 0 ? (temperatureK / 300) * 0.04 : 0;
      st.theta += rotSpeed;

      // Vibration oscillation
      const vibAmp = fVib > 0 ? Math.sin(time * 6) * 6 * (temperatureK / 1000) : 0;

      ctx.save();
      ctx.translate(st.transX, st.transY);
      ctx.rotate(st.theta);

      if (moleculeType === 'monatomic') {
        // Single glowing sphere (He)
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.shadowColor = '#38BDF8';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (moleculeType === 'diatomic') {
        // Two connected atoms with bond spring (N2)
        const bondLen = 28 + vibAmp;

        // Draw spring / bond
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-bondLen, 0);
        ctx.lineTo(bondLen, 0);
        ctx.stroke();

        // Atom 1
        ctx.beginPath();
        ctx.arc(-bondLen, 0, 11, 0, Math.PI * 2);
        ctx.fillStyle = '#F59E0B';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 10;
        ctx.fill();

        // Atom 2
        ctx.beginPath();
        ctx.arc(bondLen, 0, 11, 0, Math.PI * 2);
        ctx.fillStyle = '#F59E0B';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        // Non-linear triatomic (H2O / bent)
        const bondLen = 24 + vibAmp;
        const angle = (104.5 * Math.PI) / 180;

        // Central Oxygen atom
        ctx.beginPath();
        ctx.arc(0, -6, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#EF4444';
        ctx.fill();

        // Hydrogen bonds
        const h1x = -bondLen * Math.sin(angle / 2);
        const h1y = bondLen * Math.cos(angle / 2);
        const h2x = bondLen * Math.sin(angle / 2);
        const h2y = bondLen * Math.cos(angle / 2);

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(h1x, h1y);
        ctx.moveTo(0, -6);
        ctx.lineTo(h2x, h2y);
        ctx.stroke();

        // Hydrogen 1
        ctx.beginPath();
        ctx.arc(h1x, h1y, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.fill();

        // Hydrogen 2
        ctx.beginPath();
        ctx.arc(h2x, h2y, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.fill();
      }

      ctx.restore();

      // Top corner active modes indicator
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Trans: ${fTrans} | Rot: ${fRot} | Vib (KE+PE): ${fVib}`, 25, 32);

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [moleculeType, temperatureK, fTrans, fRot, fVib]);

  const handleReset = () => {
    setMoleculeType('diatomic');
    setTemperatureK(300);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Degrees of Freedom & Equipartition Explorer
            </h4>
            <p className="text-[11.5px] text-white/50">
              Observe translational, rotational, and vibrational modes alongside quantum freezing thresholds
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition cursor-pointer self-start sm:self-auto"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Main Simulation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative rounded-xl overflow-hidden border border-amber-500/30 shadow-inner bg-[#060814] w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={380}
              height={270}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-amber-300">
              Active DOF: <span className="text-white font-bold">f = {fTotal}</span>
            </div>
            <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-300">
              γ = {gammaTheory.toFixed(3)}
            </div>
          </div>
        </div>

        {/* Controls & Energy Partition Breakdown */}
        <div className="lg:col-span-5 space-y-3 font-sans text-xs">
          {/* Molecule Selection */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-white/60 uppercase tracking-wider block">
              Molecular Geometry
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setMoleculeType('monatomic')}
                className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
                  moleculeType === 'monatomic'
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                }`}
              >
                <span>Monatomic (He)</span>
              </button>
              <button
                onClick={() => setMoleculeType('diatomic')}
                className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
                  moleculeType === 'diatomic'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                }`}
              >
                <span>Diatomic (N2)</span>
              </button>
              <button
                onClick={() => setMoleculeType('polyatomic')}
                className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
                  moleculeType === 'polyatomic'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                }`}
              >
                <span>Non-linear (H2O)</span>
              </button>
            </div>
          </div>

          {/* Temperature Slider with Quantum Markers */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Temperature (T):</span>
              <span className="text-amber-400 font-bold">{temperatureK} K</span>
            </div>
            <input
              type="range"
              min={25}
              max={1500}
              step={25}
              value={temperatureK}
              onChange={(e) => setTemperatureK(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>25 K (Rot Frozen)</span>
              <span>300 K (Rigid)</span>
              <span>1500 K (Vib Active)</span>
            </div>
          </div>

          {/* Mode Breakdown */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-0.5 text-center">
              <span className="text-[10px] font-mono text-cyan-400 block font-bold">Translational</span>
              <span className="text-sm font-bold font-mono text-white">{fTrans} DOF</span>
              <p className="text-[10px] text-white/50">{fTrans * 0.5} R</p>
            </div>
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-0.5 text-center">
              <span className="text-[10px] font-mono text-amber-400 block font-bold">Rotational</span>
              <span className="text-sm font-bold font-mono text-white">{fRot} DOF</span>
              <p className="text-[10px] text-white/50">{fRot * 0.5} R</p>
            </div>
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-0.5 text-center">
              <span className="text-[10px] font-mono text-purple-400 block font-bold">Vibrational</span>
              <span className="text-sm font-bold font-mono text-white">{fVib} DOF</span>
              <p className="text-[10px] text-white/50">{fVib * 0.5} R</p>
            </div>
          </div>

          {/* Molar Heat Capacity & Gamma */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Molar Heat (Cv)</span>
              <span className="text-sm font-bold font-mono text-emerald-400">
                {cvTheory.toFixed(2)} J/(mol·K)
              </span>
              <p className="text-[10.5px] text-white/50">({fTotal}/2) R</p>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Adiabatic Index (γ)</span>
              <span className="text-sm font-bold font-mono text-amber-300">
                {gammaTheory.toFixed(3)}
              </span>
              <p className="text-[10.5px] text-white/50">({fTotal + 2})/{fTotal}</p>
            </div>
          </div>

          {/* Key Insight */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
            <strong className="text-amber-300 font-bold block mb-0.5">IISER Quantum Trap:</strong>
            Notice that when <InlineMath math="T < 70\text{ K}" />, diatomic <InlineMath math="N_2" /> has <InlineMath math="f = 3" />! Rotations freeze out because thermal energy <InlineMath math="k_B T" /> falls below the rotational quantum spacing <InlineMath math="\hbar^2 / 2I" />.
          </div>
        </div>
      </div>
    </div>
  );
}
