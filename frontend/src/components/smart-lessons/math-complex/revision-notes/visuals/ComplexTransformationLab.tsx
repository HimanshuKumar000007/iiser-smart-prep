import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const ComplexTransformationLab: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(1);
  const [transformType, setTransformType] = useState<'mul-i' | 'mul-minus-i' | 'negate' | 'conjugate' | 'scale2'>('mul-i');

  let transA = a;
  let transB = b;
  let label = '';
  let ruleLatex = '';
  let explanation = '';

  if (transformType === 'mul-i') {
    // i(a + ib) = -b + ia
    transA = -b;
    transB = a;
    label = 'iz';
    ruleLatex = `i(a + ib) = -b + ia = ${transA} + (${transB})i`;
    explanation = 'Multiplication by i rotates the vector by exactly 90° anticlockwise while preserving length.';
  } else if (transformType === 'mul-minus-i') {
    // -i(a + ib) = b - ia
    transA = b;
    transB = -a;
    label = '-iz';
    ruleLatex = `-i(a + ib) = b - ia = ${transA} + (${transB})i`;
    explanation = 'Multiplication by -i rotates the vector by 90° clockwise while preserving length.';
  } else if (transformType === 'negate') {
    // -1(a + ib) = -a - ib
    transA = -a;
    transB = -b;
    label = '-z';
    ruleLatex = `-(a + ib) = -a - ib = ${transA} + (${transB})i`;
    explanation = 'Negation rotates the vector by 180° through the origin (point reflection).';
  } else if (transformType === 'conjugate') {
    // a - ib
    transA = a;
    transB = -b;
    label = 'z̄';
    ruleLatex = `\\bar{z} = a - ib = ${transA} + (${transB})i`;
    explanation = 'Conjugation reflects the vector across the horizontal real axis (reverses imaginary sign).';
  } else if (transformType === 'scale2') {
    // 2(a + ib) = 2a + 2ib
    transA = 2 * a;
    transB = 2 * b;
    label = '2z';
    ruleLatex = `2(a + ib) = 2a + 2ib = ${transA} + (${transB})i`;
    explanation = 'Multiplying by scalar 2 doubles the modulus while keeping the argument unchanged.';
  }

  // SVG coordinate mapping
  const width = 240;
  const height = 220;
  const cx = width / 2;
  const cy = height / 2;
  const scale = 20;

  const zX = cx + a * scale;
  const zY = cy - b * scale;
  const tX = cx + transA * scale;
  const tY = cy - transB * scale;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Geometric Transformation Lab
          </span>
          <span className="text-[11px] text-white/60">
            Compare original vector <InlineMath math="z" /> with transformed vector <InlineMath math="z'" />
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(
            [
              ['mul-i', '× i (+90°)'],
              ['mul-minus-i', '× -i (-90°)'],
              ['negate', '-z (180°)'],
              ['conjugate', 'z̄ (Reflect)'],
              ['scale2', '2z (Scale)'],
            ] as const
          ).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setTransformType(key)}
              className={`px-2 py-1 rounded text-xs font-mono transition cursor-pointer ${
                transformType === key
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Plane */}
        <div className="md:col-span-5 flex justify-center py-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-56 h-52 select-none font-mono">
            <rect width={width} height={height} fill="#090D22" rx="12" />

            {/* Axes */}
            <line x1="10" y1={cy} x2={width - 10} y2={cy} stroke="#ffffff30" strokeWidth="1.5" />
            <line x1={cx} y1="10" x2={cx} y2={height - 10} stroke="#ffffff30" strokeWidth="1.5" />

            {/* Original vector z (Cyan) */}
            <line x1={cx} y1={cy} x2={zX} y2={zY} stroke="#06B6D4" strokeWidth="2.5" />
            <circle cx={zX} cy={zY} r="4.5" fill="#06B6D4" stroke="#ffffff" strokeWidth="1.5" />
            <text x={zX + 6} y={zY - 4} fill="#22D3EE" fontSize="10" fontWeight="bold">
              z({a},{b})
            </text>

            {/* Transformed vector z' (Amber) */}
            <line
              x1={cx}
              y1={cy}
              x2={tX}
              y2={tY}
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeDasharray={transformType === 'conjugate' ? '3 3' : 'none'}
            />
            <circle cx={tX} cy={tY} r="5" fill="#F59E0B" stroke="#ffffff" strokeWidth="1.5" />
            <text x={tX + 6} y={tY + 12} fill="#FDE68A" fontSize="10" fontWeight="bold">
              {label}({transA},{transB})
            </text>

            {/* Connecting transition arc/path */}
            <path
              d={`M ${zX} ${zY} Q ${cx + 10} ${cy - 10} ${tX} ${tY}`}
              fill="none"
              stroke="#ffffff25"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          </svg>
        </div>

        {/* Diagnostic and Explanation */}
        <div className="md:col-span-7 space-y-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Original z:</span>
              <span className="text-cyan-300 font-bold">{a} + {b}i</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/60">Transformed {label}:</span>
              <span className="text-amber-300 font-bold">{transA} + {transB}i</span>
            </div>
            <div className="p-2 rounded bg-[#050814] border border-white/5 overflow-x-auto text-center">
              <BlockMath math={ruleLatex} />
            </div>
          </div>

          <p className="text-xs text-white/75 leading-relaxed font-sans bg-[#090D22] p-3 rounded-xl border border-white/10">
            {explanation}
          </p>
        </div>
      </div>
    </div>
  );
};
