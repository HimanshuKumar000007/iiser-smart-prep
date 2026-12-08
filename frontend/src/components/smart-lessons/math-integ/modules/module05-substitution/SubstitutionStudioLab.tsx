import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { differentiateAst, X, c, add, powC, unary, evalAst } from '../../../math-diff/diffEngine';
import { verifyAntiderivativeSymbolic } from '../../integEngine';
import { InlineMath } from '../../MathView';

interface SubPreset {
  id: string;
  label: string;
  integrandTex: string;
  innerChoiceOk: { label: string; uTex: string; duTex: string; uAst: typeof X; transformedTex: string; antiTex: string; isValid: boolean; reason: string }[];
  antiAst: typeof X;
  f: (x: number) => number;
  F: (x: number) => number;
}

const SUB_PRESETS: SubPreset[] = [
  {
    id: 'rational_log',
    label: '2x / (1 + x²)',
    integrandTex: String.raw`\int \frac{2x}{1 + x^2}\,dx`,
    innerChoiceOk: [
      {
        label: 'u = 1 + x² (Valid!)',
        uTex: 'u = 1 + x^2',
        duTex: 'du = 2x\\,dx',
        uAst: add(c(1), powC(X, 2)),
        transformedTex: String.raw`\int \frac{1}{u}\,du`,
        antiTex: String.raw`\ln(1 + x^2) + C`,
        isValid: true,
        reason: 'Denominator derivative 2x appears cleanly in numerator → simplifies to ∫(1/u)du.',
      },
      {
        label: 'u = 2x (Ineffective)',
        uTex: 'u = 2x',
        duTex: 'du = 2\\,dx',
        uAst: add(X, X),
        transformedTex: String.raw`\frac{1}{2}\int \frac{u}{1 + u^2/4}\,du`,
        antiTex: String.raw`\text{Does not simplify denominator } 1+x^2`,
        isValid: false,
        reason: 'Linear rescaling leaves the quadratic rational form unchanged.',
      },
    ],
    antiAst: unary('ln', add(c(1), powC(X, 2))),
    f: (x) => (2 * x) / (1 + x * x),
    F: (x) => Math.log(1 + x * x),
  },
  {
    id: 'exp_quad',
    label: '2x · e^(x²)',
    integrandTex: String.raw`\int 2x\,e^{x^2}\,dx`,
    innerChoiceOk: [
      {
        label: 'u = x² (Valid!)',
        uTex: 'u = x^2',
        duTex: 'du = 2x\\,dx',
        uAst: powC(X, 2),
        transformedTex: String.raw`\int e^u\,du`,
        antiTex: String.raw`e^{x^2} + C`,
        isValid: true,
        reason: 'du = 2x dx absorbs the algebraic factor 2x exactly!',
      },
      {
        label: 'u = eˣ (Ineffective)',
        uTex: 'u = e^x',
        duTex: 'du = e^x\\,dx',
        uAst: unary('exp', X),
        transformedTex: String.raw`\text{Leaves } x^2 \text{ uneliminated}`,
        antiTex: String.raw`\text{Cannot absorb } e^{x^2}`,
        isValid: false,
        reason: 'Inner exponent is x², not x.',
      },
    ],
    antiAst: unary('exp', powC(X, 2)),
    f: (x) => 2 * x * Math.exp(x * x),
    F: (x) => Math.exp(x * x),
  },
  {
    id: 'non_elem',
    label: 'e^(−x²) [Non-elementary!]',
    integrandTex: String.raw`\int e^{-x^2}\,dx`,
    innerChoiceOk: [
      {
        label: 'u = −x² (Missing x factor!)',
        uTex: 'u = -x^2',
        duTex: 'du = -2x\\,dx',
        uAst: unary('neg', powC(X, 2)),
        transformedTex: String.raw`\text{Cannot invent } 1/x \text{ as constant!}`,
        antiTex: String.raw`\text{No elementary antiderivative}`,
        isValid: false,
        reason: 'No x factor is present to form du = -2x dx; e^(-x²) has no elementary antiderivative!',
      },
    ],
    antiAst: X,
    f: (x) => Math.exp(-x * x),
    F: (x) => Math.exp(-x * x),
  },
];

export const SubstitutionStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('rational_log');
  const [choiceIdx, setChoiceIdx] = useState<number>(0);

  const preset = SUB_PRESETS.find((p) => p.id === presetId) ?? SUB_PRESETS[0];
  const uChoice = preset.innerChoiceOk[choiceIdx] ?? preset.innerChoiceOk[0];

  const symbolicInfo = useMemo(() => {
    const innerDiff = differentiateAst(uChoice.uAst);
    const antiVerify =
      uChoice.isValid && presetId !== 'non_elem'
        ? verifyAntiderivativeSymbolic(preset.antiAst, preset.f, [-1, 0.5, 1.5])
        : null;
    return { innerDiff, antiVerify };
  }, [preset, uChoice, presetId]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 05
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Reverse Chain Rule and Substitution Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUB_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setChoiceIdx(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {preset.innerChoiceOk.map((ch, idx) => (
          <button
            key={ch.label}
            type="button"
            onClick={() => setChoiceIdx(idx)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
              choiceIdx === idx ? 'bg-cyan-500/25 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            {ch.label}
          </button>
        ))}
      </div>

      {/* Transformation Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
        {[
          ['1. Integral', preset.integrandTex],
          ['2. Inner u = g(x)', uChoice.uTex],
          ['3. AST du/dx', `u'(x) = ${symbolicInfo.innerDiff.derivativeTex}`],
          ['4. Transformed', uChoice.transformedTex],
          ['5. Result in x', uChoice.antiTex],
        ].map(([t, tex]) => (
          <div key={t} className="rounded-xl bg-[#0D152B] border border-white/10 p-3 overflow-x-auto">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 mb-1">{t}</div>
            <InlineMath math={tex} className="text-white" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              { fn: preset.f, color: '#A78BFA', width: 2.2, dashed: true },
              ...(presetId !== 'non_elem' ? [{ fn: preset.F, color: '#38BDF8', width: 2.6 }] : []),
            ]}
            initialHalfSpan={3.2}
            initialCenterX={0}
            initialCenterY={1}
            viewKey={presetId}
          />
          <div className="flex gap-4 text-[11px] text-slate-400 mt-2">
            <span className="text-violet-300">- - Integrand f(x)</span>
            {presetId !== 'non_elem' && <span className="text-cyan-300">■ Antiderivative F(x)</span>}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div
            className={`rounded-xl border p-4 space-y-1.5 ${
              uChoice.isValid ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-100' : 'bg-rose-500/10 border-rose-400/30 text-rose-100'
            }`}
          >
            <div className="font-bold uppercase tracking-wider">
              {uChoice.isValid ? 'Valid Substitution Pipeline' : 'Limitation / Invalid Substitution'}
            </div>
            <p className="leading-relaxed">{uChoice.reason}</p>
          </div>
          {symbolicInfo.antiVerify && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1 text-slate-200">
              <div className="font-bold text-cyan-300">Symbolic Verification (F&apos;(x) = f(x))</div>
              <div>
                <InlineMath math={String.raw`F'(x) = ${symbolicInfo.antiVerify.derivativeTex}`} />
              </div>
              <div className="text-[11px] text-emerald-300">
                {symbolicInfo.antiVerify.verified ? 'Verified exactly across domain points.' : ''}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
