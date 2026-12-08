import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { evalPolyWithDerivatives } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

export const PolyPowerExplorerLab: React.FC = () => {
  const [mode, setMode] = useState<'poly' | 'power'>('poly');
  const [c3, setC3] = useState<number>(1);
  const [c2, setC2] = useState<number>(0);
  const [c1, setC1] = useState<number>(-3);
  const [c0, setC0] = useState<number>(0);
  const [powerR, setPowerR] = useState<number>(0.5);
  const [probeX, setProbeX] = useState<number>(1.2);

  const evalData = useMemo(() => {
    if (mode === 'poly') {
      const coeffs = [c0, c1, c2, c3];
      const fn = (x: number) => evalPolyWithDerivatives(coeffs, x).f;
      const df = (x: number) => evalPolyWithDerivatives(coeffs, x).f1;
      const pt = evalPolyWithDerivatives(coeffs, probeX);
      const terms = [
        c3 !== 0 ? `${fmtNum(3 * c3, 2)}x²` : null,
        c2 !== 0 ? `${fmtNum(2 * c2, 2)}x` : null,
        c1 !== 0 ? `${fmtNum(c1, 2)}` : null,
      ].filter(Boolean);
      return {
        fn,
        df,
        breaks: [] as number[],
        fx: pt.f,
        dfx: pt.f1,
        domainMsg: 'ℝ (every polynomial is continuous & infinitely differentiable everywhere)',
        derivFormula: terms.length ? `P'(x) = ${terms.join(' + ').replace(/\+ -/g, '- ')}` : "P'(x) = 0",
      };
    }

    // Power x^r domain validation
    const isNegInt = Number.isInteger(powerR) && powerR < 0;
    const isPosInt = Number.isInteger(powerR) && powerR >= 0;
    const isCbrt = Math.abs(powerR - 1 / 3) < 0.05;
    const effectiveR = isCbrt ? 1 / 3 : powerR;

    const fn = (x: number): number | null => {
      if (isPosInt) return Math.pow(x, effectiveR);
      if (isNegInt) return Math.abs(x) < 1e-4 ? null : Math.pow(x, effectiveR);
      if (isCbrt) return x >= 0 ? Math.cbrt(x) : -Math.cbrt(-x);
      return x >= 0 ? Math.pow(x, effectiveR) : null;
    };

    const df = (x: number): number | null => {
      if (effectiveR === 0) return 0;
      if (isPosInt) return effectiveR * Math.pow(x, effectiveR - 1);
      if (isNegInt) return Math.abs(x) < 1e-4 ? null : effectiveR * Math.pow(x, effectiveR - 1);
      if (isCbrt) return Math.abs(x) < 1e-4 ? null : (1 / 3) * Math.pow(Math.abs(x), -2 / 3);
      return x > 1e-4 ? effectiveR * Math.pow(x, effectiveR - 1) : null;
    };

    const domMsg = isPosInt
      ? 'Domain: ℝ, Derivative finite on ℝ.'
      : isNegInt
      ? 'Domain: ℝ \\ {0} (vertical asymptote at x = 0).'
      : isCbrt
      ? 'Domain of x^(1/3): ℝ, but finite derivative only on ℝ \\ {0} (vertical tangent at 0).'
      : 'Even/general power x^r requires x ≥ 0 (derivative finite on x > 0).';

    return {
      fn,
      df,
      breaks: isPosInt ? [] : [0],
      fx: fn(probeX),
      dfx: df(probeX),
      domainMsg: domMsg,
      derivFormula: `d/dx[x^(${fmtNum(effectiveR, 2)})] = ${fmtNum(effectiveR, 2)}·x^(${fmtNum(effectiveR - 1, 2)})`,
    };
  }, [mode, c0, c1, c2, c3, powerR, probeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 05
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">Polynomial &amp; Power Rule Explorer</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('poly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              mode === 'poly' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            Cubic Polynomial
          </button>
          <button
            type="button"
            onClick={() => setMode('power')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              mode === 'power' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            Power Function xʳ
          </button>
          <button
            type="button"
            onClick={() => {
              setC3(1);
              setC2(0);
              setC1(-3);
              setC0(0);
              setPowerR(0.5);
              setProbeX(1.2);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              { fn: evalData.fn, color: '#38BDF8', breaks: evalData.breaks, width: 2.5 },
              { fn: evalData.df, color: '#34D399', breaks: evalData.breaks, width: 2, dashed: true },
            ]}
            segments={
              evalData.fx !== null && evalData.dfx !== null
                ? [
                    {
                      x1: probeX - 1.4,
                      y1: evalData.fx - 1.4 * evalData.dfx,
                      x2: probeX + 1.4,
                      y2: evalData.fx + 1.4 * evalData.dfx,
                      color: '#FBBF24',
                      width: 2,
                    },
                  ]
                : []
            }
            markers={evalData.fx !== null ? [{ x: probeX, y: evalData.fx, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.8}
            initialCenterX={0}
            initialCenterY={0}
            viewKey={mode}
            ariaLabel="Polynomial and power function derivative graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          {mode === 'poly' ? (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 grid grid-cols-2 gap-3">
              {[
                ['a₃ (x³)', c3, setC3],
                ['a₂ (x²)', c2, setC2],
                ['a₁ (x)', c1, setC1],
                ['a₀ (const)', c0, setC0],
              ].map(([lbl, val, setter]) => (
                <div key={lbl as string}>
                  <label className="text-slate-400 block mb-1">{lbl as string}</label>
                  <input
                    type="number"
                    step={0.5}
                    value={val as number}
                    onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
              <span className="text-slate-300 font-semibold block">Select Exponent r in xʳ</span>
              <div className="flex flex-wrap gap-1.5">
                {[3, 2, -1, -3, 0.5, 1 / 3].map((rVal) => (
                  <button
                    key={rVal}
                    type="button"
                    onClick={() => setPowerR(rVal)}
                    className={`px-2.5 py-1 rounded-lg border font-mono cursor-pointer ${
                      Math.abs(powerR - rVal) < 0.02
                        ? 'bg-amber-500 text-black border-amber-400 font-bold'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    {rVal === 0.5 ? '1/2 (√x)' : Math.abs(rVal - 1 / 3) < 0.02 ? '1/3' : String(rVal)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Probe x =</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(probeX, 2)}</span>
            </div>
            <input
              type="range"
              min={-2.5}
              max={3.0}
              step={0.1}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5 text-cyan-100">
            <div className="font-mono font-bold text-white">{evalData.derivFormula}</div>
            <div>
              At x = {fmtNum(probeX, 2)}:{' '}
              <strong>
                f(x) = {evalData.fx !== null ? fmtNum(evalData.fx, 3) : 'undefined'}, f&apos;(x) ={' '}
                {evalData.dfx !== null ? fmtNum(evalData.dfx, 3) : 'undefined'}
              </strong>
            </div>
            <div className="text-[11px] opacity-90">{evalData.domainMsg}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
