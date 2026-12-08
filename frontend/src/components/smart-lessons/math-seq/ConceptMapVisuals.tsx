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
// 1. AP vs GP Growth Comparison Visualizer
// -----------------------------------------------------------------------------
export function APGPGrowthComparisonVisualizer() {
  const [a, setA] = useState(2);
  const [d, setD] = useState(3);
  const [r, setR] = useState(2);

  // Generate 6 terms
  const terms = [1, 2, 3, 4, 5, 6].map((n) => {
    const apTerm = a + (n - 1) * d;
    const gpTerm = a * Math.pow(r, n - 1);
    return { n, ap: apTerm, gp: gpTerm };
  });

  const maxVal = Math.max(...terms.map((t) => Math.max(t.ap, t.gp, 1)));

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Discrete Growth Comparison: Linear AP vs Exponential GP
            </h4>
            <p className="text-[11px] text-white/50">
              AP: <InlineMath math="a_n = a + (n-1)d" /> vs GP: <InlineMath math="a_n = a \cdot r^{n-1}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Bar Chart Comparison */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="200" viewBox="0 0 280 200" className="overflow-visible">
            {/* Axis */}
            <line x1="30" y1="170" x2="260" y2="170" stroke="#334155" strokeWidth="1.5" />
            <line x1="30" y1="20" x2="30" y2="170" stroke="#334155" strokeWidth="1.5" />

            {terms.map((t, idx) => {
              const xPos = 45 + idx * 36;
              const apHeight = Math.min(140, Math.max(4, (t.ap / maxVal) * 140));
              const gpHeight = Math.min(140, Math.max(4, (t.gp / maxVal) * 140));

              return (
                <g key={t.n}>
                  {/* AP Bar (cyan) */}
                  <rect
                    x={xPos}
                    y={170 - apHeight}
                    width="12"
                    height={apHeight}
                    fill="#06B6D4"
                    rx="2"
                    opacity="0.8"
                  />
                  {/* GP Bar (purple) */}
                  <rect
                    x={xPos + 14}
                    y={170 - gpHeight}
                    width="12"
                    height={gpHeight}
                    fill="#A855F7"
                    rx="2"
                    opacity="0.8"
                  />
                  {/* Label n */}
                  <text x={xPos + 10} y="185" fill="#94A3B8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    n={t.n}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Sliders & Data Table */}
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <span className="text-[10px] text-white/50 block">Initial (a):</span>
              <input
                type="number"
                min="1"
                max="5"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value) || 1)}
                className="w-full p-1.5 rounded bg-black/40 border border-white/10 font-mono text-center text-cyan-300"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-white/50 block">AP diff (d):</span>
              <input
                type="number"
                min="1"
                max="6"
                value={d}
                onChange={(e) => setD(parseInt(e.target.value) || 1)}
                className="w-full p-1.5 rounded bg-black/40 border border-white/10 font-mono text-center text-cyan-300"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-white/50 block">GP ratio (r):</span>
              <input
                type="number"
                min="1"
                max="3"
                value={r}
                onChange={(e) => setR(parseInt(e.target.value) || 1)}
                className="w-full p-1.5 rounded bg-black/40 border border-white/10 font-mono text-center text-purple-300"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2 font-mono text-[11px]">
            <div className="flex justify-between items-center text-cyan-300">
              <span>AP 6th term (a + 5d):</span>
              <strong>{terms[5].ap}</strong>
            </div>
            <div className="flex justify-between items-center text-purple-300">
              <span>GP 6th term (a · r⁵):</span>
              <strong>{terms[5].gp}</strong>
            </div>
            <div className="pt-1.5 border-t border-white/10 text-white/60 text-[10px]">
              Linear progression has constant differences: Δaₙ = d. Geometric progression has constant growth factors: aₙ₊₁/aₙ = r.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. Infinite GP Series & Convergence Visualizer
// -----------------------------------------------------------------------------
export function InfiniteGPSumVisualizer() {
  const [a, setA] = useState(1);
  const [r, setR] = useState(0.5);

  const isConvergent = Math.abs(r) < 1;
  const infiniteSum = isConvergent ? (a / (1 - r)).toFixed(3) : 'Divergent (|r| ≥ 1)';

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Infinite Geometric Series &amp; Convergence Criterion
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="S_\infty = \frac{a}{1 - r} \quad (|r| < 1)" />
            </p>
          </div>
        </div>

        <span
          className={`px-2.5 py-1 rounded-lg border font-mono font-bold text-xs ${
            isConvergent
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-red-500/10 border-red-500/30 text-red-300'
          }`}
        >
          {isConvergent ? 'Convergent (|r| < 1)' : 'Divergent'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Controls */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Common Ratio (r):</span>
              <span className="font-mono text-cyan-300 font-bold">{r.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="-0.8"
              max="0.8"
              step="0.05"
              value={r}
              onChange={(e) => setR(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>First Term (a):</span>
              <span className="font-mono text-purple-300 font-bold">{a}</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono">
            <button
              onClick={() => setR(0.5)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Zeno: r = 1/2
            </button>
            <button
              onClick={() => setR(0.33)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Decimal: r = 1/3
            </button>
            <button
              onClick={() => setR(-0.5)}
              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white cursor-pointer"
            >
              Oscillating: r = -1/2
            </button>
          </div>
        </div>

        {/* Calculation Result */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 font-mono">
          <div className="text-white/60 text-[11px]">
            Series: {a} + ({a})({r.toFixed(2)}) + ({a})({(r * r).toFixed(3)}) + ...
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1 text-xs">
            <span className="text-[10px] text-white/50 block">Convergence Metric:</span>
            <div className="text-cyan-300">|r| = {Math.abs(r).toFixed(2)} &lt; 1 ✓</div>
            <div className="text-emerald-300 font-bold pt-1">
              S_∞ = {a} / (1 - ({r.toFixed(2)})) = {infiniteSum}
            </div>
          </div>

          <p className="text-[10px] text-white/40 leading-relaxed">
            If |r| ≥ 1, the terms do not diminish to zero, causing the partial sums to oscillate or grow unbounded.
          </p>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. AM-GM Inequality Semicircle Geometry Visualizer
// -----------------------------------------------------------------------------
export function AmGmInequalityVisualizer() {
  const [a, setA] = useState(4);
  const [b, setB] = useState(1);

  const am = (a + b) / 2;
  const gm = Math.sqrt(a * b);
  const isEqual = Math.abs(a - b) < 0.001;

  const diameter = a + b;
  const radius = diameter / 2;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              AM ≥ GM Inequality — Semicircle Geometric Proof
            </h4>
            <p className="text-[11px] text-white/50">
              For positive reals: <InlineMath math="\frac{a+b}{2} \ge \sqrt{ab}" /> with equality if and only if <InlineMath math="a = b" />
            </p>
          </div>
        </div>

        <span
          className={`px-2.5 py-1 rounded-lg border font-mono font-bold text-xs ${
            isEqual
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          }`}
        >
          {isEqual ? 'Equality: AM = GM' : 'Strict: AM > GM'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* SVG Semicircle Construction */}
        <div className="relative flex justify-center items-center bg-[#080C1F] rounded-xl p-3 border border-white/5">
          <svg width="280" height="180" viewBox="0 0 280 180" className="overflow-visible">
            {/* Semicircle */}
            <path
              d="M 30 140 A 100 100 0 0 1 230 140"
              fill="none"
              stroke="#A855F7"
              strokeWidth="2.5"
            />
            {/* Diameter Base */}
            <line x1="30" y1="140" x2="230" y2="140" stroke="#64748B" strokeWidth="2" />

            {/* Split point between a and b on diameter */}
            {/* Total length 200 represents a + b. Let x_split = 30 + 200 * (a / (a + b)) */}
            {(() => {
              const splitX = 30 + 200 * (a / (a + b));
              // Height of perpendicular chord at split point: h = sqrt(a_norm * b_norm)
              // Radius is 100. Center is 130. dist from center is |splitX - 130|.
              const distFromCenter = Math.abs(splitX - 130);
              const chordH = Math.sqrt(Math.max(0, 100 * 100 - distFromCenter * distFromCenter));

              return (
                <>
                  {/* Segment a (cyan) */}
                  <line x1="30" y1="148" x2={splitX} y2="148" stroke="#06B6D4" strokeWidth="3" />
                  <text x={(30 + splitX) / 2} y="162" fill="#06B6D4" fontSize="10" textAnchor="middle" fontFamily="monospace">
                    a ({a})
                  </text>

                  {/* Segment b (amber) */}
                  <line x1={splitX} y1="148" x2="230" y2="148" stroke="#F59E0B" strokeWidth="3" />
                  <text x={(splitX + 230) / 2} y="162" fill="#F59E0B" fontSize="10" textAnchor="middle" fontFamily="monospace">
                    b ({b})
                  </text>

                  {/* Radius vector (AM) from center 130 to top apex (130, 40) */}
                  <line x1="130" y1="140" x2="130" y2="40" stroke="#A855F7" strokeWidth="2" strokeDasharray="3,3" />
                  <text x="135" y="70" fill="#A855F7" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    AM (Radius)
                  </text>

                  {/* Vertical chord (GM) at split point */}
                  <line x1={splitX} y1="140" x2={splitX} y2={140 - chordH} stroke="#10B981" strokeWidth="3" />
                  <circle cx={splitX} cy={140 - chordH} r="3" fill="#10B981" />
                  <text x={splitX + 6} y={140 - chordH / 2} fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    GM (Altitude)
                  </text>
                </>
              );
            })()}
          </svg>
        </div>

        {/* Sliders & Quantitative Card */}
        <div className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Value of a:</span>
              <span className="font-mono text-cyan-300 font-bold">{a}</span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Value of b:</span>
              <span className="font-mono text-amber-300 font-bold">{b}</span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2 font-mono">
            <div className="flex justify-between items-center text-purple-300">
              <span>Arithmetic Mean (a+b)/2:</span>
              <strong>{am.toFixed(3)}</strong>
            </div>
            <div className="flex justify-between items-center text-emerald-300">
              <span>Geometric Mean √(ab):</span>
              <strong>{gm.toFixed(3)}</strong>
            </div>
            <div className="pt-1.5 border-t border-white/10 text-[11px] text-white/70">
              Difference (AM - GM): {(am - gm).toFixed(3)} ≥ 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. Special Series (∑n, ∑n², ∑n³) Visualizer
// -----------------------------------------------------------------------------
export function SpecialSeriesVisualizer() {
  const [n, setN] = useState<number>(4);

  const sumN = (n * (n + 1)) / 2;
  const sumN2 = (n * (n + 1) * (2 * n + 1)) / 6;
  const sumN3 = Math.pow(sumN, 2);

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Grid className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Special Series Formulas &amp; Nicomachus’s Theorem
            </h4>
            <p className="text-[11px] text-white/50">
              Identity: <InlineMath math="\sum k^3 = \left(\sum k\right)^2" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Sliders */}
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Number of terms (n):</span>
              <span className="font-mono text-cyan-300 font-bold">{n}</span>
            </div>
            <input
              type="range"
              min="2"
              max="8"
              step="1"
              value={n}
              onChange={(e) => setN(parseInt(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2 text-[11px] text-white/70 leading-relaxed">
            <strong className="text-white block font-heading">Nicomachus’s Marvel:</strong>
            The sum of cubes of first n integers exactly equals the square of their linear sum:
            <br />
            1³ + 2³ + ... + n³ = (1 + 2 + ... + n)²
          </div>
        </div>

        {/* Calculated Totals */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5 font-mono">
          <div className="p-2 rounded bg-black/40 border border-white/10 flex justify-between items-center text-cyan-300">
            <span>∑ n = n(n+1)/2:</span>
            <strong>{sumN}</strong>
          </div>
          <div className="p-2 rounded bg-black/40 border border-white/10 flex justify-between items-center text-amber-300">
            <span>∑ n² = n(n+1)(2n+1)/6:</span>
            <strong>{sumN2}</strong>
          </div>
          <div className="p-2 rounded bg-black/40 border border-white/10 flex justify-between items-center text-pink-300">
            <span>∑ n³ = [n(n+1)/2]²:</span>
            <strong>{sumN3}</strong>
          </div>
          <div className="pt-1 text-[10px] text-white/40 text-center">
            Verification: {sumN}² = {sumN3} ✓
          </div>
        </div>
      </div>
    </div>
  );
}
