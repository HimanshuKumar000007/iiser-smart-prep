import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Check,
  X
} from 'lucide-react';

export function InlineMath({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      output: 'html'
    });
    return (
      <span
        className={`inline-block text-amber-300 font-sans mx-0.5 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code className={`font-mono text-amber-300 ${className}`}>{math}</code>;
  }
}

export function MathExpression({
  latex,
  display = true,
  className = ''
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  try {
    const html = katex.renderToString(latex, {
      displayMode: display,
      throwOnError: false,
      output: 'html'
    });
    return (
      <div
        className={`${display ? 'w-full overflow-x-auto py-1 text-center' : 'inline-block'} ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return (
      <code className={`font-mono text-amber-300 text-xs sm:text-sm ${className}`}>
        {latex}
      </code>
    );
  }
}

// --------------------------------------------------------------------------
// 1. Venn Diagram Operation Visualizer
// --------------------------------------------------------------------------
export function VennDiagramOperationVisualizer() {
  const [operation, setOperation] = useState<
    'union' | 'intersection' | 'diffA' | 'diffB' | 'symDiff' | 'compUnion'
  >('union');

  const getRegionFill = (region: 'onlyA' | 'both' | 'onlyB' | 'outside') => {
    switch (operation) {
      case 'union':
        return region === 'outside' ? 'rgba(255,255,255,0.02)' : 'rgba(56,189,248,0.45)';
      case 'intersection':
        return region === 'both' ? 'rgba(56,189,248,0.65)' : 'rgba(255,255,255,0.02)';
      case 'diffA':
        return region === 'onlyA' ? 'rgba(56,189,248,0.55)' : 'rgba(255,255,255,0.02)';
      case 'diffB':
        return region === 'onlyB' ? 'rgba(56,189,248,0.55)' : 'rgba(255,255,255,0.02)';
      case 'symDiff':
        return region === 'onlyA' || region === 'onlyB'
          ? 'rgba(56,189,248,0.55)'
          : 'rgba(255,255,255,0.02)';
      case 'compUnion':
        return region === 'outside' ? 'rgba(244,63,94,0.45)' : 'rgba(255,255,255,0.02)';
      default:
        return 'rgba(255,255,255,0.02)';
    }
  };

  const getFormula = () => {
    switch (operation) {
      case 'union':
        return 'A \\cup B = \\{x : x \\in A \\lor x \\in B\\} \\implies n(A \\cup B) = n(A) + n(B) - n(A \\cap B)';
      case 'intersection':
        return 'A \\cap B = \\{x : x \\in A \\land x \\in B\\} \\quad \\text{(Disjoint if } A \\cap B = \\emptyset\\text{)}';
      case 'diffA':
        return 'A - B = A \\cap B^c = \\{x : x \\in A \\land x \\notin B\\}';
      case 'diffB':
        return 'B - A = B \\cap A^c = \\{x : x \\in B \\land x \\notin A\\}';
      case 'symDiff':
        return 'A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)';
      case 'compUnion':
        return '(A \\cup B)^c = A^c \\cap B^c \\quad \\text{(De Morgan\'s First Law)}';
    }
  };

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
            Interactive Venn Explorer
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Boolean Set Operations &amp; Boundary Shading
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'union', label: 'A ∪ B' },
            { id: 'intersection', label: 'A ∩ B' },
            { id: 'diffA', label: 'A - B' },
            { id: 'diffB', label: 'B - A' },
            { id: 'symDiff', label: 'A Δ B' },
            { id: 'compUnion', label: '(A ∪ B)ᶜ' }
          ].map((op) => (
            <button
              key={op.id}
              onClick={() => setOperation(op.id as any)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                operation === op.id
                  ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {op.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Venn Diagram */}
        <div className="md:col-span-7 flex justify-center bg-[#080C1F] p-4 rounded-xl border border-white/5 relative overflow-hidden">
          <svg viewBox="0 0 360 220" className="w-full max-w-[340px] h-auto select-none">
            <defs>
              <clipPath id="circleA">
                <circle cx="140" cy="110" r="70" />
              </clipPath>
              <clipPath id="circleB">
                <circle cx="220" cy="110" r="70" />
              </clipPath>
            </defs>

            {/* Universal Set Rectangle */}
            <rect
              x="10"
              y="10"
              width="340"
              height="200"
              rx="12"
              fill={getRegionFill('outside')}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <text x="25" y="32" fill="#94A3B8" fontSize="11" fontFamily="monospace" fontWeight="bold">
              Universal Set U
            </text>

            {/* Circle A Base */}
            <circle
              cx="140"
              cy="110"
              r="70"
              fill={getRegionFill('onlyA')}
              stroke="#38BDF8"
              strokeWidth="2"
            />

            {/* Circle B Base */}
            <circle
              cx="220"
              cy="110"
              r="70"
              fill={getRegionFill('onlyB')}
              stroke="#34D399"
              strokeWidth="2"
            />

            {/* Intersection Region A ∩ B */}
            <g clipPath="url(#circleA)">
              <circle
                cx="220"
                cy="110"
                r="70"
                fill={getRegionFill('both')}
                stroke="#A855F7"
                strokeWidth="1.5"
              />
            </g>

            {/* Set Labels */}
            <text x="110" y="115" fill="#E2E8F0" fontSize="13" fontWeight="bold" textAnchor="middle">
              A
            </text>
            <text x="250" y="115" fill="#E2E8F0" fontSize="13" fontWeight="bold" textAnchor="middle">
              B
            </text>
            <text x="180" y="115" fill="#F8FAFC" fontSize="11" fontWeight="bold" textAnchor="middle">
              A ∩ B
            </text>
          </svg>
        </div>

        {/* Mathematical Meaning Card */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">
              Formal Set-Builder Definition
            </span>
            <div className="text-xs">
              <MathExpression latex={getFormula()} display={false} />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-cyan-500/20 text-xs text-white/70 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold font-mono text-[11px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>IISER Principle of Counting</span>
            </div>
            <p className="leading-relaxed">
              When counting elements, always subtract the overlap to eliminate double counting:
              <InlineMath math="n(A \cup B) = n(A) + n(B) - n(A \cap B)" />. For mutually disjoint sets,
              <InlineMath math="A \cap B = \emptyset \implies n(A \cup B) = n(A) + n(B)" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 2. Real Line Interval Visualizer
// --------------------------------------------------------------------------
export function IntervalRealLineVisualizer() {
  const [intervalType, setIntervalType] = useState<'open' | 'closed' | 'halfOpen' | 'unbounded'>(
    'closed'
  );

  const getIntervalMeta = () => {
    switch (intervalType) {
      case 'open':
        return {
          title: 'Open Interval (a, b)',
          inequality: 'a < x < b',
          notation: '(a, b) = \\{x \\in \\mathbb{R} : a < x < b\\}',
          leftHollow: true,
          rightHollow: true,
          leftX: 80,
          rightX: 240,
          desc: 'Excludes both boundary endpoints a and b. Length = b - a.'
        };
      case 'closed':
        return {
          title: 'Closed Interval [a, b]',
          inequality: 'a \\le x \\le b',
          notation: '[a, b] = \\{x \\in \\mathbb{R} : a \\le x \\le b\\}',
          leftHollow: false,
          rightHollow: false,
          leftX: 80,
          rightX: 240,
          desc: 'Includes both boundary endpoints a and b. Compact set on the real line.'
        };
      case 'halfOpen':
        return {
          title: 'Half-Open / Half-Closed [a, b)',
          inequality: 'a \\le x < b',
          notation: '[a, b) = \\{x \\in \\mathbb{R} : a \\le x < b\\}',
          leftHollow: false,
          rightHollow: true,
          leftX: 80,
          rightX: 240,
          desc: 'Left endpoint a is included; right endpoint b is excluded.'
        };
      case 'unbounded':
        return {
          title: 'Unbounded Interval [a, ∞)',
          inequality: 'x \\ge a',
          notation: '[a, \\infty) = \\{x \\in \\mathbb{R} : x \\ge a\\}',
          leftHollow: false,
          rightHollow: false,
          leftX: 110,
          rightX: 320,
          desc: 'Infinity is a concept of boundless growth, NEVER a closed bracket: [a, ∞), never [a, ∞]!'
        };
    }
  };

  const meta = getIntervalMeta();

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
            Interactive Number Line
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Continuum Intervals &amp; Boundary Inclusions
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'open', label: '(a, b) Open' },
            { id: 'closed', label: '[a, b] Closed' },
            { id: 'halfOpen', label: '[a, b) Half-Open' },
            { id: 'unbounded', label: '[a, ∞) Unbounded' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setIntervalType(item.id as any)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                intervalType === item.id
                  ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#080C1F] p-4 rounded-xl border border-white/5">
        <svg viewBox="0 0 360 90" className="w-full h-auto select-none">
          {/* Main real axis line */}
          <line x1="20" y1="45" x2="340" y2="45" stroke="#64748B" strokeWidth="2" />
          {/* Arrows on real line */}
          <polygon points="15,45 25,40 25,50" fill="#64748B" />
          <polygon points="345,45 335,40 335,50" fill="#64748B" />

          <text x="20" y="65" fill="#64748B" fontSize="10" fontFamily="monospace">
            -∞
          </text>
          <text x="325" y="65" fill="#64748B" fontSize="10" fontFamily="monospace">
            +∞
          </text>

          {/* Shaded interval segment */}
          <line
            x1={meta.leftX}
            y1="45"
            x2={meta.rightX}
            y2="45"
            stroke="#10B981"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Left Endpoint */}
          <circle
            cx={meta.leftX}
            cy="45"
            r="6"
            fill={meta.leftHollow ? '#080C1F' : '#10B981'}
            stroke="#10B981"
            strokeWidth="2.5"
          />
          <text
            x={meta.leftX}
            y="28"
            fill="#E2E8F0"
            fontSize="12"
            fontFamily="monospace"
            fontWeight="bold"
            textAnchor="middle"
          >
            a
          </text>

          {/* Right Endpoint */}
          {intervalType !== 'unbounded' ? (
            <>
              <circle
                cx={meta.rightX}
                cy="45"
                r="6"
                fill={meta.rightHollow ? '#080C1F' : '#10B981'}
                stroke="#10B981"
                strokeWidth="2.5"
              />
              <text
                x={meta.rightX}
                y="28"
                fill="#E2E8F0"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="middle"
              >
                b
              </text>
            </>
          ) : (
            <polygon points="338,45 326,40 326,50" fill="#10B981" />
          )}
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/5">
          <div className="p-2.5 rounded-lg bg-black/20 text-xs font-mono">
            <span className="text-white/40 block text-[10px] uppercase">Set-Builder Form</span>
            <MathExpression latex={meta.notation} display={false} />
          </div>
          <div className="p-2.5 rounded-lg bg-black/20 text-xs font-mono">
            <span className="text-white/40 block text-[10px] uppercase">Inequality Condition</span>
            <MathExpression latex={meta.inequality} display={false} />
          </div>
        </div>
        <p className="text-xs text-white/60 mt-2 italic">{meta.desc}</p>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 3. Relation Matrix & Equivalence Visualizer
// --------------------------------------------------------------------------
export function RelationMatrixEquivalenceVisualizer() {
  const [matrix, setMatrix] = useState<boolean[][]>([
    [true, true, false],
    [true, true, false],
    [false, false, true]
  ]);

  const toggleCell = (r: number, c: number) => {
    const next = matrix.map((row, ri) =>
      row.map((val, ci) => (ri === r && ci === c ? !val : val))
    );
    setMatrix(next);
  };

  const setPreset = (preset: 'equivalence' | 'reflexiveOnly' | 'symmetricOnly' | 'identity') => {
    if (preset === 'identity') {
      setMatrix([
        [true, false, false],
        [false, true, false],
        [false, false, true]
      ]);
    } else if (preset === 'equivalence') {
      setMatrix([
        [true, true, false],
        [true, true, false],
        [false, false, true]
      ]);
    } else if (preset === 'reflexiveOnly') {
      setMatrix([
        [true, true, false],
        [false, true, true],
        [false, false, true]
      ]);
    } else if (preset === 'symmetricOnly') {
      setMatrix([
        [false, true, false],
        [true, false, true],
        [false, true, false]
      ]);
    }
  };

  // Property tests on set {1, 2, 3}
  const isReflexive = matrix[0][0] && matrix[1][1] && matrix[2][2];
  const isSymmetric =
    matrix[0][1] === matrix[1][0] &&
    matrix[0][2] === matrix[2][0] &&
    matrix[1][2] === matrix[2][1];

  let isTransitive = true;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (matrix[i][j]) {
        for (let k = 0; k < 3; k++) {
          if (matrix[j][k] && !matrix[i][k]) {
            isTransitive = false;
          }
        }
      }
    }
  }

  const isEquivalence = isReflexive && isSymmetric && isTransitive;

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold">
            Interactive Relation Matrix
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Binary Relations on A = {'{1, 2, 3}'} &amp; Equivalence Classes
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'equivalence', label: 'Equivalence' },
            { id: 'identity', label: 'Identity I' },
            { id: 'reflexiveOnly', label: 'Reflexive Only' },
            { id: 'symmetricOnly', label: 'Symmetric Only' }
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setPreset(p.id as any)}
              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white text-xs font-mono transition cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Interactive 3x3 Matrix Grid */}
        <div className="md:col-span-6 bg-[#080C1F] p-5 rounded-xl border border-white/5 flex flex-col items-center">
          <p className="text-xs text-white/50 mb-3 font-mono">
            Click cells to toggle pairs (a, b) ∈ R:
          </p>
          <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
            <span className="text-white/30 p-2 font-bold">R</span>
            <span className="text-cyan-400 p-2 font-bold">1</span>
            <span className="text-cyan-400 p-2 font-bold">2</span>
            <span className="text-cyan-400 p-2 font-bold">3</span>

            {[0, 1, 2].map((r) => (
              <React.Fragment key={r}>
                <span className="text-cyan-400 p-2 font-bold">{r + 1}</span>
                {[0, 1, 2].map((c) => {
                  const isChecked = matrix[r][c];
                  const isDiagonal = r === c;
                  return (
                    <button
                      key={c}
                      onClick={() => toggleCell(r, c)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center font-bold text-xs transition cursor-pointer border ${
                        isChecked
                          ? isDiagonal
                            ? 'bg-emerald-500/30 border-emerald-400 text-emerald-300'
                            : 'bg-cyan-500/30 border-cyan-400 text-cyan-300'
                          : 'bg-white/5 border-white/10 text-white/20 hover:text-white/40'
                      }`}
                    >
                      {isChecked ? '1' : '0'}
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Property Diagnostics */}
        <div className="md:col-span-6 space-y-2.5 text-xs">
          <div
            className={`p-3 rounded-xl border flex items-center justify-between ${
              isReflexive
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            <div>
              <span className="font-bold block">Reflexive: (a, a) ∈ R ∀ a</span>
              <span className="text-[10px] text-white/50">All diagonal elements must be 1</span>
            </div>
            {isReflexive ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
          </div>

          <div
            className={`p-3 rounded-xl border flex items-center justify-between ${
              isSymmetric
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            <div>
              <span className="font-bold block">Symmetric: (a, b) ∈ R ⟹ (b, a) ∈ R</span>
              <span className="text-[10px] text-white/50">Matrix must be equal to its transpose (M = Mᵀ)</span>
            </div>
            {isSymmetric ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
          </div>

          <div
            className={`p-3 rounded-xl border flex items-center justify-between ${
              isTransitive
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            <div>
              <span className="font-bold block">Transitive: (a, b) ∈ R ∧ (b, c) ∈ R ⟹ (a, c) ∈ R</span>
              <span className="text-[10px] text-white/50">Two-step paths imply direct edge</span>
            </div>
            {isTransitive ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-rose-400" />}
          </div>

          <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-200">
            <span className="font-bold block text-[11px] uppercase tracking-wider text-purple-300">
              {isEquivalence
                ? '✨ VALID EQUIVALENCE RELATION'
                : 'NOT AN EQUIVALENCE RELATION'}
            </span>
            <p className="text-[11px] text-white/70 mt-0.5">
              {isEquivalence
                ? 'Generates disjoint equivalence classes partitioning set A.'
                : 'Fails one or more equivalence axioms.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 4. Function Mapping Type Visualizer
// --------------------------------------------------------------------------
export function FunctionMappingTypeVisualizer() {
  const [mapType, setMapType] = useState<'injective' | 'surjective' | 'bijective' | 'manyToOne'>('bijective');

  const getMappingData = () => {
    switch (mapType) {
      case 'injective':
        return {
          title: 'One-to-One (Injective)',
          arrows: [
            { from: '1', to: 'a' },
            { from: '2', to: 'b' },
            { from: '3', to: 'c' }
          ],
          domain: ['1', '2', '3'],
          codomain: ['a', 'b', 'c', 'd'],
          isOneOne: true,
          isOnto: false,
          desc: 'Distinct elements have distinct images: f(x₁) = f(x₂) ⟹ x₁ = x₂. Element d is unmapped, so not onto.'
        };
      case 'surjective':
        return {
          title: 'Onto (Surjective)',
          arrows: [
            { from: '1', to: 'a' },
            { from: '2', to: 'b' },
            { from: '3', to: 'b' }
          ],
          domain: ['1', '2', '3'],
          codomain: ['a', 'b'],
          isOneOne: false,
          isOnto: true,
          desc: 'Range equals Codomain: ∀ y ∈ B, ∃ x ∈ A such that f(x) = y. Elements 2 and 3 map to b (many-to-one).'
        };
      case 'bijective':
        return {
          title: 'One-to-One & Onto (Bijective)',
          arrows: [
            { from: '1', to: 'a' },
            { from: '2', to: 'b' },
            { from: '3', to: 'c' }
          ],
          domain: ['1', '2', '3'],
          codomain: ['a', 'b', 'c'],
          isOneOne: true,
          isOnto: true,
          desc: 'Both injective and surjective. Invertible function! Inverse f⁻¹ exists uniquely.'
        };
      case 'manyToOne':
        return {
          title: 'Many-to-One & Into',
          arrows: [
            { from: '1', to: 'a' },
            { from: '2', to: 'a' },
            { from: '3', to: 'a' }
          ],
          domain: ['1', '2', '3'],
          codomain: ['a', 'b', 'c'],
          isOneOne: false,
          isOnto: false,
          desc: 'All elements collapse onto a (Constant function). Fails both injectivity and surjectivity.'
        };
    }
  };

  const data = getMappingData();

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
            Interactive Function Mapping Explorer
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Injective, Surjective &amp; Bijective Classifications
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'bijective', label: 'Bijective' },
            { id: 'injective', label: 'Injective (1-1)' },
            { id: 'surjective', label: 'Surjective (Onto)' },
            { id: 'manyToOne', label: 'Many-to-One' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setMapType(item.id as any)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                mapType === item.id
                  ? 'bg-amber-500/20 border border-amber-400 text-amber-300 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Arrow Mapping Diagram */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5 flex justify-center">
          <svg viewBox="0 0 320 180" className="w-full max-w-[300px] h-auto select-none">
            {/* Domain Ellipse */}
            <ellipse cx="60" cy="90" rx="40" ry="75" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="60" y="25" fill="#38BDF8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              Domain A
            </text>

            {/* Codomain Ellipse */}
            <ellipse cx="260" cy="90" rx="40" ry="75" fill="rgba(168,85,247,0.08)" stroke="#A855F7" strokeWidth="1.5" />
            <text x="260" y="25" fill="#A855F7" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              Codomain B
            </text>

            {/* Domain Nodes */}
            {data.domain.map((d, i) => {
              const y = 50 + i * 40;
              return (
                <g key={d}>
                  <circle cx="60" cy={y} r="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                  <text x="60" y={y + 3.5} fill="#F8FAFC" fontSize="10" fontWeight="bold" textAnchor="middle">
                    {d}
                  </text>
                </g>
              );
            })}

            {/* Codomain Nodes */}
            {data.codomain.map((cd, i) => {
              const step = 150 / (data.codomain.length + 1);
              const y = step * (i + 1) + 15;
              return (
                <g key={cd}>
                  <circle cx="260" cy={y} r="8" fill="#0F172A" stroke="#A855F7" strokeWidth="2" />
                  <text x="260" y={y + 3.5} fill="#F8FAFC" fontSize="10" fontWeight="bold" textAnchor="middle">
                    {cd}
                  </text>
                </g>
              );
            })}

            {/* Directed Arrows */}
            {data.arrows.map((arr, i) => {
              const fromIndex = data.domain.indexOf(arr.from);
              const fromY = 50 + fromIndex * 40;

              const toIndex = data.codomain.indexOf(arr.to);
              const step = 150 / (data.codomain.length + 1);
              const toY = step * (toIndex + 1) + 15;

              return (
                <g key={i}>
                  <path
                    d={`M 68 ${fromY} C 140 ${fromY}, 180 ${toY}, 250 ${toY}`}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <polygon
                    points={`252,${toY} 244,${toY - 3.5} 244,${toY + 3.5}`}
                    fill="#FBBF24"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Diagnostic Properties Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <h5 className="font-bold text-white text-sm font-heading">{data.title}</h5>
            <p className="text-white/70 text-xs leading-relaxed">{data.desc}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center font-mono">
            <div
              className={`p-2.5 rounded-lg border ${
                data.isOneOne
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-bold'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}
            >
              Injective (1-1): {data.isOneOne ? 'YES' : 'NO'}
            </div>
            <div
              className={`p-2.5 rounded-lg border ${
                data.isOnto
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-bold'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}
            >
              Surjective (Onto): {data.isOnto ? 'YES' : 'NO'}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200/90 text-xs">
            <span className="font-bold block text-[11px] uppercase tracking-wide">
              Horizontal Line Test Analogy
            </span>
            A real-valued function <InlineMath math="y = f(x)" /> is injective iff every horizontal line intersects its graph at most once; it is surjective onto <InlineMath math="\mathbb{R}" /> iff every horizontal line intersects at least once.
          </div>
        </div>
      </div>
    </div>
  );
}
