import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import {
  ExprNode,
  X,
  c,
  add,
  mul,
  powC,
  unary,
  astToTex,
  differentiateAst,
  evalAst,
} from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface ChainPreset {
  id: string;
  label: string;
  layers: { name: string; tex: string; expr: ExprNode }[];
  ast: ExprNode;
  xDefault: number;
  xMin: number;
  xMax: number;
}

const CHAIN_PRESETS: ChainPreset[] = [
  {
    id: 'sin_x2',
    label: 'sin(x²)',
    layers: [
      { name: 'Inner g(x)', tex: 'x^2', expr: powC(X, 2) },
      { name: 'Outer f(u)', tex: String.raw`\sin(u)`, expr: unary('sin', powC(X, 2)) },
    ],
    ast: unary('sin', powC(X, 2)),
    xDefault: 1.0,
    xMin: -2.2,
    xMax: 2.2,
  },
  {
    id: 'poly_pow5',
    label: '(3x² + 1)⁵',
    layers: [
      { name: 'Inner g(x)', tex: '3x^2 + 1', expr: add(mul(c(3), powC(X, 2)), c(1)) },
      { name: 'Outer f(u)', tex: 'u^5', expr: powC(add(mul(c(3), powC(X, 2)), c(1)), 5) },
    ],
    ast: powC(add(mul(c(3), powC(X, 2)), c(1)), 5),
    xDefault: 0.5,
    xMin: -1.1,
    xMax: 1.1,
  },
  {
    id: 'exp_sin_x2',
    label: 'e^(sin(x²)) [3 layers]',
    layers: [
      { name: 'Layer 1 h(x)', tex: 'x^2', expr: powC(X, 2) },
      { name: 'Layer 2 g(v)', tex: String.raw`\sin(x^2)`, expr: unary('sin', powC(X, 2)) },
      { name: 'Outer f(u)', tex: String.raw`e^{\sin(x^2)}`, expr: unary('exp', unary('sin', powC(X, 2))) },
    ],
    ast: unary('exp', unary('sin', powC(X, 2))),
    xDefault: 0.8,
    xMin: -2.0,
    xMax: 2.0,
  },
  {
    id: 'ln_cos_x',
    label: 'ln(cos(x))',
    layers: [
      { name: 'Inner g(x)', tex: String.raw`\cos x`, expr: unary('cos', X) },
      { name: 'Outer f(u)', tex: String.raw`\ln(\cos x)`, expr: unary('ln', unary('cos', X)) },
    ],
    ast: unary('ln', unary('cos', X)),
    xDefault: 0.5,
    xMin: -1.35,
    xMax: 1.35,
  },
];

export const ChainRuleStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('exp_sin_x2');
  const [probeX, setProbeX] = useState<number>(0.8);

  const preset = CHAIN_PRESETS.find((p) => p.id === presetId) ?? CHAIN_PRESETS[0];

  const diffData = useMemo(() => differentiateAst(preset.ast), [preset]);

  const evalData = useMemo(() => {
    const fRes = evalAst(preset.ast, probeX);
    const dRes =
      diffData.supported && diffData.derivativeAst
        ? evalAst(diffData.derivativeAst, probeX)
        : { value: null, domainOk: false };
    const layerValues = preset.layers.map((l) => ({
      ...l,
      val: evalAst(l.expr, probeX),
    }));
    return { fRes, dRes, layerValues };
  }, [preset, diffData, probeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 09
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Chain Rule and Function Composition Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setProbeX(preset.xDefault)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {CHAIN_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setProbeX(p.xDefault);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Expression Dependency Pipeline */}
      <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 overflow-x-auto">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          Live AST Composition Pipeline at x = {fmtNum(probeX, 2)}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono text-white">
            x = {fmtNum(probeX, 2)}
          </span>
          {evalData.layerValues.map((lv) => (
            <React.Fragment key={lv.name}>
              <span className="text-cyan-400">→</span>
              <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-cyan-100">
                <span className="text-[10px] text-cyan-300 block">{lv.name}</span>
                <InlineMath math={lv.tex} /> = <strong className="font-mono">{lv.val.domainOk && lv.val.value !== null ? fmtNum(lv.val.value, 3) : 'undefined'}</strong>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              {
                fn: (x) => {
                  const r = evalAst(preset.ast, x);
                  return r.domainOk ? r.value : null;
                },
                color: '#38BDF8',
                breaks: preset.id === 'ln_cos_x' ? [-Math.PI / 2, Math.PI / 2] : [],
                width: 2.5,
              },
              ...(diffData.supported && diffData.derivativeAst
                ? [
                    {
                      fn: (x: number) => {
                        const r = evalAst(diffData.derivativeAst!, x);
                        return r.domainOk ? r.value : null;
                      },
                      color: '#34D399',
                      breaks: preset.id === 'ln_cos_x' ? [-Math.PI / 2, Math.PI / 2] : [],
                      width: 2,
                      dashed: true,
                    },
                  ]
                : []),
            ]}
            markers={
              evalData.fRes.domainOk && evalData.fRes.value !== null
                ? [{ x: probeX, y: evalData.fRes.value, kind: 'filled', color: '#FBBF24' }]
                : []
            }
            initialHalfSpan={preset.id === 'poly_pow5' ? 1.8 : 3.0}
            initialCenterX={0}
            initialCenterY={preset.id === 'ln_cos_x' ? -0.5 : 1.0}
            viewKey={presetId}
            ariaLabel="Composite function and symbolic derivative graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Input x =</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(probeX, 2)}</span>
            </div>
            <input
              type="range"
              min={preset.xMin}
              max={preset.xMax}
              step={0.05}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="text-slate-400 font-semibold uppercase tracking-wider">Symbolic AST Derivative</div>
            <div className="text-white overflow-x-auto">
              <InlineMath math={String.raw`y = ${astToTex(preset.ast)}`} />
            </div>
            <div className="text-emerald-300 overflow-x-auto pt-1">
              <InlineMath math={String.raw`y' = ${diffData.derivativeTex}`} />
            </div>
            <div className="pt-1 font-mono text-amber-300">
              y&apos;({fmtNum(probeX, 2)}) = {evalData.dRes.domainOk && evalData.dRes.value !== null ? fmtNum(evalData.dRes.value, 4) : 'undefined'}
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1 text-cyan-100">
            <div className="font-bold uppercase tracking-wider text-cyan-300">Generated AST Rule Steps</div>
            {diffData.steps.map((st, idx) => (
              <div key={idx} className="text-[11px] font-mono">
                {idx + 1}. {st}
              </div>
            ))}
            {diffData.domainNotes.map((dn, idx) => (
              <div key={`dn-${idx}`} className="text-[11px] text-amber-300 pt-1">
                Domain: {dn}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
