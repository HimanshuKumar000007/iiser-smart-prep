import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export const LinearInequalityVisual: React.FC = () => {
  const [a, setA] = useState<number>(-2);
  const [b, setB] = useState<number>(6);
  const [symbol, setSymbol] = useState<'>' | '>=' | '<' | '<='>('>');

  // Solve ax + b [symbol] 0 => ax [symbol] -b
  const boundary = a !== 0 ? -b / a : null;
  const isStrict = symbol === '>' || symbol === '<';
  const aNegative = a < 0;

  // Final direction of x:
  let finalSymbol: '>' | '>=' | '<' | '<=' = symbol;
  if (a < 0) {
    if (symbol === '>') finalSymbol = '<';
    else if (symbol === '>=') finalSymbol = '<=';
    else if (symbol === '<') finalSymbol = '>';
    else if (symbol === '<=') finalSymbol = '>=';
  }

  // Interval notation
  let intervalLatex = '';
  let solutionSummary = '';
  const bValStr = boundary !== null ? Number(boundary.toFixed(2)).toString() : '';

  if (a === 0) {
    const isTrue =
      symbol === '>' ? b > 0 : symbol === '>=' ? b >= 0 : symbol === '<' ? b < 0 : b <= 0;
    if (isTrue) {
      intervalLatex = 'x \\in (-\\infty, \\infty) \\quad (\\mathbb{R})';
      solutionSummary = 'Identity: True for all real numbers x.';
    } else {
      intervalLatex = 'x \\in \\emptyset \\quad (\\text{No Solution})';
      solutionSummary = 'Contradiction: Empty set, no real solution.';
    }
  } else {
    if (finalSymbol === '>') {
      intervalLatex = `x \\in (${bValStr}, \\infty)`;
      solutionSummary = `All numbers strictly greater than ${bValStr}`;
    } else if (finalSymbol === '>=') {
      intervalLatex = `x \\in [${bValStr}, \\infty)`;
      solutionSummary = `All numbers greater than or equal to ${bValStr}`;
    } else if (finalSymbol === '<') {
      intervalLatex = `x \\in (-\\infty, ${bValStr})`;
      solutionSummary = `All numbers strictly less than ${bValStr}`;
    } else {
      intervalLatex = `x \\in (-\\infty, ${bValStr}]`;
      solutionSummary = `All numbers less than or equal to ${bValStr}`;
    }
  }

  // Number line SVG parameters
  const svgWidth = 300;
  const svgHeight = 60;
  const svgCy = 30;
  const lineMinX = 20;
  const lineMaxX = svgWidth - 20;
  const midX = svgWidth / 2;
  const scale = 16;

  const markerX = boundary !== null ? Math.max(30, Math.min(svgWidth - 30, midX + boundary * scale)) : midX;

  const formatInequality = (): string => {
    const aStr = a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
    const bStr = b > 0 ? `+ ${b}` : b < 0 ? `- ${Math.abs(b)}` : '';
    const symStr = symbol === '>=' ? '\\ge' : symbol === '<=' ? '\\le' : symbol;
    return `${aStr} ${bStr} ${symStr} 0`;
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Linear Inequality Solver &amp; Sign Inversion Lab
          </span>
          <span className="text-[11px] text-white/60">
            Dividing or multiplying by negative <InlineMath math="a < 0" /> strictly reverses the inequality symbol!
          </span>
        </div>

        <div className="flex gap-1.5">
          {(['>', '>=', '<', '<='] as const).map((sym) => (
            <button
              key={sym}
              onClick={() => setSymbol(sym)}
              className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition cursor-pointer ${
                symbol === sym
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {sym === '>=' ? '≥' : sym === '<=' ? '≤' : sym}
            </button>
          ))}
        </div>
      </div>

      {/* Sliders for a and b */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between">
          <span className="text-white/70">Coefficient a: {a}</span>
          <input
            type="range"
            min="-5"
            max="5"
            value={a}
            onChange={(e) => setA(parseInt(e.target.value, 10))}
            className="w-32 accent-cyan-400"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 flex items-center justify-between">
          <span className="text-white/70">Constant b: {b}</span>
          <input
            type="range"
            min="-10"
            max="10"
            value={b}
            onChange={(e) => setB(parseInt(e.target.value, 10))}
            className="w-32 accent-amber-400"
          />
        </div>
      </div>

      {/* Warning for negative sign reversal */}
      {aNegative && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-start gap-2 text-xs">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-rose-200">
            <strong>Sign Inversion Alert:</strong> Since <InlineMath math={`a = ${a} < 0`} />, division by{' '}
            <InlineMath math={`${a}`} /> flips the inequality from{' '}
            <span className="font-mono text-amber-300 font-bold">{symbol === '>=' ? '≥' : symbol === '<=' ? '≤' : symbol}</span> to{' '}
            <span className="font-mono text-emerald-300 font-bold">
              {finalSymbol === '>=' ? '≥' : finalSymbol === '<=' ? '≤' : finalSymbol}
            </span>.
          </div>
        </div>
      )}

      {/* Algebraic Solution & Number Line Plot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Number line representation */}
        <div className="lg:col-span-6 p-4 rounded-xl bg-[#090D22] border border-white/10 flex flex-col items-center space-y-2">
          <span className="text-[10px] font-mono uppercase text-white/50 block">
            Real Number Line Solution
          </span>
          <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto select-none font-mono">
            {/* Number line */}
            <line x1={lineMinX} y1={svgCy} x2={lineMaxX} y2={svgCy} stroke="#ffffff40" strokeWidth="2" />
            <polygon points={`${lineMaxX},${svgCy - 4} ${lineMaxX + 8},${svgCy} ${lineMaxX},${svgCy + 4}`} fill="#ffffff60" />
            <polygon points={`${lineMinX},${svgCy - 4} ${lineMinX - 8},${svgCy} ${lineMinX},${svgCy + 4}`} fill="#ffffff60" />

            {/* Zero tick */}
            <line x1={midX} y1={svgCy - 5} x2={midX} y2={svgCy + 5} stroke="#ffffff40" strokeWidth="1" />
            <text x={midX - 3} y={svgCy + 18} fill="#ffffff40" fontSize="9">
              0
            </text>

            {/* Ray shading */}
            {boundary !== null && (
              <>
                {finalSymbol === '>' || finalSymbol === '>=' ? (
                  <line
                    x1={markerX}
                    y1={svgCy}
                    x2={lineMaxX}
                    y2={svgCy}
                    stroke="#10B981"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                ) : (
                  <line
                    x1={lineMinX}
                    y1={svgCy}
                    x2={markerX}
                    y2={svgCy}
                    stroke="#10B981"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                )}

                {/* Endpoint circle */}
                <circle
                  cx={markerX}
                  cy={svgCy}
                  r="5"
                  fill={isStrict ? '#090D22' : '#10B981'}
                  stroke="#10B981"
                  strokeWidth="2.5"
                />
                <text x={markerX - 10} y={svgCy - 10} fill="#6EE7B7" fontSize="10" fontWeight="bold">
                  {bValStr}
                </text>
              </>
            )}
          </svg>
          <span className="text-[10px] font-mono text-white/40">
            {isStrict ? '○ Open endpoint (excluded)' : '● Closed endpoint (included)'}
          </span>
        </div>

        {/* Steps and Interval Output */}
        <div className="lg:col-span-6 space-y-2.5 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1.5">
            <span className="text-[10px] uppercase text-cyan-300 font-bold block">
              Original Inequality:
            </span>
            <div className="text-sm font-bold text-white">
              <InlineMath math={formatInequality()} />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-1.5">
            <span className="text-[10px] uppercase text-amber-300 font-bold block">
              Interval Notation Solution:
            </span>
            <div className="text-sm font-bold text-amber-300">
              <BlockMath math={intervalLatex} />
            </div>
            <p className="text-[11px] font-sans text-white/70">{solutionSummary}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
