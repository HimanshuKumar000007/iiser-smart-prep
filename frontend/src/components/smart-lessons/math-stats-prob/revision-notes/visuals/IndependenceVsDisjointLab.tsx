import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { evaluateCombinedEvents, probAtLeastOneIndependent } from '../../probEngine';

type Mode = 'independent' | 'disjoint';

export const IndependenceVsDisjointLab: React.FC = () => {
  const [mode, setMode] = useState<Mode>('independent');
  const [pA, setPA] = useState<number>(0.4);
  const [pB, setPB] = useState<number>(0.5);
  const [trials, setTrials] = useState<number>(3);

  const effectivePAB = useMemo(() => {
    if (mode === 'disjoint') {
      // Only valid if pA + pB <= 1; otherwise cap pB for display notice
      return 0;
    }
    return Number((pA * pB).toFixed(4));
  }, [mode, pA, pB]);

  const disjointFeasible = pA + pB <= 1 + 1e-9;
  const comb = useMemo(() => {
    if (mode === 'disjoint' && !disjointFeasible) {
      return evaluateCombinedEvents(pA, pB, pA + pB - 1);
    }
    return evaluateCombinedEvents(pA, pB, effectivePAB);
  }, [mode, disjointFeasible, pA, pB, effectivePAB]);

  // Independent complement products check
  const pANotB = pA * (1 - pB);
  const pNotANotB = (1 - pA) * (1 - pB);

  // At least one success across n independent trials with prob pA
  const atLeastOne = useMemo(
    () => probAtLeastOneIndependent(Array.from({ length: trials }, () => pA)),
    [trials, pA]
  );

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 11 Lab: Statistical Independence vs Mutually Exclusive
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Why Disjoint Events (<InlineMath math="P(A \cap B)=0" />) Are Maximally Dependent
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode('independent')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'independent'
                ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Independent: P(AB)=P(A)P(B)
          </button>
          <button
            type="button"
            onClick={() => setMode('disjoint')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'disjoint'
                ? 'bg-rose-500/25 text-rose-200 border border-rose-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Disjoint: P(AB)=0
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Dual SVG showing conditional invariance vs disjoint separation */}
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox="0 0 500 200" role="img" aria-label="Comparison of independent overlap and mutually exclusive disjoint circles" className="w-full h-auto block font-mono">
            {/* Probability Rectangle S = 1x1 area view */}
            <rect x={16} y={24} width={220} height={150} rx={10} fill="#060A17" stroke="rgba(148,163,184,0.35)" strokeWidth={1.3} />
            <text x={24} y={16} fill="#94a3b8" fontSize={9.5} fontWeight="bold">
              {mode === 'independent' ? 'Independent Product Grid (A ∩ B = P(A)P(B))' : 'Mutually Exclusive Circles (A ∩ B = ∅)'}
            </text>

            {mode === 'independent' ? (
              <g>
                {/* Width = pA, Height = pB inside 220x150 */}
                <rect x={16} y={24} width={pA * 220} height={150} fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth={1.5} />
                <rect x={16} y={24} width={220} height={pB * 150} fill="rgba(245,158,11,0.18)" stroke="#f59e0b" strokeWidth={1.5} />
                <rect x={16} y={24} width={pA * 220} height={pB * 150} fill="rgba(52,211,153,0.42)" stroke="#34d399" strokeWidth={1.8} />
                <text x={24} y={40} fill="#ecfdf5" fontSize={10} fontWeight="bold">
                  A∩B = {(pA * pB).toFixed(2)}
                </text>
              </g>
            ) : (
              <g>
                <circle cx={78} cy={100} r={44} fill="rgba(56,189,248,0.25)" stroke="#38bdf8" strokeWidth={1.8} />
                <circle cx={174} cy={100} r={44} fill="rgba(245,158,11,0.25)" stroke="#f59e0b" strokeWidth={1.8} />
                <text x={78} y={103} textAnchor="middle" fill="#bae6fd" fontSize={10} fontWeight="bold">
                  A ({pA.toFixed(2)})
                </text>
                <text x={174} y={103} textAnchor="middle" fill="#fef3c7" fontSize={10} fontWeight="bold">
                  B ({pB.toFixed(2)})
                </text>
              </g>
            )}

            {/* Right Bar Chart comparing P(A) vs P(A|B) */}
            <text x={265} y={16} fill="#e2e8f0" fontSize={9.5} fontWeight="bold">
              Conditional Dependence Diagnostic
            </text>
            <text x={265} y={54} fill="#38bdf8" fontSize={10}>P(A) = {pA.toFixed(2)}</text>
            <rect x={265} y={62} width={pA * 210} height={20} rx={5} fill="#38bdf8" fillOpacity={0.7} />

            <text x={265} y={110} fill={mode === 'independent' ? '#34d399' : '#fb7185'} fontSize={10} fontWeight="bold">
              P(A | B) = {mode === 'independent' ? pA.toFixed(2) : '0.00'}
            </text>
            <rect
              x={265}
              y={118}
              width={(mode === 'independent' ? pA : 0) * 210}
              height={20}
              rx={5}
              fill={mode === 'independent' ? '#34d399' : '#fb7185'}
              fillOpacity={0.75}
            />

            <text x={265} y={165} fill={mode === 'independent' ? '#6ee7b7' : '#fda4af'} fontSize={9.5} fontWeight="bold">
              {mode === 'independent'
                ? '✓ Knowing B leaves P(A) UNCHANGED!'
                : '✗ Knowing B FORCES A to fail (P(A|B)=0 ≠ P(A))!'}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-14 text-cyan-300">P(A)</span>
              <input type="range" min={0.1} max={0.9} step={0.05} value={pA} onChange={(e) => setPA(Number(e.target.value))} className="flex-1 accent-cyan-400" />
              <span className="w-9 text-right font-bold">{pA.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-14 text-amber-300">P(B)</span>
              <input type="range" min={0.1} max={0.9} step={0.05} value={pB} onChange={(e) => setPB(Number(e.target.value))} className="flex-1 accent-amber-400" />
              <span className="w-9 text-right font-bold">{pB.toFixed(2)}</span>
            </div>
          </div>

          {mode === 'disjoint' && !disjointFeasible && (
            <div className="p-2 rounded-xl bg-rose-950/35 border border-rose-500/40 text-[11px] font-mono text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Disjoint requires P(A)+P(B) ≤ 1; currently {(pA + pB).toFixed(2)} &gt; 1!</span>
            </div>
          )}

          {mode === 'independent' && (
            <div className="p-2.5 rounded-xl bg-emerald-950/25 border border-emerald-500/30 text-[11px] font-mono space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Complements inherit independence:</span>
              </div>
              <div className="text-slate-300">
                P(A ∩ Bᶜ) = {pANotB.toFixed(3)}, P(Aᶜ ∩ Bᶜ) = {pNotANotB.toFixed(3)}
              </div>
              <div className="text-cyan-200">
                P(A ∪ B) = 1 − P(Aᶜ)P(Bᶜ) = {comb.pUnion.toFixed(3)}
              </div>
            </div>
          )}

          {/* At Least One Independent Trials Calculator */}
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[11px] font-mono space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-amber-300 font-bold">n Independent Trials (p = {pA.toFixed(2)}):</span>
              <input type="range" min={1} max={6} step={1} value={trials} onChange={(e) => setTrials(Number(e.target.value))} className="w-20 accent-amber-400" />
              <span className="text-white font-bold">n={trials}</span>
            </div>
            <div className="text-center text-cyan-200">
              <InlineMath math={`P(\\ge 1 \\text{ success}) = 1 - (1 - ${pA.toFixed(2)})^{${trials}} = ${atLeastOne.value.toFixed(4)}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
