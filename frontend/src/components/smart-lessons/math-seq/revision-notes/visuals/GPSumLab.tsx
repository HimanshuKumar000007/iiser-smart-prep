import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum, gpSum } from '../../seqEngine';

export const GPSumLab: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [r, setR] = useState<number>(2);
  const [n, setN] = useState<number>(4);

  const sn = gpSum(a, r, n)!;
  const isSingular = Math.abs(r - 1) < 1e-6;

  // Generate terms
  const termsOriginal: number[] = [];
  const termsShifted: number[] = [];
  for (let k = 0; k < n; k++) {
    termsOriginal.push(a * Math.pow(r, k));
    termsShifted.push(a * Math.pow(r, k + 1));
  }

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="mb-3">
        <h4 className="text-sm font-bold text-amber-300">Sum of Finite GP &amp; Shifted Cancellation</h4>
        <p className="text-xs text-slate-400">
          Algebraic deduction: <InlineMath math="(1 - r)S_n = a(1 - r^n) \implies S_n = \frac{a(1 - r^n)}{1 - r}" />
        </p>
      </div>

      {/* Visual Shift-Cancellation Schema */}
      <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto space-y-2 mb-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-16 text-sky-400 font-bold shrink-0">Sₙ:</span>
          <div className="flex gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30">
              {a} (first term)
            </span>
            {termsOriginal.slice(1).map((val, idx) => (
              <span key={`orig-${idx}`} className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 line-through opacity-60">
                + {fmtNum(val, 2)}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-16 text-rose-400 font-bold shrink-0">- r·Sₙ:</span>
          <div className="flex gap-1.5 flex-wrap pl-6">
            {termsShifted.slice(0, n - 1).map((val, idx) => (
              <span key={`shift-${idx}`} className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 line-through opacity-60">
                - {fmtNum(val, 2)}
              </span>
            ))}
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
              - {fmtNum(a * Math.pow(r, n), 2)} (rⁿ term)
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <span className="text-emerald-300 font-bold">
            (1 - r)Sₙ = {a} - {fmtNum(a * Math.pow(r, n), 2)}
          </span>
          <span className="text-amber-300 font-bold text-sm">
            Sₙ = {fmtNum(sn, 2)}
          </span>
        </div>
      </div>

      {/* Sliders & Math */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Parameters</div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <span className="text-sky-400">First a: {a}</span>
              <input
                type="range"
                min="1"
                max="8"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-sky-400 mt-1"
              />
            </div>
            <div>
              <span className="text-cyan-400">Ratio r: {r}</span>
              <input
                type="range"
                min="-2"
                max="3"
                step="0.5"
                value={r}
                onChange={(e) => setR(Number(e.target.value))}
                className="w-full accent-cyan-400 mt-1"
              />
            </div>
            <div>
              <span className="text-amber-400">Terms n: {n}</span>
              <input
                type="range"
                min="2"
                max="7"
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="w-full accent-amber-400 mt-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Evaluation Case</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Formula Used:</span>
            <span className="text-cyan-300">
              {isSingular ? 'S_n = n · a (since r = 1)' : 'S_n = a(1 - r^n) / (1 - r)'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">1 - r^n:</span>
            <span className="text-slate-200">1 - ({r})^{n} = {1 - Math.pow(r, n)}</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-amber-400 font-sans font-semibold">Total Sum S_{n}:</span>
            <span className="text-amber-300 font-bold text-sm">{sn}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
