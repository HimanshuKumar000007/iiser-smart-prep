import React, { useMemo, useState } from 'react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type LogPresetId = 'x_pow_x' | 'x_pow_sin' | 'powered_quot' | 'real_power';

export const LogDiffStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<LogPresetId>('x_pow_x');
  const [realR, setRealR] = useState<number>(Math.PI);
  const [probeX, setProbeX] = useState<number>(1.5);

  const info = useMemo(() => {
    if (presetId === 'x_pow_x') {
      const fn = (x: number) => (x > 1e-4 ? Math.pow(x, x) : null);
      const df = (x: number) => (x > 1e-4 ? Math.pow(x, x) * (1 + Math.log(x)) : null);
      return {
        origTex: String.raw`y = x^x \quad (x > 0)`,
        lnTex: String.raw`\ln y = x \ln x`,
        diffEqTex: String.raw`\frac{y'}{y} = 1\cdot \ln x + x \cdot \frac{1}{x} = 1 + \ln x`,
        finalTex: String.raw`y' = x^x(1 + \ln x)`,
        domainNote: 'Strictly requires x > 0 for ln(x); notice minimum occurs where 1 + ln x = 0 ⇒ x = 1/e ≈ 0.368!',
        fn,
        df,
        fx: fn(probeX),
        dfx: df(probeX),
        breaks: [0],
      };
    }

    if (presetId === 'x_pow_sin') {
      const fn = (x: number) => (x > 1e-4 ? Math.pow(x, Math.sin(x)) : null);
      const df = (x: number) =>
        x > 1e-4 ? Math.pow(x, Math.sin(x)) * (Math.cos(x) * Math.log(x) + Math.sin(x) / x) : null;
      return {
        origTex: String.raw`y = x^{\sin x} \quad (x > 0)`,
        lnTex: String.raw`\ln y = \sin x \cdot \ln x`,
        diffEqTex: String.raw`\frac{y'}{y} = \cos x\ln x + \frac{\sin x}{x}`,
        finalTex: String.raw`y' = x^{\sin x}\!\left(\cos x\ln x + \frac{\sin x}{x}\right)`,
        domainNote: 'Requires x > 0 so ln x and x^{sin x} stay well-defined.',
        fn,
        df,
        fx: fn(probeX),
        dfx: df(probeX),
        breaks: [0],
      };
    }

    if (presetId === 'powered_quot') {
      // y = (x^2 * (x+1)) / sqrt(x+2) on x > 0 (all factors positive)
      const fn = (x: number) => (x > 0 ? (x * x * (x + 1)) / Math.sqrt(x + 2) : null);
      const df = (x: number) => {
        if (x <= 0) return null;
        const y = (x * x * (x + 1)) / Math.sqrt(x + 2);
        return y * (2 / x + 1 / (x + 1) - 1 / (2 * (x + 2)));
      };
      return {
        origTex: String.raw`y = \frac{x^2(x+1)}{\sqrt{x+2}} \quad (x > 0)`,
        lnTex: String.raw`\ln y = 2\ln x + \ln(x+1) - \tfrac{1}{2}\ln(x+2)`,
        diffEqTex: String.raw`\frac{y'}{y} = \frac{2}{x} + \frac{1}{x+1} - \frac{1}{2(x+2)}`,
        finalTex: String.raw`y' = y\left(\frac{2}{x} + \frac{1}{x+1} - \frac{1}{2(x+2)}\right)`,
        domainNote: 'At x = 0, y = 0 so ln y cannot be applied directly there — yet ordinary product/quotient differentiation shows y\'(0) = 0!',
        fn,
        df,
        fx: fn(probeX),
        dfx: df(probeX),
        breaks: [0],
      };
    }

    // Real power x^r
    const fn = (x: number) => (x > 1e-4 ? Math.pow(x, realR) : null);
    const df = (x: number) => (x > 1e-4 ? realR * Math.pow(x, realR - 1) : null);
    return {
      origTex: String.raw`y = x^{${fmtNum(realR, 2)}} \quad (x > 0)`,
      lnTex: String.raw`\ln y = ${fmtNum(realR, 2)}\,\ln x`,
      diffEqTex: String.raw`\frac{y'}{y} = \frac{${fmtNum(realR, 2)}}{x}`,
      finalTex: String.raw`y' = ${fmtNum(realR, 2)}x^{${fmtNum(realR - 1, 2)}}`,
      domainNote: 'Proves the real-exponent Power Rule for ANY irrational/real r (x > 0).',
      fn,
      df,
      fx: fn(probeX),
      dfx: df(probeX),
      breaks: [0],
    };
  }, [presetId, realR, probeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 11
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Logarithmic Differentiation Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['x_pow_x', 'xˣ'],
            ['x_pow_sin', 'x^(sin x)'],
            ['powered_quot', 'x²(x+1)/√(x+2)'],
            ['real_power', 'General xʳ (r real)'],
          ] as [LogPresetId, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setPresetId(id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* 4-Stage Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
        {[
          ['1. Original', info.origTex],
          ['2. Natural Log', info.lnTex],
          ['3. Differentiate', info.diffEqTex],
          ['4. Multiply by y', info.finalTex],
        ].map(([title, tex]) => (
          <div key={title} className="rounded-xl bg-[#0D152B] border border-white/10 p-3 overflow-x-auto">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 mb-1">{title}</div>
            <InlineMath math={tex} className="text-white" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              { fn: info.fn, color: '#38BDF8', breaks: info.breaks, width: 2.5 },
              { fn: info.df, color: '#34D399', breaks: info.breaks, width: 2, dashed: true },
            ]}
            markers={info.fx !== null ? [{ x: probeX, y: info.fx, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.2}
            initialCenterX={1.6}
            initialCenterY={2.0}
            viewKey={presetId}
            ariaLabel="Logarithmic differentiation curve and derivative"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          {presetId === 'real_power' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-300">Real exponent r</span>
                <span className="font-mono font-bold text-cyan-300">{fmtNum(realR, 2)}</span>
              </div>
              <input type="range" min={-2} max={4} step={0.14} value={realR} onChange={(e) => setRealR(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>
          )}

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Evaluate at x (&gt; 0)</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(probeX, 2)}</span>
            </div>
            <input type="range" min={0.15} max={2.8} step={0.05} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1 text-emerald-100">
            <div><strong>y({fmtNum(probeX, 2)}) = </strong>{info.fx !== null ? fmtNum(info.fx, 4) : 'undefined'}</div>
            <div><strong>y&apos;({fmtNum(probeX, 2)}) = </strong>{info.dfx !== null ? fmtNum(info.dfx, 4) : 'undefined'}</div>
            <div className="text-[11px] text-amber-200 pt-1">{info.domainNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
