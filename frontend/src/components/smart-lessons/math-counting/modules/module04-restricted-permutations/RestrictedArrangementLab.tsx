import React, { useState } from 'react';
import { Layers, RefreshCw, Sparkles, AlertCircle, Circle, Repeat } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

// Factorial helper
function factorial(num: number): bigint {
  if (num <= 1) return BigInt(1);
  let res = BigInt(1);
  for (let i = 2; i <= num; i++) res *= BigInt(i);
  return res;
}

export function RestrictedArrangementLab() {
  const [activeTab, setActiveTab] = useState<'repeated' | 'block_gap' | 'circular'>('repeated');

  // Mode 1: Repeated Items
  const [word, setWord] = useState<string>('ARRANGE');

  // Mode 2: Block vs Gap Method
  const [boysCount, setBoysCount] = useState<number>(4);
  const [girlsCount, setGirlsCount] = useState<number>(3);
  const [restriction, setRestriction] = useState<'together' | 'separated'>('together');

  // Mode 3: Circular
  const [circleN, setCircleN] = useState<number>(5);
  const [isNecklace, setIsNecklace] = useState<boolean>(false);

  // Frequency count for Mode 1
  const cleanWord = word.toUpperCase().replace(/[^A-Z]/g, '');
  const charMap: Record<string, number> = {};
  for (const ch of cleanWord) {
    charMap[ch] = (charMap[ch] || 0) + 1;
  }
  const totalLetters = cleanWord.length;

  let repeatedDenominator = BigInt(1);
  Object.values(charMap).forEach((cnt) => {
    repeatedDenominator *= factorial(cnt);
  });
  const totalWordAnagrams = totalLetters > 0 ? factorial(totalLetters) / repeatedDenominator : BigInt(0);

  // Calculations for Mode 2
  // Together: (Boys + 1)! * Girls!
  const togetherWays = factorial(boysCount + 1) * factorial(girlsCount);
  // Separated: Boys! * P(Boys + 1, Girls)
  const availableGaps = boysCount + 1;
  let gapWays = BigInt(0);
  if (girlsCount <= availableGaps) {
    let p = BigInt(1);
    for (let i = 0; i < girlsCount; i++) {
      p *= BigInt(availableGaps - i);
    }
    gapWays = factorial(boysCount) * p;
  }

  // Calculations for Mode 3
  const circularWays = circleN >= 2
    ? (isNecklace ? factorial(circleN - 1) / BigInt(2) : factorial(circleN - 1))
    : BigInt(1);

  const handleReset = () => {
    setWord('ARRANGE');
    setBoysCount(4);
    setGirlsCount(3);
    setRestriction('together');
    setCircleN(5);
    setIsNecklace(false);
  };

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Interactive Mathematical Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Restricted Arrangements, Multinomials & Circular Seating
            </h4>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
          <button
            onClick={() => setActiveTab('repeated')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'repeated'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            1. Identical Items (Multinomial)
          </button>
          <button
            onClick={() => setActiveTab('block_gap')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'block_gap'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            2. Together (Block) vs Separated (Gap)
          </button>
          <button
            onClick={() => setActiveTab('circular')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'circular'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            3. Circular & Necklace Seating
          </button>
        </div>

        {/* Tab 1: Repeated Items / Word Anagrams */}
        {activeTab === 'repeated' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <span className="text-xs font-mono uppercase text-white/50 block font-bold">
                Word Anagram Explorer (Multinomial Coefficient)
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={word}
                  maxLength={14}
                  onChange={(e) => setWord(e.target.value)}
                  placeholder="Enter word..."
                  className="px-3.5 py-2 rounded-xl bg-black/40 border border-white/15 text-white font-mono text-sm tracking-wider focus:outline-none focus:border-amber-400 uppercase w-48"
                />
                <div className="flex flex-wrap gap-1.5">
                  {['BALLOON', 'SUCCESS', 'MISSISSIPPI', 'MATHEMATICS'].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setWord(preset)}
                      className="px-2 py-1 rounded text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Letter Breakdown */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-mono text-white/50">Frequencies:</span>
                {Object.entries(charMap).map(([char, count]) => (
                  <span
                    key={char}
                    className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${
                      count > 1
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-white/5 text-white/60 border-white/10'
                    }`}
                  >
                    {char}: {count} {count > 1 ? `(${count}!)` : ''}
                  </span>
                ))}
              </div>
            </div>

            {/* Formula & Result Display */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/5 to-transparent border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-white/50 font-bold block">
                  Multinomial Formula
                </span>
                <div className="text-xs sm:text-sm font-mono text-white/90">
                  <InlineMath
                    math={`\\frac{n!}{p_1! p_2! \\dots p_k!} = \\frac{${totalLetters}!}{${Object.values(charMap)
                      .map((c) => `${c}!`)
                      .join(' \\times ')}}`}
                  />
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono uppercase text-white/40 block">Distinct Anagrams</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-mono">
                  {totalWordAnagrams.toString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Block Method vs Gap Method */}
        {activeTab === 'block_gap' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/70">Unrestricted Group (e.g. Boys):</span>
                  <span className="font-bold text-cyan-300">{boysCount}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={boysCount}
                  onChange={(e) => setBoysCount(parseInt(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#060918] border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/70">Restricted Group (e.g. Girls):</span>
                  <span className="font-bold text-amber-300">{girlsCount}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={girlsCount}
                  onChange={(e) => setGirlsCount(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Constraint Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRestriction('together')}
                className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold cursor-pointer transition-all ${
                  restriction === 'together'
                    ? 'bg-amber-500 text-black shadow-md'
                    : 'bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                Together (Block / Tie Method)
              </button>
              <button
                onClick={() => setRestriction('separated')}
                className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold cursor-pointer transition-all ${
                  restriction === 'separated'
                    ? 'bg-cyan-500 text-black shadow-md'
                    : 'bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                Never Together (Gap Method)
              </button>
            </div>

            {/* Visual Diagram */}
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase text-white/40 block">
                {restriction === 'together' ? 'Super-Block Representation' : 'Available Gaps Representation'}
              </span>

              {restriction === 'together' ? (
                <div className="flex flex-wrap items-center justify-center gap-2 py-3">
                  {Array.from({ length: boysCount }).map((_, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                      B{i + 1}
                    </span>
                  ))}
                  {/* Super Block */}
                  <div className="p-2 rounded-xl bg-amber-500/20 border-2 border-dashed border-amber-400 flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-amber-300 font-bold uppercase mr-1">[BLOCK:</span>
                    {Array.from({ length: girlsCount }).map((_, j) => (
                      <span key={j} className="px-2 py-1 rounded bg-amber-500/30 text-amber-200 text-xs font-mono font-bold">
                        G{j + 1}
                      </span>
                    ))}
                    <span className="text-[10px] font-mono text-amber-300 font-bold uppercase ml-1">]</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-1.5 py-3">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Gap 1
                  </span>
                  {Array.from({ length: boysCount }).map((_, i) => (
                    <React.Fragment key={i}>
                      <span className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                        B{i + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Gap {i + 2}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>

            {/* Result Box */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-white/50 font-bold block">
                  Methodology & Formula
                </span>
                <div className="text-xs sm:text-sm font-mono text-white/90">
                  {restriction === 'together' ? (
                    <span>
                      Formula: <InlineMath math={`(${boysCount} + 1)! \\times ${girlsCount}! = ${boysCount + 1}! \\times ${girlsCount}!`} />
                    </span>
                  ) : (
                    <span>
                      Formula: <InlineMath math={`${boysCount}! \\times {}^{${availableGaps}}P_{${girlsCount}}`} />
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono uppercase text-white/40 block">Total Ways</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-cyan-300 font-mono">
                  {(restriction === 'together' ? togetherWays : gapWays).toString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Circular Seating & Necklace */}
        {activeTab === 'circular' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-white/70">Number of Entities (n):</span>
                  <span className="font-bold text-emerald-300 font-mono text-sm">{circleN}</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={8}
                  value={circleN}
                  onChange={(e) => setCircleN(parseInt(e.target.value))}
                  className="w-48 accent-emerald-500 cursor-pointer"
                />

                <label className="flex items-center gap-2 cursor-pointer text-xs font-mono text-white/80">
                  <input
                    type="checkbox"
                    checked={isNecklace}
                    onChange={(e) => setIsNecklace(e.target.checked)}
                    className="rounded accent-emerald-500 cursor-pointer"
                  />
                  <span>Necklace / Garland (Clockwise = Anticlockwise)</span>
                </label>
              </div>
            </div>

            {/* Circular SVG Diagram */}
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 flex flex-col items-center justify-center gap-3">
              <span className="text-xs font-mono uppercase text-white/40">
                Circular Symmetry (Fixing 1 Person Eliminates n Rotations)
              </span>

              <div className="relative w-44 h-44 flex items-center justify-center">
                <div className="w-36 h-36 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center" />
                {Array.from({ length: circleN }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / circleN - Math.PI / 2;
                  const x = 70 * Math.cos(angle);
                  const y = 70 * Math.sin(angle);
                  const isFixed = i === 0;
                  return (
                    <div
                      key={i}
                      style={{ transform: `translate(${x}px, ${y}px)` }}
                      className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold shadow-md ${
                        isFixed
                          ? 'bg-emerald-400 text-black border-2 border-white'
                          : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      }`}
                      title={isFixed ? 'Fixed reference point' : `Seat ${i + 1}`}
                    >
                      {isFixed ? 'P1*' : `P${i + 1}`}
                    </div>
                  );
                })}
              </div>
              <span className="text-[11px] text-white/50 font-mono">
                P1* is fixed as reference seat to break rotational degeneracy.
              </span>
            </div>

            {/* Circular Result */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-transparent to-transparent border border-white/10 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                  Circular Formula
                </span>
                <span className="text-xs sm:text-sm font-mono text-white/90">
                  {isNecklace ? (
                    <InlineMath math={`\\frac{(n-1)!}{2} = \\frac{(${circleN}-1)!}{2} = \\frac{${circleN - 1}!}{2}`} />
                  ) : (
                    <InlineMath math={`(n - 1)! = (${circleN} - 1)! = ${circleN - 1}!`} />
                  )}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono uppercase text-white/40 block">Arrangements</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-300 font-mono">
                  {circularWays.toString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
