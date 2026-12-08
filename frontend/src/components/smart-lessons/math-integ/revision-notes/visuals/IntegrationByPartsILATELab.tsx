import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type IBPTab = 'ilate' | 'tabular' | 'exp-magic';

interface ILATEExample {
  id: string;
  label: string;
  factorA: string;
  classA: 'I' | 'L' | 'A' | 'T' | 'E';
  factorB: string;
  classB: 'I' | 'L' | 'A' | 'T' | 'E';
  goodIntegralLatex: string;
  badIntegralLatex: string;
  finalLatex: string;
}

const ILATE_ORDER = { I: 5, L: 4, A: 3, T: 2, E: 1 };

const ILATE_EXAMPLES: ILATEExample[] = [
  {
    id: 'x-ex',
    label: '∫ x eˣ dx',
    factorA: 'x',
    classA: 'A',
    factorB: 'e^x',
    classB: 'E',
    goodIntegralLatex: String.raw`x e^x - \int e^x\,dx \quad (\text{Degree drops } 1 \to 0!)`,
    badIntegralLatex: String.raw`e^x \frac{x^2}{2} - \int e^x \frac{x^2}{2}\,dx \quad (\text{Degree worsens } 1 \to 2!)`,
    finalLatex: String.raw`e^x(x - 1) + C`,
  },
  {
    id: 'x-lnx',
    label: '∫ x ln x dx',
    factorA: '\\ln x',
    classA: 'L',
    factorB: 'x',
    classB: 'A',
    goodIntegralLatex: String.raw`\frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac{1}{x}\,dx \quad (\text{Algebraic only!})`,
    badIntegralLatex: String.raw`\text{Stuck: } \int \ln x\,dx \text{ is non-trivial if chosen as } dv!`,
    finalLatex: String.raw`\frac{x^2}{2}\ln x - \frac{x^2}{4} + C`,
  },
  {
    id: 'arctan',
    label: '∫ arctan x dx',
    factorA: '\\arctan x',
    classA: 'I',
    factorB: '1',
    classB: 'A',
    goodIntegralLatex: String.raw`x\arctan x - \int \frac{x}{1+x^2}\,dx \quad (\text{Direct } u=1+x^2!)`,
    badIntegralLatex: String.raw`\text{Cannot choose } dv = \arctan x\,dx \text{ without knowing its integral!}`,
    finalLatex: String.raw`x\arctan x - \frac{1}{2}\ln(1+x^2) + C`,
  },
];

interface ExpMagicPreset {
  id: string;
  label: string;
  integrandLatex: string;
  splitLatex: string;
  fLatex: string;
  fpLatex: string;
  resultLatex: string;
  f: (x: number) => number | null;
  fp: (x: number) => number | null;
}

const EXP_MAGIC_PRESETS: ExpMagicPreset[] = [
  {
    id: 'sin-cos',
    label: 'eˣ(sin x + cos x)',
    integrandLatex: String.raw`\int e^x(\sin x + \cos x)\,dx`,
    splitLatex: String.raw`f(x) = \sin x, \quad f'(x) = \cos x`,
    fLatex: String.raw`\sin x`,
    fpLatex: String.raw`\cos x`,
    resultLatex: String.raw`e^x \sin x + C`,
    f: (x) => Math.sin(x),
    fp: (x) => Math.cos(x),
  },
  {
    id: 'x-over-x1',
    label: 'x eˣ / (x+1)²',
    integrandLatex: String.raw`\int \frac{x e^x}{(x+1)^2}\,dx`,
    splitLatex: String.raw`\frac{x}{(x+1)^2} = \frac{1}{x+1} - \frac{1}{(x+1)^2} = f(x) + f'(x)`,
    fLatex: String.raw`\frac{1}{x+1}`,
    fpLatex: String.raw`-\frac{1}{(x+1)^2}`,
    resultLatex: String.raw`\frac{e^x}{x+1} + C`,
    f: (x) => (Math.abs(x + 1) < 0.12 ? null : 1 / (x + 1)),
    fp: (x) => (Math.abs(x + 1) < 0.12 ? null : -1 / (x + 1) ** 2),
  },
  {
    id: 'inv-minus',
    label: 'eˣ(1/x − 1/x²)',
    integrandLatex: String.raw`\int e^x\left(\frac{1}{x} - \frac{1}{x^2}\right)dx`,
    splitLatex: String.raw`f(x) = \frac{1}{x}, \quad f'(x) = -\frac{1}{x^2}`,
    fLatex: String.raw`\frac{1}{x}`,
    fpLatex: String.raw`-\frac{1}{x^2}`,
    resultLatex: String.raw`\frac{e^x}{x} + C`,
    f: (x) => (Math.abs(x) < 0.15 ? null : 1 / x),
    fp: (x) => (Math.abs(x) < 0.15 ? null : -1 / (x * x)),
  },
];

export const IntegrationByPartsILATELab: React.FC = () => {
  const [tab, setTab] = useState<IBPTab>('ilate');
  const [exId, setExId] = useState<string>('x-lnx');
  const [uPick, setUPick] = useState<'A' | 'B'>('A');
  const [tabDegree, setTabDegree] = useState<number>(2);
  const [expId, setExpId] = useState<string>('x-over-x1');

  const ex = ILATE_EXAMPLES.find((e) => e.id === exId) ?? ILATE_EXAMPLES[0];
  const recommendedU = ILATE_ORDER[ex.classA] >= ILATE_ORDER[ex.classB] ? 'A' : 'B';
  const isILATECorrect = uPick === recommendedU;

  const expPreset = EXP_MAGIC_PRESETS.find((p) => p.id === expId) ?? EXP_MAGIC_PRESETS[0];

  const tabularRows = useMemo(() => {
    const rows: { sign: string; dTerm: string; iTerm: string }[] = [];
    const coeffs = tabDegree === 1 ? ['x', '1', '0'] : tabDegree === 2 ? ['x²', '2x', '2', '0'] : ['x³', '3x²', '6x', '6', '0'];
    for (let i = 0; i < coeffs.length; i++) {
      rows.push({
        sign: i % 2 === 0 ? '+' : '−',
        dTerm: coeffs[i],
        iTerm: `e^x`,
      });
    }
    return rows;
  }, [tabDegree]);

  // SVG plot for exp magic: e^x f(x) vs its derivative e^x(f+f')
  const W = 400;
  const H = 175;
  const xMin = -0.5;
  const xMax = 2.2;
  const yMin = -2;
  const yMax = 8;
  const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

  const buildExpPath = (fn: (x: number) => number | null) => {
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 90; i++) {
      const x = xMin + (i / 90) * (xMax - xMin);
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || y < yMin || y > yMax) {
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
            Module 07 Lab · Integration by Parts &amp; ILATE Priority
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            ILATE Priority Checker, Bernoulli Tabular Ladder &amp; eˣ[f(x)+f′(x)]
          </h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {([
            { id: 'ilate', label: 'ILATE Selector' },
            { id: 'tabular', label: 'Tabular DI Ladder' },
            { id: 'exp-magic', label: 'eˣ[f + f′] Rule' },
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

      {tab === 'ilate' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {ILATE_EXAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExId(item.id);
                    setUPick('A');
                  }}
                  className={`px-2.5 py-1.5 rounded-xl font-mono cursor-pointer border ${
                    ex.id === item.id
                      ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                      : 'bg-[#090D22] border-white/10 text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 font-mono text-[11px]">
              {(['I', 'L', 'A', 'T', 'E'] as const).map((letter, idx) => (
                <span
                  key={letter}
                  className={`px-2 py-0.5 rounded border ${
                    letter === ex.classA || letter === ex.classB
                      ? 'bg-amber-500/20 border-amber-400/50 text-amber-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/40'
                  }`}
                >
                  {letter}
                  {idx < 4 ? ' >' : ''}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setUPick('A')}
              className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                uPick === 'A'
                  ? 'bg-cyan-950/50 border-cyan-400/50'
                  : 'bg-[#090D22] border-white/10'
              }`}
            >
              <div className="font-mono text-[10px] text-cyan-300 uppercase">Choice 1: Choose u = factor 1</div>
              <div className="mt-1 text-white">
                <InlineMath math={`u = ${ex.factorA} \\;(\\text{${ex.classA}}), \\quad dv = ${ex.factorB}\\,dx \\;(\\text{${ex.classB}})`} />
              </div>
            </button>
            <button
              type="button"
              onClick={() => setUPick('B')}
              className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                uPick === 'B'
                  ? 'bg-cyan-950/50 border-cyan-400/50'
                  : 'bg-[#090D22] border-white/10'
              }`}
            >
              <div className="font-mono text-[10px] text-amber-300 uppercase">Choice 2: Swap u = factor 2</div>
              <div className="mt-1 text-white">
                <InlineMath math={`u = ${ex.factorB} \\;(\\text{${ex.classB}}), \\quad dv = ${ex.factorA}\\,dx \\;(\\text{${ex.classA}})`} />
              </div>
            </button>
          </div>

          <div
            className={`p-3.5 rounded-xl border space-y-2 ${
              isILATECorrect
                ? 'bg-emerald-950/25 border-emerald-500/35 text-emerald-200'
                : 'bg-rose-950/25 border-rose-500/35 text-rose-200'
            }`}
          >
            <div className="font-bold font-heading">
              {isILATECorrect ? 'Optimal ILATE Selection — Remaining Integral Simplifies!' : 'Anti-ILATE Selection — Remaining Integral Worsens!'}
            </div>
            <div className="p-2 rounded bg-black/50 text-center overflow-x-auto">
              <InlineMath math={isILATECorrect ? ex.goodIntegralLatex : ex.badIntegralLatex} />
            </div>
            {isILATECorrect && (
              <div className="text-center font-mono text-cyan-300">
                Result: <InlineMath math={ex.finalLatex} />
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'tabular' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#090D22] border border-white/10">
            <span className="font-mono text-slate-300">
              Evaluate <InlineMath math={`\\int x^{${tabDegree}} e^x\\,dx`} /> using Bernoulli Tabular DI:
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setTabDegree(deg)}
                  className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer border ${
                    tabDegree === deg
                      ? 'bg-amber-500/25 border-amber-400/50 text-amber-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  n = {deg}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090D22]">
            <table className="w-full text-xs text-center font-mono">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300">
                  <th className="py-2 px-3">Sign</th>
                  <th className="py-2 px-3">D (Differentiate u)</th>
                  <th className="py-2 px-3">I (Integrate dv diagonally next row)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {tabularRows.map((r, i) => (
                  <tr key={i}>
                    <td className={`py-2 px-3 font-bold ${r.sign === '+' ? 'text-emerald-300' : 'text-rose-300'}`}>{r.sign}</td>
                    <td className="py-2 px-3 text-white">{r.dTerm}</td>
                    <td className="py-2 px-3 text-amber-300">
                      <InlineMath math={r.iTerm} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-2.5 rounded-xl bg-black/50 border border-emerald-500/25 text-center">
            <BlockMath
              math={
                tabDegree === 1
                  ? String.raw`\int x e^x\,dx = e^x(x - 1) + C`
                  : tabDegree === 2
                  ? String.raw`\int x^2 e^x\,dx = e^x(x^2 - 2x + 2) + C`
                  : String.raw`\int x^3 e^x\,dx = e^x(x^3 - 3x^2 + 6x - 6) + C`
              }
            />
          </div>
        </div>
      )}

      {tab === 'exp-magic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {EXP_MAGIC_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setExpId(p.id)}
                  className={`px-2.5 py-1.5 rounded-xl font-mono cursor-pointer border ${
                    expPreset.id === p.id
                      ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                      : 'bg-[#090D22] border-white/10 text-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-center">
              <div className="text-cyan-300 overflow-x-auto">
                <InlineMath math={expPreset.integrandLatex} />
              </div>
              <div className="p-2 rounded bg-black/50 text-amber-300 overflow-x-auto">
                <InlineMath math={expPreset.splitLatex} />
              </div>
              <div className="text-emerald-300 font-bold overflow-x-auto">
                <BlockMath math={String.raw`= ${expPreset.resultLatex}`} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            <div className="text-[10px] font-mono text-slate-400 mb-1">
              Cyan: eˣ[f(x)+f′(x)] · Amber: Antiderivative eˣ f(x)
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none" role="img" aria-label="Special exponential integral verification">
              <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="#334155" strokeWidth={1} />
              <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="#334155" strokeWidth={1} />
              <path
                d={buildExpPath((x) => {
                  const a = expPreset.f(x);
                  const b = expPreset.fp(x);
                  return a === null || b === null ? null : Math.exp(x) * (a + b);
                })}
                fill="none"
                stroke="#22d3ee"
                strokeWidth={2.2}
              />
              <path
                d={buildExpPath((x) => {
                  const a = expPreset.f(x);
                  return a === null ? null : Math.exp(x) * a;
                })}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={2.2}
                strokeDasharray="5 3"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
