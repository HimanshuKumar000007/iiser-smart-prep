import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { evaluateSafeDefiniteIntegral } from '../../integEngine';

type SymmetryTab = 'king' | 'even-odd' | 'queen-periodic';

export const KingsPropertySymmetryLab: React.FC = () => {
  const [tab, setTab] = useState<SymmetryTab>('king');
  const [powK, setPowK] = useState<number>(0.5);
  const [evenOddKind, setEvenOddKind] = useState<'even' | 'odd' | 'pole'>('odd');
  const [symA, setSymA] = useState<number>(2);
  const [nPeriods, setNPeriods] = useState<number>(3);

  // King's property data on [0, pi/2]
  const kingFn = (x: number) => {
    const s = Math.pow(Math.max(0, Math.sin(x)), powK);
    const c = Math.pow(Math.max(0, Math.cos(x)), powK);
    return s + c === 0 ? 0.5 : s / (s + c);
  };
  const kingReflected = (x: number) => kingFn(Math.PI / 2 - x);

  // Even/Odd/Pole data
  const eoSpec = useMemo(() => {
    if (evenOddKind === 'even') {
      return {
        label: 'x² cos(x/2) (Even)',
        fn: (x: number) => x * x * Math.cos(x / 2),
        poles: [] as number[],
        ruleLatex: String.raw`f(-x)=f(x) \implies \int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx`,
      };
    }
    if (evenOddKind === 'odd') {
      return {
        label: 'x³ cos x (Odd)',
        fn: (x: number) => x * x * x * Math.cos(x),
        poles: [] as number[],
        ruleLatex: String.raw`f(-x)=-f(x) \implies \int_{-a}^a f(x)\,dx = 0`,
      };
    }
    return {
      label: '1/x (Singular Odd Trap!)',
      fn: (x: number) => (Math.abs(x) < 0.04 ? null : 1 / x),
      poles: [0],
      ruleLatex: String.raw`\int_{-a}^a \frac{1}{x}\,dx \text{ DIVERGES (pole at } x=0\text{ — odd symmetry FAILS!)}`,
    };
  }, [evenOddKind]);

  const eoEval = useMemo(
    () => evaluateSafeDefiniteIntegral(eoSpec.fn, -symA, symA, eoSpec.poles, 200),
    [eoSpec, symA]
  );

  // SVG plot helper
  const W = 440;
  const H = 195;
  const pad = { l: 38, r: 16, t: 16, b: 26 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;

  const drawCurve = (
    fn: (x: number) => number | null,
    xMin: number,
    xMax: number,
    yMin: number,
    yMax: number
  ) => {
    const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const sy = (y: number) => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 100; i++) {
      const x = xMin + (i / 100) * (xMax - xMin);
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || y < yMin - 0.5 || y > yMax + 0.5) {
        up = true;
        continue;
      }
      pts.push(`${up ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      up = false;
    }
    return pts.join(' ');
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 12 Lab · Definite Integral Symmetries
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            King&apos;s Reflection (a+b−x), Even/Odd Cancellation &amp; Queen&apos;s / Periodic Splitting
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {([
            { id: 'king', label: "King's Property" },
            { id: 'even-odd', label: 'Even / Odd & Pole Trap' },
            { id: 'queen-periodic', label: "Queen's & Periodic" },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer transition ${
                tab === t.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'king' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="King property reflection on [0, pi/2]">
              <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#334155" strokeWidth={1.2} />
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ph} stroke="#334155" strokeWidth={1.2} />
              {/* Constant sum y = 1 */}
              <path d={drawCurve(() => 1, 0, Math.PI / 2, 0, 1.25)} fill="none" stroke="#34d399" strokeWidth={2.2} strokeDasharray="5 3" />
              {/* f(x) */}
              <path d={drawCurve(kingFn, 0, Math.PI / 2, 0, 1.25)} fill="none" stroke="#22d3ee" strokeWidth={2.4} />
              {/* f(pi/2 - x) */}
              <path d={drawCurve(kingReflected, 0, Math.PI / 2, 0, 1.25)} fill="none" stroke="#f59e0b" strokeWidth={2.4} />
              <text x={pad.l + 6} y={pad.t + 14} fill="#94a3b8" fontSize={9}>
                Cyan: f(x) · Amber: f(π/2 − x) · Green: f(x) + f(π/2 − x) ≡ 1
              </text>
              <text x={pad.l + pw - 24} y={pad.t + ph + 14} fill="#94a3b8" fontSize={9}>π/2</text>
              <text x={pad.l} y={pad.t + ph + 14} fill="#94a3b8" fontSize={9}>0</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Exponent k:</span>
                <span className="text-cyan-300 font-bold">k = {powK.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={4}
                step={0.5}
                value={powK}
                onChange={(e) => setPowK(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-2 text-center">
              <BlockMath
                math={String.raw`I = \int_0^{\pi/2} \frac{\sin^{${powK}} x}{\sin^{${powK}} x + \cos^{${powK}} x}\,dx = \frac{\pi}{4}`}
              />
              <p className="text-[11px] font-sans text-emerald-200">
                Adding <InlineMath math="f(x)" /> and <InlineMath math="f(\frac{\pi}{2}-x)" /> produces constant <InlineMath math="1" /> everywhere, so <InlineMath math="2I = \frac{\pi}{2} \implies I = \frac{\pi}{4}" /> independent of <InlineMath math="k" />!
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'even-odd' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Even odd symmetry on [-a, a]">
              <line x1={pad.l} y1={pad.t + ph / 2} x2={pad.l + pw} y2={pad.t + ph / 2} stroke="#334155" strokeWidth={1.2} />
              <line x1={pad.l + pw / 2} y1={pad.t} x2={pad.l + pw / 2} y2={pad.t + ph} stroke="#334155" strokeWidth={1.2} />
              {evenOddKind === 'pole' && (
                <line x1={pad.l + pw / 2} y1={pad.t} x2={pad.l + pw / 2} y2={pad.t + ph} stroke="#f43f5e" strokeWidth={1.5} strokeDasharray="4 3" />
              )}
              <path
                d={drawCurve(eoSpec.fn, -symA, symA, -8, 8)}
                fill="none"
                stroke={evenOddKind === 'pole' ? '#f43f5e' : '#22d3ee'}
                strokeWidth={2.4}
              />
              <text x={pad.l + 6} y={pad.t + 14} fill="#94a3b8" fontSize={9}>
                Interval: [{-symA.toFixed(1)}, {symA.toFixed(1)}] · {eoSpec.label}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs font-mono">
            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'odd', label: 'Odd: x³cos x' },
                { id: 'even', label: 'Even: x²cos(x/2)' },
                { id: 'pole', label: 'Trap: 1/x' },
              ] as const).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setEvenOddKind(k.id)}
                  className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                    evenOddKind === k.id
                      ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                      : 'bg-[#090D22] border-white/10 text-slate-300'
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-300">Symmetric bound a:</span>
                <span className="text-amber-300 font-bold">{symA.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1}
                max={3}
                step={0.5}
                value={symA}
                onChange={(e) => setSymA(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div
              className={`p-3 rounded-xl border text-xs ${
                eoEval.status === 'singular_interval'
                  ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                  : 'bg-[#090D22] border-emerald-500/30 text-emerald-200'
              }`}
            >
              <div className="text-center pb-1.5 overflow-x-auto">
                <InlineMath math={eoSpec.ruleLatex} />
              </div>
              <div className="text-[11px] font-sans">
                {eoEval.status === 'singular_interval'
                  ? eoEval.note
                  : `Safe Engine Value: ${eoEval.value?.toFixed(5) ?? '0'}`}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'queen-periodic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Periodic integral of |sin x|">
              <line x1={pad.l} y1={pad.t + ph} x2={pad.l + pw} y2={pad.t + ph} stroke="#334155" strokeWidth={1.2} />
              {Array.from({ length: nPeriods + 1 }).map((_, idx) => {
                const xPos = pad.l + (idx / nPeriods) * pw;
                return (
                  <g key={idx}>
                    <line x1={xPos} y1={pad.t} x2={xPos} y2={pad.t + ph} stroke="#f59e0b" strokeOpacity={0.4} strokeDasharray="3 3" />
                    <text x={xPos - 4} y={pad.t + ph + 14} fill="#f59e0b" fontSize={9}>{idx}π</text>
                  </g>
                );
              })}
              <path
                d={drawCurve((x) => Math.abs(Math.sin(x)), 0, nPeriods * Math.PI, 0, 1.25)}
                fill="none"
                stroke="#34d399"
                strokeWidth={2.4}
              />
              <text x={pad.l + 6} y={pad.t + 14} fill="#34d399" fontSize={9}>
                f(x) = |sin x| has period T = π; ∫₀^(nπ) |sin x| dx = {nPeriods} × 2 = {2 * nPeriods}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Number of periods n:</span>
                <span className="text-emerald-300 font-bold">n = {nPeriods}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={nPeriods}
                onChange={(e) => setNPeriods(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/25 space-y-2 text-center">
              <BlockMath
                math={String.raw`\text{Queen's (P5): } \int_0^{2a} f(x)\,dx = \begin{cases} 2\int_0^a f(x)\,dx, & f(2a-x)=f(x) \\ 0, & f(2a-x)=-f(x) \end{cases}`}
              />
              <BlockMath
                math={String.raw`\text{Periodic (P7): } \int_0^{${nPeriods}\pi} |\sin x|\,dx = ${nPeriods}\int_0^\pi \sin x\,dx = ${2 * nPeriods}`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
