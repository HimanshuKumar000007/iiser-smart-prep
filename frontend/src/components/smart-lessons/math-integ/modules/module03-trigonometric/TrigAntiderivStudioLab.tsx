import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface TrigPreset {
  id: string;
  label: string;
  f: (u: number) => number | null;
  F: (u: number) => number | null;
  breaksAtU: number[];
  fnTex: (arg: string) => string;
  antiTex: (a: number, arg: string) => string;
  domainNote: string;
}

const TRIG_INT_PRESETS: TrigPreset[] = [
  {
    id: 'sin',
    label: 'sin(ax+b)',
    f: (u) => Math.sin(u),
    F: (u) => -Math.cos(u),
    breaksAtU: [],
    fnTex: (s) => String.raw`\sin(${s})`,
    antiTex: (a, s) => String.raw`-\frac{\cos(${s})}{${fmtNum(a, 1)}} + C`,
    domainNote: 'Defined & smooth for all real x (radian measure).',
  },
  {
    id: 'cos',
    label: 'cos(ax+b)',
    f: (u) => Math.cos(u),
    F: (u) => Math.sin(u),
    breaksAtU: [],
    fnTex: (s) => String.raw`\cos(${s})`,
    antiTex: (a, s) => String.raw`\frac{\sin(${s})}{${fmtNum(a, 1)}} + C`,
    domainNote: 'Defined & smooth for all real x (radian measure).',
  },
  {
    id: 'sec2',
    label: 'sec²(ax+b)',
    f: (u) => (Math.abs(Math.cos(u)) < 1e-3 ? null : 1 / Math.cos(u) ** 2),
    F: (u) => (Math.abs(Math.cos(u)) < 1e-3 ? null : Math.tan(u)),
    breaksAtU: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI],
    fnTex: (s) => String.raw`\sec^2(${s})`,
    antiTex: (a, s) => String.raw`\frac{\tan(${s})}{${fmtNum(a, 1)}} + C`,
    domainNote: 'Connected intervals avoiding cos(ax+b) = 0.',
  },
  {
    id: 'tan',
    label: 'tan(ax+b)',
    f: (u) => (Math.abs(Math.cos(u)) < 1e-3 ? null : Math.tan(u)),
    F: (u) => (Math.abs(Math.cos(u)) < 1e-3 ? null : -Math.log(Math.abs(Math.cos(u)))),
    breaksAtU: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI],
    fnTex: (s) => String.raw`\tan(${s})`,
    antiTex: (a, s) => String.raw`-\frac{\ln|\cos(${s})|}{${fmtNum(a, 1)}} + C`,
    domainNote: 'Absolute value inside ln preserves domain on negative cosine intervals.',
  },
  {
    id: 'sec',
    label: 'sec(ax+b)',
    f: (u) => (Math.abs(Math.cos(u)) < 1e-3 ? null : 1 / Math.cos(u)),
    F: (u) => (Math.abs(Math.cos(u)) < 1e-3 ? null : Math.log(Math.abs(1 / Math.cos(u) + Math.tan(u)))),
    breaksAtU: [-1.5 * Math.PI, -0.5 * Math.PI, 0.5 * Math.PI, 1.5 * Math.PI],
    fnTex: (s) => String.raw`\sec(${s})`,
    antiTex: (a, s) => String.raw`\frac{\ln|\sec(${s})+\tan(${s})|}{${fmtNum(a, 1)}} + C`,
    domainNote: 'Applies on connected branches avoiding cos(ax+b) = 0.',
  },
  {
    id: 'csc',
    label: 'csc(ax+b)',
    f: (u) => (Math.abs(Math.sin(u)) < 1e-3 ? null : 1 / Math.sin(u)),
    F: (u) => (Math.abs(Math.sin(u)) < 1e-3 ? null : Math.log(Math.abs(1 / Math.sin(u) - Math.cos(u) / Math.sin(u)))),
    breaksAtU: [-Math.PI, 0, Math.PI],
    fnTex: (s) => String.raw`\csc(${s})`,
    antiTex: (a, s) => String.raw`\frac{\ln|\csc(${s})-\cot(${s})|}{${fmtNum(a, 1)}} + C`,
    domainNote: 'Applies on connected branches avoiding sin(ax+b) = 0.',
  },
];

export const TrigAntiderivStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('sin');
  const [coeffA, setCoeffA] = useState<number>(2);
  const [phaseB, setPhaseB] = useState<number>(0);
  const [probeX, setProbeX] = useState<number>(0.5);

  const preset = TRIG_INT_PRESETS.find((p) => p.id === presetId) ?? TRIG_INT_PRESETS[0];
  const argLabel = phaseB === 0 ? `${fmtNum(coeffA, 1)}x` : `${fmtNum(coeffA, 1)}x ${phaseB >= 0 ? '+' : '-'} ${fmtNum(Math.abs(phaseB), 1)}`;

  const { integrandFn, antiFn, breaks, fx, Fx } = useMemo(() => {
    const fWrap = (x: number) => preset.f(coeffA * x + phaseB);
    const FWrap = (x: number) => {
      if (Math.abs(coeffA) < 1e-8) {
        const cVal = preset.f(phaseB);
        return cVal === null ? null : cVal * x;
      }
      const raw = preset.F(coeffA * x + phaseB);
      return raw === null ? null : raw / coeffA;
    };
    const brk = Math.abs(coeffA) < 1e-8 ? [] : preset.breaksAtU.map((u) => (u - phaseB) / coeffA);
    return {
      integrandFn: fWrap,
      antiFn: FWrap,
      breaks: brk,
      fx: fWrap(probeX),
      Fx: FWrap(probeX),
    };
  }, [preset, coeffA, phaseB, probeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 03
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Trigonometric Antiderivative Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setCoeffA(2);
            setPhaseB(0);
            setProbeX(0.5);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {TRIG_INT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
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
            curves={[
              { fn: antiFn, color: '#38BDF8', breaks, width: 2.5 },
              { fn: integrandFn, color: '#A78BFA', breaks, width: 1.8, dashed: true },
            ]}
            markers={Fx !== null ? [{ x: probeX, y: Fx, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.5}
            viewKey={`${presetId}-${coeffA}`}
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            {Math.abs(coeffA) < 1e-8 ? (
              <span className="text-amber-300">a = 0 makes integrand constant → (const)·x + C</span>
            ) : (
              <InlineMath math={String.raw`\int ${preset.fnTex(argLabel)}\,dx = ${preset.antiTex(coeffA, argLabel)}`} />
            )}
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            <div>
              <div className="flex justify-between"><span>Scale coefficient a</span><span className="font-mono text-cyan-300">{fmtNum(coeffA, 1)}</span></div>
              <input type="range" min={0} max={4} step={0.5} value={coeffA} onChange={(e) => setCoeffA(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between"><span>Phase shift b</span><span className="font-mono text-cyan-300">{fmtNum(phaseB, 1)}</span></div>
              <input type="range" min={-1.5} max={1.5} step={0.5} value={phaseB} onChange={(e) => setPhaseB(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between"><span>Probe x (rad)</span><span className="font-mono text-amber-300">{fmtNum(probeX, 2)}</span></div>
              <input type="range" min={-2.5} max={2.5} step={0.1} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 text-emerald-100 space-y-1">
            <div>f(x) = {fx !== null ? fmtNum(fx, 3) : 'asymptote'}, F(x) = {Fx !== null ? fmtNum(Fx, 3) : 'undefined'}</div>
            <div className="text-[11px] opacity-85">{preset.domainNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
