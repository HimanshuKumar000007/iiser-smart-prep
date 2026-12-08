import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders } from 'lucide-react';
import {
  fmtNum,
  sumCubesBigInt,
  sumNaturalBigInt,
  sumOdd,
  sumSquaresBigInt,
} from '../../seqEngine';
import { InlineMath } from '../../MathView';

type ProofMode = 'natural' | 'squares' | 'cubes' | 'odd';

export const SpecialSeriesProofLab: React.FC = () => {
  const [mode, setMode] = useState<ProofMode>('natural');
  const [n, setN] = useState(5);
  const [duplicateFlip, setDuplicateFlip] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setN((prev) => {
        if (prev >= 8) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const nBig = BigInt(n);
  const s1 = sumNaturalBigInt(nBig);
  const s2 = sumSquaresBigInt(nBig);
  const s3 = sumCubesBigInt(nBig);
  const sOdd = BigInt(sumOdd(n) ?? 0);

  // Direct summation check for verification
  let directCheck = 0n;
  for (let k = 1; k <= n; k++) {
    const kb = BigInt(k);
    if (mode === 'natural') directCheck += kb;
    else if (mode === 'squares') directCheck += kb * kb;
    else if (mode === 'cubes') directCheck += kb * kb * kb;
    else directCheck += 2n * kb - 1n;
  }

  const closedResult =
    mode === 'natural' ? s1 : mode === 'squares' ? s2 : mode === 'cubes' ? s3 : sOdd;

  // Nested Squares geometric dimensions for Mode C (cube proof)
  const T_n = Number(s1);
  const capN = Math.min(n, 7);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 08 · Special Series and Geometric Proof Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Switch across visual staircase, cubic telescoping, nested triangular-square, and odd-border proofs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setIsPlaying(false); setMode('natural'); setN(5); setDuplicateFlip(true); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'natural', label: 'Mode A · ∑k Staircase' },
          { id: 'squares', label: 'Mode B · ∑k² Telescoping' },
          { id: 'cubes', label: 'Mode C · ∑k³ Nested Squares' },
          { id: 'odd', label: 'Mode D · ∑(2k-1) = n²' },
        ] as { id: ProofMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          {mode === 'natural' && (
            <div className="rounded-2xl border border-white/10 bg-[#060A16] p-5 space-y-3">
              {n <= 12 ? (
                <svg viewBox="0 0 360 240" className="w-full h-auto max-h-64" aria-label="Triangular staircase duplicated into n by n+1 rectangle">
                  {(() => {
                    const cols = n + 1;
                    const rows = n;
                    const cell = Math.min(26, Math.floor(200 / Math.max(cols, rows)));
                    const ox = (360 - cols * cell) / 2;
                    const oy = (240 - rows * cell) / 2;
                    const cells: React.ReactNode[] = [];
                    for (let rIdx = 0; rIdx < rows; rIdx++) {
                      const k = rIdx + 1; // cyan staircase has k squares on row rIdx
                      for (let cIdx = 0; cIdx < cols; cIdx++) {
                        const isOriginal = cIdx < k;
                        if (!isOriginal && !duplicateFlip) continue;
                        cells.push(
                          <rect
                            key={`${rIdx}-${cIdx}`}
                            x={ox + cIdx * cell + 1}
                            y={oy + rIdx * cell + 1}
                            width={cell - 2}
                            height={cell - 2}
                            rx={3}
                            fill={isOriginal ? 'rgba(34,211,238,0.75)' : 'rgba(245,158,11,0.45)'}
                            stroke={isOriginal ? '#67e8f9' : '#fbbf24'}
                            strokeWidth={1}
                          />
                        );
                      }
                    }
                    return cells;
                  })()}
                </svg>
              ) : (
                <div className="py-8 text-center text-xs text-slate-300">
                  Symbolic rectangle view for large n = {n}: {n} rows × {n + 1} columns = {(nBig * (nBig + 1n)).toString()} total units ÷ 2 = {s1.toString()}.
                </div>
              )}
              <div className="text-xs text-slate-400 text-center">
                {duplicateFlip
                  ? `Cyan staircase (S₁ = ${s1.toString()}) + flipped Amber copy = exact ${n} × ${n + 1} rectangle.`
                  : `Each row k contains k unit squares (total = ${s1.toString()}).`}
              </div>
            </div>
          )}

          {mode === 'squares' && (
            <div className="rounded-2xl border border-white/10 bg-[#060A16] p-4 space-y-2 text-xs font-mono overflow-x-auto">
              <div className="text-cyan-300 font-sans font-semibold uppercase text-[11px] mb-2">
                Cubic Telescoping Identity: (k+1)³ - k³ = 3k² + 3k + 1
              </div>
              {Array.from({ length: Math.min(n, 6) }).map((_, i) => {
                const k = i + 1;
                return (
                  <div key={k} className="flex items-center justify-between gap-3 py-1 border-b border-white/5">
                    <span>
                      <span className={k < n ? 'text-slate-500 line-through' : 'text-emerald-300 font-bold'}>{k + 1}³</span>
                      {' - '}
                      <span className={k > 1 ? 'text-slate-500 line-through' : 'text-amber-300 font-bold'}>{k}³</span>
                    </span>
                    <span className="text-slate-300">= 3({k}²) + 3({k}) + 1 = {(k + 1) ** 3 - k ** 3}</span>
                  </div>
                );
              })}
              {n > 6 && <div className="text-slate-400 text-center">... continuing through k = {n} ...</div>}
              <div className="pt-2 text-emerald-200 font-sans">
                Remaining LHS: ({n + 1}³ - 1³) = 3·∑k² + 3·∑k + {n} ⇒ ∑k² = {s2.toString()}
              </div>
            </div>
          )}

          {mode === 'cubes' && (
            <div className="rounded-2xl border border-white/10 bg-[#060A16] p-5 space-y-3">
              {n <= 7 ? (
                <svg viewBox="0 0 260 240" className="w-full h-auto max-h-64" aria-label="Nested squares with triangular side lengths proving cube sum">
                  {(() => {
                    const maxSide = Math.max(1, T_n);
                    const pxScale = 200 / maxSide;
                    const palette = ['#06b6d4', '#38bdf8', '#34d399', '#a855f7', '#f59e0b', '#ec4899', '#f43f5e'];
                    const rects: React.ReactNode[] = [];
                    for (let k = capN; k >= 1; k--) {
                      const Tk = (k * (k + 1)) / 2;
                      const sidePx = Tk * pxScale;
                      rects.push(
                        <rect
                          key={k}
                          x={30}
                          y={20}
                          width={sidePx}
                          height={sidePx}
                          fill={palette[(k - 1) % palette.length]}
                          fillOpacity={0.32}
                          stroke={palette[(k - 1) % palette.length]}
                          strokeWidth={1.6}
                        />
                      );
                    }
                    return rects;
                  })()}
                </svg>
              ) : (
                <div className="py-8 text-center text-xs text-slate-300">
                  Outer square side length T_{n} = {s1.toString()} ⇒ Total Area T_{n}² = {s3.toString()} = ∑k³.
                </div>
              )}
              <div className="text-xs text-slate-400 text-center">
                Each L-band from T_&#123;k-1&#125;² to T_k² adds area T_k² - T_&#123;k-1&#125;² = k³; total outer square has side T_{n} = {s1.toString()}.
              </div>
            </div>
          )}

          {mode === 'odd' && (
            <div className="rounded-2xl border border-white/10 bg-[#060A16] p-5 space-y-3">
              {n <= 10 ? (
                <svg viewBox="0 0 260 240" className="w-full h-auto max-h-64" aria-label="Odd number L-borders filling n by n square">
                  {(() => {
                    const cell = Math.floor(200 / n);
                    const ox = (260 - n * cell) / 2;
                    const oy = (240 - n * cell) / 2;
                    const palette = ['#06b6d4', '#38bdf8', '#34d399', '#a855f7', '#f59e0b', '#ec4899'];
                    const cells: React.ReactNode[] = [];
                    for (let rIdx = 0; rIdx < n; rIdx++) {
                      for (let cIdx = 0; cIdx < n; cIdx++) {
                        const layer = Math.max(rIdx, cIdx);
                        cells.push(
                          <rect
                            key={`${rIdx}-${cIdx}`}
                            x={ox + cIdx * cell + 1}
                            y={oy + rIdx * cell + 1}
                            width={cell - 2}
                            height={cell - 2}
                            rx={2}
                            fill={palette[layer % palette.length]}
                            fillOpacity={0.65}
                          />
                        );
                      }
                    }
                    return cells;
                  })()}
                </svg>
              ) : (
                <div className="py-8 text-center text-xs text-slate-300">
                  {n} successive odd borders sum to an exact {n} × {n} square = {sOdd.toString()}.
                </div>
              )}
              <div className="text-xs text-slate-400 text-center">
                Successive odd layers (1, 3, 5, …, {2 * n - 1}) build an exact {n} × {n} square of {sOdd.toString()} cells.
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Number of terms n = {n}
              <input type="range" min={1} max={15} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            {mode === 'natural' && (
              <label className="inline-flex items-center gap-1.5 cursor-pointer text-amber-300">
                <input type="checkbox" checked={duplicateFlip} onChange={(e) => setDuplicateFlip(e.target.checked)} className="accent-amber-400" />
                Duplicate &amp; Flip Staircase into n(n+1) Rectangle
              </label>
            )}
            <div>
              <button
                type="button"
                onClick={() => { if (n >= 8) setN(1); setIsPlaying((v) => !v); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/30"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Animate Growth'}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-emerald-300">
              Exact Formula vs Direct Sum Check
            </div>
            <div className="text-xl font-mono font-bold text-white">
              Sum = {closedResult.toString()}
            </div>
            <div className="text-slate-300">
              {mode === 'natural' && (
                <InlineMath math={String.raw`\sum_{k=1}^{${n}} k = \frac{${n}(${n + 1})}{2} = ${s1.toString()}`} />
              )}
              {mode === 'squares' && (
                <InlineMath math={String.raw`\sum_{k=1}^{${n}} k^2 = \frac{${n}(${n + 1})(${2 * n + 1})}{6} = ${s2.toString()}`} />
              )}
              {mode === 'cubes' && (
                <InlineMath math={String.raw`\sum_{k=1}^{${n}} k^3 = \left[\frac{${n}(${n + 1})}{2}\right]^2 = ${s3.toString()}`} />
              )}
              {mode === 'odd' && (
                <InlineMath math={String.raw`\sum_{k=1}^{${n}} (2k-1) = ${n}^2 = ${sOdd.toString()}`} />
              )}
            </div>
            <div className="text-emerald-200 font-mono">
              Direct Term Sum = {directCheck.toString()} (Exact match: {String(directCheck === closedResult)})
            </div>
            {mode === 'cubes' && (
              <div className="text-slate-400">
                Observe: ({s1.toString()})² = {fmtNum(Number(s1 * s1), 0)} = {s3.toString()}!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
