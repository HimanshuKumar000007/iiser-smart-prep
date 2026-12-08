import React, { useState, useEffect, useRef, useMemo } from 'react';
import { RotateCcw, Play, Pause, Sparkles, Sliders, Info, Eye, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export const WaveSuperpositionLab: React.FC = () => {
  const [coherenceMode, setCoherenceMode] = useState<'coherent' | 'incoherent'>('coherent');
  const [amplitude1, setAmplitude1] = useState<number>(30); // px
  const [amplitude2, setAmplitude2] = useState<number>(30); // px
  const [phaseDiffDeg, setPhaseDiffDeg] = useState<number>(0); // 0 to 360 degrees
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [timeTick, setTimeTick] = useState<number>(0);

  const animRef = useRef<number | null>(null);

  // Incoherent random phase fluctuation state
  const [incoherentPhase, setIncoherentPhase] = useState<number>(0);

  useEffect(() => {
    if (!isPlaying) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    const step = () => {
      setTimeTick((prev) => (prev + 0.06) % (2 * Math.PI));
      if (coherenceMode === 'incoherent') {
        // Randomly walk phase
        setIncoherentPhase((prev) => (prev + (Math.random() - 0.5) * 0.4) % (2 * Math.PI));
      }
      animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, coherenceMode]);

  const activePhaseRad = useMemo(() => {
    if (coherenceMode === 'incoherent') {
      return incoherentPhase;
    }
    return (phaseDiffDeg * Math.PI) / 180;
  }, [coherenceMode, phaseDiffDeg, incoherentPhase]);

  // Resultant Amplitude and Intensity
  const { resultantAmp, intensity, stateName } = useMemo(() => {
    const cosVal = Math.cos(activePhaseRad);
    const aSquared = amplitude1 * amplitude1 + amplitude2 * amplitude2 + 2 * amplitude1 * amplitude2 * cosVal;
    const a = Math.sqrt(Math.max(0, aSquared));

    // Intensities proportional to square of amplitudes
    const I1 = (amplitude1 / 30) ** 2;
    const I2 = (amplitude2 / 30) ** 2;
    const I_coherent = I1 + I2 + 2 * Math.sqrt(I1 * I2) * cosVal;
    const I_incoherent = I1 + I2;

    const netIntensity = coherenceMode === 'coherent' ? I_coherent : I_incoherent;

    let sName = 'Intermediate Phase';
    if (coherenceMode === 'incoherent') {
      sName = 'Incoherent Addition ⟨I⟩ = I₁ + I₂';
    } else if (Math.abs(phaseDiffDeg - 0) < 15 || Math.abs(phaseDiffDeg - 360) < 15) {
      sName = 'Constructive Interference (In Phase)';
    } else if (Math.abs(phaseDiffDeg - 180) < 15) {
      sName = 'Destructive Interference (Out of Phase)';
    }

    return {
      resultantAmp: a,
      intensity: netIntensity,
      stateName: sName
    };
  }, [amplitude1, amplitude2, activePhaseRad, coherenceMode, phaseDiffDeg]);

  const handleReset = () => {
    setAmplitude1(30);
    setAmplitude2(30);
    setPhaseDiffDeg(0);
    setCoherenceMode('coherent');
    setIsPlaying(true);
  };

  // SVG dimensions
  const svgWidth = 640;
  const svgHeight = 280;

  // Wave points generator
  const numPoints = 120;
  const waveLengthPx = 180;
  const k = (2 * Math.PI) / waveLengthPx;

  const wavePoints1: string[] = [];
  const wavePoints2: string[] = [];
  const waveResult: string[] = [];

  const yCenter1 = 60;
  const yCenter2 = 140;
  const yCenterRes = 220;

  for (let i = 0; i <= numPoints; i++) {
    const x = (i / numPoints) * (svgWidth - 200) + 20;
    const y1 = yCenter1 - amplitude1 * 0.7 * Math.cos(k * x - timeTick * 2);
    const y2 = yCenter2 - amplitude2 * 0.7 * Math.cos(k * x - timeTick * 2 + activePhaseRad);
    const yRes = yCenterRes - (amplitude1 * 0.7 * Math.cos(k * x - timeTick * 2) + amplitude2 * 0.7 * Math.cos(k * x - timeTick * 2 + activePhaseRad));

    wavePoints1.push(`${x},${y1}`);
    wavePoints2.push(`${x},${y2}`);
    waveResult.push(`${x},${yRes}`);
  }

  // Phasor Diagram in the right panel (x: 480 to 620, y: 40 to 180)
  const phasorCenterX = 540;
  const phasorCenterY = 110;
  const phasorScale = 0.8;

  const p1_X = phasorCenterX + amplitude1 * phasorScale;
  const p1_Y = phasorCenterY;

  const p2_X = p1_X + amplitude2 * phasorScale * Math.cos(-activePhaseRad);
  const p2_Y = p1_Y + amplitude2 * phasorScale * Math.sin(-activePhaseRad);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-emerald-500/20 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Virtual Lab • Simulation 24.03</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
            Wave Superposition, Phasor Addition & Coherence Lab
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Explore continuous wave addition, constructive and destructive cancellation, phasor vector synthesis, and the difference between coherent and incoherent beams.
          </p>
        </div>

        {/* Coherence Mode Toggle */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => setCoherenceMode('coherent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              coherenceMode === 'coherent'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Coherent (Constant φ)
          </button>
          <button
            onClick={() => setCoherenceMode('incoherent')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
              coherenceMode === 'incoherent'
                ? 'bg-rose-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Incoherent (Random Phase)
          </button>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-black/40 border border-white/5 text-xs">
        {/* Phase Difference Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Phase Difference (φ):</span>
            <span className="text-emerald-400 font-bold">
              {coherenceMode === 'coherent' ? `${phaseDiffDeg}°` : 'Fluctuating'}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={5}
            disabled={coherenceMode === 'incoherent'}
            value={phaseDiffDeg}
            onChange={(e) => setPhaseDiffDeg(parseInt(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer disabled:opacity-40"
          />
        </div>

        {/* Amplitude 1 */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wave 1 Amplitude (A₁):</span>
            <span className="text-cyan-400 font-bold">{(amplitude1 / 30).toFixed(1)} A₀</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={2}
            value={amplitude1}
            onChange={(e) => setAmplitude1(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Amplitude 2 */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-slate-300 font-mono">
            <span>Wave 2 Amplitude (A₂):</span>
            <span className="text-violet-400 font-bold">{(amplitude2 / 30).toFixed(1)} A₀</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={2}
            value={amplitude2}
            onChange={(e) => setAmplitude2(parseInt(e.target.value))}
            className="w-full accent-violet-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Quick Phase Presets */}
      {coherenceMode === 'coherent' && (
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Quick Phase Presets:</span>
          <button
            onClick={() => setPhaseDiffDeg(0)}
            className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 cursor-pointer"
          >
            0° (Max Constructive)
          </button>
          <button
            onClick={() => setPhaseDiffDeg(90)}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 cursor-pointer"
          >
            90° (Quadrature)
          </button>
          <button
            onClick={() => setPhaseDiffDeg(180)}
            className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 cursor-pointer"
          >
            180° (Complete Destructive)
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="ml-auto px-3 py-1 rounded-lg bg-slate-800 text-slate-200 hover:text-white transition cursor-pointer flex items-center gap-1"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      )}

      {/* SVG Canvas Simulator */}
      <div className="relative rounded-2xl overflow-hidden bg-[#030616] border border-white/10 p-2 sm:p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[360px] select-none"
        >
          {/* Grid lines and axes */}
          <line x1="20" y1={yCenter1} x2="440" y2={yCenter1} stroke="rgba(255,255,255,0.08)" strokeDasharray="3,3" />
          <line x1="20" y1={yCenter2} x2="440" y2={yCenter2} stroke="rgba(255,255,255,0.08)" strokeDasharray="3,3" />
          <line x1="20" y1={yCenterRes} x2="440" y2={yCenterRes} stroke="rgba(255,255,255,0.12)" strokeDasharray="3,3" />

          {/* Dividing border between Waveform and Phasor panel */}
          <line x1="460" y1="15" x2="460" y2={svgHeight - 15} stroke="rgba(255,255,255,0.1)" />

          {/* Waveform Labels */}
          <text x="25" y={yCenter1 - 25} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Wave 1: E₁ = A₁ cos(ωt)
          </text>
          <text x="25" y={yCenter2 - 25} fill="#a78bfa" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Wave 2: E₂ = A₂ cos(ωt + φ)
          </text>
          <text x="25" y={yCenterRes - 35} fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
            Resultant: E = E₁ + E₂ = A cos(ωt + θ)
          </text>

          {/* Dynamic Waveform Paths */}
          <polyline points={wavePoints1.join(' ')} fill="none" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.8" />
          <polyline points={wavePoints2.join(' ')} fill="none" stroke="#a78bfa" strokeWidth="2" strokeOpacity="0.8" />
          <polyline points={waveResult.join(' ')} fill="none" stroke="#10b981" strokeWidth="3.2" strokeLinecap="round" />

          {/* Phasor Vector Panel (Right) */}
          <text x="540" y="28" fill="#f59e0b" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            Phasor Diagram
          </text>
          {/* Reference Circle */}
          <circle cx={phasorCenterX} cy={phasorCenterY} r="50" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3,3" />

          {/* Vector A1 (horizontal cyan) */}
          <line x1={phasorCenterX} y1={phasorCenterY} x2={p1_X} y2={p1_Y} stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx={p1_X} cy={p1_Y} r="3" fill="#38bdf8" />
          <text x={phasorCenterX + (amplitude1 * phasorScale) / 2} y={phasorCenterY + 14} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle">
            A₁
          </text>

          {/* Vector A2 (from tip of A1, violet) */}
          <line x1={p1_X} y1={p1_Y} x2={p2_X} y2={p2_Y} stroke="#a78bfa" strokeWidth="2.5" />
          <circle cx={p2_X} cy={p2_Y} r="3" fill="#a78bfa" />
          <text x={(p1_X + p2_X) / 2 + 8} y={(p1_Y + p2_Y) / 2 - 8} fill="#a78bfa" fontSize="10" fontFamily="monospace">
            A₂
          </text>

          {/* Resultant Vector A (from origin to tip of A2, green) */}
          <line x1={phasorCenterX} y1={phasorCenterY} x2={p2_X} y2={p2_Y} stroke="#10b981" strokeWidth="3" />
          <circle cx={p2_X} cy={p2_Y} r="4" fill="#10b981" />
          <text x={phasorCenterX - 14} y={phasorCenterY - 14} fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
            A
          </text>

          {/* Intensity Bar in Phasor Panel */}
          <g transform={`translate(${phasorCenterX - 50}, 195)`}>
            <text x="50" y="12" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
              Intensity I ∝ A²
            </text>
            <rect x="0" y="20" width="100" height="14" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect
              x="0"
              y="20"
              width={Math.min(100, (intensity / 4.0) * 100)}
              height="14"
              rx="4"
              fill={coherenceMode === 'incoherent' ? '#f43f5e' : '#10b981'}
            />
            <text x="50" y="31" fill="#ffffff" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {intensity.toFixed(2)} I₀
            </text>
          </g>
        </svg>

        {/* Live Mathematical Telemetry */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10 text-[11px] font-mono">
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">State:</span>
            <span className="text-emerald-400 font-bold truncate block">{stateName}</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Phase Difference φ:</span>
            <span className="text-amber-400 font-bold">{coherenceMode === 'coherent' ? `${phaseDiffDeg}°` : `${((incoherentPhase * 180) / Math.PI).toFixed(0)}° (Random)`}</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Resultant Amp A:</span>
            <span className="text-cyan-400 font-bold">{(resultantAmp / 30).toFixed(2)} A₀</span>
          </div>
          <div className="p-2 rounded-lg bg-black/50 border border-white/5">
            <span className="text-slate-400 block">Total Intensity I:</span>
            <span className="text-emerald-300 font-bold">{intensity.toFixed(2)} I₀</span>
          </div>
        </div>
      </div>

      {/* Epistemological Summary Callout */}
      <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
        <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white block mb-0.5 font-heading">
            Crucial Distinction: Coherent vs. Incoherent Superposition
          </span>
          When waves are <strong>coherent</strong>, their phase difference <InlineMath math="\phi" /> remains constant in time. The fields interfere constructively (<InlineMath math="I_{\max} = 4I_0" />) or destructively (<InlineMath math="I_{\min} = 0" />) via the cross-term <InlineMath math="2\sqrt{I_1 I_2}\cos\phi" />. When waves are <strong>incoherent</strong> (e.g., from two separate light bulbs), their phases fluctuate randomly on picosecond timescales. The time-average <InlineMath math="\langle\cos\phi\rangle = 0" />, so the cross-term disappears and intensities add directly: <InlineMath math="\boxed{\langle I\rangle = I_1 + I_2 = 2I_0}" />!
        </div>
      </div>
    </div>
  );
};
