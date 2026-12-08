import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const InvertibilityVisualizer: React.FC = () => {
  const [proofStep, setProofStep] = useState<number>(0);

  const steps = [
    {
      title: 'Premise: Dual Inverses B and C',
      latex: 'AB = BA = I \\quad \\text{and} \\quad AC = CA = I',
      explanation: 'Assume by contradiction or general setup that matrix A admits two distinct multiplicative inverses, B and C.',
    },
    {
      title: 'Step 1: Express B via Identity Matrix',
      latex: 'B = B \\cdot I',
      explanation: 'Any matrix multiplied by the compatible identity matrix remains identically equal to itself.',
    },
    {
      title: 'Step 2: Substitute I = AC',
      latex: 'B = B(AC)',
      explanation: 'Since C is an inverse of A, the product AC equals the identity matrix I.',
    },
    {
      title: 'Step 3: Apply Matrix Associativity',
      latex: 'B(AC) = (BA)C',
      explanation: 'Matrix multiplication is strictly associative: regroup the parentheses around (BA).',
    },
    {
      title: 'Step 4: Substitute BA = I',
      latex: '(BA)C = (I)C',
      explanation: 'Since B is an inverse of A, the product BA equals the identity matrix I.',
    },
    {
      title: 'Conclusion: Uniqueness Established',
      latex: 'IC = C \\implies B = C',
      explanation: 'Therefore B = C. Any square matrix that possesses a multiplicative inverse has exactly one unique inverse!',
    },
  ];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 07 — Invertibility & Uniqueness Proof
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Proof of Uniqueness of Matrix Inverse (IISER Syllabus Core)
          </h4>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
            det(A) ≠ 0
          </span>
        </div>
      </div>

      {/* Proof Stepper */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Left Side: Step-by-Step Flow */}
        <div className="md:col-span-7 space-y-3 bg-[#090D22] p-4 rounded-xl border border-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400">
              Proof Stage {proofStep + 1} of {steps.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setProofStep(Math.max(0, proofStep - 1))}
                disabled={proofStep === 0}
                className="px-2 py-0.5 rounded bg-white/5 text-white/70 hover:text-white disabled:opacity-30 text-xs font-mono cursor-pointer"
              >
                Prev
              </button>
              <button
                onClick={() => setProofStep(Math.min(steps.length - 1, proofStep + 1))}
                disabled={proofStep === steps.length - 1}
                className="px-2 py-0.5 rounded bg-amber-500 text-black font-bold disabled:opacity-30 text-xs font-mono cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>

          <div className="p-3 bg-black/40 rounded-lg border border-white/10 space-y-2">
            <h5 className="text-xs font-bold font-mono text-amber-300">{steps[proofStep].title}</h5>
            <div className="py-1 text-center">
              <BlockMath math={steps[proofStep].latex} />
            </div>
            <p className="text-xs text-white/80 leading-relaxed font-sans">
              {steps[proofStep].explanation}
            </p>
          </div>

          <div className="flex items-center gap-1.5 justify-center">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setProofStep(idx)}
                className={`w-3 h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === proofStep ? 'w-6 bg-amber-400' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Essential Inverse Identities */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
              Fundamental Inverse Properties
            </span>
            <div className="space-y-1.5 font-mono text-[11px] text-white/80">
              <div className="p-1.5 rounded bg-white/5 flex justify-between">
                <span>Double Inverse:</span>
                <span className="text-cyan-300 font-bold"><InlineMath math="(A^{-1})^{-1} = A" /></span>
              </div>
              <div className="p-1.5 rounded bg-white/5 flex justify-between">
                <span>Product Inverse:</span>
                <span className="text-amber-300 font-bold"><InlineMath math="(AB)^{-1} = B^{-1}A^{-1}" /></span>
              </div>
              <div className="p-1.5 rounded bg-white/5 flex justify-between">
                <span>Transpose Inverse:</span>
                <span className="text-pink-300 font-bold"><InlineMath math="(A^T)^{-1} = (A^{-1})^T" /></span>
              </div>
              <div className="p-1.5 rounded bg-white/5 flex justify-between">
                <span>Scalar Inverse:</span>
                <span className="text-emerald-300 font-bold"><InlineMath math="(\lambda A)^{-1} = \frac{1}{\lambda} A^{-1}" /></span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-200 leading-relaxed">
            <span className="font-bold text-rose-400 font-mono block mb-0.5">Fatal Fallacy:</span>
            Matrix division does NOT exist! Never write <InlineMath math="\frac{A}{B}" />. Instead, multiply by the inverse on the correct side: if <InlineMath math="AX = B" />, then <InlineMath math="X = A^{-1}B" /> (left multiplication). If <InlineMath math="XA = B" />, then <InlineMath math="X = BA^{-1}" /> (right multiplication).
          </div>
        </div>
      </div>
    </div>
  );
};
