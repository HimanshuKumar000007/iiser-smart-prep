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
// 1. Matrix Multiplication & Noncommutativity Visualizer
// -----------------------------------------------------------------------------
export function MatrixMultiplicationVisualizer() {
  const [a11, setA11] = useState(1);
  const [a12, setA12] = useState(2);
  const [a21, setA21] = useState(3);
  const [a22, setA22] = useState(4);

  const [b11, setB11] = useState(2);
  const [b12, setB12] = useState(0);
  const [b21, setB21] = useState(1);
  const [b22, setB22] = useState(3);

  const [orderMode, setOrderMode] = useState<'AB' | 'BA'>('AB');

  // Compute AB
  const ab11 = a11 * b11 + a12 * b21;
  const ab12 = a11 * b12 + a12 * b22;
  const ab21 = a21 * b11 + a22 * b21;
  const ab22 = a21 * b12 + a22 * b22;

  // Compute BA
  const ba11 = b11 * a11 + b12 * a21;
  const ba12 = b11 * a12 + b12 * a22;
  const ba21 = b21 * a11 + b22 * a21;
  const ba22 = b21 * a12 + b22 * a22;

  const isCommuting = ab11 === ba11 && ab12 === ba12 && ab21 === ba21 && ab22 === ba22;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Grid className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Row-by-Column Matrix Multiplication &amp; Noncommutativity
            </h4>
            <p className="text-[11px] text-white/50">
              Entry formula: <InlineMath math="c_{ij} = \sum_{k} a_{ik} b_{kj}" />
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-[#080C1F] p-1 rounded-lg border border-white/10 text-xs">
          <button
            onClick={() => setOrderMode('AB')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              orderMode === 'AB' ? 'bg-cyan-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Product A × B
          </button>
          <button
            onClick={() => setOrderMode('BA')}
            className={`px-2.5 py-1 rounded cursor-pointer transition ${
              orderMode === 'BA' ? 'bg-purple-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Product B × A
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Matrix A Box */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
          <span className="text-xs font-bold text-cyan-400 font-mono block">Matrix A (2×2)</span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={a11}
              onChange={(e) => setA11(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={a12}
              onChange={(e) => setA12(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={a21}
              onChange={(e) => setA21(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={a22}
              onChange={(e) => setA22(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
          </div>
        </div>

        {/* Matrix B Box */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
          <span className="text-xs font-bold text-purple-400 font-mono block">Matrix B (2×2)</span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={b11}
              onChange={(e) => setB11(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={b12}
              onChange={(e) => setB12(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={b21}
              onChange={(e) => setB21(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={b22}
              onChange={(e) => setB22(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
          </div>
        </div>

        {/* Result Matrix Box */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-2">
          <span className="text-xs font-bold text-emerald-400 font-mono block">
            {orderMode === 'AB' ? 'Result: A × B' : 'Result: B × A'}
          </span>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="p-2 rounded bg-black/60 border border-white/10 font-mono text-sm font-bold text-emerald-300">
              {orderMode === 'AB' ? ab11 : ba11}
            </div>
            <div className="p-2 rounded bg-black/60 border border-white/10 font-mono text-sm font-bold text-emerald-300">
              {orderMode === 'AB' ? ab12 : ba12}
            </div>
            <div className="p-2 rounded bg-black/60 border border-white/10 font-mono text-sm font-bold text-emerald-300">
              {orderMode === 'AB' ? ab21 : ba21}
            </div>
            <div className="p-2 rounded bg-black/60 border border-white/10 font-mono text-sm font-bold text-emerald-300">
              {orderMode === 'AB' ? ab22 : ba22}
            </div>
          </div>
        </div>
      </div>

      {/* Noncommutativity Check Alert */}
      <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${isCommuting ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          <span className="text-white/80">
            {isCommuting ? (
              <span className="text-emerald-300 font-bold">Matrices commute: AB = BA</span>
            ) : (
              <span className="text-amber-300 font-bold">Noncommutative: AB ≠ BA (General Case)</span>
            )}
          </span>
        </div>
        <div className="text-[11px] font-mono text-white/50">
          AB = [{ab11}, {ab12}; {ab21}, {ab22}] vs BA = [{ba11}, {ba12}; {ba21}, {ba22}]
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 2. 3x3 Determinant & Laplace Cofactor Expansion Visualizer
// -----------------------------------------------------------------------------
export function DeterminantExpansionVisualizer() {
  const [expandRow, setExpandRow] = useState<number>(1);

  // 3x3 Matrix entries
  const a = [
    [2, 3, 1],
    [0, 4, 5],
    [1, 2, 3]
  ];

  // Minor determinants for row 1
  const m11 = a[1][1] * a[2][2] - a[1][2] * a[2][1]; // 4*3 - 5*2 = 2
  const m12 = a[1][0] * a[2][2] - a[1][2] * a[2][0]; // 0*3 - 5*1 = -5
  const m13 = a[1][0] * a[2][1] - a[1][1] * a[2][0]; // 0*2 - 4*1 = -4

  // Determinant
  const det = a[0][0] * m11 - a[0][1] * m12 + a[0][2] * m13; // 2(2) - 3(-5) + 1(-4) = 4 + 15 - 4 = 15

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              3×3 Determinant Laplace Expansion &amp; Alternating Signs
            </h4>
            <p className="text-[11px] text-white/50">
              Expansion: <InlineMath math="|A| = a_{11} C_{11} + a_{12} C_{12} + a_{13} C_{13}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* 3x3 Matrix Table */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span className="font-mono font-bold text-purple-300">Matrix A (3×3):</span>
            <span className="text-[10px] text-white/40">Alternating signs: (+ - +)</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {a.map((row, rIdx) =>
              row.map((val, cIdx) => {
                const isSelectedRow = rIdx === expandRow - 1;
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`p-2.5 rounded-lg text-center font-mono text-sm font-bold border transition ${
                      isSelectedRow
                        ? 'bg-purple-500/20 border-purple-500/50 text-purple-200'
                        : 'bg-black/40 border-white/5 text-white/70'
                    }`}
                  >
                    {val}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Step-by-Step Minor Expansion */}
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-[11px] font-mono text-purple-400 uppercase font-bold block">
              Expansion Along Row 1:
            </span>
            <div className="space-y-1.5 font-mono text-[11px] text-white/80">
              <div className="flex items-center gap-1.5 text-cyan-300">
                <span>+ ({a[0][0]}) × |4 5; 2 3|</span>
                <span>= {a[0][0]} × ({m11}) = {a[0][0] * m11}</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300">
                <span>- ({a[0][1]}) × |0 5; 1 3|</span>
                <span>= -{a[0][1]} × ({m12}) = {-a[0][1] * m12}</span>
              </div>
              <div className="flex items-center gap-1.5 text-pink-300">
                <span>+ ({a[0][2]}) × |0 4; 1 2|</span>
                <span>= {a[0][2]} × ({m13}) = {a[0][2] * m13}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
              <span className="text-white/60">Determinant |A|:</span>
              <span className="font-mono text-emerald-400">
                {a[0][0] * m11} + ({-a[0][1] * m12}) + {a[0][2] * m13} = {det}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-white/50 leading-relaxed">
            Determinants are multilinear and alternate signs under row swaps. Since |A| = 15 ≠ 0, Matrix A is non-singular and invertible!
          </p>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 3. Matrix Inverse & Adjoint Visualizer
// -----------------------------------------------------------------------------
export function MatrixInverseAdjointVisualizer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(1);
  const [c, setC] = useState(2);
  const [d, setD] = useState(4);

  const det = a * d - b * c;
  const isSingular = det === 0;

  // Adjoint for 2x2: swap main diagonal, negate off-diagonal
  // adj(A) = [d, -b; -c, a]
  const adj11 = d;
  const adj12 = -b;
  const adj21 = -c;
  const adj22 = a;

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <Sparkles className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Adjoint Matrix &amp; Inverse Existence Condition
            </h4>
            <p className="text-[11px] text-white/50">
              Formula: <InlineMath math="A^{-1} = \frac{1}{|A|} \operatorname{adj}(A), \quad |A| \ne 0" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-xs">
        {/* Matrix A Inputs */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
          <span className="font-mono font-bold text-pink-400 block">Matrix A (2×2)</span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={c}
              onChange={(e) => setC(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
            <input
              type="number"
              value={d}
              onChange={(e) => setD(parseInt(e.target.value) || 0)}
              className="p-1.5 rounded bg-black/40 border border-white/10 text-center font-mono text-xs text-white"
            />
          </div>
        </div>

        {/* Adjoint Matrix */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
          <span className="font-mono font-bold text-cyan-400 block">adj(A) = Cᵀ</span>
          <div className="grid grid-cols-2 gap-2 text-center font-mono text-sm font-bold text-cyan-300">
            <div className="p-2 rounded bg-black/40 border border-white/10">{adj11}</div>
            <div className="p-2 rounded bg-black/40 border border-white/10">{adj12}</div>
            <div className="p-2 rounded bg-black/40 border border-white/10">{adj21}</div>
            <div className="p-2 rounded bg-black/40 border border-white/10">{adj22}</div>
          </div>
        </div>

        {/* Inverse Matrix or Singular warning */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
          <span className="font-mono font-bold text-emerald-400 block">A⁻¹ = adj(A)/|A|</span>
          {!isSingular ? (
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs font-bold text-emerald-300">
              <div className="p-2 rounded bg-black/40 border border-white/10">
                {(adj11 / det).toFixed(2)}
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/10">
                {(adj12 / det).toFixed(2)}
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/10">
                {(adj21 / det).toFixed(2)}
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/10">
                {(adj22 / det).toFixed(2)}
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-center text-[11px]">
              Singular Matrix (|A| = 0)
              <br />
              Inverse does not exist!
            </div>
          )}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex justify-between items-center text-xs">
        <span className="text-white/60">
          Determinant: |A| = ({a})({d}) - ({b})({c}) = <strong className="text-white font-mono">{det}</strong>
        </span>
        <span className={isSingular ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
          {isSingular ? 'Non-Invertible (det = 0)' : 'Invertible (det ≠ 0)'}
        </span>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// 4. Linear System & Cramer's Rule Consistency Visualizer
// -----------------------------------------------------------------------------
export function LinearSystemCramerVisualizer() {
  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(3);
  const [c1, setC1] = useState(8);

  const [a2, setA2] = useState(1);
  const [b2, setB2] = useState(-1);
  const [c2, setC2] = useState(1);

  // Determinants
  const D = a1 * b2 - a2 * b1;
  const Dx = c1 * b2 - c2 * b1;
  const Dy = a1 * c2 - a2 * c1;

  let solutionStatus = 'unique';
  let solX = '0';
  let solY = '0';

  if (D !== 0) {
    solutionStatus = 'unique';
    solX = (Dx / D).toFixed(2);
    solY = (Dy / D).toFixed(2);
  } else {
    if (Dx === 0 && Dy === 0) {
      solutionStatus = 'infinite';
    } else {
      solutionStatus = 'inconsistent';
    }
  }

  return (
    <div className="p-5 rounded-2xl bg-[#050816] border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Linear System AX = B &amp; Cramer’s Rule Consistency
            </h4>
            <p className="text-[11px] text-white/50">
              Cramer: <InlineMath math="x = \frac{D_x}{D}, \quad y = \frac{D_y}{D}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center text-xs">
        {/* Equations inputs */}
        <div className="space-y-3 p-3.5 rounded-xl bg-[#080C1F] border border-white/10">
          <div className="space-y-1.5">
            <span className="font-mono text-cyan-300 font-bold block">Equation 1: a₁x + b₁y = c₁</span>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                value={a1}
                onChange={(e) => setA1(parseInt(e.target.value) || 0)}
                className="p-1 rounded bg-black/40 border border-white/10 text-center font-mono"
                placeholder="a1"
              />
              <input
                type="number"
                value={b1}
                onChange={(e) => setB1(parseInt(e.target.value) || 0)}
                className="p-1 rounded bg-black/40 border border-white/10 text-center font-mono"
                placeholder="b1"
              />
              <input
                type="number"
                value={c1}
                onChange={(e) => setC1(parseInt(e.target.value) || 0)}
                className="p-1 rounded bg-black/40 border border-white/10 text-center font-mono text-amber-300"
                placeholder="c1"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="font-mono text-purple-300 font-bold block">Equation 2: a₂x + b₂y = c₂</span>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                value={a2}
                onChange={(e) => setA2(parseInt(e.target.value) || 0)}
                className="p-1 rounded bg-black/40 border border-white/10 text-center font-mono"
                placeholder="a2"
              />
              <input
                type="number"
                value={b2}
                onChange={(e) => setB2(parseInt(e.target.value) || 0)}
                className="p-1 rounded bg-black/40 border border-white/10 text-center font-mono"
                placeholder="b2"
              />
              <input
                type="number"
                value={c2}
                onChange={(e) => setC2(parseInt(e.target.value) || 0)}
                className="p-1 rounded bg-black/40 border border-white/10 text-center font-mono text-amber-300"
                placeholder="c2"
              />
            </div>
          </div>
        </div>

        {/* Cramer Analysis & Solution */}
        <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2.5">
          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2 rounded bg-[#080C1F] border border-white/10">
              <span className="text-[10px] text-white/50 block">D</span>
              <span className="font-bold text-cyan-300">{D}</span>
            </div>
            <div className="p-2 rounded bg-[#080C1F] border border-white/10">
              <span className="text-[10px] text-white/50 block">D_x</span>
              <span className="font-bold text-amber-300">{Dx}</span>
            </div>
            <div className="p-2 rounded bg-[#080C1F] border border-white/10">
              <span className="text-[10px] text-white/50 block">D_y</span>
              <span className="font-bold text-purple-300">{Dy}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            {solutionStatus === 'unique' && (
              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono text-center">
                Unique Consistent Solution:
                <br />
                <strong>x = {solX}, y = {solY}</strong>
              </div>
            )}
            {solutionStatus === 'inconsistent' && (
              <div className="p-2.5 rounded bg-red-500/10 border border-red-500/20 text-red-300 font-mono text-center">
                D = 0 and (Dx, Dy ≠ 0):
                <br />
                <strong>Inconsistent — No Solution (Parallel Lines)</strong>
              </div>
            )}
            {solutionStatus === 'infinite' && (
              <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-center">
                D = 0 and Dx = Dy = 0:
                <br />
                <strong>Consistent Dependent — Infinitely Many Solutions</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
