import React, { useState, useId } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Waves, Sparkles, CheckCircle2, XCircle, RefreshCw, Info } from 'lucide-react';

export const DeBroglieStandingWaveLab: React.FC = () => {
  const gradientId = useId();
  const [n, setN] = useState<number>(4);
  const [isQuantized, setIsQuantized] = useState<boolean>(true);
  const [fractionOffset, setFractionOffset] = useState<number>(0.35); // offset when not quantized
  const [phaseAnimation, setPhaseAnimation] = useState<number>(0);

  const effectiveN = isQuantized ? n : n + fractionOffset;

  // SVG coordinate parameters
  const svgSize = 360;
  const cx = svgSize / 2;
  const cy = svgSize / 2;
  const baseRadius = 110;
  const waveAmplitude = 14;

  // Generate standing wave points around circle:
  // r(theta) = baseRadius + waveAmplitude * sin(effectiveN * theta)
  const numPoints = 180;
  const wavePoints: [number, number][] = [];

  for (let i = 0; i <= numPoints; i++) {
    const theta = (i / numPoints) * 2 * Math.PI;
    const r = baseRadius + waveAmplitude * Math.sin(effectiveN * theta);
    const x = cx + r * Math.cos(theta);
    const y = cy + r * Math.sin(theta);
    wavePoints.push([x, y]);
  }

  const wavePathD = wavePoints.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt[0]} ${pt[1]}` : `${acc} L ${pt[0]} ${pt[1]}`;
  }, '');

  // Calculate nodes count
  const nodeCount = isQuantized ? 2 * n : 0;

  return (
    <div className="p-5 rounded-2xl bg-[#070B1E] border border-cyan-500/20 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <Waves className="w-3.5 h-3.5" />
            Interactive De Broglie Standing Wave &amp; Quantisation Lab
          </span>
          <h4 className="text-base font-bold text-white mt-0.5">
            Phase Matching, Destructive Interference &amp; Bohr&apos;s Second Postulate
          </h4>
        </div>

        {/* Quantized vs Non-Quantized Toggle */}
        <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setIsQuantized(true)}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition cursor-pointer flex items-center gap-1.5 ${
              isQuantized
                ? 'bg-emerald-500 text-black font-bold shadow-md shadow-emerald-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Quantized (Integer n)
          </button>
          <button
            onClick={() => setIsQuantized(false)}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition cursor-pointer flex items-center gap-1.5 ${
              !isQuantized
                ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            Non-Quantized (Mismatched)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: SVG Circular Standing Wave (6 cols) */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative rounded-2xl bg-[#040612] border border-white/10 p-3 shadow-inner w-full max-w-[360px] flex justify-center">
            <svg viewBox={`0 0 ${svgSize} ${svgSize}`} className="w-[300px] h-[300px] select-none">
              <defs>
                <radialGradient id={`coreGlow-${gradientId}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="1" />
                  <stop offset="50%" stopColor="#D97706" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#78350F" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Equilibrium Classical Circular Orbit (dashed) */}
              <circle
                cx={cx}
                cy={cy}
                r={baseRadius}
                fill="none"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeOpacity="0.5"
              />
              <text x={cx} y={cy - baseRadius - 8} textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">
                Equilibrium Orbit 2πr_n
              </text>

              {/* Central Nucleus */}
              <circle cx={cx} cy={cy} r="18" fill={`url(#coreGlow-${gradientId})`} />
              <circle cx={cx} cy={cy} r="8" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="1.5" />
              <text x={cx} y={cy + 3} textAnchor="middle" fill="#000000" fontSize="8" fontWeight="bold" fontFamily="monospace">
                +Ze
              </text>

              {/* De Broglie Matter Wave Path */}
              <path
                d={wavePathD}
                fill="none"
                stroke={isQuantized ? '#10B981' : '#F43F5E'}
                strokeWidth={isQuantized ? '3' : '2'}
                strokeLinecap="round"
                strokeDasharray={isQuantized ? 'none' : '4 3'}
              />

              {/* If Mismatched: Show Phase Gap Discontinuity Marker at θ = 0 */}
              {!isQuantized && (
                <g transform={`translate(${cx + baseRadius}, ${cy})`}>
                  <circle cx="0" cy="0" r="7" fill="#F43F5E" fillOpacity="0.4" stroke="#F43F5E" strokeWidth="2" />
                  <line x1="-10" y1="-10" x2="10" y2="10" stroke="#FFFFFF" strokeWidth="2" />
                  <line x1="10" y1="-10" x2="-10" y2="10" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="14" y="4" fill="#F43F5E" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    Phase Mismatch!
                  </text>
                </g>
              )}

              {/* Visual Node Indicators (if quantized) */}
              {isQuantized &&
                Array.from({ length: 2 * n }).map((_, idx) => {
                  const angle = (idx * Math.PI) / n;
                  const nx = cx + baseRadius * Math.cos(angle);
                  const ny = cy + baseRadius * Math.sin(angle);
                  return (
                    <circle
                      key={idx}
                      cx={nx}
                      cy={ny}
                      r="3.5"
                      fill="#38BDF8"
                      stroke="#0F172A"
                      strokeWidth="1"
                    />
                  );
                })}
            </svg>

            {/* Standing Wave Badge */}
            <div className="absolute bottom-2 left-2 right-2 text-center text-[10px] font-mono py-1 px-2 rounded-lg border bg-slate-900/90 backdrop-blur-sm">
              {isQuantized ? (
                <span className="text-emerald-400 font-bold">
                  Resonant Standing Wave &bull; {n} Wavelengths &bull; {nodeCount} Stationary Nodes
                </span>
              ) : (
                <span className="text-rose-400 font-bold">
                  Destructive Interference &bull; Fractional Waves (n={effectiveN.toFixed(2)}) &bull; Wave Extinction
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Quantum State Selector & Mathematical Derivation (6 cols) */}
        <div className="lg:col-span-6 space-y-3">
          {/* Slider for n */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex justify-between items-center font-mono">
              <span className="text-xs text-slate-300 font-semibold">
                Integer Quantum Orbit (<InlineMath math="n" />):
              </span>
              <span className="text-base text-cyan-400 font-bold bg-cyan-400/10 px-2.5 py-0.5 rounded border border-cyan-400/30">
                n = {n}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>n = 1 (1 wave)</span>
              <span>n = 2 (2 waves)</span>
              <span>n = 3</span>
              <span>n = 4</span>
              <span>n = 5</span>
              <span>n = 6</span>
            </div>
          </div>

          {/* If Non-Quantized: Mismatch Slider */}
          {!isQuantized && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-rose-300 font-semibold">Non-Integer Phase Deviation:</span>
                <span className="text-rose-400 font-bold font-mono">Δn = +{fractionOffset.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.85"
                step="0.05"
                value={fractionOffset}
                onChange={(e) => setFractionOffset(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <div className="text-[10px] text-rose-300/80 leading-tight">
                Fractional waves create a phase difference of <InlineMath math="\Delta \phi = 2\pi(\Delta n) \ne 0" /> upon completing one lap.
                Crests cancel troughs over successive orbits, dissipating the electron probability wave!
              </div>
            </div>
          )}

          {/* Mathematical Proof Steps Card */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-2 text-xs">
            <div className="text-[11px] font-mono uppercase text-amber-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              De Broglie&apos;s Mathematical Unification
            </div>
            <div className="space-y-1 text-slate-300 font-mono leading-relaxed">
              <div>1. Constructive interference condition on circle:</div>
              <div className="text-cyan-300 font-bold pl-3">
                <InlineMath math="2\pi r_n = n \lambda_n \quad (n = 1, 2, 3, \dots)" />
              </div>
              <div>2. Substitute de Broglie wavelength <InlineMath math="\lambda = \frac{h}{p} = \frac{h}{m v}" />:</div>
              <div className="text-cyan-300 font-bold pl-3">
                <InlineMath math="2\pi r_n = n \left(\frac{h}{m v_n}\right)" />
              </div>
              <div>3. Rearrange into orbital angular momentum:</div>
              <div className="text-emerald-400 font-bold pl-3 text-sm">
                <InlineMath math="m v_n r_n = \frac{n h}{2\pi} = n \hbar" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Concept Trap Callout */}
      <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200/90 leading-relaxed flex items-start gap-2.5">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong>IISER Key Takeaway:</strong> In the <InlineMath math="n" />-th Bohr orbit, exactly <InlineMath math="n" /> full de Broglie wavelengths fit the circumference (<InlineMath math="2\pi r_n = n\lambda" />), and there are exactly <InlineMath math="2n" /> nodes! Notice that the de Broglie wavelength itself scales as <InlineMath math="\lambda_n = \frac{2\pi r_n}{n} \propto \frac{n^2/Z}{n} \propto \frac{n}{Z}" />, increasing linearly with <InlineMath math="n" />!
        </div>
      </div>
    </div>
  );
};
