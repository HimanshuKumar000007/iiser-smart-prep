import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

interface DecisionStep {
  id: string;
  question: string;
  technique: string;
  formula: string;
  example: string;
}

const DECISION_NODES: DecisionStep[] = [
  {
    id: 'd1',
    question: 'Are you asked to solve a parameter λ for singularity or invertibility?',
    technique: 'Set det(A) = 0 for singular, or det(A) ≠ 0 for non-singular.',
    formula: '\\det(A(\\lambda)) = 0',
    example: 'For [[1, 2], [λ, 6]] to be singular: 1(6) - 2λ = 0 => λ = 3.',
  },
  {
    id: 'd2',
    question: 'Are you asked for det(kA) where A is an n × n matrix?',
    technique: 'Extract scalar power kⁿ.',
    formula: '\\det(kA) = k^n \\det(A)',
    example: 'For 3×3 matrix with det(A) = 4: det(2A) = 2³ × 4 = 32.',
  },
  {
    id: 'd3',
    question: 'Are you evaluating high powers A^n using a given relation A² = pA + qI?',
    technique: 'Use polynomial reduction or characteristic identity.',
    formula: 'A^2 = pA + qI \\implies A^3 = pA^2 + qA',
    example: 'If A² = A (idempotent), then A^n = A for all n ≥ 1.',
  },
  {
    id: 'd4',
    question: 'Are you asked to find the inverse A⁻¹ from a polynomial A² − pA + qI = O?',
    technique: 'Isolate Identity: A(pI − A) = qI => A⁻¹ = (pI − A)/q.',
    formula: 'A^{-1} = \\frac{1}{q}(pI - A)',
    example: 'If A² - 5A + 7I = O => A(5I - A) = 7I => A⁻¹ = (5I - A)/7.',
  },
  {
    id: 'd5',
    question: 'Are you computing the determinant of an adjoint matrix det(adj(A))?',
    technique: 'Use the power formula (det A)^(n-1).',
    formula: '\\det(\\text{adj}(A)) = (\\det A)^{n-1}',
    example: 'For 3×3 with det(A) = 5: det(adj(A)) = 5² = 25.',
  },
  {
    id: 'd6',
    question: 'Are you calculating the triangle area from three coordinate vertices?',
    technique: 'Use the 3×3 coordinate determinant with column of 1s.',
    formula: '\\text{Area} = \\frac{1}{2} \\left| \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} \\right|',
    example: 'If determinant is 0, the three points are collinear.',
  },
  {
    id: 'd7',
    question: 'Are you solving a system of linear equations AX = B?',
    technique: 'Check D = det(A). If D ≠ 0 => Cramer’s rule x_i = D_i/D or X = A⁻¹B.',
    formula: 'X = A^{-1}B = \\frac{\\text{adj}(A)}{\\det(A)} B',
    example: 'If D = 0 and some D_i ≠ 0 => Inconsistent (no solution).',
  },
  {
    id: 'd8',
    question: 'Are you multiplying symmetric matrices A and B?',
    technique: 'AB is symmetric if and only if AB = BA (they commute).',
    formula: '(AB)^T = B^T A^T = BA = AB',
    example: 'Product of two symmetric matrices is symmetric only when they commute.',
  },
];

export const CombinedMatrixLab: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<string>('d1');
  const [lambdaVal, setLambdaVal] = useState<number>(3);

  const activeStep = DECISION_NODES.find((s) => s.id === activeStepId) || DECISION_NODES[0];

  // 2x2 Cayley-Hamilton Trace demo
  // A = [[2, 1], [3, 4]] => tr(A) = 6, det(A) = 8 - 3 = 5 => A^2 - 6A + 5I = O
  const trA = 6;
  const detA = 5;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 15 — Master Analytical Toolkit & Decision Tree
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Parameter Problems, Polynomial Powers, Trace & Rapid Decision Flow
          </h4>
        </div>
      </div>

      {/* Decision Tree Selector Tabs */}
      <div className="space-y-2">
        <span className="text-xs font-mono text-white/60 block">
          IISER Problem Diagnostic Guide (Select problem archetype):
        </span>
        <div className="flex flex-wrap gap-1.5">
          {DECISION_NODES.map((node) => {
            const isSelected = node.id === activeStepId;
            return (
              <button
                key={node.id}
                onClick={() => setActiveStepId(node.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'bg-[#090D22] text-white/70 hover:text-white border border-white/5'
                }`}
              >
                {node.id.toUpperCase()}: {node.question.split(' ')[2]} {node.question.split(' ')[3]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Diagnostic Recommendation Card */}
      <div className="p-4 bg-[#090D22] rounded-xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <span className="text-xs font-bold font-mono text-cyan-300">
            {activeStep.question}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
            Optimal Technique
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1.5 p-3 rounded-lg bg-black/40 border border-white/5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
              Direct Examination Formula
            </span>
            <div className="text-center font-mono text-amber-300 py-1">
              <InlineMath math={activeStep.formula} />
            </div>
            <p className="text-white/80 font-sans text-xs">{activeStep.technique}</p>
          </div>

          <div className="space-y-1.5 p-3 rounded-lg bg-black/40 border border-white/5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block font-bold">
              Instant Worked Application
            </span>
            <p className="text-white/80 font-mono text-[11px] leading-relaxed">
              {activeStep.example}
            </p>
          </div>
        </div>
      </div>

      {/* Supporting Cayley-Hamilton & Trace Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* Cayley-Hamilton for 2x2 */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-bold block">
            2×2 Cayley-Hamilton Characteristic Shortcut
          </span>
          <p className="text-white/80 font-sans text-xs">
            Every 2×2 matrix satisfies its own trace-determinant polynomial:
          </p>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-center font-mono text-cyan-300">
            <InlineMath math="A^2 - \text{tr}(A)A + \det(A)I = O" />
          </div>
          <span className="text-[10px] font-mono text-white/50 block">
            For <InlineMath math="A = \begin{bmatrix} 2 & 1 \\ 3 & 4 \end{bmatrix}" />: tr(A) = 6, det(A) = 5 <InlineMath math="\implies A^2 - 6A + 5I = O" />!
          </span>
        </div>

        {/* Trace Properties */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Essential Matrix Trace Properties
          </span>
          <div className="space-y-1 font-mono text-[11px] text-white/80">
            <div className="flex justify-between p-1 bg-white/5 rounded">
              <span>Linearity:</span>
              <span className="text-amber-300 font-bold">tr(A + B) = tr(A) + tr(B)</span>
            </div>
            <div className="flex justify-between p-1 bg-white/5 rounded">
              <span>Scalar extraction:</span>
              <span className="text-cyan-300 font-bold">tr(kA) = k tr(A)</span>
            </div>
            <div className="flex justify-between p-1 bg-white/5 rounded">
              <span>Cyclic trace:</span>
              <span className="text-emerald-300 font-bold">tr(AB) = tr(BA)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
