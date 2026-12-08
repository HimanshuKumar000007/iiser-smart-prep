import React, { useState } from 'react';
import { Shuffle, RefreshCw, Sparkles, Layers, Sliders, Check } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

// Helper to compute nPr
function computeNPr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  let p = 1;
  for (let i = 0; i < r; i++) {
    p *= (n - i);
  }
  return p;
}

// Generate permutations for small subsets
function generatePermutations(items: string[], r: number): string[] {
  const result: string[] = [];
  function permute(current: string[], remaining: string[]) {
    if (current.length === r) {
      result.push(current.join(''));
      return;
    }
    for (let i = 0; i < remaining.length; i++) {
      if (result.length >= 60) return; // limit to prevent UI lag
      permute(
        [...current, remaining[i]],
        [...remaining.slice(0, i), ...remaining.slice(i + 1)]
      );
    }
  }
  permute([], items);
  return result;
}

const SYMBOLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export function PermutationArrangementVisualizer() {
  const [n, setN] = useState<number>(4);
  const [r, setR] = useState<number>(3);
  const [repetition, setRepetition] = useState<boolean>(false);

  const availableItems = SYMBOLS.slice(0, n);
  const totalWays = repetition ? Math.pow(n, r) : computeNPr(n, r);

  const samplePerms = !repetition && n <= 5 && r <= 4
    ? generatePermutations(availableItems, r)
    : [];

  const handleReset = () => {
    setN(4);
    setR(3);
    setRepetition(false);
  };

  const setPreset = (preset: 'small' | 'repetition' | 'full') => {
    if (preset === 'small') {
      setN(4);
      setR(2);
      setRepetition(false);
    } else if (preset === 'repetition') {
      setN(5);
      setR(3);
      setRepetition(true);
    } else {
      setN(5);
      setR(5);
      setRepetition(false);
    }
  };

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Shuffle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Interactive Mathematical Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Permutations Slot-Filling & Arrangement Studio
            </h4>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Reset"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Presets & Repetition Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRepetition(false)}
              className={`px-3 py-1 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                !repetition
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              Without Repetition (ⁿPᵣ)
            </button>
            <button
              onClick={() => setRepetition(true)}
              className={`px-3 py-1 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                repetition
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              With Repetition (nʳ)
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/40 font-mono">Presets:</span>
            <button
              onClick={() => setPreset('small')}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              ⁴P₂ = 12
            </button>
            <button
              onClick={() => setPreset('full')}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              ⁵P₅ = 120
            </button>
            <button
              onClick={() => setPreset('repetition')}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              5³ (Repetition)
            </button>
          </div>
        </div>

        {/* Sliders for n and r */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/70">Total Distinct Items (n):</span>
              <span className="font-bold text-amber-300 text-sm">{n}</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={n}
              onChange={(e) => {
                const newN = parseInt(e.target.value);
                setN(newN);
                if (r > newN && !repetition) setR(newN);
              }}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1 pt-1">
              {availableItems.map((item) => (
                <span key={item} className="w-5 h-5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold flex items-center justify-center">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/70">Positions to Fill (r):</span>
              <span className="font-bold text-cyan-300 text-sm">{r}</span>
            </div>
            <input
              type="range"
              min={0}
              max={repetition ? 6 : n}
              value={r}
              onChange={(e) => setR(parseInt(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <span className="text-[11px] text-white/40 font-mono block pt-1">
              {repetition ? 'r can be greater than n when repetition is allowed' : `Constraint: 0 ≤ r ≤ ${n}`}
            </span>
          </div>
        </div>

        {/* Slot-Filling Interactive Visualizer */}
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-white/40 border-b border-white/5 pb-2">
            <span>Visual Slot-Filling Method ({r} Slots)</span>
            <span className="text-amber-400">
              {repetition ? 'Choices per slot constant = n' : 'Choices decrease by 1 for each filled slot'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 py-3">
            {r === 0 ? (
              <span className="text-xs font-mono text-white/50">r = 0: Exactly 1 empty arrangement</span>
            ) : (
              Array.from({ length: r }).map((_, slotIdx) => {
                const choices = repetition ? n : n - slotIdx;
                return (
                  <div key={slotIdx} className="flex flex-col items-center gap-1.5">
                    <div className="w-14 sm:w-16 h-16 sm:h-20 rounded-xl bg-white/[0.03] border-2 border-amber-500/40 flex flex-col items-center justify-center gap-1 shadow-inner">
                      <span className="text-[10px] font-mono text-white/40 uppercase">Slot {slotIdx + 1}</span>
                      <span className="text-lg sm:text-xl font-bold font-mono text-amber-300">
                        {choices}
                      </span>
                      <span className="text-[9px] font-mono text-white/30">choices</span>
                    </div>
                    {slotIdx < r - 1 && (
                      <span className="text-white/30 font-bold font-mono text-sm">×</span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Formula Derivation & Final Evaluation */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/5 to-transparent border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 font-bold block">
              Mathematical Derivation
            </span>
            <div className="text-xs sm:text-sm font-mono text-white/90">
              {!repetition ? (
                <span>
                  <InlineMath
                    math={`{}^{${n}}P_{${r}} = \\frac{${n}!}{( ${n} - ${r} )!} = \\frac{${n}!}{${n - r}!}`}
                  />
                  {r > 0 && (
                    <span className="text-white/60 ml-2">
                      = {Array.from({ length: r }).map((_, i) => n - i).join(' × ')}
                    </span>
                  )}
                </span>
              ) : (
                <span>
                  <InlineMath math={`n^r = ${n}^{${r}} = ${Math.pow(n, r)}`} />
                  <span className="text-white/60 ml-2">
                    ({Array.from({ length: r }).map(() => n).join(' × ')})
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-[10px] font-mono uppercase text-white/40 block">Total Permutations</span>
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-mono">
              {totalWays}
            </span>
          </div>
        </div>

        {/* Generated Sample Permutations */}
        {samplePerms.length > 0 && (
          <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-white/50">
              <span>All {samplePerms.length} Ordered Permutations:</span>
              <span className="text-emerald-400">Order Matters (AB ≠ BA)</span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-2 bg-black/40 rounded-lg border border-white/5">
              {samplePerms.map((perm, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-500/10 text-cyan-200 border border-cyan-500/20"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
