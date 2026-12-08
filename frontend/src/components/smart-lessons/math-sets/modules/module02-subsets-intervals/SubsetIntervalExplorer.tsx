import React, { useState } from 'react';
import { Layers, RefreshCw, CheckCircle2, ChevronRight, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';

export const SubsetIntervalExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'powerset' | 'intervals'>('powerset');

  // Power set states
  const [selectedSize, setSelectedSize] = useState<number>(3);
  const elementsPool = ['1', '2', '3', '4'];
  const currentSet = elementsPool.slice(0, selectedSize);

  // Generate all subsets
  const generateSubsets = (arr: string[]): string[][] => {
    let result: string[][] = [[]];
    for (const elem of arr) {
      const newSubsets = result.map((sub) => [...sub, elem]);
      result = [...result, ...newSubsets];
    }
    return result;
  };

  const allSubsets = generateSubsets(currentSet);
  const totalSubsets = Math.pow(2, selectedSize);
  const properSubsets = totalSubsets - 1;

  // Intervals states
  const [endpointA, setEndpointA] = useState<number>(-2);
  const [endpointB, setEndpointB] = useState<number>(4);
  const [intervalType, setIntervalType] = useState<'closed' | 'open' | 'left_closed' | 'right_closed' | 'unbounded_left' | 'unbounded_right'>('closed');
  const [testNumber, setTestNumber] = useState<number>(1);

  // Interval check
  const isInsideInterval = (x: number): boolean => {
    switch (intervalType) {
      case 'closed':
        return x >= endpointA && x <= endpointB;
      case 'open':
        return x > endpointA && x < endpointB;
      case 'left_closed':
        return x >= endpointA && x < endpointB;
      case 'right_closed':
        return x > endpointA && x <= endpointB;
      case 'unbounded_left':
        return x < endpointB;
      case 'unbounded_right':
        return x >= endpointA;
      default:
        return false;
    }
  };

  const getIntervalNotation = (): string => {
    switch (intervalType) {
      case 'closed':
        return `[${endpointA}, ${endpointB}]`;
      case 'open':
        return `(${endpointA}, ${endpointB})`;
      case 'left_closed':
        return `[${endpointA}, ${endpointB})`;
      case 'right_closed':
        return `(${endpointA}, ${endpointB}]`;
      case 'unbounded_left':
        return `(-\\infty, ${endpointB})`;
      case 'unbounded_right':
        return `[${endpointA}, \\infty)`;
    }
  };

  const getInequalityNotation = (): string => {
    switch (intervalType) {
      case 'closed':
        return `${endpointA} \\le x \\le ${endpointB}`;
      case 'open':
        return `${endpointA} < x < ${endpointB}`;
      case 'left_closed':
        return `${endpointA} \\le x < ${endpointB}`;
      case 'right_closed':
        return `${endpointA} < x \\le ${endpointB}`;
      case 'unbounded_left':
        return `x < ${endpointB}`;
      case 'unbounded_right':
        return `x \\ge ${endpointA}`;
    }
  };

  // SVG coordinate mapping for number line between -6 and +6
  const mapX = (val: number) => {
    const min = -6;
    const max = 6;
    const width = 360;
    return ((val - min) / (max - min)) * (width - 40) + 20;
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 02 • Subsets, Power Sets &amp; Real Intervals
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Explore combinatorial 2ⁿ power set generation and interactive real-line interval notation with open/closed endpoints.
          </p>
        </div>

        <div className="flex bg-[#060814] p-1 rounded-xl border border-white/10 self-start sm:self-auto text-xs font-heading">
          <button
            onClick={() => setActiveTab('powerset')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
              activeTab === 'powerset' ? 'bg-cyan-500 text-black shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            Power Set Explorer
          </button>
          <button
            onClick={() => setActiveTab('intervals')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${
              activeTab === 'intervals' ? 'bg-amber-500 text-black shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            Real Interval Line
          </button>
        </div>
      </div>

      {activeTab === 'powerset' ? (
        <div className="space-y-5">
          {/* Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono text-white/60 uppercase block">Set Cardinality n</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-9 h-9 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                        : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#060814] border border-white/5 space-y-0.5">
              <span className="text-[10.5px] uppercase font-mono text-white/40 block">Current Base Set</span>
              <span className="text-sm font-mono text-cyan-300 font-bold">
                A = {`{ ${currentSet.join(', ')} }`}
              </span>
            </div>
          </div>

          {/* Metrics summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#060814] border border-white/5">
              <span className="text-white/40 block text-[10px] uppercase">Base Elements</span>
              <span className="text-lg font-bold text-white">n = {selectedSize}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#060814] border border-cyan-500/30">
              <span className="text-cyan-400 block text-[10px] uppercase font-bold">Total Subsets |P(A)|</span>
              <span className="text-lg font-bold text-cyan-300">2^{selectedSize} = {totalSubsets}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#060814] border border-amber-500/30">
              <span className="text-amber-400 block text-[10px] uppercase font-bold">Proper Subsets</span>
              <span className="text-lg font-bold text-amber-300">2^{selectedSize} - 1 = {properSubsets}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#060814] border border-white/5">
              <span className="text-white/40 block text-[10px] uppercase">Non-Empty Subsets</span>
              <span className="text-lg font-bold text-white">2^{selectedSize} - 1 = {properSubsets}</span>
            </div>
          </div>

          {/* Subsets listing */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-white/70 font-heading">
                Elements of Power Set P(A) (All {totalSubsets} Subsets):
              </span>
              <span className="text-[11px] font-mono text-white/40">Includes ∅ and A itself</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#060814] border border-white/10 flex flex-wrap gap-2 max-h-56 overflow-y-auto">
              {allSubsets.map((sub, idx) => {
                const isNull = sub.length === 0;
                const isFull = sub.length === selectedSize;
                return (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border ${
                      isNull
                        ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 font-bold'
                        : isFull
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/30 font-bold'
                        : 'bg-white/5 text-white/90 border-white/10'
                    }`}
                  >
                    {isNull ? '∅ (Empty Set)' : `{ ${sub.join(', ')} }`}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Interval Type Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-white/60 uppercase block">Select Interval Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'closed', label: 'Closed: [a, b]', desc: 'Endpoints included' },
                { id: 'open', label: 'Open: (a, b)', desc: 'Endpoints excluded' },
                { id: 'left_closed', label: 'Half-Open: [a, b)', desc: 'Left included, right excluded' },
                { id: 'right_closed', label: 'Half-Open: (a, b]', desc: 'Left excluded, right included' },
                { id: 'unbounded_left', label: 'Left Ray: (-∞, b)', desc: 'All reals < b' },
                { id: 'unbounded_right', label: 'Right Ray: [a, ∞)', desc: 'All reals ≥ a' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setIntervalType(item.id as any)}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    intervalType === item.id
                      ? 'bg-amber-500/20 text-amber-200 border-amber-500/40 shadow'
                      : 'bg-[#060814] text-white/70 hover:text-white border-white/10'
                  }`}
                >
                  <div className="text-xs font-bold font-mono">{item.label}</div>
                  <div className="text-[10.5px] text-white/50">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Endpoints sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#060814] border border-white/5">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">Left Endpoint (a)</span>
                <span className="text-amber-300 font-bold">{endpointA}</span>
              </div>
              <input
                type="range"
                min="-5"
                max={endpointB - 1}
                value={endpointA}
                onChange={(e) => setEndpointA(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/60">Right Endpoint (b)</span>
                <span className="text-amber-300 font-bold">{endpointB}</span>
              </div>
              <input
                type="range"
                min={endpointA + 1}
                max="5"
                value={endpointB}
                onChange={(e) => setEndpointB(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* SVG Number line */}
          <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-300 font-bold">
                Interval: <InlineMath math={getIntervalNotation()} />
              </span>
              <span className="font-mono text-amber-300">
                Inequality: <InlineMath math={getInequalityNotation()} />
              </span>
            </div>

            <div className="w-full overflow-x-auto py-2">
              <svg viewBox="0 0 360 80" className="w-full min-w-[320px] max-h-24">
                {/* Main Axis Line */}
                <line x1="20" y1="40" x2="340" y2="40" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
                <polygon points="340,36 348,40 340,44" fill="#475569" />
                <polygon points="20,36 12,40 20,44" fill="#475569" />

                {/* Tick marks */}
                {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((val) => {
                  const x = mapX(val);
                  return (
                    <g key={val}>
                      <line x1={x} y1="36" x2={x} y2="44" stroke="#64748b" strokeWidth="1" />
                      <text x={x} y="58" fill="#94a3b8" fontSize="8" fontFamily="monospace" textAnchor="middle">
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Shaded Interval region */}
                {intervalType === 'unbounded_left' ? (
                  <line x1="16" y1="40" x2={mapX(endpointB)} stroke="#f59e0b" strokeWidth="4" />
                ) : intervalType === 'unbounded_right' ? (
                  <line x1={mapX(endpointA)} y1="40" x2="344" stroke="#f59e0b" strokeWidth="4" />
                ) : (
                  <line x1={mapX(endpointA)} y1="40" x2={mapX(endpointB)} stroke="#f59e0b" strokeWidth="4" />
                )}

                {/* Endpoint A dot */}
                {intervalType !== 'unbounded_left' && (
                  <circle
                    cx={mapX(endpointA)}
                    cy="40"
                    r="4.5"
                    fill={intervalType === 'closed' || intervalType === 'left_closed' || intervalType === 'unbounded_right' ? '#f59e0b' : '#04060E'}
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                )}

                {/* Endpoint B dot */}
                {intervalType !== 'unbounded_right' && (
                  <circle
                    cx={mapX(endpointB)}
                    cy="40"
                    r="4.5"
                    fill={intervalType === 'closed' || intervalType === 'right_closed' ? '#f59e0b' : '#04060E'}
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                )}

                {/* Test probe indicator */}
                <circle cx={mapX(testNumber)} cy="40" r="3" fill="#22d3ee" />
              </svg>
            </div>

            {/* Test number membership probe */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/5 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-white/60">Test Value x =</span>
                <input
                  type="number"
                  step="0.5"
                  value={testNumber}
                  onChange={(e) => setTestNumber(Number(e.target.value))}
                  className="w-16 px-2 py-1 bg-white/5 border border-white/10 rounded font-mono text-cyan-300"
                />
              </div>

              <div className="font-mono">
                {isInsideInterval(testNumber) ? (
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                    x = {testNumber} ∈ {getIntervalNotation()} (Belongs to interval)
                  </span>
                ) : (
                  <span className="text-rose-400 font-bold bg-rose-500/10 px-2 py-1 rounded border border-rose-500/20">
                    x = {testNumber} ∉ {getIntervalNotation()} (Excluded)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
