import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, Split, Layers, MoveHorizontal } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function InequalityNumberLineStudio() {
  const [mode, setMode] = useState<'single' | 'and_intersection' | 'or_union'>('and_intersection');
  const [a, setA] = useState(-2);
  const [b, setB] = useState(4);
  const [isAClosed, setIsAClosed] = useState(false);
  const [isBClosed, setIsBClosed] = useState(true);

  // SVG parameters
  const size = 300;
  const center = size / 2;
  const scale = 22; // 1 unit = 22px

  const toPxX = (val: number) => center + val * scale;
  const pA = toPxX(a);
  const pB = toPxX(b);

  // Interval texts
  let intervalText = '';
  let setBuilderText = '';

  if (mode === 'single') {
    intervalText = isAClosed ? `[${a}, ∞)` : `(${a}, ∞)`;
    setBuilderText = `{x ∈ ℝ : x ${isAClosed ? '≥' : '>'} ${a}}`;
  } else if (mode === 'and_intersection') {
    if (a < b) {
      const leftB = isAClosed ? '[' : '(';
      const rightB = isBClosed ? ']' : ')';
      intervalText = `${leftB}${a}, ${b}${rightB}`;
      setBuilderText = `{x ∈ ℝ : ${a} ${isAClosed ? '≤' : '<'} x ${isBClosed ? '≤' : '<'} ${b}}`;
    } else if (a === b && isAClosed && isBClosed) {
      intervalText = `{${a}}`;
      setBuilderText = `{x ∈ ℝ : x = ${a}}`;
    } else {
      intervalText = '∅ (Empty Set)';
      setBuilderText = '∅';
    }
  } else if (mode === 'or_union') {
    const leftBracket = isAClosed ? ']' : ')';
    const rightBracket = isBClosed ? '[' : '(';
    intervalText = `(-∞, ${a}${leftBracket} ∪ ${rightBracket}${b}, ∞)`;
    setBuilderText = `{x ∈ ℝ : x ${isAClosed ? '≤' : '<'} ${a}  or  x ${isBClosed ? '≥' : '>'} ${b}}`;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 12
            </span>
            <span className="text-xs font-mono text-white/50">Number-Line Solutions</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Number Line Studio: Intervals, Endpoints &amp; Set Operations
          </h3>
        </div>
        <button
          onClick={() => {
            setMode('and_intersection');
            setA(-2);
            setB(4);
            setIsAClosed(false);
            setIsBClosed(true);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Mode Selector */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setMode('single')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            mode === 'single' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'
          }`}
        >
          Single Ray (x &gt; a)
        </button>
        <button
          onClick={() => setMode('and_intersection')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            mode === 'and_intersection' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'
          }`}
        >
          Intersection (a &lt; x ≤ b)
        </button>
        <button
          onClick={() => setMode('or_union')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            mode === 'or_union' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'
          }`}
        >
          Union Disjunction (x &lt; a OR x &gt; b)
        </button>
      </div>

      {/* Interactive Sliders and Endpoint Toggles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-3 p-4 rounded-xl bg-[#060916]/80 border border-white/5">
          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Boundary a = {a}</span>
              <button
                onClick={() => setIsAClosed(!isAClosed)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono ${isAClosed ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-white/50'}`}
              >
                {isAClosed ? 'Closed Dot [•]' : 'Open Dot (○)'}
              </button>
            </div>
            <input
              type="range"
              min="-5"
              max="5"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>

          {mode !== 'single' && (
            <div>
              <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
                <span>Boundary b = {b}</span>
                <button
                  onClick={() => setIsBClosed(!isBClosed)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono ${isBClosed ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-white/5 text-white/50'}`}
                >
                  {isBClosed ? 'Closed Dot [•]' : 'Open Dot (○)'}
                </button>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                value={b}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-500"
              />
            </div>
          )}
        </div>

        {/* SVG Number Line Rendering */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-[#060916]/90 border border-white/5">
            <div className="relative w-full h-[70px]">
              <svg viewBox={`0 0 ${size} 70`} className="w-full h-full select-none">
                {/* Number line axis */}
                <line x1={10} y1={35} x2={size - 10} y2={35} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                {/* Arrowheads */}
                <polygon points="10,35 16,31 16,39" fill="rgba(255,255,255,0.4)" />
                <polygon points={`<InlineMath math="{size-10},35 " />{size-16},31 ${size-16},39`} fill="rgba(255,255,255,0.4)" />

                {/* Tick marks */}
                {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((val) => (
                  <line
                    key={val}
                    x1={toPxX(val)}
                    y1={30}
                    x2={toPxX(val)}
                    y2={40}
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="1"
                  />
                ))}

                {/* Shaded Region depending on mode */}
                {mode === 'single' && (
                  <line x1={pA} y1={35} x2={size - 12} y2={35} stroke="#F59E0B" strokeWidth="4" />
                )}

                {mode === 'and_intersection' && a < b && (
                  <line x1={pA} y1={35} x2={pB} y2={35} stroke="#F59E0B" strokeWidth="4" />
                )}

                {mode === 'or_union' && (
                  <>
                    <line x1={12} y1={35} x2={pA} y2={35} stroke="#F59E0B" strokeWidth="4" />
                    <line x1={pB} y1={35} x2={size - 12} y2={35} stroke="#06B6D4" strokeWidth="4" />
                  </>
                )}

                {/* Dots at a */}
                <circle
                  cx={pA}
                  cy={35}
                  r="5"
                  fill={isAClosed ? '#F59E0B' : '#060916'}
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                <text x={pA} y={55} fill="#F59E0B" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  {a}
                </text>

                {/* Dots at b */}
                {mode !== 'single' && (
                  <>
                    <circle
                      cx={pB}
                      cy={35}
                      r="5"
                      fill={isBClosed ? (mode === 'or_union' ? '#06B6D4' : '#F59E0B') : '#060916'}
                      stroke={mode === 'or_union' ? '#06B6D4' : '#F59E0B'}
                      strokeWidth="2.5"
                    />
                    <text x={pB} y={55} fill={mode === 'or_union' ? '#06B6D4' : '#F59E0B'} fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                      {b}
                    </text>
                  </>
                )}
              </svg>
            </div>
          </div>

          {/* Synchronized Notation Card */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#060916] to-[#060916] border border-amber-500/20 space-y-1.5 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-white/50">Interval Notation:</span>
              <span className="text-amber-300 font-bold text-sm">{intervalText}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Set-Builder Form:</span>
              <span className="text-cyan-300">{setBuilderText}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
