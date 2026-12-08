'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Sparkles, RefreshCw, Layers, Compass, ArrowRight, Grid, AlertTriangle } from 'lucide-react';

export function InlineMath({ math }: { math: string }) {
  const html = katex.renderToString(math, {
    throwOnError: false,
    displayMode: false
  });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ equation }: { equation: string }) {
  const html = katex.renderToString(equation, {
    throwOnError: false,
    displayMode: true
  });
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

// -----------------------------------------------------------------------------
// 1. Epsilon-Delta Definition of Limit Visualizer
// -----------------------------------------------------------------------------
export function EpsilonDeltaLimitVisualizer() {
  const [epsilon, setEpsilon] = useState<number>(0.8);
  // Function: f(x) = 2x - 1, limit at a = 2 is L = 3.
  // |(2x - 1) - 3| < eps <=> 2|x - 2| < eps <=> |x - 2| < eps / 2 = delta.
  const a = 2;
  const L = 3;
  const delta = epsilon / 2;

  const originX = 60;
  const originY = 180;
  const scaleX = 40;
  const scaleY = 30;

  const screenA = originX + a * scaleX;
  const screenL = originY - L * scaleY;

  const screenEps = epsilon * scaleY;
  const screenDelta = delta * scaleX;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Formal ε–δ Definition of Limit Simulator
            </h4>
            <p className="text-[11px] text-white/50">
              Target: <InlineMath math="\lim_{x \to 2} (2x - 1) = 3" /> with bound <InlineMath math="\delta = \epsilon / 2" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Visualization */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="220" viewBox="0 0 280 220" className="overflow-visible">
            {/* Horizontal ε Corridor (amber band) */}
            <rect
              x="30"
              y={screenL - screenEps}
              width="240"
              height={2 * screenEps}
              fill="#F59E0B"
              fillOpacity="0.12"
              stroke="#F59E0B"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
            {/* Vertical δ Corridor (cyan band) */}
            <rect
              x={screenA - screenDelta}
              y="20"
              width={2 * screenDelta}
              height="180"
              fill="#06B6D4"
              fillOpacity="0.12"
              stroke="#06B6D4"
              strokeWidth="1"
              strokeDasharray="3,3"
            />

            {/* Axes */}
            <line x1="30" y1={originY} x2="270" y2={originY} stroke="#334155" strokeWidth="1.5" />
            <line x1={originX} y1="20" x2={originX} y2="200" stroke="#334155" strokeWidth="1.5" />

            {/* Curve: y = 2x - 1 */}
            <line
              x1={originX + 0 * scaleX}
              y1={originY - (-1) * scaleY}
              x2={originX + 4.5 * scaleX}
              y2={originY - (8) * scaleY}
              stroke="#EC4899"
              strokeWidth="2.5"
            />

            {/* Target Point (a, L) */}
            <circle cx={screenA} cy={screenL} r="4" fill="#38BDF8" />
            <text x={screenA + 6} y={screenL - 6} fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="bold">
              (2, 3)
            </text>

            {/* L label */}
            <text x="32" y={screenL + 4} fill="#F59E0B" fontSize="9" fontFamily="monospace">
              L=3
            </text>
            <text x={screenA - 4} y="195" fill="#06B6D4" fontSize="9" fontFamily="monospace">
              a=2
            </text>
          </svg>
        </div>

        {/* Sliders & Proof Details */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Tolerance Window (ε):</span>
              <span className="font-mono text-amber-300 font-bold">{epsilon.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="1.5"
              step="0.05"
              value={epsilon}
              onChange={(e) => setEpsilon(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2 font-mono">
            <div className="flex justify-between items-center text-cyan-300">
              <span>Required Input Window (δ):</span>
              <strong>δ = ε/2 = {delta.toFixed(3)}</strong>
            </div>
            <div className="text-[11px] text-white/70 space-y-1 pt-1 border-t border-white/10">
              <div>Output Corridor: 3 - {epsilon.toFixed(2)} &lt; f(x) &lt; 3 + {epsilon.toFixed(2)}</div>
              <div>Input Window: 2 - {delta.toFixed(2)} &lt; x &lt; 2 + {delta.toFixed(2)}</div>
            </div>
          </div>

          <p className="text-[10px] text-white/50 leading-relaxed">
            For every challenge ε &gt; 0, we can produce a δ = ε/2 &gt; 0 such that whenever 0 &lt; |x - 2| &lt; δ, we strictly guarantee |f(x) - 3| &lt; ε.
          </p>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. Standard Trigonometric Limit Squeeze Visualizer (sin x / x -> 1)
// -----------------------------------------------------------------------------
export function StandardTrigLimitSqueezeVisualizer() {
  const [xVal, setXVal] = useState<number>(0.4);

  const sinX = Math.sin(xVal);
  const ratio = xVal !== 0 ? sinX / xVal : 1;
  const cosX = Math.cos(xVal);

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Squeeze Theorem &amp; The Fundamental Limit <InlineMath math="\lim_{x \to 0} \frac{\sin x}{x} = 1" />
            </h4>
            <p className="text-[11px] text-white/50">
              Geometric unit circle squeeze: <InlineMath math="\cos x < \frac{\sin x}{x} < 1 \implies \lim_{x \to 0} \frac{\sin x}{x} = 1" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Sliders */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Radian Angle (x → 0):</span>
              <span className="font-mono text-cyan-300 font-bold">{xVal.toFixed(3)} rad</span>
            </div>
            <input
              type="range"
              min="0.01"
              max="1.2"
              step="0.01"
              value={xVal}
              onChange={(e) => setXVal(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono">
            <button
              onClick={() => setXVal(1.0)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              x = 1.0 rad
            </button>
            <button
              onClick={() => setXVal(0.3)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              x = 0.3 rad
            </button>
            <button
              onClick={() => setXVal(0.02)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              x → 0.02 rad
            </button>
          </div>
        </div>

        {/* Squeeze sandwich gauge */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5 font-mono">
          <div className="flex justify-between items-center text-amber-300">
            <span>Lower Squeeze Bound cos(x):</span>
            <strong>{cosX.toFixed(5)}</strong>
          </div>
          <div className="flex justify-between items-center text-emerald-300 font-bold text-sm">
            <span>Ratio sin(x) / x:</span>
            <strong>{ratio.toFixed(5)}</strong>
          </div>
          <div className="flex justify-between items-center text-cyan-300">
            <span>Upper Squeeze Bound 1:</span>
            <strong>1.00000</strong>
          </div>

          <div className="pt-2 border-t border-white/10 text-[11px] text-white/60 leading-relaxed">
            As x → 0, cos(x) → 1 and the upper bound is 1. By the Sandwich (Squeeze) Theorem, the ratio between them is forced to exactly 1.
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. Discontinuity Types Visualizer
// -----------------------------------------------------------------------------
export function DiscontinuityTypesVisualizer() {
  const [discontinuityType, setDiscontinuityType] = useState<'removable' | 'jump' | 'infinite'>('removable');

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Classification of Discontinuities (Removable, Jump &amp; Infinite)
            </h4>
            <p className="text-[11px] text-white/50">
              Continuity requires <InlineMath math="\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)" />
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-lg border border-white/10 text-xs">
          <button
            onClick={() => setDiscontinuityType('removable')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              discontinuityType === 'removable' ? 'bg-cyan-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Removable Hole
          </button>
          <button
            onClick={() => setDiscontinuityType('jump')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              discontinuityType === 'jump' ? 'bg-purple-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Jump Step
          </button>
          <button
            onClick={() => setDiscontinuityType('infinite')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              discontinuityType === 'infinite' ? 'bg-pink-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Infinite Asymptote
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Drawing of the discontinuity */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="180" viewBox="0 0 280 180" className="overflow-visible">
            {/* Coordinate axes */}
            <line x1="20" y1="120" x2="260" y2="120" stroke="#334155" strokeWidth="1" />
            <line x1="140" y1="20" x2="140" y2="160" stroke="#334155" strokeWidth="1" />

            {discontinuityType === 'removable' && (
              <>
                {/* Straight line with hollow circle at x = 140, y = 60 */}
                <line x1="40" y1="130" x2="135" y2="63" stroke="#06B6D4" strokeWidth="3" />
                <line x1="145" y1="57" x2="240" y2="-10" stroke="#06B6D4" strokeWidth="3" />
                <circle cx="140" cy="60" r="4.5" fill="#080C1F" stroke="#06B6D4" strokeWidth="2.5" />
                {/* Isolated point above */}
                <circle cx="140" cy="30" r="4" fill="#F59E0B" />
                <text x="148" y="34" fill="#F59E0B" fontSize="9" fontFamily="monospace">
                  f(a) = 4
                </text>
                <text x="148" y="64" fill="#06B6D4" fontSize="9" fontFamily="monospace">
                  lim = 2.5
                </text>
              </>
            )}

            {discontinuityType === 'jump' && (
              <>
                {/* Left ray ending at solid dot */}
                <line x1="40" y1="100" x2="140" y2="100" stroke="#A855F7" strokeWidth="3" />
                <circle cx="140" cy="100" r="4" fill="#A855F7" />
                {/* Right ray starting at hollow circle higher up */}
                <line x1="140" y1="50" x2="240" y2="50" stroke="#A855F7" strokeWidth="3" />
                <circle cx="140" cy="50" r="4.5" fill="#080C1F" stroke="#A855F7" strokeWidth="2.5" />
                <text x="70" y="90" fill="#A855F7" fontSize="10" fontFamily="monospace">
                  LHL = 1
                </text>
                <text x="160" y="42" fill="#A855F7" fontSize="10" fontFamily="monospace">
                  RHL = 3
                </text>
              </>
            )}

            {discontinuityType === 'infinite' && (
              <>
                {/* Asymptote dashed line */}
                <line x1="140" y1="20" x2="140" y2="160" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="3,3" />
                {/* 1/x style branches */}
                <path d="M 40 130 Q 130 135 136 175" fill="none" stroke="#EC4899" strokeWidth="2.5" />
                <path d="M 144 25 Q 150 105 240 115" fill="none" stroke="#EC4899" strokeWidth="2.5" />
                <text x="146" y="35" fill="#EC4899" fontSize="9" fontFamily="monospace">
                  x = a (Asymptote)
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Diagnosis details */}
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1.5 font-mono">
            <span className="text-cyan-300 font-bold block uppercase text-[11px]">
              {discontinuityType === 'removable' && 'Removable Discontinuity'}
              {discontinuityType === 'jump' && 'Jump Discontinuity (First Kind)'}
              {discontinuityType === 'infinite' && 'Infinite Discontinuity (Second Kind)'}
            </span>
            <div className="text-white/70 text-[11px] leading-relaxed">
              {discontinuityType === 'removable' && (
                <>LHL = RHL = L, but f(a) ≠ L (or f(a) undefined). Can be removed by defining f(a) = L.</>
              )}
              {discontinuityType === 'jump' && (
                <>LHL and RHL both exist as finite numbers, but LHL ≠ RHL. Jump gap = |RHL - LHL|.</>
              )}
              {discontinuityType === 'infinite' && (
                <>At least one of the one-sided limits diverges to +∞ or -∞ (vertical asymptote).</>
              )}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-white/60 text-[11px]">
            <strong>IISER Exam Key:</strong> In parameter continuity problems, find LHL and RHL in terms of unknown constants and equate them to f(a).
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. Intermediate Value Theorem (IVT) Visualizer
// -----------------------------------------------------------------------------
export function IntermediateValueTheoremVisualizer() {
  const [kVal, setKVal] = useState<number>(2.5);

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Intermediate Value Theorem (IVT) Root Existence Guarantee
            </h4>
            <p className="text-[11px] text-white/50">
              If f is continuous on [a, b], then for any k between f(a) and f(b), there exists c ∈ (a, b) such that f(c) = k.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* SVG Drawing */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="180" viewBox="0 0 280 180" className="overflow-visible">
            {/* Axes */}
            <line x1="30" y1="150" x2="260" y2="150" stroke="#334155" strokeWidth="1" />
            <line x1="50" y1="20" x2="50" y2="160" stroke="#334155" strokeWidth="1" />

            {/* Horizontal target line y = k */}
            {/* Let kVal map to y = 150 - kVal * 25 */}
            {(() => {
              const lineY = 150 - kVal * 25;
              return (
                <>
                  <line x1="40" y1={lineY} x2="250" y2={lineY} stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
                  <text x="254" y={lineY + 4} fill="#F59E0B" fontSize="9" fontFamily="monospace">
                    y = {kVal.toFixed(1)}
                  </text>
                </>
              );
            })()}

            {/* Continuous curve from (70, 130) [f(a)=1] to (220, 30) [f(b)=4.8] */}
            <path
              d="M 70 130 C 110 140 130 80 220 30"
              fill="none"
              stroke="#06B6D4"
              strokeWidth="3"
            />

            {/* Endpoints */}
            <circle cx="70" cy="130" r="4" fill="#06B6D4" />
            <text x="60" y="145" fill="#06B6D4" fontSize="10" fontFamily="monospace">
              (a, f(a))
            </text>

            <circle cx="220" cy="30" r="4" fill="#06B6D4" />
            <text x="200" y="24" fill="#06B6D4" fontSize="10" fontFamily="monospace">
              (b, f(b))
            </text>
          </svg>
        </div>

        {/* Sliders & Theorem Insights */}
        <div className="space-y-3.5">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Intermediate Value (k):</span>
              <span className="font-mono text-amber-300 font-bold">{kVal.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="1.2"
              max="4.5"
              step="0.1"
              value={kVal}
              onChange={(e) => setKVal(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2 text-[11px] text-white/70 leading-relaxed font-mono">
            <span className="text-emerald-300 font-bold block">Bolzano’s Root Corollary:</span>
            If f(a) &lt; 0 and f(b) &gt; 0 for a continuous function on [a, b], taking k = 0 guarantees at least one real root c ∈ (a, b) such that f(c) = 0.
          </div>
        </div>
      </div>
    </div>
  );
}
