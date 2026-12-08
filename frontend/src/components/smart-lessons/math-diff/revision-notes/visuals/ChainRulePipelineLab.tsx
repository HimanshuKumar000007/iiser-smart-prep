import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { ExprNode, X, c, add, mul, powC, unary, differentiateAst, evalAst } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

interface ChainPreset {
  id: string;
  label: string;
  fullTex: string;
  uLabel: string;
  wLabel: string;
  yLabel: string;
  uAst: ExprNode;
  wFromU: (u: number) => number;
  dwDu: (u: number) => number;
  yFromW: (w: number) => number;
  dyDw: (w: number) => number;
  fullAst: ExprNode;
  xRange: [number, number];
  defaultX: number;
}

const CHAIN_PRESETS: ChainPreset[] = [
  {
    id: 'sine-exp',
    label: 'sin(e^(0.5x))',
    fullTex: String.raw`y = \sin\left(e^{0.5x}\right)`,
    uLabel: 'u = 0.5x',
    wLabel: 'w = eᵘ',
    yLabel: 'y = sin(w)',
    uAst: mul(c(0.5), X),
    wFromU: (u) => Math.exp(u),
    dwDu: (u) => Math.exp(u),
    yFromW: (w) => Math.sin(w),
    dyDw: (w) => Math.cos(w),
    fullAst: unary('sin', unary('exp', mul(c(0.5), X))),
    xRange: [-1.5, 2.2],
    defaultX: 0.8,
  },
  {
    id: 'ln-quad',
    label: 'ln(1 + x²)',
    fullTex: String.raw`y = \ln(1 + x^2)`,
    uLabel: 'u = x²',
    wLabel: 'w = 1 + u',
    yLabel: 'y = ln(w)',
    uAst: powC(X, 2),
    wFromU: (u) => 1 + u,
    dwDu: () => 1,
    yFromW: (w) => Math.log(w),
    dyDw: (w) => 1 / w,
    fullAst: unary('ln', add(c(1), powC(X, 2))),
    xRange: [-2.5, 2.5],
    defaultX: 1.5,
  },
  {
    id: 'cube-sin',
    label: '(1 + sin x)³',
    fullTex: String.raw`y = (1 + \sin x)^3`,
    uLabel: 'u = sin(x)',
    wLabel: 'w = 1 + u',
    yLabel: 'y = w³',
    uAst: unary('sin', X),
    wFromU: (u) => 1 + u,
    dwDu: () => 1,
    yFromW: (w) => w * w * w,
    dyDw: (w) => 3 * w * w,
    fullAst: powC(add(c(1), unary('sin', X)), 3),
    xRange: [-1.2, 2.2],
    defaultX: 0.5,
  },
  {
    id: 'sqrt-quad',
    label: '√(4 + x²)',
    fullTex: String.raw`y = \sqrt{4 + x^2}`,
    uLabel: 'u = x²',
    wLabel: 'w = 4 + u',
    yLabel: 'y = √w',
    uAst: powC(X, 2),
    wFromU: (u) => 4 + u,
    dwDu: () => 1,
    yFromW: (w) => Math.sqrt(w),
    dyDw: (w) => 1 / (2 * Math.sqrt(w)),
    fullAst: unary('sqrt', add(c(4), powC(X, 2))),
    xRange: [-3.0, 3.0],
    defaultX: 1.5,
  },
];

export const ChainRulePipelineLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('sine-exp');
  const preset = CHAIN_PRESETS.find((p) => p.id === presetId) ?? CHAIN_PRESETS[0];
  const [x0, setX0] = useState<number>(preset.defaultX);
  const [deltaX, setDeltaX] = useState<number>(0.05);

  const pipeline = useMemo(() => {
    const uDerivAst = differentiateAst(preset.uAst).derivativeAst;
    const fullDiff = differentiateAst(preset.fullAst);

    const uVal = evalAst(preset.uAst, x0).value ?? 0;
    const duDx = uDerivAst ? evalAst(uDerivAst, x0).value ?? 0 : 0;

    const wVal = preset.wFromU(uVal);
    const dwDu = preset.dwDu(uVal);

    const yVal = preset.yFromW(wVal);
    const dyDw = preset.dyDw(wVal);

    const chainProd = dyDw * dwDu * duDx;
    const astVerified = fullDiff.derivativeAst ? evalAst(fullDiff.derivativeAst, x0).value ?? chainProd : chainProd;

    // Linearized perturbations
    const duLin = duDx * deltaX;
    const dwLin = dwDu * duLin;
    const dyLin = dyDw * dwLin;

    return {
      uVal,
      wVal,
      yVal,
      duDx,
      dwDu,
      dyDw,
      chainProd,
      astVerified,
      fullDerivTex: fullDiff.derivativeTex,
      duLin,
      dwLin,
      dyLin,
    };
  }, [preset, x0, deltaX]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 06 Lab · Nested Composite Multiplier Engine
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            3-Layer Chain Rule Pipeline: dy/dx = (dy/dw)·(dw/du)·(du/dx)
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {CHAIN_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setX0(p.defaultX);
              }}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                presetId === p.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Pipeline Diagram */}
      <div className="bg-[#090D22] p-3 rounded-xl border border-white/10">
        <svg viewBox="0 0 680 155" className="w-full h-auto select-none font-mono">
          {/* Connecting Arrows */}
          <line x1="125" y1="68" x2="188" y2="68" stroke="#38bdf8" strokeWidth={2.2} />
          <polygon points="188,63 198,68 188,73" fill="#38bdf8" />

          <line x1="305" y1="68" x2="368" y2="68" stroke="#10b981" strokeWidth={2.2} />
          <polygon points="368,63 378,68 368,73" fill="#10b981" />

          <line x1="485" y1="68" x2="548" y2="68" stroke="#f59e0b" strokeWidth={2.2} />
          <polygon points="548,63 558,68 548,73" fill="#f59e0b" />

          {/* Edge Rate Labels */}
          <text x="160" y="54" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">
            × du/dx
          </text>
          <text x="160" y="88" textAnchor="middle" fill="#bae6fd" fontSize="10">
            {fmtNum(pipeline.duDx, 3)}
          </text>

          <text x="340" y="54" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="bold">
            × dw/du
          </text>
          <text x="340" y="88" textAnchor="middle" fill="#a7f3d0" fontSize="10">
            {fmtNum(pipeline.dwDu, 3)}
          </text>

          <text x="520" y="54" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">
            × dy/dw
          </text>
          <text x="520" y="88" textAnchor="middle" fill="#fde68a" fontSize="10">
            {fmtNum(pipeline.dyDw, 3)}
          </text>

          {/* Node 1: x */}
          <rect x="18" y="34" width="106" height="68" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth={1.6} />
          <text x="71" y="54" textAnchor="middle" fill="#94a3b8" fontSize="10">
            Input x
          </text>
          <text x="71" y="73" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
            {fmtNum(x0, 2)}
          </text>
          <text x="71" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
            δx = +{fmtNum(deltaX, 2)}
          </text>

          {/* Node 2: u */}
          <rect x="198" y="34" width="106" height="68" rx="12" fill="#082f49" stroke="#38bdf8" strokeWidth={1.6} />
          <text x="251" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="10">
            {preset.uLabel}
          </text>
          <text x="251" y="73" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
            {fmtNum(pipeline.uVal, 3)}
          </text>
          <text x="251" y="90" textAnchor="middle" fill="#bae6fd" fontSize="9.5">
            δu ≈ {fmtNum(pipeline.duLin, 3)}
          </text>

          {/* Node 3: w */}
          <rect x="378" y="34" width="106" height="68" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth={1.6} />
          <text x="431" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="10">
            {preset.wLabel}
          </text>
          <text x="431" y="73" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
            {fmtNum(pipeline.wVal, 3)}
          </text>
          <text x="431" y="90" textAnchor="middle" fill="#a7f3d0" fontSize="9.5">
            δw ≈ {fmtNum(pipeline.dwLin, 3)}
          </text>

          {/* Node 4: y */}
          <rect x="558" y="34" width="106" height="68" rx="12" fill="#451a03" stroke="#f59e0b" strokeWidth={1.6} />
          <text x="611" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10">
            {preset.yLabel}
          </text>
          <text x="611" y="73" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
            {fmtNum(pipeline.yVal, 3)}
          </text>
          <text x="611" y="90" textAnchor="middle" fill="#fde68a" fontSize="9.5">
            δy ≈ {fmtNum(pipeline.dyLin, 3)}
          </text>

          {/* Bottom Summary Bar */}
          <text x="340" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">
            Total Product: ({fmtNum(pipeline.dyDw, 3)}) · ({fmtNum(pipeline.dwDu, 3)}) · ({fmtNum(pipeline.duDx, 3)}) = {fmtNum(pipeline.chainProd, 4)}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-xs font-mono">
        <div className="md:col-span-6 p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-cyan-300 font-bold">Input x₀:</span>
              <span className="text-white font-bold">{fmtNum(x0, 2)}</span>
            </div>
            <input
              type="range"
              min={preset.xRange[0]}
              max={preset.xRange[1]}
              step="0.05"
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-amber-300 font-bold">Small Nudge δx:</span>
              <span className="text-white font-bold">{fmtNum(deltaX, 2)}</span>
            </div>
            <input
              type="range"
              min="0.01"
              max="0.2"
              step="0.01"
              value={deltaX}
              onChange={(e) => setDeltaX(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="md:col-span-6 p-2.5 rounded-xl bg-black/50 border border-cyan-500/25 overflow-x-auto">
          <BlockMath math={`${preset.fullTex} \\implies \\frac{dy}{dx} = ${pipeline.fullDerivTex}`} className="!my-1 !py-2" />
          <div className="text-[11px] text-emerald-300 text-center pt-1">
            AST Verified dy/dx at x₀ = {fmtNum(pipeline.astVerified, 5)}
          </div>
        </div>
      </div>
    </div>
  );
};
