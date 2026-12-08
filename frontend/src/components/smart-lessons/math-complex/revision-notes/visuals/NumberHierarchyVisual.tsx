import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const NumberHierarchyVisual: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState<string>('3+4i');

  const examples: Record<
    string,
    { label: string; sets: string[]; category: string; description: string }
  > = {
    '5': {
      label: '5',
      sets: ['\\mathbb{N}', '\\mathbb{W}', '\\mathbb{Z}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{C}'],
      category: 'Natural, Integer, Real & Complex',
      description: '5 = 5 + 0i. Every real number is a complex number with imaginary part = 0.',
    },
    '-3': {
      label: '-3',
      sets: ['\\mathbb{Z}', '\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{C}'],
      category: 'Negative Integer & Real',
      description: '-3 = -3 + 0i. Belongs to integers, reals, and complex numbers.',
    },
    '3/4': {
      label: '3/4',
      sets: ['\\mathbb{Q}', '\\mathbb{R}', '\\mathbb{C}'],
      category: 'Rational Number',
      description: 'Rational fraction with zero imaginary component.',
    },
    'sqrt2': {
      label: '\\sqrt{2}',
      sets: ['\\mathbb{R}', '\\mathbb{C}'],
      category: 'Irrational Real Number',
      description: 'Non-terminating, non-repeating real number = \\sqrt{2} + 0i.',
    },
    '2i': {
      label: '2i',
      sets: ['\\mathbb{C}'],
      category: 'Purely Imaginary Number',
      description: 'Real part a = 0, imaginary part b = 2 \\ne 0. Outside \\mathbb{R}, strictly in \\mathbb{C}.',
    },
    '3+4i': {
      label: '3 + 4i',
      sets: ['\\mathbb{C}'],
      category: 'General Complex Number',
      description: 'Non-zero real part (3) and non-zero imaginary part (4). General element of \\mathbb{C}.',
    },
  };

  const active = examples[selectedExample] || examples['3+4i'];

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Number System Inclusion Hierarchy
          </span>
          <span className="text-[11px] text-white/60">
            <InlineMath math="\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}" />
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {Object.entries(examples).map(([key, ex]) => (
            <button
              key={key}
              onClick={() => setSelectedExample(key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                selectedExample === key
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              <InlineMath math={ex.label} />
            </button>
          ))}
        </div>
      </div>

      {/* SVG Concentric / Nested Hierarchy Rings */}
      <div className="w-full flex justify-center py-2">
        <svg
          viewBox="0 0 540 220"
          className="w-full max-w-lg h-auto overflow-visible select-none font-sans"
        >
          {/* Ring C: Complex Numbers */}
          <rect
            x="10"
            y="10"
            width="520"
            height="200"
            rx="20"
            fill="#090D22"
            stroke="#6366F1"
            strokeWidth="2"
            strokeDasharray={active.sets.includes('\\mathbb{C}') ? 'none' : '4 4'}
            className="transition-all duration-300"
          />
          <text x="30" y="34" fill="#818CF8" fontSize="12" fontWeight="bold" fontFamily="monospace">
            ℂ: Complex Numbers (z = a + ib)
          </text>

          {/* Ring R: Real Numbers */}
          <rect
            x="30"
            y="45"
            width="340"
            height="150"
            rx="16"
            fill="#060918"
            stroke="#06B6D4"
            strokeWidth="1.8"
            strokeDasharray={active.sets.includes('\\mathbb{R}') ? 'none' : '4 4'}
            className="transition-all duration-300"
          />
          <text x="45" y="66" fill="#22D3EE" fontSize="11" fontWeight="bold" fontFamily="monospace">
            ℝ: Real Numbers (b = 0)
          </text>

          {/* Purely Imaginary Region */}
          <rect
            x="385"
            y="45"
            width="135"
            height="150"
            rx="16"
            fill="#1E1B4B"
            stroke="#A855F7"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text x="395" y="66" fill="#C084FC" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
            Pure Imaginary (a = 0)
          </text>
          <text x="415" y="105" fill="#E9D5FF" fontSize="11" fontFamily="monospace">
            2i, -5i, i√3
          </text>

          {/* Ring Q: Rationals */}
          <rect
            x="48"
            y="76"
            width="250"
            height="105"
            rx="12"
            fill="#050814"
            stroke="#10B981"
            strokeWidth="1.6"
            strokeDasharray={active.sets.includes('\\mathbb{Q}') ? 'none' : '4 4'}
          />
          <text x="60" y="93" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">
            ℚ: Rationals (p/q)
          </text>

          {/* Ring Z: Integers */}
          <rect
            x="62"
            y="102"
            width="170"
            height="70"
            rx="10"
            fill="#090D22"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeDasharray={active.sets.includes('\\mathbb{Z}') ? 'none' : '4 4'}
          />
          <text x="74" y="118" fill="#FBBF24" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            ℤ: Integers (..., -2, -1, 0, 1, 2)
          </text>

          {/* Ring N: Naturals */}
          <rect
            x="76"
            y="126"
            width="90"
            height="40"
            rx="8"
            fill="#060918"
            stroke="#EF4444"
            strokeWidth="1.5"
            strokeDasharray={active.sets.includes('\\mathbb{N}') ? 'none' : '4 4'}
          />
          <text x="88" y="148" fill="#F87171" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            {"ℕ: {1, 2, 3...}"}
          </text>
        </svg>
      </div>

      {/* Selected Element Diagnostic Box */}
      <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-amber-300 text-sm font-bold">
              Tested Number: <InlineMath math={active.label} />
            </span>
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10.5px] text-cyan-300">
              {active.category}
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-white/70">
            <span>Member of:</span>
            {active.sets.map((s) => (
              <span
                key={s}
                className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold"
              >
                <InlineMath math={s} />
              </span>
            ))}
          </div>
        </div>
        <p className="text-white/75 leading-relaxed">{active.description}</p>
      </div>
    </div>
  );
};
