import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const QuadraticMethodsLab: React.FC = () => {
  const [selectedEq, setSelectedEq] = useState<string>('eq1');
  const [method, setMethod] = useState<'formula' | 'square' | 'factor'>('formula');

  const equations: Record<
    string,
    {
      label: string;
      a: number;
      b: number;
      c: number;
      factorSteps: string;
      squareSteps: string;
      formulaSteps: string;
      rootsLatex: string;
      bestMethod: string;
    }
  > = {
    eq1: {
      label: 'x^2 - 5x + 6 = 0',
      a: 1,
      b: -5,
      c: 6,
      factorSteps: '(x - 2)(x - 3) = 0 \\implies x - 2 = 0 \\text{ or } x - 3 = 0',
      squareSteps: 'x^2 - 5x + \\left(\\frac{5}{2}\\right)^2 = -6 + \\frac{25}{4} \\implies \\left(x - \\frac{5}{2}\\right)^2 = \\frac{1}{4} \\implies x - \\frac{5}{2} = \\pm \\frac{1}{2}',
      formulaSteps: 'x = \\frac{-(-5) \\pm \\sqrt{(-5)^2 - 4(1)(6)}}{2(1)} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}',
      rootsLatex: 'x_1 = 2, \\quad x_2 = 3',
      bestMethod: 'Direct Factorization (splits easily as -2 and -3).',
    },
    eq2: {
      label: 'x^2 + 2x + 5 = 0',
      a: 1,
      b: 2,
      c: 5,
      factorSteps: 'No real linear factors exist since D = 4 - 20 = -16 < 0.',
      squareSteps: 'x^2 + 2x + 1 = -5 + 1 \\implies (x + 1)^2 = -4 \\implies x + 1 = \\pm \\sqrt{-4} = \\pm 2i',
      formulaSteps: 'x = \\frac{-(2) \\pm \\sqrt{2^2 - 4(1)(5)}}{2(1)} = \\frac{-2 \\pm \\sqrt{-16}}{2} = \\frac{-2 \\pm 4i}{2} = -1 \\pm 2i',
      rootsLatex: 'x = -1 \\pm 2i',
      bestMethod: 'Completing the square (leading coeff = 1, b is even).',
    },
    eq3: {
      label: '4x^2 - 12x + 9 = 0',
      a: 4,
      b: -12,
      c: 9,
      factorSteps: '(2x - 3)^2 = 0 \\implies 2x - 3 = 0',
      squareSteps: '4(x^2 - 3x) = -9 \\implies (x - 3/2)^2 = -9/4 + 9/4 = 0 \\implies x = 3/2',
      formulaSteps: 'x = \\frac{-(-12) \\pm \\sqrt{(-12)^2 - 4(4)(9)}}{2(4)} = \\frac{12 \\pm \\sqrt{144 - 144}}{8} = \\frac{12 \\pm 0}{8} = \\frac{3}{2}',
      rootsLatex: 'x = \\frac{3}{2} \\quad (\\text{multiplicity } 2)',
      bestMethod: 'Recognizing perfect square: (2x - 3)²',
    },
  };

  const active = equations[selectedEq] || equations.eq1;

  let activeSteps = '';
  if (method === 'factor') activeSteps = active.factorSteps;
  else if (method === 'square') activeSteps = active.squareSteps;
  else if (method === 'formula') activeSteps = active.formulaSteps;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Quadratic Solution Methods Lab
          </span>
          <span className="text-[11px] text-white/60">
            Compare Factorization, Completing the Square, and the Quadratic Formula side-by-side
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {Object.entries(equations).map(([key, eq]) => (
            <button
              key={key}
              onClick={() => setSelectedEq(key)}
              className={`px-2.5 py-1 rounded text-xs font-mono transition cursor-pointer ${
                selectedEq === key
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              <InlineMath math={eq.label} />
            </button>
          ))}
        </div>
      </div>

      {/* Method Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(
            [
              ['formula', 'Quadratic Formula'],
              ['square', 'Completing the Square'],
              ['factor', 'Factorization'],
            ] as const
          ).map(([mKey, mLabel]) => (
            <button
              key={mKey}
              onClick={() => setMethod(mKey)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                method === mKey
                  ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/70 hover:text-white'
              }`}
            >
              {mLabel}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-mono text-amber-300">
          Recommended: {active.bestMethod}
        </span>
      </div>

      {/* Steps Display */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-white/60">Equation:</span>
          <span className="text-white font-bold text-sm">
            <InlineMath math={active.label} />
          </span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] uppercase text-cyan-300 font-bold block">
            Step-by-Step Derivation ({method.toUpperCase()}):
          </span>
          <div className="p-2.5 rounded bg-[#050814] border border-white/5 overflow-x-auto text-center">
            <BlockMath math={activeSteps} />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <span className="text-white/60">Final Solution Roots:</span>
          <strong className="text-amber-300 text-sm">
            <InlineMath math={active.rootsLatex} />
          </strong>
        </div>
      </div>
    </div>
  );
};
