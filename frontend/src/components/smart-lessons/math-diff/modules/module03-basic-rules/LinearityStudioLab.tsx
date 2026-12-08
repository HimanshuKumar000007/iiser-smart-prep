import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG, DiffCurveSpec, DiffMarkerSpec, DiffSegmentSpec } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface BasisFn {
  id: string;
  label: string;
  fn: (x: number) => number;
  df: (x: number) => number;
}

const BASIS: BasisFn[] = [
  { id: 'x2', label: 'x²', fn: (x) => x * x, df: (x) => 2 * x },
  { id: 'sin', label: 'sin(x)', fn: (x) => Math.sin(x), df: (x) => Math.cos(x) },
  { id: 'x', label: 'x', fn: (x) => x, df: () => 1 },
  { id: 'cos', label: 'cos(x)', fn: (x) => Math.cos(x), df: (x) => -Math.sin(x) },
  { id: 'one', label: '1 (constant)', fn: () => 1, df: () => 0 },
];

export const LinearityStudioLab: React.FC = () => {
  const [fId, setFId] = useState<string>('x2');
  const [gId, setGId] = useState<string>('sin');
  const [coeffA, setCoeffA] = useState<number>(1.5);
  const [coeffB, setCoeffB] = useState<number>(1.0);
  const [op, setOp] = useState<'+' | '-'>('+');
  const [probeX, setProbeX] = useState<number>(1.0);
  const [showOriginals, setShowOriginals] = useState<boolean>(true);
  const [showDerivs, setShowDerivs] = useState<boolean>(true);

  const fnF = BASIS.find((b) => b.id === fId) ?? BASIS[0];
  const fnG = BASIS.find((b) => b.id === gId) ?? BASIS[1];
  const signB = op === '+' ? coeffB : -coeffB;

  const { curves, segments, markers, valF, valG, valH, slopeF, slopeG, slopeH } = useMemo(() => {
    const hFn = (x: number) => coeffA * fnF.fn(x) + signB * fnG.fn(x);
    const dhFn = (x: number) => coeffA * fnF.df(x) + signB * fnG.df(x);

    const vF = fnF.fn(probeX);
    const vG = fnG.fn(probeX);
    const vH = hFn(probeX);
    const sF = fnF.df(probeX);
    const sG = fnG.df(probeX);
    const sH = dhFn(probeX);

    const cList: DiffCurveSpec[] = [];
    if (showOriginals) {
      cList.push(
        { fn: fnF.fn, color: '#64748B', width: 1.5, dashed: true },
        { fn: fnG.fn, color: '#818CF8', width: 1.5, dashed: true },
        { fn: hFn, color: '#38BDF8', width: 2.8 }
      );
    }
    if (showDerivs) {
      cList.push({ fn: dhFn, color: '#34D399', width: 2.2 });
    }

    const segList: DiffSegmentSpec[] = showOriginals
      ? [
          {
            x1: probeX - 1.5,
            y1: vH - 1.5 * sH,
            x2: probeX + 1.5,
            y2: vH + 1.5 * sH,
            color: '#FBBF24',
            width: 2,
          },
        ]
      : [];

    const mkList: DiffMarkerSpec[] = [];
    if (showOriginals) mkList.push({ x: probeX, y: vH, kind: 'filled', color: '#FBBF24', label: `h(${fmtNum(probeX, 1)})` });
    if (showDerivs) mkList.push({ x: probeX, y: sH, kind: 'filled', color: '#34D399', label: `h'=${fmtNum(sH, 2)}` });

    return { curves: cList, segments: segList, markers: mkList, valF: vF, valG: vG, valH: vH, slopeF: sF, slopeG: sG, slopeH: sH };
  }, [fnF, fnG, coeffA, signB, probeX, showOriginals, showDerivs]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 03
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">Derivative Linearity Studio</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setFId('x2');
            setGId('sin');
            setCoeffA(1.5);
            setCoeffB(1.0);
            setOp('+');
            setProbeX(1.0);
            setShowOriginals(true);
            setShowDerivs(true);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={curves}
            segments={segments}
            markers={markers}
            initialHalfSpan={4.0}
            initialCenterX={0}
            initialCenterY={1}
            ariaLabel="Linear combination function and derivative graph"
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ h(x) = a·f ± b·g</span>
            <span className="text-emerald-300">■ h&apos;(x) = a·f&apos; ± b·g&apos;</span>
            <span className="text-amber-300">■ Tangent to h at x</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1">First function f(x)</label>
                <select value={fId} onChange={(e) => setFId(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white">
                  {BASIS.map((b) => (
                    <option key={b.id} value={b.id}>{b.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Second function g(x)</label>
                <select value={gId} onChange={(e) => setGId(e.target.value)} className="w-full px-2.5 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white">
                  {BASIS.map((b) => (
                    <option key={b.id} value={b.id}>{b.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setOp('+')}
                className={`flex-1 py-1.5 rounded-lg border font-bold cursor-pointer ${op === '+' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 border-white/10 text-slate-300'}`}
              >
                Addition (+)
              </button>
              <button
                type="button"
                onClick={() => setOp('-')}
                className={`flex-1 py-1.5 rounded-lg border font-bold cursor-pointer ${op === '-' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 border-white/10 text-slate-300'}`}
              >
                Subtraction (−)
              </button>
            </div>

            <div>
              <div className="flex justify-between"><span>Multiplier a</span><span className="font-mono text-cyan-300">{fmtNum(coeffA, 1)}</span></div>
              <input type="range" min={-3} max={3} step={0.5} value={coeffA} onChange={(e) => setCoeffA(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between"><span>Multiplier b</span><span className="font-mono text-cyan-300">{fmtNum(coeffB, 1)}</span></div>
              <input type="range" min={-3} max={3} step={0.5} value={coeffB} onChange={(e) => setCoeffB(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between"><span>Point x</span><span className="font-mono text-amber-300">{fmtNum(probeX, 2)}</span></div>
              <input type="range" min={-2.5} max={2.5} step={0.1} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>

            <div className="flex gap-3 pt-1">
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showOriginals} onChange={(e) => setShowOriginals(e.target.checked)} className="accent-cyan-400" />Originals</label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showDerivs} onChange={(e) => setShowDerivs(e.target.checked)} className="accent-emerald-400" />Derivatives</label>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5 text-emerald-100">
            <div className="font-bold uppercase tracking-wider text-emerald-300">Linearity Check at x = {fmtNum(probeX, 2)}</div>
            <div>f&apos;(x) = {fmtNum(slopeF, 3)}, g&apos;(x) = {fmtNum(slopeG, 3)}</div>
            <div className="font-mono font-bold text-white">
              ({fmtNum(coeffA, 1)})({fmtNum(slopeF, 3)}) {op} ({fmtNum(coeffB, 1)})({fmtNum(slopeG, 3)}) = {fmtNum(slopeH, 3)}
            </div>
            <div className="text-[11px] text-slate-300">
              Combined height h(x) = {fmtNum(valH, 3)} (from a·{fmtNum(valF, 2)} {op} b·{fmtNum(valG, 2)}). Switching <InlineMath math="g(x)=1" /> demonstrates constant-shift invariance!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
