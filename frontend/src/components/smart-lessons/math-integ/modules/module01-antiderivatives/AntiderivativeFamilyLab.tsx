import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG, IntegCurveSpec, IntegSegmentSpec } from '../../IntegGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface AntiPreset {
  id: string;
  label: string;
  integrandTex: string;
  baseAntiTex: string;
  f: (x: number) => number | null;
  F0: (x: number) => number | null;
  breaks: number[];
  xCenter: number;
  yCenter: number;
  initTargetY: number;
}

const PRESETS: AntiPreset[] = [
  {
    id: 'linear_2x',
    label: '2x → x² + C',
    integrandTex: String.raw`\int 2x\,dx`,
    baseAntiTex: 'x^2',
    f: (x) => 2 * x,
    F0: (x) => x * x,
    breaks: [],
    xCenter: 0,
    yCenter: 1.5,
    initTargetY: 3,
  },
  {
    id: 'const_2',
    label: '2 → 2x + C',
    integrandTex: String.raw`\int 2\,dx`,
    baseAntiTex: '2x',
    f: () => 2,
    F0: (x) => 2 * x,
    breaks: [],
    xCenter: 0,
    yCenter: 0,
    initTargetY: 2,
  },
  {
    id: 'quad_3x2',
    label: '3x² → x³ + C',
    integrandTex: String.raw`\int 3x^2\,dx`,
    baseAntiTex: 'x^3',
    f: (x) => 3 * x * x,
    F0: (x) => x * x * x,
    breaks: [],
    xCenter: 0,
    yCenter: 0,
    initTargetY: 2,
  },
  {
    id: 'cos_x',
    label: 'cos(x) → sin(x) + C',
    integrandTex: String.raw`\int \cos x\,dx`,
    baseAntiTex: String.raw`\sin x`,
    f: (x) => Math.cos(x),
    F0: (x) => Math.sin(x),
    breaks: [],
    xCenter: 0,
    yCenter: 0,
    initTargetY: 1,
  },
  {
    id: 'sin_x',
    label: 'sin(x) → -cos(x) + C',
    integrandTex: String.raw`\int \sin x\,dx`,
    baseAntiTex: String.raw`-\cos x`,
    f: (x) => Math.sin(x),
    F0: (x) => -Math.cos(x),
    breaks: [],
    xCenter: 0,
    yCenter: 0,
    initTargetY: 1,
  },
  {
    id: 'exp_x',
    label: 'eˣ → eˣ + C',
    integrandTex: String.raw`\int e^x\,dx`,
    baseAntiTex: 'e^x',
    f: (x) => Math.exp(x),
    F0: (x) => Math.exp(x),
    breaks: [],
    xCenter: 0,
    yCenter: 1.5,
    initTargetY: 2.5,
  },
  {
    id: 'recip_pos',
    label: '1/x (x>0) → ln(x) + C',
    integrandTex: String.raw`\int \frac{1}{x}\,dx\;(x>0)`,
    baseAntiTex: String.raw`\ln x`,
    f: (x) => (x > 1e-4 ? 1 / x : null),
    F0: (x) => (x > 1e-4 ? Math.log(x) : null),
    breaks: [0],
    xCenter: 2,
    yCenter: 0.5,
    initTargetY: 2,
  },
];

export const AntiderivativeFamilyLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('linear_2x');
  const [constC, setConstC] = useState<number>(1.0);
  const [probeX, setProbeX] = useState<number>(1.0);
  const [showFamily, setShowFamily] = useState<boolean>(true);
  const [showTangent, setShowTangent] = useState<boolean>(true);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const safeX = preset.id === 'recip_pos' && probeX <= 0.15 ? 1.0 : probeX;

  const evalData = useMemo(() => {
    const fVal = preset.f(safeX);
    const FBase = preset.F0(safeX);
    const FC = FBase !== null ? FBase + constC : null;
    const curves: IntegCurveSpec[] = [];

    if (showFamily) {
      [-2, -1, 1, 2].forEach((offset) => {
        curves.push({
          fn: (x) => {
            const v = preset.F0(x);
            return v === null ? null : v + constC + offset;
          },
          color: '#64748B',
          breaks: preset.breaks,
          width: 1.2,
          dashed: true,
        });
      });
    }
    curves.push(
      {
        fn: (x) => {
          const v = preset.F0(x);
          return v === null ? null : v + constC;
        },
        color: '#38BDF8',
        breaks: preset.breaks,
        width: 2.8,
      },
      { fn: preset.f, color: '#A78BFA', breaks: preset.breaks, width: 1.8, dashed: true }
    );

    const segments: IntegSegmentSpec[] = [];
    if (showTangent && FC !== null && fVal !== null) {
      segments.push({
        x1: safeX - 1.2,
        y1: FC - 1.2 * fVal,
        x2: safeX + 1.2,
        y2: FC + 1.2 * fVal,
        color: '#FBBF24',
        width: 2.1,
      });
    }

    return { fVal, FC, curves, segments };
  }, [preset, constC, safeX, showFamily, showTangent]);

  const applyInitialCondition = () => {
    const baseAtX = preset.F0(safeX);
    if (baseAtX !== null) {
      setConstC(Number((preset.initTargetY - baseAtX).toFixed(2)));
    }
  };

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 01 • Signature Explorer
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Antiderivative Family and Integration Explorer
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setConstC(1.0);
            setProbeX(1.0);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setProbeX(1.0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={evalData.curves}
            segments={evalData.segments}
            markers={
              evalData.FC !== null
                ? [{ x: safeX, y: evalData.FC, kind: 'filled', color: '#FBBF24', label: `Slope F'=${fmtNum(evalData.fVal ?? 0, 2)}` }]
                : []
            }
            initialHalfSpan={3.8}
            initialCenterX={preset.xCenter}
            initialCenterY={preset.yCenter}
            viewKey={presetId}
            ariaLabel="Family of antiderivatives shifted vertically by C"
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ Antiderivative F(x) + C</span>
            <span className="text-violet-300">- - Integrand f(x)</span>
            <span className="text-amber-300">■ Tangent slope = f(x)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1 text-white overflow-x-auto">
            <InlineMath math={String.raw`${preset.integrandTex} = ${preset.baseAntiTex} + C`} />
            <div className="text-cyan-300 pt-1">
              <InlineMath math={String.raw`F(x) = ${preset.baseAntiTex} ${constC >= 0 ? '+' : '-'} ${fmtNum(Math.abs(constC), 2)},\quad F'(x) = f(x)`} />
            </div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            <div>
              <div className="flex justify-between">
                <span className="text-slate-300">Constant of integration (C)</span>
                <span className="font-mono font-bold text-amber-300">{fmtNum(constC, 2)}</span>
              </div>
              <input type="range" min={-3} max={4} step={0.25} value={constC} onChange={(e) => setConstC(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>

            <div>
              <div className="flex justify-between">
                <span className="text-slate-300">Synchronized x =</span>
                <span className="font-mono font-bold text-cyan-300">{fmtNum(safeX, 2)}</span>
              </div>
              <input type="range" min={presetId === 'recip_pos' ? 0.3 : -2.2} max={2.5} step={0.1} value={safeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>

            <button
              type="button"
              onClick={applyInitialCondition}
              className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 font-semibold cursor-pointer"
            >
              Solve Initial Condition: Force F({fmtNum(safeX, 1)}) = {fmtNum(preset.initTargetY, 1)}
            </button>

            <div className="flex gap-3 pt-1">
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showFamily} onChange={(e) => setShowFamily(e.target.checked)} />Family Curves</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showTangent} onChange={(e) => setShowTangent(e.target.checked)} />Tangent Slope</label>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 text-emerald-100 leading-relaxed">
            <strong>Vertical Translation Check:</strong> At x = {fmtNum(safeX, 2)}, height F(x) ={' '}
            <strong className="font-mono">{evalData.FC !== null ? fmtNum(evalData.FC, 3) : '—'}</strong>, while tangent slope{' '}
            <strong className="font-mono">F&apos;(x) = {evalData.fVal !== null ? fmtNum(evalData.fVal, 3) : '—'}</strong> stays completely independent of C!
          </div>
        </div>
      </div>
    </div>
  );
};
