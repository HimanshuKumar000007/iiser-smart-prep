import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { buildSequentialUrnTree, nCr } from '../../probEngine';

export const SequentialTreeReplacementLab: React.FC = () => {
  const [redCount, setRedCount] = useState<number>(4);
  const [blueCount, setBlueCount] = useState<number>(6);
  const [draws, setDraws] = useState<2 | 3>(2);
  const [withReplacement, setWithReplacement] = useState<boolean>(false);

  const tree = useMemo(
    () => buildSequentialUrnTree(redCount, blueCount, draws, withReplacement),
    [redCount, blueCount, draws, withReplacement]
  );

  const total = redCount + blueCount;
  const combAllRed = !withReplacement && redCount >= draws ? nCr(redCount, draws) / nCr(total, draws) : null;

  // Compute P(2nd draw is Red) to prove Polya invariance even without replacement!
  const probSecondRed = useMemo(() => {
    return tree.paths
      .filter((p) => p.labels[1] === 'R')
      .reduce((s, p) => s + p.jointProb, 0);
  }, [tree]);

  // SVG Tree layout for 2-draw or 3-draw binary tree
  const W = 540;
  const H = 235;
  const rootX = 48;
  const rootY = H / 2;

  const pR1 = redCount / total;
  const pB1 = blueCount / total;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3 h-3" />
            Module 10 Lab: Multiplication Rule &amp; Sequential Urn Tree
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            With vs Without Replacement Branching (<InlineMath math="P(A \cap B) = P(A)\,P(B \mid A)" />)
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setWithReplacement(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              !withReplacement
                ? 'bg-amber-500/25 text-amber-200 border border-amber-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Without Replacement
          </button>
          <button
            type="button"
            onClick={() => setWithReplacement(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              withReplacement
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            With Replacement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* SVG Branching Probability Tree */}
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sequential urn probability tree" className="w-full h-auto block font-mono">
            {/* Root Node */}
            <circle cx={rootX} cy={rootY} r={14} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.6} />
            <text x={rootX} y={rootY + 3.5} textAnchor="middle" fill="#e2e8f0" fontSize={9} fontWeight="bold">
              {redCount}R,{blueCount}B
            </text>

            {/* Level 1 Branches: R and B */}
            {[
              { lbl: 'R', y: 66, p: pR1, color: '#fb7185' },
              { lbl: 'B', y: H - 66, p: pB1, color: '#38bdf8' },
            ].map((b1) => {
              const x1 = 190;
              return (
                <g key={b1.lbl}>
                  <line x1={rootX + 14} y1={rootY} x2={x1 - 12} y2={b1.y} stroke={b1.color} strokeWidth={2} strokeOpacity={0.75} />
                  <text x={(rootX + x1) / 2 - 6} y={(rootY + b1.y) / 2 - 7} textAnchor="middle" fill={b1.color} fontSize={9.5} fontWeight="bold">
                    {b1.p.toFixed(3)}
                  </text>
                  <circle cx={x1} cy={b1.y} r={12} fill="#070B18" stroke={b1.color} strokeWidth={1.8} />
                  <text x={x1} y={b1.y + 3.5} textAnchor="middle" fill={b1.color} fontSize={10} fontWeight="bold">
                    {b1.lbl}
                  </text>
                </g>
              );
            })}

            {/* Terminal Paths Level 2 or 3 rendered cleanly on right */}
            {tree.valid &&
              tree.paths.map((path, idx) => {
                const count = tree.paths.length;
                const ty = 26 + (idx * (H - 52)) / Math.max(1, count - 1);
                const parentY = path.labels[0] === 'R' ? 66 : H - 66;
                const tx = 345;
                const allR = path.labels.every((l) => l === 'R');
                const allB = path.labels.every((l) => l === 'B');
                const strokeCol = allR ? '#fb7185' : allB ? '#38bdf8' : '#34d399';
                return (
                  <g key={path.id}>
                    <line x1={202} y1={parentY} x2={tx - 10} y2={ty} stroke={strokeCol} strokeWidth={1.6} strokeOpacity={0.7} />
                    <text x={274} y={(parentY + ty) / 2 - 4} textAnchor="middle" fill="#cbd5e1" fontSize={8.5}>
                      {path.branchProbs.slice(1).map((v) => v.toFixed(2)).join('×')}
                    </text>
                    <rect x={tx - 10} y={ty - 10} width={190} height={20} rx={5} fill="rgba(255,255,255,0.04)" stroke={strokeCol} strokeOpacity={0.45} />
                    <text x={tx} y={ty + 3.5} fill="#ffffff" fontSize={9.5} fontWeight="bold">
                      {path.labels.join('→')} : {path.jointProb.toFixed(4)}
                    </text>
                  </g>
                );
              })}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-16 text-rose-300">Red (R)</span>
              <input type="range" min={1} max={8} step={1} value={redCount} onChange={(e) => setRedCount(Number(e.target.value))} className="flex-1 accent-rose-400" />
              <span className="w-6 text-right font-bold">{redCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-sky-300">Blue (B)</span>
              <input type="range" min={1} max={8} step={1} value={blueCount} onChange={(e) => setBlueCount(Number(e.target.value))} className="flex-1 accent-sky-400" />
              <span className="w-6 text-right font-bold">{blueCount}</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-300">Number of Draws:</span>
              <div className="flex gap-1.5">
                {([2, 3] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDraws(d)}
                    className={`px-2.5 py-0.5 rounded font-bold cursor-pointer ${
                      draws === d ? 'bg-amber-500 text-black' : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {d} Draws
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-xs">
            <div className="p-2 rounded-xl bg-rose-950/30 border border-rose-500/30">
              <div className="text-[10px] text-rose-300">All Red</div>
              <div className="font-bold text-white">{tree.probAllRed.toFixed(4)}</div>
            </div>
            <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
              <div className="text-[10px] text-emerald-300">Mixed</div>
              <div className="font-bold text-white">{tree.probMixed.toFixed(4)}</div>
            </div>
            <div className="p-2 rounded-xl bg-sky-950/30 border border-sky-500/30">
              <div className="text-[10px] text-sky-300">All Blue</div>
              <div className="font-bold text-white">{tree.probAllBlue.toFixed(4)}</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-[11px] font-mono space-y-1 text-center">
            <div className="text-amber-300">
              P(2nd Red) = {probSecondRed.toFixed(4)} = P(1st Red) = {pR1.toFixed(4)}!
            </div>
            {combAllRed !== null && (
              <div className="text-cyan-200">
                <InlineMath math={`\\frac{\\binom{${redCount}}{${draws}}}{\\binom{${total}}{${draws}}} = ${combAllRed.toFixed(4)}`} /> (exact match!)
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
