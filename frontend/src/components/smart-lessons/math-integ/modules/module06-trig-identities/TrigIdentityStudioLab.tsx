import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type TrigIdPreset = 'sin2' | 'cos2' | 'tan2' | 'sin3' | 'prod_sincos';

export const TrigIdentityStudioLab: React.FC = () => {
  const [preset, setPreset] = useState<TrigIdPreset>('sin2');
  const [freqA, setFreqA] = useState<number>(3);
  const [freqB, setFreqB] = useState<number>(1);
  const [probeX, setProbeX] = useState<number>(0.8);

  const data = useMemo(() => {
    if (preset === 'sin2') {
      return {
        origTex: String.raw`\int \sin^2 x\,dx`,
        idTex: String.raw`\sin^2 x = \frac{1 - \cos 2x}{2}`,
        antiTex: String.raw`\frac{x}{2} - \frac{\sin 2x}{4} + C`,
        fOrig: (x: number) => Math.sin(x) ** 2,
        fTrans: (x: number) => (1 - Math.cos(2 * x)) / 2,
        F: (x: number) => x / 2 - Math.sin(2 * x) / 4,
        breaks: [] as number[],
      };
    }
    if (preset === 'cos2') {
      return {
        origTex: String.raw`\int \cos^2 x\,dx`,
        idTex: String.raw`\cos^2 x = \frac{1 + \cos 2x}{2}`,
        antiTex: String.raw`\frac{x}{2} + \frac{\sin 2x}{4} + C`,
        fOrig: (x: number) => Math.cos(x) ** 2,
        fTrans: (x: number) => (1 + Math.cos(2 * x)) / 2,
        F: (x: number) => x / 2 + Math.sin(2 * x) / 4,
        breaks: [] as number[],
      };
    }
    if (preset === 'tan2') {
      return {
        origTex: String.raw`\int \tan^2 x\,dx`,
        idTex: String.raw`\tan^2 x = \sec^2 x - 1`,
        antiTex: String.raw`\tan x - x + C`,
        fOrig: (x: number) => (Math.abs(Math.cos(x)) < 1e-3 ? null : Math.tan(x) ** 2),
        fTrans: (x: number) => (Math.abs(Math.cos(x)) < 1e-3 ? null : 1 / Math.cos(x) ** 2 - 1),
        F: (x: number) => (Math.abs(Math.cos(x)) < 1e-3 ? null : Math.tan(x) - x),
        breaks: [-Math.PI / 2, Math.PI / 2],
      };
    }
    if (preset === 'sin3') {
      return {
        origTex: String.raw`\int \sin^3 x\,dx`,
        idTex: String.raw`(1 - \cos^2 x)\sin x,\quad u = \cos x`,
        antiTex: String.raw`-\cos x + \frac{\cos^3 x}{3} + C`,
        fOrig: (x: number) => Math.sin(x) ** 3,
        fTrans: (x: number) => (1 - Math.cos(x) ** 2) * Math.sin(x),
        F: (x: number) => -Math.cos(x) + Math.cos(x) ** 3 / 3,
        breaks: [] as number[],
      };
    }
    // Product sin(ax)*cos(bx) -> [sin((a+b)x) + sin((a-b)x)]/2
    const sumF = freqA + freqB;
    const diffF = freqA - freqB;
    return {
      origTex: String.raw`\int \sin(${freqA}x)\cos(${freqB}x)\,dx`,
      idTex: String.raw`\frac{1}{2}\bigl[\sin(${sumF}x) + \sin(${diffF}x)\bigr]`,
      antiTex:
        diffF === 0
          ? String.raw`-\frac{\cos(${sumF}x)}{${2 * sumF}} + C`
          : String.raw`-\frac{\cos(${sumF}x)}{${2 * sumF}} - \frac{\cos(${diffF}x)}{${2 * diffF}} + C`,
      fOrig: (x: number) => Math.sin(freqA * x) * Math.cos(freqB * x),
      fTrans: (x: number) => 0.5 * (Math.sin(sumF * x) + Math.sin(diffF * x)),
      F: (x: number) =>
        -Math.cos(sumF * x) / (2 * sumF) - (diffF === 0 ? 0 : Math.cos(diffF * x) / (2 * diffF)),
      breaks: [] as number[],
    };
  }, [preset, freqA, freqB]);

  const valOrig = data.fOrig(probeX);
  const valTrans = data.fTrans(probeX);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 06
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Trigonometric Identity Transformation Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['sin2', 'sin²(x)'],
            ['cos2', 'cos²(x)'],
            ['tan2', 'tan²(x)'],
            ['sin3', 'sin³(x) [Odd Power]'],
            ['prod_sincos', 'sin(ax)cos(bx) [Product-to-Sum]'],
          ] as [TrigIdPreset, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setPreset(k)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              preset === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              { fn: data.fOrig, color: '#A78BFA', breaks: data.breaks, width: 3 },
              { fn: data.fTrans, color: '#34D399', breaks: data.breaks, width: 1.8, dashed: true },
              { fn: data.F, color: '#38BDF8', breaks: data.breaks, width: 2.3 },
            ]}
            initialHalfSpan={3.2}
            viewKey={`${preset}-${freqA}-${freqB}`}
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-violet-300">■ Original Integrand</span>
            <span className="text-emerald-300">- - Transformed Identity (exact overlap!)</span>
            <span className="text-cyan-300">■ Antiderivative F(x)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-white overflow-x-auto">
            <div><span className="text-slate-400">Original: </span><InlineMath math={data.origTex} /></div>
            <div><span className="text-emerald-300">Identity: </span><InlineMath math={data.idTex} /></div>
            <div><span className="text-cyan-300">Antiderivative: </span><InlineMath math={data.antiTex} /></div>
          </div>

          {preset === 'prod_sincos' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1">Freq a</label>
                <input type="number" min={1} max={6} value={freqA} onChange={(e) => setFreqA(Math.max(1, Number(e.target.value) || 1))} className="w-full px-2 py-1 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Freq b</label>
                <input type="number" min={1} max={6} value={freqB} onChange={(e) => setFreqB(Math.max(1, Number(e.target.value) || 1))} className="w-full px-2 py-1 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
              </div>
            </div>
          )}

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between"><span>Identity Overlap Probe x =</span><span className="font-mono text-amber-300">{fmtNum(probeX, 2)}</span></div>
            <input type="range" min={-2.5} max={2.5} step={0.1} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            <div className="text-emerald-300 font-mono">
              Original = {valOrig !== null ? fmtNum(valOrig, 4) : '—'} | Transformed = {valTrans !== null ? fmtNum(valTrans, 4) : '—'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
