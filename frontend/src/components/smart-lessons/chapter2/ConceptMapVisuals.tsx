'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

/* ── KaTeX Math Expression Component (Larger, Readable Math & Generous Room) ── */
export function MathExpression({ latex }: { latex: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return null;
    }
  }, [latex]);

  if (!html) return <code className="font-mono text-sky-200 text-xs sm:text-sm">{latex}</code>;
  return (
    <div
      className="text-white text-xs sm:text-base py-1.5 max-w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] text-center sm:text-left leading-relaxed block w-full"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── Inline KaTeX Math Renderer ─────────────────────────────────────────── */
export function InlineMath({ latex }: { latex: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return null;
    }
  }, [latex]);

  if (!html) return <span className="font-mono text-sky-200 text-xs sm:text-sm">{latex}</span>;
  return <span dangerouslySetInnerHTML={{ __html: html }} className="inline-block text-xs sm:text-sm" />;
}

/* ── 1. Position–Time: Constant Positive Velocity Graph ─────────────────── */
export function XtPositiveVelocityGraph() {
  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 170 120" className="w-36 h-28 flex-shrink-0" aria-label="Position-time constant positive velocity">
        {/* Axes */}
        <line x1="25" y1="100" x2="160" y2="100" stroke="#475569" strokeWidth="1.5" />
        <line x1="25" y1="100" x2="25" y2="15" stroke="#475569" strokeWidth="1.5" />
        <text x="155" y="112" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">t (s)</text>
        <text x="12" y="20" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">x (m)</text>
        
        {/* Line */}
        <line x1="25" y1="85" x2="145" y2="25" stroke="#38BDF8" strokeWidth="2.5" />
        
        {/* Slope Triangle */}
        <line x1="75" y1="60" x2="115" y2="60" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="115" y1="60" x2="115" y2="40" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 2" />
        <text x="90" y="70" fill="#F59E0B" fontSize="8" fontFamily="sans-serif">Δt</text>
        <text x="120" y="52" fill="#F59E0B" fontSize="8" fontFamily="sans-serif">Δx</text>
        
        {/* Label */}
        <circle cx="145" cy="25" r="3" fill="#38BDF8" />
        <text x="50" y="22" fill="#38BDF8" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">Slope = v &gt; 0</text>
      </svg>
      <div className="space-y-1 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          Position–time graph: Constant positive velocity
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          A straight line with a constant positive slope indicates uniform motion along the <span className="font-mono text-sky-300">+x</span> direction. Velocity is constant: <span className="font-mono text-amber-300">v = Δx/Δt = const &gt; 0</span>.
        </p>
      </div>
    </div>
  );
}

/* ── 2. Position–Time: Negative Velocity Graph ──────────────────────────── */
export function XtNegativeVelocityGraph() {
  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 170 120" className="w-36 h-28 flex-shrink-0" aria-label="Position-time constant negative velocity">
        {/* Axes */}
        <line x1="25" y1="100" x2="160" y2="100" stroke="#475569" strokeWidth="1.5" />
        <line x1="25" y1="100" x2="25" y2="15" stroke="#475569" strokeWidth="1.5" />
        <text x="155" y="112" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">t (s)</text>
        <text x="12" y="20" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">x (m)</text>
        
        {/* Line */}
        <line x1="25" y1="30" x2="145" y2="90" stroke="#FB7185" strokeWidth="2.5" />
        
        {/* Points */}
        <circle cx="25" cy="30" r="3" fill="#FB7185" />
        <circle cx="145" cy="90" r="3" fill="#FB7185" />
        
        {/* Label */}
        <text x="45" y="45" fill="#FB7185" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">Slope = v &lt; 0</text>
        <text x="75" y="108" fill="#94A3B8" fontSize="8" fontFamily="sans-serif">Moving toward -x</text>
      </svg>
      <div className="space-y-1 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          Position–time graph: Constant negative velocity
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          A straight line sloping downward represents an object moving toward the negative coordinate direction. Slope is negative: <span className="font-mono text-rose-300">v &lt; 0</span>, but speed <span className="font-mono text-slate-200">|v|</span> is positive.
        </p>
      </div>
    </div>
  );
}

/* ── 3. Position–Time: Turning Point (Direction Reversal) ────────────────── */
export function XtTurningPointGraph() {
  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 170 120" className="w-36 h-28 flex-shrink-0" aria-label="Position-time turning point diagram">
        {/* Axes */}
        <line x1="20" y1="100" x2="160" y2="100" stroke="#475569" strokeWidth="1.5" />
        <line x1="20" y1="100" x2="20" y2="15" stroke="#475569" strokeWidth="1.5" />
        <text x="155" y="112" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">t</text>
        <text x="10" y="20" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">x</text>
        
        {/* Parabola: drops then rises */}
        <path d="M 25,35 Q 85,95 145,35" fill="none" stroke="#A78BFA" strokeWidth="2.5" />
        
        {/* Horizontal Tangent at minimum */}
        <line x1="60" y1="80" x2="110" y2="80" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="85" cy="80" r="3.5" fill="#F59E0B" />
        
        {/* Annotations */}
        <text x="65" y="93" fill="#F59E0B" fontSize="8" fontWeight="600" fontFamily="sans-serif">v = 0 (apex)</text>
        <text x="30" y="55" fill="#FB7185" fontSize="7.5" fontFamily="sans-serif">v &lt; 0</text>
        <text x="125" y="55" fill="#34D399" fontSize="7.5" fontFamily="sans-serif">v &gt; 0</text>
      </svg>
      <div className="space-y-1 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          Turning point: Instantaneous rest and reversal
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          At the smooth turning point (local extremum), the tangent is horizontal: <span className="font-mono text-amber-300">v = dx/dt = 0</span>. Before this instant velocity is negative; after it, velocity is positive. The particle reverses direction!
        </p>
      </div>
    </div>
  );
}

/* ── 4. Velocity–Time: Constant Acceleration & Area Decomposition ────────── */
export function VtConstantAccelerationGraph() {
  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 170 120" className="w-36 h-28 flex-shrink-0" aria-label="Velocity-time constant acceleration and area">
        {/* Axes */}
        <line x1="25" y1="100" x2="160" y2="100" stroke="#475569" strokeWidth="1.5" />
        <line x1="25" y1="100" x2="25" y2="15" stroke="#475569" strokeWidth="1.5" />
        <text x="155" y="112" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">t</text>
        <text x="12" y="20" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">v</text>
        
        {/* Rectangle Area (ut) */}
        <polygon points="25,75 125,75 125,100 25,100" fill="#38BDF8" fillOpacity="0.2" />
        {/* Triangle Area (½at²) */}
        <polygon points="25,75 125,30 125,75" fill="#F59E0B" fillOpacity="0.25" />
        
        {/* Line */}
        <line x1="25" y1="75" x2="125" y2="30" stroke="#F59E0B" strokeWidth="2.5" />
        
        {/* Labels on Axes */}
        <text x="12" y="78" fill="#38BDF8" fontSize="8" fontFamily="monospace">u</text>
        <text x="12" y="33" fill="#F59E0B" fontSize="8" fontFamily="monospace">v</text>
        <text x="120" y="112" fill="#94A3B8" fontSize="8" fontFamily="monospace">t</text>
        
        {/* Area Labels */}
        <text x="65" y="90" fill="#38BDF8" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">Area₁ = ut</text>
        <text x="65" y="60" fill="#F59E0B" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">Area₂ = ½at²</text>
      </svg>
      <div className="space-y-1 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          v–t graph: Slope = a, Area = Displacement
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          The linear slope gives uniform acceleration: <span className="font-mono text-amber-300">a = (v-u)/t</span>. The total shaded area under the trapezoid decomposes into rectangle <span className="font-mono text-sky-300">ut</span> and triangle <span className="font-mono text-amber-300">½at²</span>, yielding <span className="font-mono text-white font-semibold">s = ut + ½at²</span>.
        </p>
      </div>
    </div>
  );
}

/* ── 5. Velocity–Time: Direction Reversal & Area Contrast ────────────────── */
export function VtReversalGraph() {
  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 170 120" className="w-36 h-28 flex-shrink-0" aria-label="Velocity reversal and signed area">
        {/* Time Axis in Center */}
        <line x1="20" y1="60" x2="160" y2="60" stroke="#475569" strokeWidth="1.5" />
        <line x1="25" y1="105" x2="25" y2="15" stroke="#475569" strokeWidth="1.5" />
        <text x="155" y="55" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">t</text>
        <text x="12" y="20" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">v</text>
        
        {/* Positive Area (Above Axis) */}
        <polygon points="25,25 80,60 25,60" fill="#34D399" fillOpacity="0.25" />
        {/* Negative Area (Below Axis) */}
        <polygon points="80,60 135,95 135,60" fill="#FB7185" fillOpacity="0.25" />
        
        {/* Sloping Line crossing t-axis at (80, 60) */}
        <line x1="25" y1="25" x2="135" y2="95" stroke="#A78BFA" strokeWidth="2.5" />
        <circle cx="80" cy="60" r="3" fill="#F59E0B" />
        
        {/* Area Annotations */}
        <text x="35" y="48" fill="#34D399" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">+A₁ (Δx₁ &gt; 0)</text>
        <text x="95" y="75" fill="#FB7185" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">-A₂ (Δx₂ &lt; 0)</text>
        <text x="70" y="72" fill="#F59E0B" fontSize="7" fontFamily="sans-serif">v = 0</text>
      </svg>
      <div className="space-y-1 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          Displacement vs Distance in v–t Graphs
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          Net displacement equals signed area: <span className="font-mono text-emerald-300">Δx = A₁ - A₂</span>. Total distance travelled equals the sum of absolute areas: <span className="font-mono text-sky-300">d = A₁ + A₂</span>.
        </p>
      </div>
    </div>
  );
}

/* ── 6. Acceleration–Time: Constant Acceleration Graph ───────────────────── */
export function AtConstantGraph() {
  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 170 120" className="w-36 h-28 flex-shrink-0" aria-label="Acceleration-time constant graph">
        {/* Axes */}
        <line x1="25" y1="100" x2="160" y2="100" stroke="#475569" strokeWidth="1.5" />
        <line x1="25" y1="100" x2="25" y2="15" stroke="#475569" strokeWidth="1.5" />
        <text x="155" y="112" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">t (s)</text>
        <text x="10" y="20" fill="#94A3B8" fontSize="9" fontFamily="sans-serif">a (m/s²)</text>
        
        {/* Shaded Area */}
        <polygon points="25,50 135,50 135,100 25,100" fill="#A78BFA" fillOpacity="0.2" />
        
        {/* Horizontal Line */}
        <line x1="25" y1="50" x2="145" y2="50" stroke="#A78BFA" strokeWidth="2.5" />
        
        {/* Annotations */}
        <text x="12" y="53" fill="#A78BFA" fontSize="8" fontFamily="monospace">a</text>
        <text x="130" y="112" fill="#94A3B8" fontSize="8" fontFamily="monospace">Δt</text>
        <text x="50" y="78" fill="#A78BFA" fontSize="8" fontWeight="600" fontFamily="sans-serif">Area = Δv = a Δt</text>
      </svg>
      <div className="space-y-1 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          a–t graph: Shaded area = Velocity change (Δv)
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          A horizontal line indicates constant acceleration. The area of the rectangle between t₁ and t₂ gives the net change in velocity: <span className="font-mono text-violet-300">Δv = v₂ - v₁ = a Δt</span>. It does NOT directly yield displacement!
        </p>
      </div>
    </div>
  );
}

/* ── 7. The 4-Case Speed Criterion Visual Card ───────────────────────────── */
export function FourCaseSignComparison() {
  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2 text-xs sm:text-[13px]">
      <div className="font-medium text-xs sm:text-sm text-slate-200 flex items-center justify-between">
        <span>Universal 4-case speed vs acceleration rule</span>
        <span className="text-[11px] text-amber-300 font-mono">v · a rule</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-200">
        <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 space-y-0.5">
          <p className="font-semibold text-emerald-300">Case 1: v &gt; 0, a &gt; 0</p>
          <p className="text-slate-300 text-xs">Both point right ⟹ <strong className="text-white font-medium">Speeding up</strong> in +x direction.</p>
        </div>
        <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 space-y-0.5">
          <p className="font-semibold text-amber-300">Case 2: v &gt; 0, a &lt; 0</p>
          <p className="text-slate-300 text-xs">Opposite signs ⟹ <strong className="text-white font-medium">Slowing down</strong> (Retardation).</p>
        </div>
        <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 space-y-0.5">
          <p className="font-semibold text-emerald-300">Case 3: v &lt; 0, a &lt; 0</p>
          <p className="text-slate-300 text-xs">Both point left ⟹ <strong className="text-white font-medium">Speeding up</strong> in -x direction!</p>
        </div>
        <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 space-y-0.5">
          <p className="font-semibold text-amber-300">Case 4: v &lt; 0, a &gt; 0</p>
          <p className="text-slate-300 text-xs">Opposite signs ⟹ <strong className="text-white font-medium">Slowing down</strong> toward rest.</p>
        </div>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed pt-0.5">
        Master Rule: Speed increases when <span className="font-mono text-emerald-300">v · a &gt; 0</span>; speed decreases when <span className="font-mono text-amber-300">v · a &lt; 0</span>.
      </p>
    </div>
  );
}

/* ── 8. Stopping Distance Quadratic Scaling Interactive ───────────────────── */
export function StoppingDistanceCalculator() {
  const [multiplier, setMultiplier] = useState<number>(2);
  const distanceMultiplier = multiplier * multiplier;

  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2 text-xs sm:text-[13px]">
      <div className="flex items-center justify-between">
        <span className="font-medium text-slate-200 text-xs sm:text-sm">Braking law: s_stop ∝ u²</span>
        <span className="font-mono text-slate-400 text-xs">a_ret = const</span>
      </div>
      <div className="flex gap-1.5 flex-wrap py-1">
        {[1, 2, 3, 4].map((m) => (
          <button
            key={m}
            onClick={() => setMultiplier(m)}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs font-medium transition-colors ${
              multiplier === m
                ? 'bg-[#1E2536] text-white border border-white/20 font-semibold'
                : 'bg-[#141824] text-slate-300 hover:text-white border border-white/[0.08]'
            }`}
          >
            {m}× initial speed
          </button>
        ))}
      </div>
      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] flex items-center justify-between text-xs sm:text-[13px]">
        <span className="text-slate-300">
          Speed × <strong className="text-white font-semibold">{multiplier}</strong>:
        </span>
        <span className="font-mono font-semibold text-amber-300">
          Stopping distance × {distanceMultiplier} ({distanceMultiplier}× s_orig)
        </span>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed">
        Because <span className="font-mono text-white">v² = u² - 2as = 0 ⟹ s = u²/(2a)</span>, doubling speed requires 4× the distance to stop!
      </p>
    </div>
  );
}

/* ── 9. Free-Fall Vertical Apex Calculator ─────────────────────────────────── */
export function FreeFallApexCalculator() {
  const [speed, setSpeed] = useState<number>(20);
  const g = 10;
  const timeToApex = speed / g;
  const maxHeight = (speed * speed) / (2 * g);

  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2 text-xs sm:text-[13px]">
      <div className="flex items-center justify-between">
        <span className="font-medium text-slate-200 text-xs sm:text-sm">Vertical throw under gravity (g = 10 m/s²)</span>
        <span className="font-mono text-emerald-300 text-xs">a = -g downward</span>
      </div>
      <div className="flex gap-1.5 flex-wrap py-1">
        {[10, 20, 30, 40].map((s) => (
          <button
            key={s}
            onClick={() => setSpeed(s)}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs font-medium transition-colors ${
              speed === s
                ? 'bg-[#1E2536] text-white border border-white/20 font-semibold'
                : 'bg-[#141824] text-slate-300 hover:text-white border border-white/[0.08]'
            }`}
          >
            u = {s} m/s
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2 rounded-lg bg-[#141824] border border-white/[0.06]">
          <span className="text-slate-400 block text-[11px]">Time to apex (t_up = u/g):</span>
          <span className="font-mono text-sky-300 font-semibold text-xs sm:text-sm">{timeToApex.toFixed(1)} s</span>
        </div>
        <div className="p-2 rounded-lg bg-[#141824] border border-white/[0.06]">
          <span className="text-slate-400 block text-[11px]">Max height (H = u²/2g):</span>
          <span className="font-mono text-amber-300 font-semibold text-xs sm:text-sm">{maxHeight.toFixed(1)} m</span>
        </div>
      </div>
      <p className="text-slate-400 text-xs italic">
        Important: At the apex, velocity is momentarily 0 m/s, but acceleration is strictly 10 m/s² downward!
      </p>
    </div>
  );
}
