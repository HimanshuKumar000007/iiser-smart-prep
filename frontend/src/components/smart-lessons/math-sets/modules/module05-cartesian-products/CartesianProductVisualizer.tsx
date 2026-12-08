import React, { useState } from 'react';
import { ArrowLeftRight, RefreshCw, Grid } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export const CartesianProductVisualizer: React.FC = () => {
  const [setA, setSetA] = useState<string[]>(['1', '2', '3']);
  const [setB, setSetB] = useState<string[]>(['p', 'q']);
  const [isSwapped, setIsSwapped] = useState<boolean>(false);
  const [hoveredPair, setHoveredPair] = useState<string | null>(null);

  const firstSet = isSwapped ? setB : setA;
  const secondSet = isSwapped ? setA : setB;
  const firstLabel = isSwapped ? 'B' : 'A';
  const secondLabel = isSwapped ? 'A' : 'B';

  // Compute all ordered pairs
  const pairs: [string, string][] = [];
  for (const a of firstSet) {
    for (const b of secondSet) {
      pairs.push([a, b]);
    }
  }

  const cardinality = pairs.length;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 05 • Cartesian Product Visualizer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Generate and plot ordered pairs on a coordinate grid, toggle orientation between A × B and B × A, and verify cardinality laws.
          </p>
        </div>

        <button
          onClick={() => {
            setSetA(['1', '2', '3']);
            setSetB(['p', 'q']);
            setIsSwapped(false);
          }}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Reset Sets
        </button>
      </div>

      {/* Set Controls & Swap Toggle */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#060814] border border-white/5">
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <div>
            <span className="text-amber-400 font-bold block mb-1">Set A:</span>
            <div className="flex gap-1.5">
              {['1', '2', '3', '4'].map((elem) => {
                const isSelected = setA.includes(elem);
                return (
                  <button
                    key={elem}
                    onClick={() => {
                      if (isSelected && setA.length > 1) {
                        setSetA(setA.filter((x) => x !== elem));
                      } else if (!isSelected) {
                        setSetA([...setA, elem]);
                      }
                    }}
                    className={`w-7 h-7 rounded-lg font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-black shadow'
                        : 'bg-white/5 text-white/40 border border-white/10'
                    }`}
                  >
                    {elem}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-cyan-400 font-bold block mb-1">Set B:</span>
            <div className="flex gap-1.5">
              {['p', 'q', 'r'].map((elem) => {
                const isSelected = setB.includes(elem);
                return (
                  <button
                    key={elem}
                    onClick={() => {
                      if (isSelected && setB.length > 1) {
                        setSetB(setB.filter((x) => x !== elem));
                      } else if (!isSelected) {
                        setSetB([...setB, elem]);
                      }
                    }}
                    className={`w-7 h-7 rounded-lg font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500 text-black shadow'
                        : 'bg-white/5 text-white/40 border border-white/10'
                    }`}
                  >
                    {elem}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsSwapped(!isSwapped)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500/20 to-cyan-500/20 border border-white/15 text-white text-xs font-bold font-heading flex items-center justify-center gap-2 hover:border-white/30 transition-all cursor-pointer"
        >
          <ArrowLeftRight className="w-4 h-4 text-cyan-400" />
          <span>Swap: {isSwapped ? 'Switch to A × B' : 'Switch to B × A'}</span>
        </button>
      </div>

      {/* Grid and Table Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Coordinate Grid Representation */}
        <div className="p-4 rounded-xl bg-[#04060E] border border-white/10 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-cyan-300 font-mono font-bold">
              Cartesian Grid: {firstLabel} × {secondLabel}
            </span>
            <span className="text-white/40 font-mono text-[11px]">
              {firstLabel} = Horizontal, {secondLabel} = Vertical
            </span>
          </div>

          <div className="overflow-x-auto py-2">
            <table className="border-collapse mx-auto text-xs font-mono">
              <thead>
                <tr>
                  <th className="p-2 border-b border-r border-white/20 text-white/40 font-normal">
                    {secondLabel} \ {firstLabel}
                  </th>
                  {firstSet.map((a) => (
                    <th key={a} className="p-2 border-b border-white/20 text-amber-300 font-bold text-center">
                      {a}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {secondSet.map((b) => (
                  <tr key={b}>
                    <th className="p-2 border-r border-white/20 text-cyan-300 font-bold text-center">
                      {b}
                    </th>
                    {firstSet.map((a) => {
                      const pairStr = `(${a}, ${b})`;
                      const isHovered = hoveredPair === pairStr;
                      return (
                        <td
                          key={a}
                          onMouseEnter={() => setHoveredPair(pairStr)}
                          onMouseLeave={() => setHoveredPair(null)}
                          className={`p-2.5 text-center border border-white/5 transition-all cursor-pointer ${
                            isHovered
                              ? 'bg-cyan-500/30 text-white font-bold scale-105 shadow'
                              : 'hover:bg-white/5 text-white/80'
                          }`}
                        >
                          <span className="px-2 py-1 rounded bg-[#060914] border border-white/10 block">
                            {pairStr}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-white/50 text-center">
            Hover over any grid cell to highlight that ordered pair in the Cartesian product.
          </p>
        </div>

        {/* Roster Output & Cardinality Proof */}
        <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-3">
          <div>
            <span className="text-[10.5px] uppercase font-mono text-cyan-400 font-bold block">
              Cartesian Product Roster Representation
            </span>
            <h5 className="text-base font-bold text-white font-heading">
              {firstLabel} × {secondLabel} = {`{ (x, y) | x ∈ ${firstLabel}, y ∈ ${secondLabel} }`}
            </h5>
          </div>

          <div className="p-3.5 rounded-xl bg-[#030612] border border-white/10 flex flex-wrap gap-2 max-h-48 overflow-y-auto">
            {pairs.map(([a, b], idx) => {
              const pairStr = `(${a}, ${b})`;
              const isHovered = hoveredPair === pairStr;
              return (
                <span
                  key={idx}
                  onMouseEnter={() => setHoveredPair(pairStr)}
                  onMouseLeave={() => setHoveredPair(null)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-all ${
                    isHovered
                      ? 'bg-amber-500/20 text-amber-200 border-amber-500/40 font-bold scale-105'
                      : 'bg-white/5 text-white/80 border-white/10'
                  }`}
                >
                  {pairStr}
                </span>
              );
            })}
          </div>

          {/* Cardinality Multiplier Card */}
          <div className="p-3 rounded-lg bg-[#070B1A] border border-cyan-500/20 text-xs font-mono space-y-1">
            <span className="text-cyan-300 font-bold block font-sans">
              Fundamental Cardinality Law:
            </span>
            <div className="text-white/80">
              |{firstLabel} × {secondLabel}| = |{firstLabel}| × |{secondLabel}| = {firstSet.length} × {secondSet.length} = <strong className="text-cyan-300 font-bold text-sm">{cardinality}</strong>
            </div>
            <p className="text-[11px] text-white/50 font-sans pt-0.5">
              Notice: Even though |A × B| = |B × A| numerically, the set of ordered pairs <InlineMath math="A \times B \ne B \times A" /> because <InlineMath math="(a, b) \ne (b, a)" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
