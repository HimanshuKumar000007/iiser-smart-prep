import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import {
  ExprNode,
  X,
  c,
  add,
  mul,
  div,
  powC,
  unary,
  differentiateAst,
  evalAst,
} from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

interface PairPreset {
  id: string;
  label: string;
  uAst: ExprNode;
  vAst: ExprNode;
  uTex: string;
  vTex: string;
}

const PAIR_PRESETS: PairPreset[] = [
  {
    id: 'poly',
    label: '(x + 1) & (0.5x² + 1)',
    uAst: add(X, c(1)),
    vAst: add(mul(c(0.5), powC(X, 2)), c(1)),
    uTex: 'x + 1',
    vTex: String.raw`0.5x^2 + 1`,
  },
  {
    id: 'trig',
    label: 'x & (sin x + 2)',
    uAst: X,
    vAst: add(unary('sin', X), c(2)),
    uTex: 'x',
    vTex: String.raw`\sin x + 2`,
  },
  {
    id: 'exp',
    label: '√(x + 1) & e^(0.4x)',
    uAst: unary('sqrt', add(X, c(1))),
    vAst: unary('exp', mul(c(0.4), X)),
    uTex: String.raw`\sqrt{x + 1}`,
    vTex: String.raw`e^{0.4x}`,
  },
];

export const ProductQuotientRulesLab: React.FC = () => {
  const [mode, setMode] = useState<'product' | 'quotient'>('product');
  const [presetId, setPresetId] = useState<string>('poly');
  const [x0, setX0] = useState<number>(1.2);
  const [dx, setDx] = useState<number>(0.35);

  const preset = PAIR_PRESETS.find((p) => p.id === presetId) ?? PAIR_PRESETS[0];

  const analysis = useMemo(() => {
    const prodAst = mul(preset.uAst, preset.vAst);
    const quotAst = div(preset.uAst, preset.vAst);
    const uDeriv = differentiateAst(preset.uAst);
    const vDeriv = differentiateAst(preset.vAst);
    const prodDeriv = differentiateAst(prodAst);
    const quotDeriv = differentiateAst(quotAst);

    const u0 = evalAst(preset.uAst, x0).value ?? 1;
    const v0 = evalAst(preset.vAst, x0).value ?? 1;
    const u1 = evalAst(preset.uAst, x0 + dx).value ?? u0;
    const v1 = evalAst(preset.vAst, x0 + dx).value ?? v0;

    const du = u1 - u0;
    const dv = v1 - v0;

    const duDx = uDeriv.derivativeAst ? evalAst(uDeriv.derivativeAst, x0).value ?? 0 : 0;
    const dvDx = vDeriv.derivativeAst ? evalAst(vDeriv.derivativeAst, x0).value ?? 0 : 0;

    const exactProdPrime = prodDeriv.derivativeAst ? evalAst(prodDeriv.derivativeAst, x0).value ?? 0 : 0;
    const exactQuotPrime = quotDeriv.derivativeAst ? evalAst(quotDeriv.derivativeAst, x0).value ?? 0 : 0;

    const naiveProdTrap = duDx * dvDx;
    const swappedQuotTrap = (u0 * dvDx - duDx * v0) / (v0 * v0);

    return {
      u0,
      v0,
      du,
      dv,
      duDx,
      dvDx,
      exactProdPrime,
      exactQuotPrime,
      naiveProdTrap,
      swappedQuotTrap,
      prodTex: prodDeriv.derivativeTex,
      quotTex: quotDeriv.derivativeTex,
      deltaAreaTotal: u1 * v1 - u0 * v0,
      stripUDv: u0 * dv,
      stripVDu: v0 * du,
      cornerDuDv: du * dv,
    };
  }, [preset, x0, dx]);

  // Geometric Rectangle SVG dimensions
  const W = 400;
  const H = 240;
  const pad = 34;
  const maxU = Math.max(2.5, analysis.u0 + Math.abs(analysis.du) + 0.6);
  const maxV = Math.max(2.5, analysis.v0 + Math.abs(analysis.dv) + 0.6);
  const scaleX = (W - 2 * pad) / maxU;
  const scaleY = (H - 2 * pad) / maxV;

  const baseW = Math.max(12, analysis.u0 * scaleX);
  const baseH = Math.max(12, analysis.v0 * scaleY);
  const dW = Math.max(0, analysis.du * scaleX);
  const dH = Math.max(0, analysis.dv * scaleY);
  const originX = pad;
  const originY = H - pad;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 03 Lab · Geometric Area Intuition &amp; AST Verifier
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Product Rule Expanding Rectangle &amp; Quotient Sign Guard
          </h4>
        </div>

        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setMode('product')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'product'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Product (u·v)&apos;
          </button>
          <button
            type="button"
            onClick={() => setMode('quotient')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              mode === 'quotient'
                ? 'bg-amber-500/25 text-amber-200 border border-amber-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Quotient (u/v)&apos;
          </button>
        </div>
      </div>

      {/* Pair selector */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-white/50">Function Pair:</span>
        {PAIR_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer transition ${
              presetId === p.id
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-6 bg-[#090D22] p-3 rounded-xl border border-white/10">
          {mode === 'product' ? (
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
              {/* Base rectangle u * v */}
              <rect
                x={originX}
                y={originY - baseH}
                width={baseW}
                height={baseH}
                fill="#0ea5e9"
                fillOpacity={0.22}
                stroke="#38bdf8"
                strokeWidth={1.5}
              />
              <text
                x={originX + baseW / 2}
                y={originY - baseH / 2 + 4}
                textAnchor="middle"
                fill="#bae6fd"
                fontSize="11"
                fontWeight="bold"
              >
                u·v = {fmtNum(analysis.u0 * analysis.v0, 2)}
              </text>

              {/* Top strip u * dv */}
              {dH > 0 && (
                <>
                  <rect
                    x={originX}
                    y={originY - baseH - dH}
                    width={baseW}
                    height={dH}
                    fill="#10b981"
                    fillOpacity={0.3}
                    stroke="#34d399"
                    strokeWidth={1.3}
                  />
                  <text
                    x={originX + baseW / 2}
                    y={originY - baseH - dH / 2 + 3}
                    textAnchor="middle"
                    fill="#6ee7b7"
                    fontSize="9.5"
                  >
                    u·Δv
                  </text>
                </>
              )}

              {/* Right strip v * du */}
              {dW > 0 && (
                <>
                  <rect
                    x={originX + baseW}
                    y={originY - baseH}
                    width={dW}
                    height={baseH}
                    fill="#f59e0b"
                    fillOpacity={0.3}
                    stroke="#fbbf24"
                    strokeWidth={1.3}
                  />
                  <text
                    x={originX + baseW + dW / 2}
                    y={originY - baseH / 2 + 3}
                    textAnchor="middle"
                    fill="#fde68a"
                    fontSize="9.5"
                  >
                    v·Δu
                  </text>
                </>
              )}

              {/* Corner du * dv */}
              {dW > 0 && dH > 0 && (
                <rect
                  x={originX + baseW}
                  y={originY - baseH - dH}
                  width={dW}
                  height={dH}
                  fill="#f43f5e"
                  fillOpacity={0.45}
                  stroke="#fb7185"
                  strokeWidth={1.3}
                />
              )}

              {/* Axis Labels */}
              <text x={originX + baseW / 2} y={originY + 16} textAnchor="middle" fill="#94a3b8" fontSize="10">
                u(x₀) = {fmtNum(analysis.u0, 2)}
              </text>
              <text
                x={originX - 8}
                y={originY - baseH / 2}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
                transform={`rotate(-90 ${originX - 12} ${originY - baseH / 2})`}
              >
                v(x₀) = {fmtNum(analysis.v0, 2)}
              </text>
              <text x={10} y={18} fill="#fb7185" fontSize="9.5">
                Rose corner Δu·Δv → 0 faster than Δx!
              </text>
            </svg>
          ) : (
            <div className="p-3 space-y-3 text-xs font-mono">
              <div className="text-amber-300 font-bold">Quotient Sign Integrity Check at x₀ = {fmtNum(x0, 2)}</div>
              <div className="space-y-2">
                <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex justify-between">
                  <span className="text-emerald-300">True (u&apos;v − uv&apos;)/v²:</span>
                  <span className="text-white font-bold">{fmtNum(analysis.exactQuotPrime, 5)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 flex justify-between">
                  <span className="text-rose-300">Trap (uv&apos; − u&apos;v)/v²:</span>
                  <span className="text-rose-200 font-bold">{fmtNum(analysis.swappedQuotTrap, 5)}</span>
                </div>
              </div>
              <p className="text-[11px] font-sans text-slate-300 leading-relaxed">
                Notice the quotient numerator starts with <strong className="text-emerald-300">u&apos;v</strong> (top derivative first). Swapping the subtraction reverses the exact sign of the slope!
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 overflow-x-auto">
            <BlockMath
              math={
                mode === 'product'
                  ? `\\frac{d}{dx}[(${preset.uTex})(${preset.vTex})] = ${analysis.prodTex}`
                  : `\\frac{d}{dx}\\left[\\frac{${preset.uTex}}{${preset.vTex}}\\right] = ${analysis.quotTex}`
              }
              className="!my-1 !py-2"
            />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-cyan-300 font-bold">Evaluation Point x₀:</span>
                <span className="text-white font-bold">{fmtNum(x0, 2)}</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2.2"
                step="0.05"
                value={x0}
                onChange={(e) => setX0(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {mode === 'product' && (
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-emerald-300 font-bold">Increment Δx:</span>
                  <span className="text-white font-bold">{fmtNum(dx, 2)}</span>
                </div>
                <input
                  type="range"
                  min="0.04"
                  max="0.6"
                  step="0.02"
                  value={dx}
                  onChange={(e) => setDx(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            )}
          </div>

          {mode === 'product' && (
            <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
              <div className="flex justify-between text-emerald-300">
                <span>Main Strips (u·Δv + v·Δu)/Δx:</span>
                <span className="font-bold">{fmtNum((analysis.stripUDv + analysis.stripVDu) / dx, 4)}</span>
              </div>
              <div className="flex justify-between text-rose-300">
                <span>Corner Error (Δu·Δv)/Δx:</span>
                <span className="font-bold">{fmtNum(analysis.cornerDuDv / dx, 4)}</span>
              </div>
              <div className="flex justify-between text-cyan-300 border-t border-white/10 pt-1">
                <span>Exact Limit u&apos;v + uv&apos;:</span>
                <span className="font-bold">{fmtNum(analysis.exactProdPrime, 4)}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>Trap u&apos;·v&apos; (WRONG!):</span>
                <span className="font-bold">{fmtNum(analysis.naiveProdTrap, 4)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
