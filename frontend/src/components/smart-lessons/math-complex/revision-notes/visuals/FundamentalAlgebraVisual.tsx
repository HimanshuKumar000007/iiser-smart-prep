import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const FundamentalAlgebraVisual: React.FC = () => {
  const [selectedPoly, setSelectedPoly] = useState<string>('p3');

  const polynomials: Record<
    string,
    {
      title: string;
      deg: number;
      polyLatex: string;
      factorLatex: string;
      roots: { x: number; y: number; label: string; isReal: boolean }[];
      summary: string;
    }
  > = {
    p2_im: {
      title: 'Quadratic with Complex Roots',
      deg: 2,
      polyLatex: 'P(x) = x^2 + 1 = 0',
      factorLatex: '(x - i)(x + i) = 0',
      roots: [
        { x: 0, y: 1, label: '+i', isReal: false },
        { x: 0, y: -1, label: '-i', isReal: false },
      ],
      summary: 'Degree 2: 0 real roots, 2 non-real roots in 1 conjugate pair (±i).',
    },
    p2_mult: {
      title: 'Repeated Real Root (Multiplicity 2)',
      deg: 2,
      polyLatex: 'P(x) = x^2 - 4x + 4 = 0',
      factorLatex: '(x - 2)^2 = 0',
      roots: [{ x: 2, y: 0, label: 'x = 2 (mult 2)', isReal: true }],
      summary: 'Degree 2: 1 distinct root with algebraic multiplicity 2.',
    },
    p3: {
      title: 'Cubic Equation (Odd Degree Guarantee)',
      deg: 3,
      polyLatex: 'P(x) = x^3 - 1 = 0',
      factorLatex: '(x - 1)(x^2 + x + 1) = 0',
      roots: [
        { x: 1, y: 0, label: '1', isReal: true },
        { x: -0.5, y: Math.sqrt(3) / 2, label: 'ω', isReal: false },
        { x: -0.5, y: -Math.sqrt(3) / 2, label: 'ω²', isReal: false },
      ],
      summary: 'Degree 3: Exactly 1 real root (1) and 2 non-real roots in a conjugate pair (ω, ω²).',
    },
    p4: {
      title: 'Quartic Equation',
      deg: 4,
      polyLatex: 'P(x) = x^4 - 1 = 0',
      factorLatex: '(x - 1)(x + 1)(x - i)(x + i) = 0',
      roots: [
        { x: 1, y: 0, label: '1', isReal: true },
        { x: -1, y: 0, label: '-1', isReal: true },
        { x: 0, y: 1, label: 'i', isReal: false },
        { x: 0, y: -1, label: '-i', isReal: false },
      ],
      summary: 'Degree 4: 2 real roots (±1) and 2 non-real roots (±i). Total roots = 4.',
    },
  };

  const active = polynomials[selectedPoly] || polynomials.p3;

  // SVG parameters
  const width = 240;
  const height = 220;
  const cx = width / 2;
  const cy = height / 2;
  const scale = 55;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Fundamental Theorem of Algebra Simulator
          </span>
          <span className="text-[11px] text-white/60">
            A degree-<InlineMath math="n" /> polynomial has exactly <InlineMath math="n" /> complex roots (counted with multiplicity); complex roots of real polynomials occur in conjugate pairs.
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {Object.entries(polynomials).map(([key, p]) => (
            <button
              key={key}
              onClick={() => setSelectedPoly(key)}
              className={`px-2.5 py-1 rounded text-xs font-mono transition cursor-pointer ${
                selectedPoly === key
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              Deg {p.deg}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Root Distribution Plot on Argand Plane */}
        <div className="md:col-span-5 flex justify-center py-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-56 h-52 select-none font-mono">
            <rect width={width} height={height} fill="#090D22" rx="12" />

            {/* Axes */}
            <line x1="15" y1={cy} x2={width - 15} y2={cy} stroke="#ffffff30" strokeWidth="1.5" />
            <line x1={cx} y1="15" x2={cx} y2={height - 15} stroke="#ffffff30" strokeWidth="1.5" />
            <text x={width - 24} y={cy - 5} fill="#ffffff50" fontSize="8.5">
              Re
            </text>
            <text x={cx + 6} y="22" fill="#ffffff50" fontSize="8.5">
              Im
            </text>

            {/* Unit reference circle */}
            <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#6366F120" strokeWidth="1" strokeDasharray="3 3" />

            {/* Roots plotting */}
            {active.roots.map((r, idx) => {
              const rX = cx + r.x * scale;
              const rY = cy - r.y * scale;
              return (
                <g key={idx}>
                  <circle
                    cx={rX}
                    cy={rY}
                    r="5"
                    fill={r.isReal ? '#10B981' : '#F59E0B'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={rX > cx ? rX + 7 : rX - 25}
                    y={rY > cy ? rY + 12 : rY - 6}
                    fill={r.isReal ? '#6EE7B7' : '#FDE68A'}
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {r.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Factored Form & Theorem Explanation */}
        <div className="md:col-span-7 space-y-3 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2">
            <span className="text-[10px] uppercase text-cyan-300 font-bold block">
              {active.title} (Degree {active.deg})
            </span>
            <div className="p-1.5 rounded bg-[#050814] text-center">
              <BlockMath math={active.polyLatex} />
            </div>
            <div className="text-white/80">
              <span className="text-white/50 block text-[10.5px]">Factorization in ℂ:</span>
              <InlineMath math={active.factorLatex} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1 font-sans">
            <span className="font-mono text-amber-300 text-xs font-bold block">
              Fundamental Theorem Takeaway:
            </span>
            <p className="text-white/75 text-[11.5px] leading-relaxed">
              {active.summary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
