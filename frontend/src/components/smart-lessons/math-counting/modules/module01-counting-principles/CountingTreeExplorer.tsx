import React, { useState } from 'react';
import { GitBranch, RefreshCw, Sparkles, Check, Layers, Sliders } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function CountingTreeExplorer() {
  const [ruleType, setRuleType] = useState<'product' | 'sum'>('product');
  const [stage1, setStage1] = useState<number>(3);
  const [stage2, setStage2] = useState<number>(2);
  const [stage3, setStage3] = useState<number>(2);
  const [useThreeStages, setUseThreeStages] = useState<boolean>(false);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const totalOutcomes = ruleType === 'product'
    ? (useThreeStages ? stage1 * stage2 * stage3 : stage1 * stage2)
    : (useThreeStages ? stage1 + stage2 + stage3 : stage1 + stage2);

  const handleReset = () => {
    setRuleType('product');
    setStage1(3);
    setStage2(2);
    setStage3(2);
    setUseThreeStages(false);
    setSelectedPath(null);
  };

  const setPreset = (preset: 'outfits' | 'dice' | 'cafeteria') => {
    if (preset === 'outfits') {
      setRuleType('product');
      setStage1(3);
      setStage2(2);
      setUseThreeStages(false);
    } else if (preset === 'dice') {
      setRuleType('product');
      setStage1(6);
      setStage2(6);
      setUseThreeStages(false);
    } else {
      setRuleType('sum');
      setStage1(4);
      setStage2(3);
      setStage3(2);
      setUseThreeStages(true);
    }
    setSelectedPath(null);
  };

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <GitBranch className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Interactive Mathematical Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Decision Tree & Counting Principles Visualizer
            </h4>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Reset to defaults"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Presets & Rule Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#060918] border border-white/10">
            <button
              onClick={() => setRuleType('product')}
              className={`px-3 py-1 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                ruleType === 'product'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Product Rule (AND)
            </button>
            <button
              onClick={() => setRuleType('sum')}
              className={`px-3 py-1 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
                ruleType === 'sum'
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Sum Rule (OR)
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/40 font-mono">Presets:</span>
            <button
              onClick={() => setPreset('outfits')}
              className="px-2 py-1 rounded-md text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              Shirts & Pants
            </button>
            <button
              onClick={() => setPreset('dice')}
              className="px-2 py-1 rounded-md text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              Two Dice (6×6)
            </button>
            <button
              onClick={() => setPreset('cafeteria')}
              className="px-2 py-1 rounded-md text-[11px] font-mono bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 cursor-pointer"
            >
              Dishes (Sum)
            </button>
          </div>
        </div>

        {/* Sliders for Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">Stage 1 Choices (m):</span>
              <span className="font-bold text-amber-300">{stage1}</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              value={stage1}
              onChange={(e) => setStage1(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60">Stage 2 Choices (n):</span>
              <span className="font-bold text-cyan-300">{stage2}</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              value={stage2}
              onChange={(e) => setStage2(parseInt(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#060918] border border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <label className="flex items-center gap-1.5 cursor-pointer text-white/60">
                <input
                  type="checkbox"
                  checked={useThreeStages}
                  onChange={(e) => setUseThreeStages(e.target.checked)}
                  className="rounded accent-emerald-500 cursor-pointer"
                />
                <span>Stage 3 Choices (p):</span>
              </label>
              <span className={`font-bold ${useThreeStages ? 'text-emerald-300' : 'text-white/20'}`}>
                {useThreeStages ? stage3 : 'Off'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              value={stage3}
              disabled={!useThreeStages}
              onChange={(e) => setStage3(parseInt(e.target.value))}
              className={`w-full accent-emerald-500 ${useThreeStages ? 'cursor-pointer' : 'opacity-30 cursor-not-allowed'}`}
            />
          </div>
        </div>

        {/* Tree Visualizer Area */}
        <div className="p-4 rounded-xl bg-[#050816] border border-white/5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-white/50 border-b border-white/5 pb-2">
            <span>Decision Branching Representation</span>
            <span className="text-amber-400">
              {ruleType === 'product' ? 'Sequential Choices (Tree)' : 'Disjoint Sets (Parallel)'}
            </span>
          </div>

          {ruleType === 'product' ? (
            <div className="overflow-x-auto py-2">
              <div className="min-w-[480px] flex items-center gap-6 justify-center">
                {/* Root */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold font-mono text-white shadow">
                    Start
                  </div>
                </div>

                {/* Arrow */}
                <div className="text-white/30 font-mono text-xs">──▶</div>

                {/* Stage 1 Branches */}
                <div className="flex flex-col gap-2">
                  {Array.from({ length: stage1 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        S1-{i + 1}
                      </div>

                      {/* Line to stage 2 */}
                      <span className="text-white/20 text-xs">──▶</span>

                      {/* Stage 2 Leaves */}
                      <div className="flex flex-wrap gap-1.5 max-w-[280px]">
                        {Array.from({ length: stage2 }).map((_, j) => {
                          const pathId = `S1_${i + 1}-S2_${j + 1}`;
                          const isPathActive = selectedPath === pathId;
                          return (
                            <button
                              key={j}
                              onClick={() => setSelectedPath(isPathActive ? null : pathId)}
                              className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer transition-all ${
                                isPathActive
                                  ? 'bg-amber-400 text-black font-bold scale-105 shadow-md'
                                  : 'bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/20'
                              }`}
                            >
                              ({i + 1}, {j + 1})
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Sum Rule (Parallel mutually exclusive groups) */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 py-2">
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 space-y-1.5">
                <span className="text-xs font-bold text-amber-300 font-mono">Option Set A ({stage1} choices)</span>
                <div className="flex flex-wrap gap-1">
                  {Array.from({ length: stage1 }).map((_, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-200">
                      A{i + 1}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25 space-y-1.5">
                <span className="text-xs font-bold text-cyan-300 font-mono">Option Set B ({stage2} choices)</span>
                <div className="flex flex-wrap gap-1">
                  {Array.from({ length: stage2 }).map((_, j) => (
                    <span key={j} className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/20 text-cyan-200">
                      B{j + 1}
                    </span>
                  ))}
                </div>
              </div>

              {useThreeStages && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
                  <span className="text-xs font-bold text-emerald-300 font-mono">Option Set C ({stage3} choices)</span>
                  <div className="flex flex-wrap gap-1">
                    {Array.from({ length: stage3 }).map((_, k) => (
                      <span key={k} className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-200">
                        C{k + 1}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Calculation & Formula Box */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/5 to-transparent border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 font-bold block">
              Result Evaluation
            </span>
            <div className="text-sm font-mono text-white/90">
              {ruleType === 'product' ? (
                useThreeStages ? (
                  <span>
                    Formula: <InlineMath math={`m \\times n \\times p = ${stage1} \\times ${stage2} \\times ${stage3}`} />
                  </span>
                ) : (
                  <span>
                    Formula: <InlineMath math={`m \\times n = ${stage1} \\times ${stage2}`} />
                  </span>
                )
              ) : useThreeStages ? (
                <span>
                  Formula: <InlineMath math={`m + n + p = ${stage1} + ${stage2} + ${stage3}`} />
                </span>
              ) : (
                <span>
                  Formula: <InlineMath math={`m + n = ${stage1} + ${stage2}`} />
                </span>
              )}
            </div>
            {selectedPath && (
              <p className="text-xs text-amber-300 font-mono">
                Highlighted Outcome Path: <span className="font-bold underline">{selectedPath}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            <div className="text-right">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Total Outcomes</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-mono">
                {totalOutcomes}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
