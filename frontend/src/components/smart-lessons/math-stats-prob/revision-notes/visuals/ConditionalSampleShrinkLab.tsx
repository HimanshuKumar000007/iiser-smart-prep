import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { evaluateCombinedEvents } from '../../probEngine';

export const ConditionalSampleShrinkLab: React.FC = () => {
  const [pA, setPA] = useState<number>(0.45);
  const [pB, setPB] = useState<number>(0.50);
  const [rawPAB, setRawPAB] = useState<number>(0.20);

  const minAB = Math.max(0, Number((pA + pB - 1).toFixed(2)));
  const maxAB = Number(Math.min(pA, pB).toFixed(2));
  const pAB = Math.max(minAB, Math.min(maxAB, rawPAB));

  const res = useMemo(() => evaluateCombinedEvents(pA, pB, pAB), [pA, pB, pAB]);

  const condRatio = res.pAGivenB ?? 0;
  const reverseRatio = res.pBGivenA ?? 0;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 09 Lab: Sample Space Shrinkage &amp; Conditioning Asymmetry
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Given B Occurs, Universe <InlineMath math="S" /> Shrinks Onto <InlineMath math="B" /> (<InlineMath math="P(A \mid B) \neq P(B \mid A)" />)
          </h4>
        </div>

        <button
          type="button"
          onClick={() => {
            setPA(0.45);
            setPB(0.50);
            setRawPAB(0.20);
          }}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-slate-300 cursor-pointer self-start sm:self-auto"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Dual-Stage SVG: Original S -> Restricted Universe B */}
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox="0 0 500 205" role="img" aria-label="Sample space shrinking from S to event B" className="w-full h-auto block font-mono">
            {/* Left Panel: Original S */}
            <rect x={12} y={24} width={205} height={158} rx={12} fill="#060A17" stroke="rgba(148,163,184,0.35)" strokeWidth={1.3} />
            <text x={22} y={16} fill="#94a3b8" fontSize={10} fontWeight="bold">
              1. Full Sample Space S (1.00)
            </text>
            <circle cx={90} cy={104} r={46} fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth={1.8} />
            <circle cx={142} cy={104} r={46} fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth={1.8} />
            <text x={72} y={54} fill="#38bdf8" fontSize={10.5} fontWeight="bold">A ({pA.toFixed(2)})</text>
            <text x={138} y={54} fill="#f59e0b" fontSize={10.5} fontWeight="bold">B ({pB.toFixed(2)})</text>
            <text x={116} y={108} textAnchor="middle" fill="#6ee7b7" fontSize={10} fontWeight="bold">
              {pAB.toFixed(2)}
            </text>

            {/* Arrow */}
            <path d="M 225 103 L 265 103" stroke="#34d399" strokeWidth={2.5} markerEnd="url(#arrowHead)" />
            <defs>
              <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#34d399" />
              </marker>
            </defs>
            <text x={245} y={92} textAnchor="middle" fill="#6ee7b7" fontSize={8.5} fontWeight="bold">
              Given B
            </text>

            {/* Right Panel: Restricted Universe B */}
            <text x={278} y={16} fill="#fbbf24" fontSize={10} fontWeight="bold">
              2. New Universe = B (100%)
            </text>
            <rect x={278} y={38} width={206} height={124} rx={12} fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth={2} />
            {/* Proportional slice inside B that belongs to A */}
            <rect
              x={278}
              y={38}
              width={Math.max(4, condRatio * 206)}
              height={124}
              rx={10}
              fill="rgba(52,211,153,0.4)"
              stroke="#34d399"
              strokeWidth={1.8}
            />
            <text x={381} y={182} textAnchor="middle" fill="#cbd5e1" fontSize={9.5}>
              Aᶜ ∩ B discarded from outside; P(A|B) = {(condRatio * 100).toFixed(1)}%
            </text>
            <text x={288} y={104} fill="#ecfdf5" fontSize={11} fontWeight="bold">
              {(condRatio * 100).toFixed(1)}%
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-16 text-cyan-300">P(A)</span>
              <input type="range" min={0.1} max={0.9} step={0.05} value={pA} onChange={(e) => setPA(Number(e.target.value))} className="flex-1 accent-cyan-400" />
              <span className="w-10 text-right font-bold">{pA.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-amber-300">P(B)</span>
              <input type="range" min={0.1} max={0.9} step={0.05} value={pB} onChange={(e) => setPB(Number(e.target.value))} className="flex-1 accent-amber-400" />
              <span className="w-10 text-right font-bold">{pB.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-emerald-300">P(A∩B)</span>
              <input type="range" min={minAB} max={maxAB} step={0.01} value={pAB} onChange={(e) => setRawPAB(Number(e.target.value))} className="flex-1 accent-emerald-400" />
              <span className="w-10 text-right font-bold">{pAB.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono text-center">
            <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/35">
              <div className="text-[10px] text-emerald-300">P(A | B)</div>
              <div className="text-sm font-bold text-white">{condRatio.toFixed(3)}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/35">
              <div className="text-[10px] text-purple-300">P(B | A)</div>
              <div className="text-sm font-bold text-white">{reverseRatio.toFixed(3)}</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-center text-xs text-cyan-200">
            <InlineMath math={`P(A \\mid B) = \\frac{${pAB.toFixed(2)}}{${pB.toFixed(2)}} = ${condRatio.toFixed(3)}, \\quad P(A^c \\mid B) = ${(res.pNotAGivenB ?? 0).toFixed(3)}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
