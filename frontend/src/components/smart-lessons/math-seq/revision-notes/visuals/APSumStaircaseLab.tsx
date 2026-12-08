import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, apTerm, apSum, recoverAPFromQuadraticSum } from '../../seqEngine';

export const APSumStaircaseLab: React.FC = () => {
  const [a, setA] = useState<number>(2);
  const [d, setD] = useState<number>(3);
  const [n, setN] = useState<number>(5);
  const [showPairedStaircase, setShowPairedStaircase] = useState<boolean>(true);

  const l = apTerm(a, d, n)!;
  const sn = apSum(a, d, n)!;
  const snMinus1 = n > 1 ? apSum(a, d, n - 1)! : 0;
  const recoveredAn = sn - snMinus1;

  // Coefficients for S_n = An² + Bn => A = d/2, B = a - d/2
  const quadA = d / 2;
  const quadB = a - d / 2;

  // Staircase bars heights
  const heights: number[] = [];
  for (let i = 1; i <= n; i++) {
    heights.push(apTerm(a, d, i)!);
  }

  // SVG dimensions 400x260
  // Each step has width = 320 / n
  const stepWidth = 320 / n;
  const maxH = Math.max(...heights, l + a);
  const scaleY = 170 / Math.max(1, maxH);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Gauss Inverted Staircase &amp; Series Sum <InlineMath math="S_n" /></h4>
          <p className="text-xs text-slate-400">
            Two complementary staircases form an <InlineMath math="n \times (a + l)" /> rectangle of area <InlineMath math="2S_n" />
          </p>
        </div>
        <button
          onClick={() => setShowPairedStaircase(!showPairedStaircase)}
          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
            showPairedStaircase ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
          }`}
        >
          {showPairedStaircase ? 'Paired 2×Sₙ Rectangle' : 'Single Sₙ Staircase'}
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Ground baseline */}
          <line x1={30} y1={215} x2={370} y2={215} stroke="#475569" strokeWidth="1" />

          {/* Draw primary staircase (Sky Blue) */}
          {heights.map((h, i) => {
            const x = 40 + i * stepWidth;
            const barH = h * scaleY;
            const y = 215 - barH;
            return (
              <g key={`orig-${i}`}>
                <rect
                  x={x + 2}
                  y={y}
                  width={stepWidth - 4}
                  height={barH}
                  fill="rgba(56, 189, 248, 0.4)"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                  rx="3"
                />
                <text x={x + stepWidth / 2} y={210} fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">
                  {h}
                </text>
                <text x={x + stepWidth / 2} y={230} fill="#64748b" fontSize="9" textAnchor="middle">
                  a{i + 1}
                </text>
              </g>
            );
          })}

          {/* Draw inverted complementary staircase (Emerald) if toggled */}
          {showPairedStaircase &&
            heights.map((h, i) => {
              const x = 40 + i * stepWidth;
              const pairedH = (a + l - h) * scaleY;
              const y = 215 - (h * scaleY) - pairedH;
              return (
                <rect
                  key={`pair-${i}`}
                  x={x + 2}
                  y={y}
                  width={stepWidth - 4}
                  height={pairedH}
                  fill="rgba(16, 185, 129, 0.25)"
                  stroke="#10b981"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                  rx="3"
                />
              );
            })}

          {/* Rectangle boundary label */}
          {showPairedStaircase && (
            <text x={200} y={25} fill="#34d399" fontSize="10.5" textAnchor="middle" fontWeight="bold">
              Total Rectangular Area = n × (a + l) = {n} × ({a} + {l}) = {2 * sn} = 2Sₙ
            </text>
          )}
        </svg>
      </div>

      {/* Sliders & Proof Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Staircase Controls</div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <span className="text-sky-400">First a: {a}</span>
              <input
                type="range"
                min="1"
                max="8"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>
            <div>
              <span className="text-cyan-400">Diff d: {d}</span>
              <input
                type="range"
                min="1"
                max="6"
                value={d}
                onChange={(e) => setD(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
            <div>
              <span className="text-amber-400">Terms n: {n}</span>
              <input
                type="range"
                min="3"
                max="8"
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Sum &amp; Recovery Analysis</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Sum S_{n} = n/2(a + l):</span>
            <span className="text-amber-300 font-bold">{n}/2({a} + {l}) = {sn}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Quadratic S_n Form:</span>
            <span className="text-cyan-300 font-bold">{quadA}n² {quadB >= 0 ? '+ ' + quadB : '- ' + Math.abs(quadB)}n</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-emerald-400 font-sans font-semibold">Term Recovery (S_{n} - S_{n-1}):</span>
            <span className="text-emerald-300 font-bold">{sn} - {snMinus1} = {recoveredAn} (= a_{n})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
