import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface TrigEntry {
  id: string;
  label: string;
  tex: string;
  derivTex: string;
  domainNote: string;
  fn: (x: number) => number | null;
  df: (x: number) => number | null;
  breaks: number[];
}

const TRIG_FNS: TrigEntry[] = [
  {
    id: 'sin',
    label: 'sin(x)',
    tex: String.raw`f(x) = \sin x`,
    derivTex: String.raw`f'(x) = \cos x`,
    domainNote: 'Differentiable everywhere on ℝ.',
    fn: (x) => Math.sin(x),
    df: (x) => Math.cos(x),
    breaks: [],
  },
  {
    id: 'cos',
    label: 'cos(x)',
    tex: String.raw`f(x) = \cos x`,
    derivTex: String.raw`f'(x) = -\sin x`,
    domainNote: 'Differentiable everywhere on ℝ.',
    fn: (x) => Math.cos(x),
    df: (x) => -Math.sin(x),
    breaks: [],
  },
  {
    id: 'tan',
    label: 'tan(x)',
    tex: String.raw`f(x) = \tan x`,
    derivTex: String.raw`f'(x) = \sec^2 x`,
    domainNote: 'Differentiable on ℝ \\ {(2n+1)π/2}; sec²x > 0 everywhere in domain.',
    fn: (x) => (Math.abs(Math.cos(x)) < 1e-3 ? null : Math.tan(x)),
    df: (x) => (Math.abs(Math.cos(x)) < 1e-3 ? null : 1 / (Math.cos(x) ** 2)),
    breaks: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI],
  },
  {
    id: 'cot',
    label: 'cot(x)',
    tex: String.raw`f(x) = \cot x`,
    derivTex: String.raw`f'(x) = -\csc^2 x`,
    domainNote: 'Differentiable on ℝ \\ {nπ}; -csc²x < 0 everywhere in domain.',
    fn: (x) => (Math.abs(Math.sin(x)) < 1e-3 ? null : Math.cos(x) / Math.sin(x)),
    df: (x) => (Math.abs(Math.sin(x)) < 1e-3 ? null : -1 / (Math.sin(x) ** 2)),
    breaks: [-Math.PI, 0, Math.PI],
  },
  {
    id: 'sec',
    label: 'sec(x)',
    tex: String.raw`f(x) = \sec x`,
    derivTex: String.raw`f'(x) = \sec x \tan x`,
    domainNote: 'Differentiable on ℝ \\ {(2n+1)π/2}.',
    fn: (x) => (Math.abs(Math.cos(x)) < 1e-3 ? null : 1 / Math.cos(x)),
    df: (x) => (Math.abs(Math.cos(x)) < 1e-3 ? null : Math.tan(x) / Math.cos(x)),
    breaks: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI],
  },
  {
    id: 'csc',
    label: 'csc(x)',
    tex: String.raw`f(x) = \csc x`,
    derivTex: String.raw`f'(x) = -\csc x \cot x`,
    domainNote: 'Differentiable on ℝ \\ {nπ}.',
    fn: (x) => (Math.abs(Math.sin(x)) < 1e-3 ? null : 1 / Math.sin(x)),
    df: (x) => (Math.abs(Math.sin(x)) < 1e-3 ? null : -(1 / Math.sin(x)) * (Math.cos(x) / Math.sin(x))),
    breaks: [-Math.PI, 0, Math.PI],
  },
];

export const TrigUnitCircleDiffLab: React.FC = () => {
  const [fnId, setFnId] = useState<string>('sin');
  const [angleX, setAngleX] = useState<number>(0.75);

  const entry = TRIG_FNS.find((f) => f.id === fnId) ?? TRIG_FNS[0];

  const { fx, dfx, cx, sy } = useMemo(() => {
    const val = entry.fn(angleX);
    const slop = entry.df(angleX);
    return {
      fx: val,
      dfx: slop,
      cx: Math.cos(angleX),
      sy: Math.sin(angleX),
    };
  }, [entry, angleX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 06
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Trigonometric Derivative and Unit Circle Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setAngleX(0.75)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Angle
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {TRIG_FNS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFnId(t.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              fnId === t.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              { fn: entry.fn, color: '#38BDF8', breaks: entry.breaks, width: 2.5 },
              { fn: entry.df, color: '#34D399', breaks: entry.breaks, width: 2, dashed: true },
            ]}
            segments={
              fx !== null && dfx !== null
                ? [
                    {
                      x1: angleX - 1.2,
                      y1: fx - 1.2 * dfx,
                      x2: angleX + 1.2,
                      y2: fx + 1.2 * dfx,
                      color: '#FBBF24',
                      width: 2.1,
                    },
                  ]
                : []
            }
            markers={[
              ...(fx !== null ? [{ x: angleX, y: fx, kind: 'filled' as const, color: '#FBBF24' }] : []),
              ...(dfx !== null ? [{ x: angleX, y: dfx, kind: 'filled' as const, color: '#34D399' }] : []),
            ]}
            guides={entry.breaks.map((b) => ({ orientation: 'vertical' as const, value: b, color: '#F43F5E', dashed: true }))}
            initialHalfSpan={4.0}
            initialCenterX={0}
            initialCenterY={0}
            viewKey={fnId}
            ariaLabel="Synchronized trigonometric function and derivative graph"
          />
          <div className="flex gap-4 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ {entry.label}</span>
            <span className="text-emerald-300">- - Derivative f&apos;(x)</span>
            <span className="text-amber-300">■ Tangent at x (radians)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          {/* Unit Circle Synchronized View */}
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 flex items-center gap-4">
            <svg viewBox="-1.35 -1.35 2.7 2.7" className="w-28 h-28 shrink-0 rounded-xl bg-[#050814] border border-white/10">
              <line x1={-1.3} y1={0} x2={1.3} y2={0} stroke="rgba(148,163,184,0.35)" strokeWidth={0.03} />
              <line x1={0} y1={-1.3} x2={0} y2={1.3} stroke="rgba(148,163,184,0.35)" strokeWidth={0.03} />
              <circle cx={0} cy={0} r={1} fill="none" stroke="#38BDF8" strokeWidth={0.04} />
              <line x1={0} y1={0} x2={cx} y2={-sy} stroke="#FBBF24" strokeWidth={0.05} />
              <circle cx={cx} cy={-sy} r={0.09} fill="#FBBF24" />
            </svg>
            <div className="space-y-1">
              <div className="font-bold text-white"><InlineMath math={entry.tex} /></div>
              <div className="font-bold text-emerald-300"><InlineMath math={entry.derivTex} /></div>
              <div className="text-slate-300 font-mono">cos(x) = {fmtNum(cx, 3)}</div>
              <div className="text-slate-300 font-mono">sin(x) = {fmtNum(sy, 3)}</div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Angle x (radians)</span>
              <span className="font-mono font-bold text-cyan-300">{fmtNum(angleX, 2)} rad ({fmtNum((angleX * 180) / Math.PI, 1)}°)</span>
            </div>
            <input
              type="range"
              min={-3.14}
              max={3.14}
              step={0.04}
              value={angleX}
              onChange={(e) => setAngleX(parseFloat(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1 text-cyan-100">
            <div>
              <strong>f(x) = </strong>
              {fx !== null ? fmtNum(fx, 4) : 'undefined (vertical asymptote)'}
            </div>
            <div>
              <strong>Tangent slope f&apos;(x) = </strong>
              {dfx !== null ? fmtNum(dfx, 4) : 'undefined'}
            </div>
            <div className="text-[11px] opacity-90 pt-1">{entry.domainNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
