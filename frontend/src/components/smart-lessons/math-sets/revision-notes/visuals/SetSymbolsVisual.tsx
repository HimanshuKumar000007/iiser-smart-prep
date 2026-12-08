import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

const CONVERSIONS = [
  {
    id: 'squares',
    label: 'Bounded Squares',
    roster: 'A = \\{1, 4, 9, 16, 25\\}',
    builder: 'A = \\{x : x = n^2,\\; n \\in \\mathbb{N},\\; 1 \\le n \\le 5\\}',
    descriptive: 'Set of squares of the first five positive integers',
    cardinality: '5 (Finite)',
  },
  {
    id: 'even-prime',
    label: 'Even Prime',
    roster: 'P = \\{2\\}',
    builder: 'P = \\{x \\in \\mathbb{N} : x \\text{ is both even and prime}\\}',
    descriptive: 'Singleton set containing the unique even prime',
    cardinality: '1 (Singleton)',
  },
  {
    id: 'quad-roots',
    label: 'No Real Solution',
    roster: 'E = \\emptyset = \\{\\}',
    builder: 'E = \\{x \\in \\mathbb{R} : x^2 + 1 = 0\\}',
    descriptive: 'Empty set in ℝ (note: in ℂ this is {i, -i})',
    cardinality: '0 (Empty)',
  },
  {
    id: 'rationals-unit',
    label: 'Harmonic Reciprocals',
    roster: 'H = \\left\\{1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\dots\\right\\}',
    builder: 'H = \\left\\{\\frac{1}{n} : n \\in \\mathbb{N}\\right\\}',
    descriptive: 'Countably infinite set of positive unit fractions',
    cardinality: '∞ (Countable Infinite)',
  },
];

export const SetSymbolsVisual: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('squares');
  const active = CONVERSIONS.find((c) => c.id === selectedId) || CONVERSIONS[0];

  return (
    <div className="space-y-4">
      {/* Nested Number System Chain SVG */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
            Standard Number Systems Hierarchy
          </span>
          <span className="text-[11px] font-mono text-white/50">
            Convention: <InlineMath math="\mathbb{N} = \{1, 2, 3, \dots\}" />
          </span>
        </div>

        <svg
          viewBox="0 0 600 175"
          role="img"
          aria-label="Nested containment chain of number sets N inside W inside Z inside Q inside R inside C"
          className="w-full max-h-44 mx-auto"
        >
          {/* C */}
          <rect x="10" y="8" width="580" height="158" rx="18" fill="rgba(244,63,94,0.06)" stroke="#f43f5e" strokeWidth="1.3" />
          <text x="530" y="30" fill="#fda4af" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ℂ Complex</text>
          <text x="485" y="154" fill="rgba(253,164,175,0.75)" fontSize="10" fontFamily="JetBrains Mono, monospace">a + ib (i² = −1)</text>

          {/* R */}
          <rect x="22" y="20" width="468" height="134" rx="16" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" strokeWidth="1.3" />
          <text x="415" y="42" fill="#fcd34d" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ℝ Real</text>
          <text x="372" y="142" fill="rgba(252,211,77,0.75)" fontSize="10" fontFamily="JetBrains Mono, monospace">ℚ ∪ Irrationals (π, √2)</text>

          {/* Q */}
          <rect x="34" y="32" width="340" height="110" rx="14" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1.3" />
          <text x="292" y="54" fill="#6ee7b7" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ℚ Rational</text>
          <text x="260" y="130" fill="rgba(110,231,183,0.75)" fontSize="10" fontFamily="JetBrains Mono, monospace">p/q, q ≠ 0</text>

          {/* Z */}
          <rect x="46" y="44" width="222" height="86" rx="12" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" strokeWidth="1.3" />
          <text x="190" y="66" fill="#7dd3fc" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ℤ Integers</text>
          <text x="172" y="118" fill="rgba(125,211,252,0.75)" fontSize="10" fontFamily="JetBrains Mono, monospace">..., −2, −1, 0, ...</text>

          {/* W */}
          <rect x="58" y="56" width="126" height="62" rx="10" fill="rgba(168,85,247,0.12)" stroke="#a855f7" strokeWidth="1.3" />
          <text x="130" y="76" fill="#d8b4fe" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">𝕎 Whole</text>
          <text x="128" y="109" fill="rgba(216,180,254,0.8)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{'{0} ∪ ℕ'}</text>

          {/* N */}
          <rect x="68" y="66" width="60" height="42" rx="8" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="98" y="85" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ℕ</text>
          <text x="98" y="100" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">1,2,3...</text>
        </svg>

        <div className="mt-3 text-center text-xs text-white/75">
          Proper inclusion chain: <InlineMath math="\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}" />
        </div>
      </div>

      {/* Interactive Roster <-> Set-Builder Switcher */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            Interactive Representation Switcher (Roster ↔ Set-Builder)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CONVERSIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
                  selectedId === item.id
                    ? 'bg-amber-500 text-black'
                    : 'bg-white/5 text-white/65 hover:text-white border border-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-cyan-300 block mb-1">1. Roster / Tabular Form</span>
            <div className="overflow-x-auto py-1">
              <InlineMath math={active.roster} />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">2. Set-Builder Form</span>
            <div className="overflow-x-auto py-1">
              <InlineMath math={active.builder} />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase text-emerald-300 block mb-1">3. Descriptive Form</span>
              <p className="text-white/80 leading-snug">{active.descriptive}</p>
            </div>
            <span className="text-[10px] font-mono text-white/50 mt-2">Cardinality: {active.cardinality}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
