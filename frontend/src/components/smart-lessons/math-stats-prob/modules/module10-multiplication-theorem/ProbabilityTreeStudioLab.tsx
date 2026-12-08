import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';
import { ProbabilityTreeCardList } from '../../ProbDiagramSVG';
import { buildSequentialUrnTree, nCr } from '../../probEngine';

export const ProbabilityTreeStudioLab: React.FC = () => {
  const [redCount, setRedCount] = useState(3);
  const [blueCount, setBlueCount] = useState(2);
  const [draws, setDraws] = useState<2 | 3>(2);
  const [withReplacement, setWithReplacement] = useState(false);
  const [targetEvent, setTargetEvent] = useState<'all_red' | 'all_blue' | 'mixed'>('all_red');

  const tree = useMemo(
    () => buildSequentialUrnTree(redCount, blueCount, draws, withReplacement),
    [redCount, blueCount, draws, withReplacement]
  );

  const highlightIds = useMemo(() => {
    if (!tree.valid) return [];
    if (targetEvent === 'all_red') return ['R'.repeat(draws)];
    if (targetEvent === 'all_blue') return ['B'.repeat(draws)];
    return tree.paths.filter((p) => p.id !== 'R'.repeat(draws) && p.id !== 'B'.repeat(draws)).map((p) => p.id);
  }, [tree, targetEvent, draws]);

  const selectedProb =
    targetEvent === 'all_red' ? tree.probAllRed : targetEvent === 'all_blue' ? tree.probAllBlue : tree.probMixed;

  const totalBalls = redCount + blueCount;
  const combMatch = !withReplacement && targetEvent === 'all_red' && redCount >= draws && totalBalls >= draws
    ? `${nCr(redCount, draws)} / ${nCr(totalBalls, draws)}`
    : null;

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Probability Tree and Sequential Selection Studio
          </h3>
          <p className="text-xs text-slate-400">
            Multiply conditional probabilities along paths, sum across mutually exclusive target branches, and toggle replacement.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setRedCount(3);
            setBlueCount(2);
            setDraws(2);
            setWithReplacement(false);
            setTargetEvent('all_red');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          {/* Urn Chips */}
          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-2">
            <div className="text-[10px] font-mono uppercase text-slate-400">Initial Collection ({totalBalls} Objects)</div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: redCount }).map((_, i) => (
                <span key={`r-${i}`} className="w-6 h-6 rounded-full bg-rose-500/80 border border-rose-300 text-[10px] font-bold flex items-center justify-center text-white">R</span>
              ))}
              {Array.from({ length: blueCount }).map((_, i) => (
                <span key={`b-${i}`} className="w-6 h-6 rounded-full bg-cyan-500/80 border border-cyan-300 text-[10px] font-bold flex items-center justify-center text-black">B</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Red Objects</span><span className="font-mono text-rose-300">{redCount}</span></div>
              <input type="range" min={0} max={6} step={1} value={redCount} onChange={(e) => setRedCount(Number(e.target.value))} className="w-full accent-rose-400" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1"><span>Blue Objects</span><span className="font-mono text-cyan-300">{blueCount}</span></div>
              <input type="range" min={0} max={6} step={1} value={blueCount} onChange={(e) => setBlueCount(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          </div>

          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => setWithReplacement(false)} className={`flex-1 py-2 rounded-xl font-bold border cursor-pointer ${!withReplacement ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              Without Replacement
            </button>
            <button type="button" onClick={() => setWithReplacement(true)} className={`flex-1 py-2 rounded-xl font-bold border cursor-pointer ${withReplacement ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
              With Replacement
            </button>
          </div>

          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => setDraws(2)} className={`flex-1 py-1.5 rounded-lg font-semibold border cursor-pointer ${draws === 2 ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 text-slate-300 border-white/10'}`}>2 Draws</button>
            <button type="button" onClick={() => setDraws(3)} className={`flex-1 py-1.5 rounded-lg font-semibold border cursor-pointer ${draws === 3 ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 text-slate-300 border-white/10'}`}>3 Draws</button>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {[
              { id: 'all_red', label: `All Red (${'R'.repeat(draws)})` },
              { id: 'mixed', label: 'Mixed Colours' },
              { id: 'all_blue', label: `All Blue (${'B'.repeat(draws)})` },
            ].map((t) => (
              <button key={t.id} type="button" onClick={() => setTargetEvent(t.id as 'all_red' | 'all_blue' | 'mixed')} className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${targetEvent === t.id ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {!tree.valid ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-4 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{tree.error}</span>
            </div>
          ) : (
            <>
              <ProbabilityTreeCardList paths={tree.paths} highlightIds={highlightIds} />
              <BlockMath
                math={
                  combMatch
                    ? String.raw`P(\text{Selected}) = ${selectedProb.toFixed(4)} = \frac{\binom{${redCount}}{${draws}}}{\binom{${totalBalls}}{${draws}}} = ${combMatch}`
                    : String.raw`P(\text{Selected Path(s)}) = \boxed{${selectedProb.toFixed(4)}}`
                }
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
