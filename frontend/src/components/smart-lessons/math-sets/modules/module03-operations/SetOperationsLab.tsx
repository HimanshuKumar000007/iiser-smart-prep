import React, { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

type OperationType = 'union' | 'intersection' | 'diff_ab' | 'diff_ba' | 'comp_a' | 'comp_b' | 'sym_diff';

export const SetOperationsLab: React.FC = () => {
  const [operation, setOperation] = useState<OperationType>('union');

  // Universe and Sets
  const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const A = [1, 2, 3, 4, 5];
  const B = [4, 5, 6, 7, 8];

  // Disjoint partitions:
  // A_only: 1, 2, 3
  // intersection: 4, 5
  // B_only: 6, 7, 8
  // outside: 9, 10

  const getResult = (): { name: string; latex: string; elements: number[]; description: string } => {
    switch (operation) {
      case 'union':
        return {
          name: 'Union of Sets (A ∪ B)',
          latex: 'A \\cup B = \\{x \\mid x \\in A \\text{ or } x \\in B\\}',
          elements: [1, 2, 3, 4, 5, 6, 7, 8],
          description: 'Elements belonging to A, B, or both. Notice elements 4 and 5 are not duplicated.',
        };
      case 'intersection':
        return {
          name: 'Intersection of Sets (A ∩ B)',
          latex: 'A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}',
          elements: [4, 5],
          description: 'Common elements shared simultaneously by both set A and set B.',
        };
      case 'diff_ab':
        return {
          name: 'Set Difference (A - B)',
          latex: 'A - B = \\{x \\mid x \\in A \\text{ and } x \\notin B\\}',
          elements: [1, 2, 3],
          description: 'Elements that belong exclusively to A, stripped of any elements in B.',
        };
      case 'diff_ba':
        return {
          name: 'Set Difference (B - A)',
          latex: 'B - A = \\{x \\mid x \\in B \\text{ and } x \\notin A\\}',
          elements: [6, 7, 8],
          description: 'Elements that belong exclusively to B, stripped of any elements in A.',
        };
      case 'comp_a':
        return {
          name: 'Complement of A (Aᶜ or A\')',
          latex: 'A^c = U - A = \\{x \\in U \\mid x \\notin A\\}',
          elements: [6, 7, 8, 9, 10],
          description: 'All elements in the Universal Set U that do not belong to set A.',
        };
      case 'comp_b':
        return {
          name: 'Complement of B (Bᶜ or B\')',
          latex: 'B^c = U - B = \\{x \\in U \\mid x \\notin B\\}',
          elements: [1, 2, 3, 9, 10],
          description: 'All elements in the Universal Set U that do not belong to set B.',
        };
      case 'sym_diff':
        return {
          name: 'Symmetric Difference (A Δ B)',
          latex: 'A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)',
          elements: [1, 2, 3, 6, 7, 8],
          description: 'Elements belonging to exactly one of the two sets (exclusive OR).',
        };
    }
  };

  const res = getResult();

  // Region shading logic
  const isAOnlyShaded = ['union', 'diff_ab', 'comp_b', 'sym_diff'].includes(operation);
  const isInterShaded = ['union', 'intersection'].includes(operation);
  const isBOnlyShaded = ['union', 'diff_ba', 'comp_a', 'sym_diff'].includes(operation);
  const isOutsideShaded = ['comp_a', 'comp_b'].includes(operation);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 03 • Set Operations Laboratory
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Select standard set operations to dynamically visualize glowing shaded regions on the Venn diagram and inspect exact element results.
          </p>
        </div>

        <button
          onClick={() => setOperation('union')}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Reset (A ∪ B)
        </button>
      </div>

      {/* Operation Selector Buttons */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-white/50 uppercase block">Select Operation</label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'union', label: 'Union: A ∪ B' },
            { id: 'intersection', label: 'Intersection: A ∩ B' },
            { id: 'diff_ab', label: 'Difference: A - B' },
            { id: 'diff_ba', label: 'Difference: B - A' },
            { id: 'comp_a', label: 'Complement: Aᶜ' },
            { id: 'comp_b', label: 'Complement: Bᶜ' },
            { id: 'sym_diff', label: 'Symmetric Diff: A Δ B' },
          ].map((op) => (
            <button
              key={op.id}
              onClick={() => setOperation(op.id as OperationType)}
              className={`px-3 py-1.5 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer ${
                operation === op.id
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {op.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Venn Diagram & Output Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Venn Diagram SVG */}
        <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 flex flex-col items-center justify-center space-y-2">
          <svg viewBox="0 0 340 200" className="w-full max-w-[320px]">
            {/* Universal Set Rectangle */}
            <rect
              x="10"
              y="10"
              width="320"
              height="180"
              rx="12"
              fill={isOutsideShaded ? 'rgba(56, 189, 248, 0.15)' : '#070A18'}
              stroke={isOutsideShaded ? '#38bdf8' : '#334155'}
              strokeWidth="1.5"
            />
            <text x="25" y="30" fill="#94a3b8" fontSize="11" fontFamily="monospace" fontWeight="bold">
              U
            </text>

            {/* Outside Elements 9, 10 */}
            <text x="30" y="170" fill="#64748b" fontSize="10" fontFamily="monospace">9, 10</text>

            <defs>
              {/* Circle A clip path */}
              <clipPath id="clipA">
                <circle cx="125" cy="100" r="65" />
              </clipPath>
              {/* Circle B clip path */}
              <clipPath id="clipB">
                <circle cx="215" cy="100" r="65" />
              </clipPath>
            </defs>

            {/* Shading Layers */}
            {/* 1. A only shading */}
            {isAOnlyShaded && (
              <circle cx="125" cy="100" r="65" fill="#f59e0b" fillOpacity="0.35" />
            )}

            {/* 2. B only shading */}
            {isBOnlyShaded && (
              <circle cx="215" cy="100" r="65" fill="#f59e0b" fillOpacity="0.35" />
            )}

            {/* 3. Intersection shading override/mask */}
            {isInterShaded && (
              <g clipPath="url(#clipA)">
                <circle cx="215" cy="100" r="65" fill="#22d3ee" fillOpacity="0.6" />
              </g>
            )}

            {/* If intersection should NOT be shaded (e.g. diff_ab, diff_ba, sym_diff) mask it out */}
            {!isInterShaded && (isAOnlyShaded || isBOnlyShaded) && (
              <g clipPath="url(#clipA)">
                <circle cx="215" cy="100" r="65" fill={isOutsideShaded ? 'rgba(56, 189, 248, 0.15)' : '#070A18'} />
              </g>
            )}

            {/* Circle Outlines */}
            <circle cx="125" cy="100" r="65" fill="none" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="215" cy="100" r="65" fill="none" stroke="#38bdf8" strokeWidth="2" />

            {/* Set Labels */}
            <text x="80" y="55" fill="#f59e0b" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              Set A
            </text>
            <text x="240" y="55" fill="#38bdf8" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              Set B
            </text>

            {/* Elements inside A only */}
            <text x="95" y="105" fill="#ffffff" fontSize="11" fontFamily="monospace" textAnchor="middle">
              1, 2, 3
            </text>

            {/* Elements in Intersection */}
            <text x="170" y="105" fill="#ffffff" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              4, 5
            </text>

            {/* Elements in B only */}
            <text x="245" y="105" fill="#ffffff" fontSize="11" fontFamily="monospace" textAnchor="middle">
              6, 7, 8
            </text>
          </svg>

          <span className="text-[11px] text-white/40 font-mono">
            {"U = {1..10}, A = {1..5}, B = {4..8}"}
          </span>
        </div>

        {/* Live Mathematical Formula & Result Card */}
        <div className="space-y-3 p-4 rounded-xl bg-[#060814] border border-white/5">
          <div>
            <span className="text-[10.5px] uppercase font-mono text-cyan-400 font-bold block">
              Active Operation
            </span>
            <h5 className="text-base font-bold text-white font-heading">{res.name}</h5>
          </div>

          <div className="p-3 rounded-lg bg-[#030612] border border-white/5 font-mono text-xs text-amber-300">
            <BlockMath math={res.latex} />
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-mono text-white/50 block">Resulting Elements (Roster Form):</span>
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 font-mono text-sm text-emerald-300 font-bold">
              {`{ ${res.elements.join(', ')} }`}
            </div>
            <span className="text-xs text-white/60 font-mono block pt-1">
              Cardinality: <strong className="text-white font-bold">{res.elements.length}</strong> elements.
            </span>
          </div>

          <p className="text-xs text-white/70 leading-relaxed pt-1 border-t border-white/5">
            {res.description}
          </p>
        </div>
      </div>

      {/* Two-Set Inclusion-Exclusion Verification Box */}
      <div className="p-4 rounded-xl bg-[#070B1A] border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-amber-300 font-bold font-heading block text-[13px]">
            Inclusion-Exclusion Cardinality Law:
          </span>
          <span className="font-mono text-white/70">
            |A ∪ B| = |A| + |B| - |A ∩ B| = 5 + 5 - 2 = <strong>8</strong>
          </span>
        </div>
        <div className="text-[11px] text-white/50 max-w-xs">
          The intersection is subtracted once to eliminate the double-counting of shared items (4 and 5).
        </div>
      </div>
    </div>
  );
};
