'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { throwOnError: false, displayMode: false });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ equation }: { equation: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(equation, { throwOnError: false, displayMode: true });
    } catch {
      return equation;
    }
  }, [equation]);

  return <div className="py-1 overflow-x-auto text-center" dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Visualizer 1: Dispersion, Variance & Standard Deviation Spread
 */
export function DispersionVarianceVisualizer() {
  const [spreadScale, setSpreadScale] = useState<number>(1.2);

  // Base standardized z-offsets
  const baseOffsets = [-2.0, -1.5, -1.0, -0.6, -0.2, 0.2, 0.6, 1.0, 1.5, 2.0];
  const mean = 10;
  const points = baseOffsets.map((z) => mean + z * spreadScale);

  // Compute Mean Deviation (MD) & Variance (Var)
  let sumAbs = 0;
  let sumSq = 0;
  points.forEach((pt) => {
    sumAbs += Math.abs(pt - mean);
    sumSq += Math.pow(pt - mean, 2);
  });
  const meanDev = sumAbs / points.length;
  const variance = sumSq / points.length;
  const stdDev = Math.sqrt(variance);

  // SVG Mapping: x in [4, 16] -> [35, 415], y in [0, 0.45] -> [240, 30]
  const mapX = (x: number) => 35 + ((x - 4) / 12) * 380;
  const mapY = (y: number) => 240 - (y / 0.45) * 210;

  // Gaussian Bell curve
  const bellPoints = [];
  for (let x = 4; x <= 16; x += 0.2) {
    const exponent = -Math.pow(x - mean, 2) / (2 * variance);
    const pdf = (1 / (stdDev * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
    bellPoints.push(`${mapX(x)},${mapY(pdf)}`);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
            Measures of Dispersion &amp; Spread
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Variance (<InlineMath math="\sigma^2" />) &amp; Standard Deviation (<InlineMath math="\sigma" />)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            MD = {meanDev.toFixed(2)}
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
            σ = {stdDev.toFixed(2)}
          </span>
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Data Spread Multiplier <InlineMath math="k" /> (Scaling <InlineMath math="\sigma" />):</span>
          <span className="text-cyan-300 font-bold">{spreadScale.toFixed(2)}×</span>
        </label>
        <input
          type="range"
          min="0.5"
          max="2.5"
          step="0.1"
          value={spreadScale}
          onChange={(e) => setSpreadScale(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Axis */}
          <line x1="35" y1="240" x2="415" y2="240" stroke="#334155" strokeWidth="1.5" />
          <line x1={mapX(mean)} y1="30" x2={mapX(mean)} y2="240" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />

          {/* Bell Curve */}
          <polyline fill="none" stroke="#06B6D4" strokeWidth="2.5" points={bellPoints.join(' ')} />

          {/* Data Points on Axis */}
          {points.map((pt, idx) => (
            <circle
              key={idx}
              cx={mapX(pt)}
              cy="235"
              r="4.5"
              fill="#A855F7"
              stroke="#fff"
              strokeWidth="1.2"
              className="transition-all duration-150"
            />
          ))}

          <text x={mapX(mean) - 18} y="25" fill="#F59E0B" fontSize="11" fontWeight="bold">
            μ = 10.0
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#080C1F] border border-cyan-500/20 text-cyan-200">
          <span className="font-bold">Mean Deviation: </span>
          {meanDev.toFixed(3)}
        </div>
        <div className="p-2.5 rounded-lg bg-[#080C1F] border border-amber-500/20 text-amber-200">
          <span className="font-bold">Variance (σ²): </span>
          {variance.toFixed(3)}
        </div>
        <div className="p-2.5 rounded-lg bg-[#080C1F] border border-purple-500/20 text-purple-200">
          <span className="font-bold">Std Dev (σ): </span>
          {stdDev.toFixed(3)}
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Venn Diagram & Conditional Probability Space Reduction
 */
export function VennConditionalProbabilityVisualizer() {
  const [pIntersect, setPIntersect] = useState<number>(0.20);

  const pA = 0.50;
  const pB = 0.60;
  const pUnion = pA + pB - pIntersect;
  const pA_given_B = pIntersect / pB; // P(A|B)
  const pB_given_A = pIntersect / pA; // P(B|A)

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
            Axiomatic Probability &amp; Sample Space Conditioning
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Conditional Probability (<InlineMath math="P(A|B) = \frac{P(A \cap B)}{P(B)}" />)
          </h4>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          P(A|B) = {pA_given_B.toFixed(3)}
        </div>
      </div>

      <div>
        <label className="text-white/60 font-mono text-xs flex justify-between mb-1">
          <span>Intersection Probability <InlineMath math="P(A \cap B)" />:</span>
          <span className="text-emerald-300 font-bold">{pIntersect.toFixed(2)}</span>
        </label>
        <input
          type="range"
          min="0.10"
          max="0.45"
          step="0.05"
          value={pIntersect}
          onChange={(e) => setPIntersect(parseFloat(e.target.value))}
          className="w-full accent-emerald-400 cursor-pointer"
        />
      </div>

      {/* SVG Venn Diagram */}
      <div className="relative w-full h-[260px] bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 450 260" className="w-full h-full">
          {/* Universal Box S */}
          <rect x="25" y="20" width="400" height="220" rx="12" fill="#050816" stroke="#334155" strokeWidth="1.5" />
          <text x="40" y="42" fill="#64748B" fontSize="12" fontWeight="bold">Sample Space S (P=1.0)</text>

          {/* Circle A */}
          <circle cx="180" cy="130" r="75" fill="rgba(6, 182, 212, 0.25)" stroke="#06B6D4" strokeWidth="2" />
          <text x="140" y="135" fill="#06B6D4" fontSize="12" fontWeight="bold">A (0.50)</text>

          {/* Circle B */}
          <circle cx="270" cy="130" r="80" fill="rgba(168, 85, 247, 0.25)" stroke="#A855F7" strokeWidth="2" />
          <text x="290" y="135" fill="#A855F7" fontSize="12" fontWeight="bold">B (0.60)</text>

          {/* Intersection Label */}
          <text x="212" y="135" fill="#F59E0B" fontSize="10" fontWeight="bold">
            {pIntersect.toFixed(2)}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#080C1F] border border-emerald-500/20 text-emerald-200">
          <span className="font-bold">P(A|B): </span>
          {pIntersect.toFixed(2)} / 0.60 = {pA_given_B.toFixed(3)}
        </div>
        <div className="p-2.5 rounded-lg bg-[#080C1F] border border-cyan-500/20 text-cyan-200">
          <span className="font-bold">P(B|A): </span>
          {pIntersect.toFixed(2)} / 0.50 = {pB_given_A.toFixed(3)}
        </div>
        <div className="p-2.5 rounded-lg bg-[#080C1F] border border-purple-500/20 text-purple-200">
          <span className="font-bold">P(A ∪ B): </span>
          {pUnion.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Bayes' Theorem Partition Tree & Posterior Calculation
 */
export function BayesTheoremTreeVisualizer() {
  const [pE1, setPE1] = useState<number>(0.6); // P(E1) = 0.6, P(E2) = 0.4
  const [pA_E1, setPA_E1] = useState<number>(0.05); // P(Defective|Machine 1)
  const [pA_E2, setPA_E2] = useState<number>(0.10); // P(Defective|Machine 2)

  const pE2 = 1 - pE1;
  const joint1 = pE1 * pA_E1;
  const joint2 = pE2 * pA_E2;
  const totalA = joint1 + joint2;
  const posteriorE1 = totalA > 0 ? joint1 / totalA : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400">
            Bayesian Inference &amp; Total Probability
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Bayes' Theorem (<InlineMath math="P(E_1|A) = \frac{P(E_1)P(A|E_1)}{P(A)}" />)
          </h4>
        </div>
        <div className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
          Posterior P(E_1|A) = {(posteriorE1 * 100).toFixed(1)}%
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="text-white/60 font-mono block mb-1">
            Prior P(E_1): <span className="text-amber-300 font-bold">{pE1.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={pE1}
            onChange={(e) => setPE1(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>
        <div>
          <label className="text-white/60 font-mono block mb-1">
            Likelihood P(A|E_1): <span className="text-cyan-300 font-bold">{pA_E1.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.01"
            max="0.20"
            step="0.01"
            value={pA_E1}
            onChange={(e) => setPA_E1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
        <div>
          <label className="text-white/60 font-mono block mb-1">
            Likelihood P(A|E_2): <span className="text-purple-300 font-bold">{pA_E2.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.01"
            max="0.20"
            step="0.01"
            value={pA_E2}
            onChange={(e) => setPA_E2(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Probability Tree Diagram */}
      <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          {/* Branch 1 */}
          <div className="flex-1 p-3 rounded-lg bg-black/40 border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block">Branch 1: Machine E_1</span>
            <div>P(E_1) = {pE1.toFixed(2)}</div>
            <div>P(A|E_1) = {pA_E1.toFixed(2)}</div>
            <div className="text-cyan-300 font-bold pt-1 border-t border-white/5">
              P(E_1 ∩ A) = {joint1.toFixed(4)}
            </div>
          </div>

          <span className="text-white/40 text-lg">+</span>

          {/* Branch 2 */}
          <div className="flex-1 p-3 rounded-lg bg-black/40 border border-purple-500/20 space-y-1">
            <span className="text-purple-400 font-bold block">Branch 2: Machine E_2</span>
            <div>P(E_2) = {pE2.toFixed(2)}</div>
            <div>P(A|E_2) = {pA_E2.toFixed(2)}</div>
            <div className="text-purple-300 font-bold pt-1 border-t border-white/5">
              P(E_2 ∩ A) = {joint2.toFixed(4)}
            </div>
          </div>

          <span className="text-white/40 text-lg">=</span>

          {/* Total Probability */}
          <div className="flex-1 p-3 rounded-lg bg-black/40 border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block">Total Prob P(A)</span>
            <div className="text-base text-amber-200 font-bold">
              {totalA.toFixed(4)}
            </div>
            <div className="text-[11px] text-white/50">
              Denominator in Bayes Rule
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: Mutually Exclusive vs Independent Events Comparison
 */
export function IndependentVsMutuallyExclusiveVisualizer() {
  const [viewMode, setViewMode] = useState<'exclusive' | 'independent'>('exclusive');

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-5 space-y-4 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
            Critical Foundational Distinction
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Mutually Exclusive vs. Independent Events
          </h4>
        </div>
        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setViewMode('exclusive')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              viewMode === 'exclusive' ? 'bg-rose-500/20 text-rose-300 font-bold' : 'text-white/60'
            }`}
          >
            Mutually Exclusive
          </button>
          <button
            onClick={() => setViewMode('independent')}
            className={`px-2.5 py-1 rounded transition font-mono ${
              viewMode === 'independent' ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-white/60'
            }`}
          >
            Independent Events
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Definition Box */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <span className="text-xs font-mono font-bold uppercase text-amber-400">
            {viewMode === 'exclusive' ? 'Mutually Exclusive (Disjoint)' : 'Independent Events'}
          </span>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-cyan-200">
            {viewMode === 'exclusive' ? (
              <InlineMath math="A \cap B = \emptyset \implies P(A \cap B) = 0, \quad P(A \cup B) = P(A) + P(B)" />
            ) : (
              <InlineMath math="P(A \cap B) = P(A) \cdot P(B), \quad P(A|B) = P(A)" />
            )}
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            {viewMode === 'exclusive'
              ? 'The occurrence of event A completely prevents event B from occurring. They share zero common outcomes in the sample space.'
              : 'The occurrence of event B provides zero information about event A. P(A|B) remains strictly equal to P(A).'}
          </p>
        </div>

        {/* Exam Pitfall Box */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-rose-400">
            Classic IISER Exam Trap
          </span>
          <p className="text-xs text-rose-200/90 leading-relaxed font-mono">
            Can two non-empty events with <InlineMath math="P(A) > 0" /> and <InlineMath math="P(B) > 0" /> be BOTH mutually exclusive and independent?
          </p>
          <div className="p-2.5 rounded bg-rose-500/10 border border-rose-500/20 text-xs text-rose-200 font-bold">
            NO! If mutually exclusive, P(A ∩ B) = 0. But if independent, P(A ∩ B) = P(A)P(B) &gt; 0. Thus they are mutually contradictory properties!
          </div>
        </div>
      </div>
    </div>
  );
}
