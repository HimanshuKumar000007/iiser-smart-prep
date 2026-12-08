import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type VectorTypeKey =
  | 'zero'
  | 'unit'
  | 'equal'
  | 'negative'
  | 'collinear'
  | 'coinitial'
  | 'coplanar'
  | 'orthogonal';

interface VectorTypeInfo {
  name: string;
  symbol: string;
  condition: string;
  description: string;
  examTrap: string;
  svgType: VectorTypeKey;
}

const VECTOR_TYPES: Record<VectorTypeKey, VectorTypeInfo> = {
  zero: {
    name: 'Zero (Null) Vector',
    symbol: '\\vec{0}',
    condition: '|\\vec{0}| = 0, \\quad a_x = a_y = a_z = 0',
    description: 'Initial and terminal points coincide. Represents a point-vector with zero magnitude.',
    examTrap: 'Direction of a zero vector is indeterminate (arbitrary), NOT non-existent. You cannot normalize it (0/0 is undefined).',
    svgType: 'zero',
  },
  unit: {
    name: 'Unit Vector',
    symbol: '\\hat{u} = \\frac{\\vec{u}}{|\\vec{u}|}',
    condition: '|\\hat{u}| = 1.000',
    description: 'A vector whose magnitude is strictly unity (1). Carries pure directional orientation without dimensional scaling.',
    examTrap: 'Unit vectors are dimensionless when derived from physical vectors. Unit vectors can point in ANY direction, not just along axes!',
    svgType: 'unit',
  },
  equal: {
    name: 'Equal Vectors',
    symbol: '\\vec{a} = \\vec{b}',
    condition: '|\\vec{a}| = |\\vec{b}| \\;\\text{ and }\\; \\hat{a} = \\hat{b}',
    description: 'Two vectors having identical magnitude and identical direction, regardless of their initial positions in space.',
    examTrap: 'Equal free vectors do NOT need to share the same initial point! Parallel translation preserves equality.',
    svgType: 'equal',
  },
  negative: {
    name: 'Negative of a Vector',
    symbol: '-\\vec{a}',
    condition: '|-\\vec{a}| = |\\vec{a}|, \\quad \\vec{a} + (-\\vec{a}) = \\vec{0}',
    description: 'A vector with the exact same magnitude as a given vector but pointing in the directly opposite direction (180°).',
    examTrap: 'Two antiparallel vectors are NOT negative vectors of each other unless their magnitudes are EXACTLY equal.',
    svgType: 'negative',
  },
  collinear: {
    name: 'Collinear (Parallel) Vectors',
    symbol: '\\vec{b} = \\lambda\\vec{a}',
    condition: '\\vec{a} \\parallel \\vec{b} \\iff \\vec{b} = \\lambda\\vec{a} \\;(\\lambda \\neq 0)',
    description: 'Vectors acting along parallel or coincident lines. Can be like (same direction, λ > 0) or unlike (opposite direction, λ < 0).',
    examTrap: 'Collinear vectors do NOT need to have equal magnitudes, nor do they need to lie on the same line segment!',
    svgType: 'collinear',
  },
  coinitial: {
    name: 'Co-initial Vectors',
    symbol: '\\vec{OA}, \\vec{OB}, \\vec{OC}',
    condition: '\\text{Initial point } O \\text{ is identical for all vectors}',
    description: 'Two or more vectors having the exact same starting point (origin). Essential for Parallelogram Law and dot/cross product definitions.',
    examTrap: 'Angle between two vectors is defined ONLY when the vectors are placed co-initially (tail-to-tail)!',
    svgType: 'coinitial',
  },
  coplanar: {
    name: 'Coplanar Vectors',
    symbol: '[\\vec{a}, \\vec{b}, \\vec{c}] = 0',
    condition: '\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = 0',
    description: 'Vectors that lie in the same geometric plane or parallel planes. Any TWO free vectors are ALWAYS coplanar.',
    examTrap: 'Three vectors may or may not be coplanar. If three vectors are coplanar, one can be expressed as a linear combination of the other two.',
    svgType: 'coplanar',
  },
  orthogonal: {
    name: 'Orthogonal (Perpendicular) Vectors',
    symbol: '\\vec{a} \\perp \\vec{b}',
    condition: '\\vec{a} \\cdot \\vec{b} = 0 \\;(\\vec{a}, \\vec{b} \\neq \\vec{0})',
    description: 'Two non-zero vectors having an included angle of exactly 90° (π/2 radians). Their scalar product vanishes.',
    examTrap: 'The condition a · b = 0 holds trivially if either vector is null. Geometric perpendicularity requires both vectors to be non-zero!',
    svgType: 'orthogonal',
  },
};

export const VectorTypesVisual: React.FC = () => {
  const [selected, setSelected] = useState<VectorTypeKey>('equal');
  const info = VECTOR_TYPES[selected];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
            Classification of Vectors
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Types of Vectors &amp; Geometric Invariants
          </h4>
        </div>
        <span className="text-xs font-mono text-white/50">8 Standard Types</span>
      </div>

      {/* Type Selector Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(VECTOR_TYPES) as VectorTypeKey[]).map((key) => {
          const item = VECTOR_TYPES[key];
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
              {item.name.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Main Visual & Details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Drawing Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-4 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="m-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="m-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker id="m-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
              <marker id="m-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
            </defs>

            {/* Canvas Background Grid */}
            <pattern id="grid-vt" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
            <rect width="320" height="220" fill="url(#grid-vt)" />

            {/* Visual variants */}
            {selected === 'zero' && (
              <g>
                <circle cx="160" cy="110" r="12" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3,3" opacity="0.6" />
                <circle cx="160" cy="110" r="6" fill="#F59E0B" />
                <text x="160" y="80" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  Initial point = Terminal point
                </text>
                <text x="160" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  Point O ≡ P : |0&#8407;| = 0
                </text>
                <text x="160" y="165" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">
                  Indeterminate direction (any unit vector satisfies 0·û = 0)
                </text>
              </g>
            )}

            {selected === 'unit' && (
              <g>
                {/* Reference circle */}
                <circle cx="160" cy="110" r="65" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="4,4" />
                <circle cx="160" cy="110" r="3" fill="#FFFFFF" />
                {/* Unit vector */}
                <line x1="160" y1="110" x2="206" y2="64" stroke="#10B981" strokeWidth="3.5" markerEnd="url(#m-emerald)" />
                <text x="145" y="125" fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
                <text x="215" y="60" fill="#10B981" fontSize="12" fontWeight="bold" fontFamily="monospace">u&#770;</text>
                <text x="160" y="195" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  Radius = |u&#770;| = 1.0 (Unit circle)
                </text>
              </g>
            )}

            {selected === 'equal' && (
              <g>
                {/* Vector 1 */}
                <line x1="40" y1="140" x2="140" y2="70" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#m-cyan)" />
                <circle cx="40" cy="140" r="3" fill="#06B6D4" />
                <text x="35" y="155" fill="#06B6D4" fontSize="10" fontFamily="monospace">A</text>
                <text x="80" y="90" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#8407;</text>

                {/* Vector 2 translated */}
                <line x1="170" y1="110" x2="270" y2="40" stroke="#10B981" strokeWidth="3" markerEnd="url(#m-emerald)" />
                <circle cx="170" cy="110" r="3" fill="#10B981" />
                <text x="165" y="125" fill="#10B981" fontSize="10" fontFamily="monospace">P</text>
                <text x="210" y="60" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#8407; = a&#8407;</text>

                {/* Parallel guide */}
                <line x1="140" y1="70" x2="270" y2="40" stroke="rgba(255,255,255,0.2)" strokeDasharray="3,3" />
                <line x1="40" y1="140" x2="170" y2="110" stroke="rgba(255,255,255,0.2)" strokeDasharray="3,3" />
                <text x="160" y="195" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  |a&#8407;| = |b&#8407;| &amp; Direction identical (Free Vectors)
                </text>
              </g>
            )}

            {selected === 'negative' && (
              <g>
                {/* Vector a */}
                <line x1="60" y1="90" x2="180" y2="90" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#m-cyan)" />
                <circle cx="60" cy="90" r="3" fill="#06B6D4" />
                <text x="115" y="78" fill="#06B6D4" fontSize="12" fontWeight="bold" fontFamily="monospace">a&#8407; (East)</text>

                {/* Negative vector -a */}
                <line x1="260" y1="135" x2="140" y2="135" stroke="#EC4899" strokeWidth="3" markerEnd="url(#m-pink)" />
                <circle cx="260" cy="135" r="3" fill="#EC4899" />
                <text x="180" y="155" fill="#EC4899" fontSize="12" fontWeight="bold" fontFamily="monospace">-a&#8407; (West)</text>

                <text x="160" y="195" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  |-a&#8407;| = |a&#8407;|, &theta; = 180&deg;, a&#8407; + (-a&#8407;) = 0&#8407;
                </text>
              </g>
            )}

            {selected === 'collinear' && (
              <g>
                {/* Vector a */}
                <line x1="40" y1="70" x2="120" y2="70" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#m-cyan)" />
                <text x="75" y="60" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#8407;</text>

                {/* Vector b = 2a (Like parallel) */}
                <line x1="40" y1="110" x2="200" y2="110" stroke="#10B981" strokeWidth="3" markerEnd="url(#m-emerald)" />
                <text x="110" y="100" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#8407; = 2a&#8407; (&lambda; = +2 &gt; 0)</text>

                {/* Vector c = -1.5a (Unlike parallel) */}
                <line x1="170" y1="150" x2="50" y2="150" stroke="#EC4899" strokeWidth="3" markerEnd="url(#m-pink)" />
                <text x="90" y="170" fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">c&#8407; = -1.5a&#8407; (&lambda; = -1.5 &lt; 0)</text>

                <text x="160" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  Collinear &hArr; b&#8407; = &lambda;a&#8407;
                </text>
              </g>
            )}

            {selected === 'coinitial' && (
              <g>
                <circle cx="80" cy="130" r="5" fill="#F59E0B" />
                <text x="65" y="145" fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">O</text>

                {/* Vectors radiating from O */}
                <line x1="80" y1="130" x2="220" y2="60" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#m-cyan)" />
                <text x="150" y="85" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#8407;</text>

                <line x1="80" y1="130" x2="240" y2="140" stroke="#10B981" strokeWidth="3" markerEnd="url(#m-emerald)" />
                <text x="160" y="155" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#8407;</text>

                <line x1="80" y1="130" x2="160" y2="190" stroke="#EC4899" strokeWidth="3" markerEnd="url(#m-pink)" />
                <text x="120" y="180" fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">c&#8407;</text>

                <text x="160" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  Common Initial Point O &mdash; Angles defined tail-to-tail
                </text>
              </g>
            )}

            {selected === 'coplanar' && (
              <g>
                {/* 3D Plane parallelogram */}
                <polygon points="40,150 180,150 280,70 140,70" fill="rgba(16,185,129,0.08)" stroke="#10B981" strokeWidth="1.5" />
                <text x="250" y="85" fill="#10B981" fontSize="10" fontFamily="monospace">Plane &Pi;</text>

                {/* Vectors lying on the plane */}
                <line x1="80" y1="130" x2="150" y2="130" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#m-cyan)" />
                <text x="110" y="122" fill="#06B6D4" fontSize="10" fontWeight="bold" fontFamily="monospace">a&#8407;</text>

                <line x1="100" y1="140" x2="170" y2="90" stroke="#F59E0B" strokeWidth="3" markerEnd="url(#m-amber)" />
                <text x="130" y="105" fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="monospace">b&#8407;</text>

                <line x1="160" y1="110" x2="240" y2="100" stroke="#EC4899" strokeWidth="3" markerEnd="url(#m-pink)" />
                <text x="200" y="95" fill="#EC4899" fontSize="10" fontWeight="bold" fontFamily="monospace">c&#8407;</text>

                <text x="160" y="195" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  Three vectors in same plane &hArr; [a&#8407;, b&#8407;, c&#8407;] = 0
                </text>
              </g>
            )}

            {selected === 'orthogonal' && (
              <g>
                {/* Vector a along X */}
                <line x1="80" y1="150" x2="220" y2="150" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#m-cyan)" />
                <text x="150" y="170" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#8407;</text>

                {/* Vector b along Y (orthogonal) */}
                <line x1="80" y1="150" x2="80" y2="40" stroke="#EC4899" strokeWidth="3" markerEnd="url(#m-pink)" />
                <text x="60" y="85" fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#8407;</text>

                {/* Right angle marker */}
                <rect x="80" y="132" width="18" height="18" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
                <circle cx="89" cy="141" r="2" fill="#F59E0B" />

                <circle cx="80" cy="150" r="4" fill="#FFFFFF" />
                <text x="160" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace">
                  &theta; = 90&deg; &hArr; a&#8407; &middot; b&#8407; = 0
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Analytical & Exam Notes Card */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <h5 className="font-bold text-white text-sm">{info.name}</h5>
              <span className="text-emerald-400 font-mono font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                <InlineMath math={info.symbol} />
              </span>
            </div>

            <div className="p-2 bg-white/5 rounded border border-white/5 text-white/90 font-mono text-[11px] overflow-x-auto">
              <InlineMath math={info.condition} />
            </div>

            <p className="text-white/70 leading-relaxed text-[11px]">{info.description}</p>
          </div>

          <div className="p-3 bg-amber-950/20 rounded-xl border border-amber-800/40 text-xs space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              IISER Trap &amp; Counterexample:
            </span>
            <p className="text-amber-200/90 text-[11px] leading-relaxed">{info.examTrap}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
