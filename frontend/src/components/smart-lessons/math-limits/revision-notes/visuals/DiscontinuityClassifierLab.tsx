import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Check, AlertTriangle, ArrowRight } from 'lucide-react';

export const DiscontinuityClassifierLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'taxonomy' | 'parameter-solve'>('parameter-solve');
  const [paramK, setParamK] = useState<number>(1.2); // target k = 2 for smooth junction

  // Piecewise at x = 2:
  // Left: f_left(x) = k*x + 1 => at 2: 2k + 1
  // Right: f_right(x) = 3*x - 1 => at 2: 5
  const lhl = 2 * paramK + 1;
  const rhl = 5;
  const gap = Math.abs(rhl - lhl);
  const isContinuous = gap < 0.05;

  // SVG parameters
  const svgW = 440;
  const svgH = 220;
  const pad = { left: 40, right: 30, top: 20, bottom: 30 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const toX = (x: number) => pad.left + ((x - 0) / (4 - 0)) * plotW;
  const toY = (y: number) => pad.top + plotH - ((y - 0) / (8 - 0)) * plotH;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 10 Lab: Discontinuity Taxonomy &amp; Parameter Solver
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Piecewise Jumps, Removability &amp; Dynamic Junction Snapping
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('parameter-solve')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              activeTab === 'parameter-solve'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Parameter Solver (Snap k)
          </button>
          <button
            onClick={() => setActiveTab('taxonomy')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              activeTab === 'taxonomy'
                ? 'bg-amber-500/25 text-amber-200 border border-amber-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            4-Class Discontinuity Taxonomy
          </button>
        </div>
      </div>

      {activeTab === 'parameter-solve' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Interactive SVG Plot */}
          <div className="lg:col-span-7 bg-[#090D22] p-2 rounded-xl border border-white/10 flex flex-col items-center">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none font-mono">
              {/* Axes */}
              <line x1={pad.left} y1={toY(0)} x2={pad.left + plotW} y2={toY(0)} stroke="#334155" strokeWidth={1} />
              <line x1={toX(0)} y1={pad.top} x2={toX(0)} y2={pad.top + plotH} stroke="#334155" strokeWidth={1} />

              {/* Junction Boundary line at x = 2 */}
              <line
                x1={toX(2)}
                y1={pad.top}
                x2={toX(2)}
                y2={pad.top + plotH}
                stroke="#64748b"
                strokeWidth={1}
                strokeDasharray="4 3"
              />

              {/* Left Branch: f(x) = k*x + 1 from x = 0 to 2 */}
              <line
                x1={toX(0)}
                y1={toY(1)}
                x2={toX(2)}
                y2={toY(lhl)}
                stroke="#06b6d4"
                strokeWidth={2.5}
              />
              <circle cx={toX(2)} cy={toY(lhl)} r={4.5} fill="#06b6d4" />

              {/* Right Branch: f(x) = 3x - 1 from x = 2 to 3 */}
              <line
                x1={toX(2)}
                y1={toY(5)}
                x2={toX(3)}
                y2={toY(8)}
                stroke="#10b981"
                strokeWidth={2.5}
              />
              <circle
                cx={toX(2)}
                cy={toY(5)}
                r={4.5}
                fill={isContinuous ? '#10b981' : '#090D22'}
                stroke="#10b981"
                strokeWidth={2}
              />

              {/* Gap Bracket if discontinuous */}
              {!isContinuous && (
                <line
                  x1={toX(2) + 8}
                  y1={toY(lhl)}
                  x2={toX(2) + 8}
                  y2={toY(rhl)}
                  stroke="#f43f5e"
                  strokeWidth={2}
                  strokeDasharray="2 2"
                />
              )}

              <text x={toX(2) - 8} y={pad.top + plotH + 16} fill="#94a3b8" fontSize="10">
                x = 2
              </text>
            </svg>

            <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
              Cyan: f(x) = k·x + 1 (x ≤ 2) | Green: f(x) = 3x - 1 (x &gt; 2)
            </div>
          </div>

          {/* Parameter Control & Snap Engine */}
          <div className="lg:col-span-5 space-y-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-cyan-300 font-bold">Parameter (k):</span>
                <span className="text-white font-bold bg-cyan-500/20 px-2 py-0.5 rounded">
                  k = {paramK.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0.0"
                max="3.5"
                step="0.05"
                value={paramK}
                onChange={(e) => setParamK(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <button
                onClick={() => setParamK(2.0)}
                className="w-full py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[11px] transition cursor-pointer font-bold"
              >
                Snap to Solution: k = 2.00
              </button>
            </div>

            {/* LHL vs RHL Comparison */}
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
              <div className="flex justify-between text-cyan-300">
                <span>LHL at x = 2⁻ (2k + 1):</span>
                <span className="font-bold">{lhl.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-300">
                <span>RHL at x = 2⁺ (3(2) - 1):</span>
                <span className="font-bold">5.00</span>
              </div>
              <div className="flex justify-between text-pink-300 pt-1 border-t border-white/10">
                <span>Junction Gap:</span>
                <span className="font-bold">{gap.toFixed(2)}</span>
              </div>
            </div>

            {/* Junction Verdict */}
            <div
              className={`p-3 rounded-xl border space-y-1 ${
                isContinuous
                  ? 'bg-emerald-950/25 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/25 border-rose-500/40 text-rose-200'
              }`}
            >
              <div className="font-bold flex items-center justify-between">
                <span>Junction Status:</span>
                <span>{isContinuous ? '✓ CONTINUOUS (k = 2)' : '✗ JUMP DISCONTINUITY'}</span>
              </div>
              <p className="text-[11px] text-white/80 font-sans">
                {isContinuous
                  ? '2k + 1 = 5 => 2k = 4 => k = 2. Left and right branches meet seamlessly at (2, 5).'
                  : `LHL (${lhl.toFixed(2)}) ≠ RHL (5.00). Adjust k slider until both branches align.`}
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Taxonomy Comparison Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-300 block text-sm font-heading">1. Removable Discontinuity</span>
            <p className="text-[11px] text-slate-300 font-sans">
              <InlineMath math="\lim_{x \to a} f(x) = L" /> exists, but <InlineMath math="f(a) \neq L" /> (or is undefined).
            </p>
            <div className="p-2 rounded bg-black/50 text-cyan-200 text-[11px]">
              Repairable: Redefine f(a) = L to make f continuous.
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <span className="font-bold text-amber-300 block text-sm font-heading">2. Jump Discontinuity</span>
            <p className="text-[11px] text-slate-300 font-sans">
              Both LHL and RHL exist and are finite, but <InlineMath math="\text{LHL} \neq \text{RHL}" />.
            </p>
            <div className="p-2 rounded bg-black/50 text-amber-200 text-[11px]">
              Jump magnitude = |RHL - LHL|. Irreparable by single point.
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-rose-500/30 space-y-2">
            <span className="font-bold text-rose-300 block text-sm font-heading">3. Infinite / Essential</span>
            <p className="text-[11px] text-slate-300 font-sans">
              At least one of one-sided limits diverges to <InlineMath math="+\infty" /> or <InlineMath math="-\infty" />.
            </p>
            <div className="p-2 rounded bg-black/50 text-rose-200 text-[11px]">
              Creates vertical asymptotes (e.g. 1/x, tan x).
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-sky-500/30 space-y-2">
            <span className="font-bold text-sky-300 block text-sm font-heading">4. Oscillatory Discontinuity</span>
            <p className="text-[11px] text-slate-300 font-sans">
              Function oscillates infinitely fast between bounds as x approaches a (e.g. sin(1/x) near 0).
            </p>
            <div className="p-2 rounded bg-black/50 text-sky-200 text-[11px]">
              Limit does not exist; no directional convergence.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
