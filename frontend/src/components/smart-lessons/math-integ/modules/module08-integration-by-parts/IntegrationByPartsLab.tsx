import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { InlineMath } from '../../MathView';

type PartsPreset = 'x_ex' | 'x_cosx' | 'ln_x' | 'arctan_x' | 'ex_cosx';

export const IntegrationByPartsLab: React.FC = () => {
  const [preset, setPreset] = useState<PartsPreset>('x_ex');
  const [swapChoice, setSwapChoice] = useState<boolean>(false);

  const info = useMemo(() => {
    if (preset === 'x_ex') {
      if (!swapChoice) {
        return {
          origTex: String.raw`\int x e^x\,dx`,
          uTex: 'u = x',
          dvTex: String.raw`dv = e^x\,dx`,
          duTex: 'du = dx',
          vTex: 'v = e^x',
          remTex: String.raw`x e^x - \int e^x\,dx`,
          finalTex: String.raw`e^x(x - 1) + C`,
          verdict: 'Effective ILATE Choice: differentiating x lowers degree to 1, simplifying the remaining integral!',
          simpler: true,
          f: (x: number) => x * Math.exp(x),
          F: (x: number) => Math.exp(x) * (x - 1),
          breaks: [] as number[],
        };
      }
      return {
        origTex: String.raw`\int x e^x\,dx`,
        uTex: 'u = e^x',
        dvTex: 'dv = x\\,dx',
        duTex: String.raw`du = e^x\,dx`,
        vTex: String.raw`v = \frac{x^2}{2}`,
        remTex: String.raw`\frac{x^2}{2}e^x - \int \frac{x^2}{2}e^x\,dx`,
        finalTex: String.raw`\text{More complicated! Power increased } x \to x^2`,
        verdict: 'Poor Choice: reverse u/dv raises algebraic degree from x to x² instead of simplifying.',
        simpler: false,
        f: (x: number) => x * Math.exp(x),
        F: (x: number) => Math.exp(x) * (x - 1),
        breaks: [] as number[],
      };
    }

    if (preset === 'x_cosx') {
      return {
        origTex: String.raw`\int x \cos x\,dx`,
        uTex: swapChoice ? String.raw`u = \cos x` : 'u = x',
        dvTex: swapChoice ? String.raw`dv = x\,dx` : String.raw`dv = \cos x\,dx`,
        duTex: swapChoice ? String.raw`du = -\sin x\,dx` : 'du = dx',
        vTex: swapChoice ? String.raw`v = \frac{x^2}{2}` : String.raw`v = \sin x`,
        remTex: swapChoice
          ? String.raw`\frac{x^2}{2}\cos x + \int \frac{x^2}{2}\sin x\,dx`
          : String.raw`x\sin x - \int \sin x\,dx`,
        finalTex: swapChoice ? String.raw`\text{Raises degree to } x^2` : String.raw`x\sin x + \cos x + C`,
        verdict: swapChoice
          ? 'Poor Choice: differentiating cos x increases x → x².'
          : 'Clean Simplification: (x sin x + cos x)\' = sin x + x cos x - sin x = x cos x!',
        simpler: !swapChoice,
        f: (x: number) => x * Math.cos(x),
        F: (x: number) => x * Math.sin(x) + Math.cos(x),
        breaks: [] as number[],
      };
    }

    if (preset === 'ln_x') {
      return {
        origTex: String.raw`\int 1\cdot\ln x\,dx\;(x>0)`,
        uTex: String.raw`u = \ln x`,
        dvTex: String.raw`dv = 1\,dx`,
        duTex: String.raw`du = \frac{1}{x}\,dx`,
        vTex: 'v = x',
        remTex: String.raw`x\ln x - \int x\cdot\frac{1}{x}\,dx`,
        finalTex: String.raw`x\ln x - x + C`,
        verdict: 'Classic "1·f(x)" trick: u = ln x eliminates the logarithm cleanly upon differentiating!',
        simpler: true,
        f: (x: number) => (x > 1e-4 ? Math.log(x) : null),
        F: (x: number) => (x > 1e-4 ? x * Math.log(x) - x : null),
        breaks: [0],
      };
    }

    if (preset === 'arctan_x') {
      return {
        origTex: String.raw`\int 1\cdot\arctan x\,dx`,
        uTex: String.raw`u = \arctan x`,
        dvTex: String.raw`dv = 1\,dx`,
        duTex: String.raw`du = \frac{dx}{1+x^2}`,
        vTex: 'v = x',
        remTex: String.raw`x\arctan x - \int \frac{x}{1+x^2}\,dx`,
        finalTex: String.raw`x\arctan x - \frac{1}{2}\ln(1+x^2) + C`,
        verdict: 'Turns inverse trig integral into a direct logarithmic substitution!',
        simpler: true,
        f: (x: number) => Math.atan(x),
        F: (x: number) => x * Math.atan(x) - 0.5 * Math.log(1 + x * x),
        breaks: [] as number[],
      };
    }

    // Cyclic e^x cos x
    return {
      origTex: String.raw`I = \int e^x \cos x\,dx`,
      uTex: String.raw`\text{Apply IBP twice (cyclic)}`,
      dvTex: String.raw`e^x\cos x\text{ reproduces } -I`,
      duTex: String.raw`I = e^x\sin x + e^x\cos x - I`,
      vTex: String.raw`2I = e^x(\sin x + \cos x)`,
      remTex: String.raw`I + I = e^x(\sin x + \cos x)`,
      finalTex: String.raw`\frac{e^x(\sin x + \cos x)}{2} + C`,
      verdict: 'Cyclic Integration by Parts: applying IBP twice consistently reproduces -I so solving algebraically gives 2I!',
      simpler: true,
      f: (x: number) => Math.exp(x) * Math.cos(x),
      F: (x: number) => 0.5 * Math.exp(x) * (Math.sin(x) + Math.cos(x)),
      breaks: [] as number[],
    };
  }, [preset, swapChoice]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 08
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Integration by Parts Studio (u vs dv Selector)
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['x_ex', '∫ x eˣ dx'],
            ['x_cosx', '∫ x cos(x) dx'],
            ['ln_x', '∫ ln(x) dx'],
            ['arctan_x', '∫ arctan(x) dx'],
            ['ex_cosx', '∫ eˣ cos(x) dx [Cyclic]'],
          ] as [PartsPreset, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setPreset(k);
              setSwapChoice(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              preset === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {(preset === 'x_ex' || preset === 'x_cosx') && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSwapChoice(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              !swapChoice ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            Recommended Choice (u = x)
          </button>
          <button
            type="button"
            onClick={() => setSwapChoice(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              swapChoice ? 'bg-rose-500/20 border-rose-400 text-rose-200' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            Swap Choice (See Why It Worsens!)
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              { fn: info.f, color: '#A78BFA', breaks: info.breaks, width: 2.2, dashed: true },
              ...(info.simpler ? [{ fn: info.F, color: '#38BDF8', breaks: info.breaks, width: 2.6 }] : []),
            ]}
            initialHalfSpan={3.2}
            initialCenterX={preset === 'ln_x' ? 1.5 : 0}
            viewKey={`${preset}-${swapChoice}`}
          />
        </div>

        <div className="lg:col-span-5 space-y-2.5 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3 text-white overflow-x-auto">
              <div className="text-[10px] text-cyan-300 uppercase font-bold">Choose u, dv</div>
              <div><InlineMath math={info.uTex} /></div>
              <div><InlineMath math={info.dvTex} /></div>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3 text-white overflow-x-auto">
              <div className="text-[10px] text-emerald-300 uppercase font-bold">Compute du, v</div>
              <div><InlineMath math={info.duTex} /></div>
              <div><InlineMath math={info.vTex} /></div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3.5 text-white overflow-x-auto space-y-1">
            <div className="text-[10px] text-slate-400 uppercase font-bold">uv − ∫v du Substitution</div>
            <div><InlineMath math={info.remTex} /></div>
            <div className="text-cyan-300 pt-1"><InlineMath math={info.finalTex} /></div>
          </div>

          <div
            className={`rounded-xl border p-3.5 leading-relaxed ${
              info.simpler ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-100' : 'bg-rose-500/10 border-rose-400/25 text-rose-100'
            }`}
          >
            {info.verdict}
          </div>
        </div>
      </div>
    </div>
  );
};
