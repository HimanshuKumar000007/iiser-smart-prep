import React, { useMemo, useState } from 'react';
import { Sliders, RotateCcw, ArrowLeftRight, AlertTriangle } from 'lucide-react';
import { BlockMath } from '../../MathView';

const DIE_OUTCOMES = [1, 2, 3, 4, 5, 6];

export const ConditionalProbExplorerLab: React.FC = () => {
  const [setA, setSetA] = useState<number[]>([4, 5, 6]);
  const [setB, setSetB] = useState<number[]>([2, 4, 6]);
  const [direction, setDirection] = useState<'A_given_B' | 'B_given_A'>('A_given_B');

  const toggle = (which: 'A' | 'B', val: number) => {
    const fn = (prev: number[]) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val].sort());
    if (which === 'A') setSetA(fn);
    else setSetB(fn);
  };

  const info = useMemo(() => {
    const inter = DIE_OUTCOMES.filter((x) => setA.includes(x) && setB.includes(x));
    const pA = setA.length / 6;
    const pB = setB.length / 6;
    const pAB = inter.length / 6;
    const condDenom = direction === 'A_given_B' ? setB : setA;
    const condTarget = direction === 'A_given_B' ? setA : setB;
    const pCond = condDenom.length > 0 ? inter.length / condDenom.length : null;
    const pOtherCond = condTarget.length > 0 ? inter.length / condTarget.length : null;
    return { inter, pA, pB, pAB, condDenom, pCond, pOtherCond };
  }, [setA, setB, direction]);

  return (
    <div className="my-7 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-5 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Conditional Probability and Restricted Sample Space Explorer
          </h3>
          <p className="text-xs text-slate-400">
            Watch conditioning event B shrink the sample space from S = &#123;1..6&#125; down to B and compare P(A|B) vs. P(B|A).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSetA([4, 5, 6]);
            setSetB([2, 4, 6]);
            setDirection('A_given_B');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3.5">
          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3 space-y-2 text-xs">
            <div className="font-bold text-cyan-300">Event A (Default: &#123;4, 5, 6&#125; ≥ 4):</div>
            <div className="flex flex-wrap gap-1.5">
              {DIE_OUTCOMES.map((d) => (
                <button key={`ca-${d}`} type="button" onClick={() => toggle('A', d)} className={`w-8 h-8 rounded-lg font-mono font-bold border cursor-pointer ${setA.includes(d) ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                  {d}
                </button>
              ))}
            </div>
            <div className="font-bold text-amber-300 pt-1">Event B (Default: Even &#123;2, 4, 6&#125;):</div>
            <div className="flex flex-wrap gap-1.5">
              {DIE_OUTCOMES.map((d) => (
                <button key={`cb-${d}`} type="button" onClick={() => toggle('B', d)} className={`w-8 h-8 rounded-lg font-mono font-bold border cursor-pointer ${setB.includes(d) ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDirection((d) => (d === 'A_given_B' ? 'B_given_A' : 'A_given_B'))}
            className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-bold text-cyan-200 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Switch Conditioning: {direction === 'A_given_B' ? 'Compute P(A | B) → P(B | A)' : 'Compute P(B | A) → P(A | B)'}
          </button>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#070B18] border border-white/10 p-3">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Before Conditioning</div>
              <div className="text-lg font-extrabold text-cyan-300 font-mono">
                {((direction === 'A_given_B' ? info.pA : info.pB) * 100).toFixed(1)}%
              </div>
            </div>
            <div className="rounded-xl bg-[#070B18] border border-amber-500/25 p-3">
              <div className="text-[10px] font-mono text-amber-300 uppercase">After Conditioning</div>
              <div className="text-lg font-extrabold text-white font-mono">
                {info.pCond !== null ? `${(info.pCond * 100).toFixed(1)}%` : 'Undefined'}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-xl bg-[#070B18] border border-white/10 p-3.5 space-y-2">
            <div className="text-[10.5px] font-mono uppercase text-slate-400">Original Sample Space S = &#123;1, 2, 3, 4, 5, 6&#125;</div>
            <div className="flex flex-wrap gap-2">
              {DIE_OUTCOMES.map((d) => {
                const inCond = info.condDenom.includes(d);
                const inBoth = info.inter.includes(d);
                return (
                  <div
                    key={d}
                    className={`w-10 h-10 rounded-xl font-mono font-bold flex items-center justify-center border text-sm ${
                      inBoth
                        ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                        : inCond
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-white/5 border-white/10 text-slate-500 opacity-40'
                    }`}
                  >
                    {d}
                  </div>
                );
              })}
            </div>
            <div className="text-[10.5px] font-mono uppercase text-amber-300 pt-2">
              Restricted Sample Space After Conditioning ({info.condDenom.length} outcomes): &#123;{info.condDenom.join(', ') || '∅'}&#125;
            </div>
          </div>

          {info.pCond === null ? (
            <div className="flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Conditional probability is undefined under the elementary ratio definition when the conditioning event has probability 0.</span>
            </div>
          ) : (
            <BlockMath
              math={
                direction === 'A_given_B'
                  ? String.raw`P(A \mid B) = \frac{n(A \cap B)}{n(B)} = \frac{${info.inter.length}}{${setB.length}} \approx ${info.pCond.toFixed(4)} \quad \text{vs.} \quad P(B \mid A) = ${info.pOtherCond !== null ? info.pOtherCond.toFixed(4) : '\\text{undef}'}`
                  : String.raw`P(B \mid A) = \frac{n(A \cap B)}{n(A)} = \frac{${info.inter.length}}{${setA.length}} \approx ${info.pCond.toFixed(4)} \quad \text{vs.} \quad P(A \mid B) = ${info.pOtherCond !== null ? info.pOtherCond.toFixed(4) : '\\text{undef}'}`
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};
