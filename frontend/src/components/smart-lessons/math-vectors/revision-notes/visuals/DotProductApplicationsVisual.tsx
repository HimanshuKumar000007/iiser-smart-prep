import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type DotAppKey = 'parallelogram' | 'rhombus' | 'cauchy' | 'lines';

interface DotAppInfo {
  title: string;
  formula: string;
  description: string;
  examShortcut: string;
}

const DOT_APPS: Record<DotAppKey, DotAppInfo> = {
  parallelogram: {
    title: 'Parallelogram Law of Vectors',
    formula: '|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)',
    description: 'The sum of the squares of the two diagonals equals the sum of the squares of all four sides of any parallelogram.',
    examShortcut: 'Sum of squared diagonals = 2(Sum of adjacent squared sides). Used instantly to find unknown diagonal length when sides and one diagonal are known.',
  },
  rhombus: {
    title: 'Perpendicular Diagonals in a Rhombus',
    formula: '(\\vec{a}+\\vec{b}) \\cdot (\\vec{a}-\\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2 = 0 \\iff |\\vec{a}| = |\\vec{b}|',
    description: 'The sum and difference vectors (diagonals) are mutually perpendicular if and only if the original adjacent vectors have identical magnitude.',
    examShortcut: 'Diagonals of a parallelogram are perpendicular if and only if it is a rhombus or square! Immediate 5-second test on exam papers.',
  },
  cauchy: {
    title: 'Cauchy-Schwarz Inequality for Vectors',
    formula: '|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}| \\iff (a_x b_x + a_y b_y + a_z b_z)^2 \\le (a_x^2 + a_y^2 + a_z^2)(b_x^2 + b_y^2 + b_z^2)',
    description: 'The absolute scalar product can never exceed the product of individual magnitudes. Equality holds if and only if the vectors are linearly dependent (collinear).',
    examShortcut: 'Directly bounds dot products and powers rapid algebraic optimization questions without calculus in IISER aptitude tests.',
  },
  lines: {
    title: 'Acute Angle Between Two Lines in Space',
    formula: '\\cos\\theta = \\frac{|\\vec{d}_1 \\cdot \\vec{d}_2|}{|\\vec{d}_1| |\\vec{d}_2|} \\quad (0 \\le \\theta \\le \\pi/2)',
    description: 'For geometric lines (unoriented), the absolute value of the scalar product is taken so that the acute or right angle is returned.',
    examShortcut: 'Vectors have direction so cos θ can be negative (obtuse angle). Lines are undirected, so we always take |cos θ| to report the acute angle.',
  },
};

export const DotProductApplicationsVisual: React.FC = () => {
  const [selected, setSelected] = useState<DotAppKey>('parallelogram');
  const info = DOT_APPS[selected];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
            Analytical Applications of Dot Product
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Parallelogram Identity, Rhombus Orthogonality &amp; Cauchy-Schwarz
          </h4>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          High-Yield Patterns
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(DOT_APPS) as DotAppKey[]).map((key) => {
          const item = DOT_APPS[key];
          const isActive = selected === key;
          return (
            <button
              key={key}
              onClick={() => setSelected(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                isActive
                  ? 'bg-emerald-500 text-black font-bold shadow-md shadow-emerald-500/20'
                  : 'bg-[#090D22] text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {item.title.split(' ')[0]} {item.title.split(' ')[1]}
            </button>
          );
        })}
      </div>

      {/* Visual Canvas & Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Drawing */}
        <div className="md:col-span-7 bg-[#090D22] p-4 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="dpa-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="dpa-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker id="dpa-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
            </defs>

            {selected === 'parallelogram' && (
              <g>
                {/* Parallelogram with sides and diagonals */}
                <polygon points="50,160 190,160 250,70 110,70" fill="rgba(6,182,212,0.06)" stroke="#06B6D4" strokeWidth="2" />
                {/* Diagonal 1: a + b */}
                <line x1="50" y1="160" x2="250" y2="70" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#dpa-amber)" />
                <text x="160" y="105" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">d₁ = a&#8407; + b&#8407;</text>

                {/* Diagonal 2: a - b */}
                <line x1="110" y1="70" x2="190" y2="160" stroke="#EC4899" strokeWidth="2.5" markerEnd="url(#dpa-pink)" />
                <text x="120" y="145" fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">d₂ = a&#8407; - b&#8407;</text>

                <text x="120" y="180" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#8407;</text>
                <text x="65" y="110" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#8407;</text>
                <text x="160" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  |d₁|² + |d₂|² = 2(|a&#8407;|² + |b&#8407;|²)
                </text>
              </g>
            )}

            {selected === 'rhombus' && (
              <g>
                {/* Rhombus with equal sides |a| = |b| = 100 */}
                <polygon points="70,160 180,160 230,60 120,60" fill="rgba(236,72,153,0.08)" stroke="#EC4899" strokeWidth="2" />
                {/* Diagonals crossing at 90 deg */}
                <line x1="70" y1="160" x2="230" y2="60" stroke="#F59E0B" strokeWidth="2" />
                <line x1="120" y1="60" x2="180" y2="160" stroke="#06B6D4" strokeWidth="2" />

                {/* Right angle marker at center (150, 110) */}
                <rect x="144" y="104" width="12" height="12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" transform="rotate(-32 150 110)" />

                <text x="120" y="180" fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">|a&#8407;| = |b&#8407;|</text>
                <text x="160" y="205" textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  (a&#8407; + b&#8407;) &perp; (a&#8407; - b&#8407;) &hArr; d₁ &middot; d₂ = 0
                </text>
              </g>
            )}

            {selected === 'cauchy' && (
              <g>
                {/* Visual vector projection bound */}
                <line x1="60" y1="140" x2="240" y2="140" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#dpa-cyan)" />
                <text x="250" y="145" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#8407;</text>

                <line x1="60" y1="140" x2="180" y2="60" stroke="#F59E0B" strokeWidth="3" markerEnd="url(#dpa-amber)" />
                <text x="185" y="55" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#8407;</text>

                {/* Projection shadow on b */}
                <line x1="180" y1="60" x2="180" y2="140" stroke="rgba(255,255,255,0.4)" strokeDasharray="3,3" />
                <line x1="60" y1="140" x2="180" y2="140" stroke="#10B981" strokeWidth="4" />
                <text x="100" y="160" fill="#10B981" fontSize="10" fontFamily="monospace">|a&#8407;|&middot;cos&theta; &le; |a&#8407;|</text>

                <text x="160" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  |a&#8407; &middot; b&#8407;| = |a&#8407;||b&#8407;||cos&theta;| &le; |a&#8407;||b&#8407;|
                </text>
              </g>
            )}

            {selected === 'lines' && (
              <g>
                {/* Two intersecting lines */}
                <line x1="30" y1="170" x2="280" y2="50" stroke="#06B6D4" strokeWidth="2.5" />
                <line x1="40" y1="40" x2="270" y2="180" stroke="#EC4899" strokeWidth="2.5" />

                <circle cx="157" cy="110" r="4" fill="#FFFFFF" />

                <text x="180" y="105" fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">&theta; (acute)</text>
                <text x="130" y="90" fill="#94A3B8" fontSize="10" fontFamily="monospace">&pi; - &theta;</text>

                <text x="160" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  cos&theta; = |d&#8407;₁ &middot; d&#8407;₂| / (|d&#8407;₁||d&#8407;₂|) &ge; 0
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Details & Shortcut */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <h5 className="font-bold text-white text-sm">{info.title}</h5>

            <div className="p-2 bg-white/5 rounded border border-white/5 text-emerald-300 font-mono text-[11px] overflow-x-auto">
              <InlineMath math={info.formula} />
            </div>

            <p className="text-white/70 text-[11px] leading-relaxed">{info.description}</p>
          </div>

          <div className="p-3 bg-emerald-950/20 rounded-xl border border-emerald-800/40 text-xs text-emerald-200/90 leading-relaxed">
            <span className="font-bold text-emerald-300 font-mono block mb-0.5">IISER Speed Formula:</span>
            {info.examShortcut}
          </div>
        </div>
      </div>
    </div>
  );
};
