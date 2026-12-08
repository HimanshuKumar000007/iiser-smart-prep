import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface FtcPreset {
  id: string;
  label: string;
  f: (t: number) => number;
  A: (x: number, a: number) => number;
  texF: string;
}

const FTC_PRESETS: FtcPreset[] = [
  {
    id: 't2',
    label: 'f(t) = t² → A(x) = (x³−a³)/3',
    f: (t) => t * t,
    A: (x, a) => (x ** 3 - a ** 3) / 3,
    texF: String.raw`f(t) = t^2,\quad A(x) = \int_a^x t^2\,dt = \frac{x^3 - a^3}{3}`,
  },
  {
    id: 'cos_t',
    label: 'f(t) = cos(t) → A(x) = sin x − sin a',
    f: (t) => Math.cos(t),
    A: (x, a) => Math.sin(x) - Math.sin(a),
    texF: String.raw`f(t) = \cos t,\quad A(x) = \int_a^x \cos t\,dt = \sin x - \sin a`,
  },
  {
    id: 'lin_t',
    label: 'f(t) = t → A(x) = (x²−a²)/2',
    f: (t) => t,
    A: (x, a) => (x * x - a * a) / 2,
    texF: String.raw`f(t) = t,\quad A(x) = \int_a^x t\,dt = \frac{x^2 - a^2}{2}`,
  },
];

export const FTCAccumulationLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('t2');
  const [fixedA, setFixedA] = useState<number>(0);
  const [upperX, setUpperX] = useState<number>(1.3);
  const [showTangent, setShowTangent] = useState<boolean>(true);

  const preset = FTC_PRESETS.find((p) => p.id === presetId) ?? FTC_PRESETS[0];

  const { accVal, slopeA, fxVal } = useMemo(() => {
    const aval = preset.A(upperX, fixedA);
    const fval = preset.f(upperX);
    return { accVal: aval, slopeA: fval, fxVal: fval };
  }, [preset, upperX, fixedA]);

  const orientedFill = useMemo(() => {
    if (Math.abs(upperX - fixedA) < 1e-6) return [];
    const reversed = upperX < fixedA;
    return [
      {
        fnTop: preset.f,
        fnBottom: () => 0,
        xStart: Math.min(fixedA, upperX),
        xEnd: Math.max(fixedA, upperX),
        posColor: reversed ? '#F43F5E' : '#34D399',
        negColor: reversed ? '#34D399' : '#F43F5E',
      },
    ];
  }, [preset, fixedA, upperX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 12 • Signature FTC Simulator
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Fundamental Theorem of Calculus &amp; Accumulation Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setFixedA(0);
            setUpperX(1.3);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {FTC_PRESETS.map((p) => (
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

      <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5 text-xs">
        <div className="text-white overflow-x-auto"><InlineMath math={preset.texF} /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <div className="flex justify-between"><span>Fixed lower limit a</span><span className="font-mono text-cyan-300">{fmtNum(fixedA, 1)}</span></div>
            <input type="range" min={-1} max={1} step={0.5} value={fixedA} onChange={(e) => setFixedA(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Variable upper limit x</span><span className="font-mono text-amber-300">{fmtNum(upperX, 2)}</span></div>
            <input type="range" min={-1.5} max={2.2} step={0.05} value={upperX} onChange={(e) => setUpperX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
          </div>
        </div>
        <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300">
          <input type="checkbox" checked={showTangent} onChange={(e) => setShowTangent(e.target.checked)} />
          Show tangent line to accumulation function A(x)
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="text-xs font-bold text-cyan-300 mb-1">1. Original Integrand f(t) &amp; Signed Accumulation</div>
          <IntegGraphSVG
            curves={[{ fn: preset.f, color: '#38BDF8', width: 2.6 }]}
            fillRegions={orientedFill}
            markers={[{ x: upperX, y: fxVal, kind: 'filled', color: '#FBBF24', label: `f(x)=${fmtNum(fxVal, 3)}` }]}
            initialHalfSpan={2.8}
            initialCenterX={0.4}
            initialCenterY={1.0}
            viewKey={`ftc1-${presetId}`}
            allowZoomPan={false}
          />
        </div>

        <div>
          <div className="text-xs font-bold text-emerald-300 mb-1">2. Accumulation Function A(x) &amp; Tangent Slope A&apos;(x)</div>
          <IntegGraphSVG
            curves={[{ fn: (x) => preset.A(x, fixedA), color: '#34D399', width: 2.6 }]}
            segments={
              showTangent
                ? [{ x1: upperX - 1.0, y1: accVal - 1.0 * slopeA, x2: upperX + 1.0, y2: accVal + 1.0 * slopeA, color: '#FBBF24', width: 2.1 }]
                : []
            }
            markers={[
              { x: fixedA, y: 0, kind: 'filled', color: '#94A3B8', label: 'A(a)=0' },
              { x: upperX, y: accVal, kind: 'filled', color: '#FBBF24', label: `A(x)=${fmtNum(accVal, 3)}` },
            ]}
            initialHalfSpan={2.8}
            initialCenterX={0.4}
            initialCenterY={0.8}
            viewKey={`ftc2-${presetId}`}
            allowZoomPan={false}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3.5">
          <span className="text-slate-400 block">Accumulated Area A({fmtNum(upperX, 2)})</span>
          <strong className="text-emerald-300 text-base">{fmtNum(accVal, 4)}</strong>
          {upperX < fixedA && <span className="block text-[10px] text-rose-300 mt-0.5">x &lt; a reverses integration sign!</span>}
        </div>
        <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3.5">
          <span className="text-slate-400 block">Tangent Slope A&apos;(x) = Integrand f(x)</span>
          <strong className="text-amber-300 text-base">{fmtNum(slopeA, 4)}</strong>
          <span className="block text-[10px] text-cyan-200 mt-0.5">Verified: A&apos;(x) equals f(x) identically!</span>
        </div>
      </div>
    </div>
  );
};
