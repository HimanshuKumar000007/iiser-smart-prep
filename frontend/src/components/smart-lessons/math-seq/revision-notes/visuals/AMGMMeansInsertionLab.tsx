import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, apInsertMeans, gpInsertPositiveMeans } from '../../seqEngine';

export const AMGMMeansInsertionLab: React.FC = () => {
  const [valA, setValA] = useState<number>(2);
  const [valB, setValB] = useState<number>(32);
  const [meanCount, setMeanCount] = useState<number>(3);

  const amRes = apInsertMeans(valA, valB, meanCount);
  const gmRes = gpInsertPositiveMeans(valA, valB, meanCount);

  // Sum of AMs and Product of GMs
  const singleAM = (valA + valB) / 2;
  const singleGM = Math.sqrt(valA * valB);
  const sumAMs = amRes ? amRes.means.reduce((acc, v) => acc + v, 0) : 0;
  const prodGMs = gmRes ? gmRes.means.reduce((acc, v) => acc * v, 1) : 0;

  // SVG dimensions 400x200
  // Line 1: Arithmetic means (y = 60)
  // Line 2: Geometric means (y = 140)
  const toSvgX = (v: number) => 40 + ((v - Math.min(valA, valB)) / Math.max(1, Math.abs(valB - valA))) * 320;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="mb-3">
        <h4 className="text-sm font-bold text-amber-300">Inserting n Arithmetic Means vs n Geometric Means</h4>
        <p className="text-xs text-slate-400">
          Linear step <InlineMath math="d = \frac{B - A}{n + 1}" /> vs multiplicative ratio <InlineMath math="r = \left(\frac{B}{A}\right)^{\frac{1}{n + 1}}" />
        </p>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/180] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3 p-2">
        <svg viewBox="0 0 400 180" className="w-full h-full select-none">
          {/* Track 1: Arithmetic Means (Linear) */}
          <line x1={40} y1={60} x2={360} y2={60} stroke="#475569" strokeWidth="2" />
          <text x={30} y={40} fill="#38bdf8" fontSize="10" fontWeight="bold">
            Arithmetic Means (Equal Step d = {amRes ? fmtNum(amRes.d, 2) : ''})
          </text>
          {/* Endpoints A and B */}
          <circle cx={40} cy={60} r="5" fill="#f59e0b" />
          <text x={40} y={80} fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">A={valA}</text>

          <circle cx={360} cy={60} r="5" fill="#f59e0b" />
          <text x={360} y={80} fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">B={valB}</text>

          {/* AM points */}
          {amRes?.means.map((m, idx) => {
            const sx = 40 + ((idx + 1) / (meanCount + 1)) * 320;
            return (
              <g key={`am-${idx}`}>
                <circle cx={sx} cy={60} r="4" fill="#38bdf8" />
                <text x={sx} y={50} fill="#7dd3fc" fontSize="9.5" textAnchor="middle">
                  A{idx + 1}={fmtNum(m, 1)}
                </text>
              </g>
            );
          })}

          {/* Track 2: Geometric Means (Exponential/Logarithmic spacing) */}
          <line x1={40} y1={135} x2={360} y2={135} stroke="#475569" strokeWidth="2" />
          <text x={30} y={115} fill="#10b981" fontSize="10" fontWeight="bold">
            Geometric Means (Equal Ratio r = {gmRes ? fmtNum(gmRes.r, 2) : ''})
          </text>
          <circle cx={40} cy={135} r="5" fill="#f59e0b" />
          <text x={40} y={155} fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">A={valA}</text>

          <circle cx={360} cy={135} r="5" fill="#f59e0b" />
          <text x={360} y={155} fill="#fbbf24" fontSize="10" textAnchor="middle" fontWeight="bold">B={valB}</text>

          {/* GM points */}
          {gmRes?.means.map((m, idx) => {
            const sx = toSvgX(m);
            return (
              <g key={`gm-${idx}`}>
                <circle cx={sx} cy={135} r="4" fill="#10b981" />
                <text x={sx} y={125} fill="#34d399" fontSize="9.5" textAnchor="middle">
                  G{idx + 1}={fmtNum(m, 1)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Inputs</div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <span className="text-amber-400">Endpoint A: {valA}</span>
              <input
                type="range"
                min="1"
                max="10"
                value={valA}
                onChange={(e) => setValA(Number(e.target.value))}
                className="w-full accent-amber-400 mt-1"
              />
            </div>
            <div>
              <span className="text-amber-400">Endpoint B: {valB}</span>
              <input
                type="range"
                min="16"
                max="64"
                value={valB}
                onChange={(e) => setValB(Number(e.target.value))}
                className="w-full accent-amber-400 mt-1"
              />
            </div>
            <div>
              <span className="text-cyan-400">Count n: {meanCount}</span>
              <input
                type="range"
                min="1"
                max="5"
                value={meanCount}
                onChange={(e) => setMeanCount(Number(e.target.value))}
                className="w-full accent-cyan-400 mt-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Theorems &amp; Sum/Product Identities</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Sum of n AMs:</span>
            <span className="text-sky-300 font-bold">
              ∑ A_k = {fmtNum(sumAMs, 1)} = {meanCount} × {singleAM} (n × Single AM)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Product of n GMs:</span>
            <span className="text-emerald-300 font-bold">
              ∏ G_k = {fmtNum(prodGMs, 1)} = ({fmtNum(singleGM, 2)})^{meanCount} ((Single GM)ⁿ)
            </span>
          </div>
          <div className="pt-1 border-t border-slate-800 text-[10.5px] font-sans text-slate-400">
            Notice that inserted arithmetic means are spaced evenly, whereas geometric means crowd closer to the smaller number.
          </div>
        </div>
      </div>
    </div>
  );
};
