import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const CountingTreeVisual: React.FC = () => {
  const [stage1Choices, setStage1Choices] = useState<number>(3); // e.g. 3 shirts
  const [stage2Choices, setStage2Choices] = useState<number>(2); // e.g. 2 trousers
  const [principleMode, setPrincipleMode] = useState<'product' | 'sum' | 'complement'>('product');

  // Complementary example values
  const totalUniversals = 100;
  const unwantedBad = 28;
  const requiredFavorable = totalUniversals - unwantedBad;

  const productTotal = stage1Choices * stage2Choices;
  const sumTotal = stage1Choices + stage2Choices;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      {/* Principle Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Interactive Counting Logic Explorer
          </span>
          <span className="text-[11px] text-white/60">
            Compare sequential dependent/independent stages (Multiplication) with mutually exclusive alternatives (Addition).
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['product', 'Multiplication (AND)'],
              ['sum', 'Addition (OR)'],
              ['complement', 'Complementary (Total − Unwanted)'],
            ] as const
          ).map(([m, lbl]) => (
            <button
              key={m}
              onClick={() => setPrincipleMode(m)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
                principleMode === m
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {principleMode === 'complement' ? (
        <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold">
              Complementary Counting Principle
            </span>
            <span className="text-xs font-mono text-emerald-300 font-bold">
              Required = Total − Unwanted
            </span>
          </div>

          <svg viewBox="0 0 500 120" role="img" aria-label="Complementary counting Venn universe partition" className="w-full h-28 rounded-lg bg-[#03050d] border border-white/10">
            {/* Full Universe Box */}
            <rect x="20" y="20" width="460" height="70" rx="10" fill="rgba(15,23,42,0.8)" stroke="#475569" strokeWidth="1.5" />
            
            {/* Required Region */}
            <rect x="20" y="20" width="320" height="70" rx="10" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="1.5" />
            <text x="180" y="52" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              Required Outcomes (At Least 1) = {requiredFavorable}
            </text>
            <text x="180" y="72" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="sans-serif">
              Direct casework would require summing k=1, 2, 3... cases
            </text>

            {/* Unwanted Region */}
            <rect x="340" y="20" width="140" height="70" rx="10" fill="rgba(244,63,94,0.25)" stroke="#f43f5e" strokeWidth="1.5" />
            <text x="410" y="52" textAnchor="middle" fill="#fda4af" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
              Forbidden = {unwantedBad}
            </text>
            <text x="410" y="72" textAnchor="middle" fill="#fecdd3" fontSize="10" fontFamily="sans-serif">
              "None" (Single case!)
            </text>
          </svg>

          <p className="text-xs text-white/75 leading-relaxed font-sans">
            <strong className="text-amber-300 font-mono">Exam Golden Rule:</strong> Whenever a problem states{' '}
            <em>"at least one"</em> or <em>"not all"</em>, evaluating total unrestricted outcomes and subtracting the single forbidden state (e.g. <em>"none satisfy"</em>) saves immense calculation time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Tree Diagram SVG */}
          <div className="lg:col-span-7 p-3 rounded-xl bg-[#03050d] border border-white/10">
            <svg viewBox="0 0 420 220" role="img" aria-label="Interactive branching decision tree" className="w-full max-h-56 mx-auto">
              {/* Root */}
              <circle cx="40" cy="110" r="16" fill="#090D22" stroke="#f59e0b" strokeWidth="2" />
              <text x="40" y="114" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
                Start
              </text>

              {/* Stage 1 Branches */}
              {Array.from({ length: stage1Choices }).map((_, i) => {
                const y1 = stage1Choices === 1 ? 110 : 40 + (i * 140) / (stage1Choices - 1);
                return (
                  <g key={`s1-${i}`}>
                    <line x1="56" y1="110" x2="160" y2={y1} stroke="#f59e0b" strokeWidth="1.5" />
                    <circle cx="160" cy={y1} r="14" fill="#090D22" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="160" y={y1 + 4} textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      A{i + 1}
                    </text>

                    {/* Stage 2 Branches if Product Mode */}
                    {principleMode === 'product' &&
                      Array.from({ length: stage2Choices }).map((_, j) => {
                        const spread = 45 / (stage2Choices || 1);
                        const y2 = y1 - 22 + (j + 0.5) * spread * 2;
                        return (
                          <g key={`s2-${i}-${j}`}>
                            <line x1="174" y1={y1} x2="310" y2={y2} stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="2 2" />
                            <circle cx="310" cy={y2} r="11" fill="#090D22" stroke="#10b981" strokeWidth="1.2" />
                            <text x="310" y={y2 + 3.5} textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                              B{j + 1}
                            </text>
                            <text x="330" y={y2 + 3} fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                              (A{i + 1}, B{j + 1})
                            </text>
                          </g>
                        );
                      })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Controls & Math Breakdown */}
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-2.5">
              <label className="flex items-center justify-between font-mono">
                <span className="text-white/70">Stage 1 Choices (m):</span>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={1}
                    max={4}
                    value={stage1Choices}
                    onChange={(e) => setStage1Choices(Number(e.target.value))}
                    className="w-24 accent-amber-400"
                  />
                  <strong className="text-amber-300 w-4 text-right">{stage1Choices}</strong>
                </div>
              </label>

              {principleMode === 'product' && (
                <label className="flex items-center justify-between font-mono">
                  <span className="text-white/70">Stage 2 Choices (n):</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={1}
                      max={4}
                      value={stage2Choices}
                      onChange={(e) => setStage2Choices(Number(e.target.value))}
                      className="w-24 accent-cyan-400"
                    />
                    <strong className="text-cyan-300 w-4 text-right">{stage2Choices}</strong>
                  </div>
                </label>
              )}
            </div>

            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-1">
              <span className="text-[10px] font-mono uppercase text-amber-300 block">
                {principleMode === 'product' ? 'Multiplication Principle (Sequential AND)' : 'Addition Principle (Mutually Exclusive OR)'}
              </span>
              <div className="text-sm font-mono font-bold text-white">
                {principleMode === 'product' ? (
                  <InlineMath math={`m \\times n = ${stage1Choices} \\times ${stage2Choices} = ${productTotal} \\text{ outcomes}`} />
                ) : (
                  <InlineMath math={`m + n = ${stage1Choices} + ${stage2Choices} = ${sumTotal} \\text{ alternatives}`} />
                )}
              </div>
              <p className="text-[11px] text-white/65 pt-1">
                {principleMode === 'product'
                  ? 'Each choice of stage 1 branches into n independent options for stage 2.'
                  : 'Events cannot occur simultaneously; choose either from group A or from group B.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
