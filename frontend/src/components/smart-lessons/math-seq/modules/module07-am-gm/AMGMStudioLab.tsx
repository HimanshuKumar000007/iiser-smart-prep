import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import {
  amGmPairComparison,
  arithmeticMeanList,
  fmtNum,
  geometricMeanList,
} from '../../seqEngine';
import { InlineMath } from '../../MathView';

type StudioMode = 'semicircle' | 'maxprod' | 'multimean';

export const AMGMStudioLab: React.FC = () => {
  const [mode, setMode] = useState<StudioMode>('semicircle');
  const [aVal, setAVal] = useState(3);
  const [bVal, setBVal] = useState(7);
  const [fixedSum, setFixedSum] = useState(10);
  const [xRect, setXRect] = useState(2.5);
  const [listInput, setListInput] = useState('2, 8, 8');

  const comp = amGmPairComparison(aVal, bVal) ?? { A: 0, G: 0, diff: 0, isEqual: true };

  // Mode A: Semicircle SVG geometry (scaled horizontally to diameter = a + b)
  const totalD = Math.max(1e-6, aVal + bVal);
  const W = 480;
  const H = 260;
  const cxLeft = 40;
  const spanPx = 400;
  const baseLineY = 215;
  const Rpx = spanPx / 2;
  const centerX = cxLeft + Rpx;
  const cDivX = cxLeft + (aVal / totalD) * spanPx;
  const altPx = (comp.G / (totalD / 2)) * Rpx;
  const pX = cDivX;
  const pY = baseLineY - altPx;

  // Mode B: Max-Product Rectangle
  const yRect = Math.max(0.1, fixedSum - xRect);
  const areaRect = xRect * yRect;
  const maxArea = (fixedSum * fixedSum) / 4;

  // Mode C: Multi-Number Mean list parser
  const parsedTokens = listInput
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);
  const hasInvalidToken = parsedTokens.length === 0 || parsedTokens.some((v) => !Number.isFinite(v) || v < 0);
  const listAM = !hasInvalidToken ? arithmeticMeanList(parsedTokens) : null;
  const listGM = !hasInvalidToken ? geometricMeanList(parsedTokens) : null;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 07 · AM–GM Geometry &amp; Optimization Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore the exact semicircle altitude proof of G ≤ A, rectangle square-maximization, and n-number mean comparison.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('semicircle'); setAVal(3); setBVal(7); setFixedSum(10); setXRect(2.5);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'semicircle', label: 'Mode A · Semicircle Geometric Proof' },
          { id: 'maxprod', label: 'Mode B · Max Product (x + y = s)' },
          { id: 'multimean', label: 'Mode C · n-Number AM vs GM' },
        ] as { id: StudioMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'semicircle' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto rounded-2xl border border-white/10 bg-[#060A16]"
              aria-label="AM-GM semicircle altitude construction"
            >
              {/* Semicircle arc */}
              <path
                d={`M ${cxLeft} ${baseLineY} A ${Rpx} ${Rpx} 0 0 1 ${cxLeft + spanPx} ${baseLineY}`}
                fill="rgba(56, 189, 248, 0.06)"
                stroke="#38bdf8"
                strokeWidth={2.2}
              />
              {/* Diameter AB segments */}
              <line x1={cxLeft} y1={baseLineY} x2={cDivX} y2={baseLineY} stroke="#f59e0b" strokeWidth={3} />
              <line x1={cDivX} y1={baseLineY} x2={cxLeft + spanPx} y2={baseLineY} stroke="#a855f7" strokeWidth={3} />

              {/* Right triangle APB */}
              <line x1={cxLeft} y1={baseLineY} x2={pX} y2={pY} stroke="rgba(148,163,184,0.45)" strokeWidth={1.4} strokeDasharray="4 4" />
              <line x1={cxLeft + spanPx} y1={baseLineY} x2={pX} y2={pY} stroke="rgba(148,163,184,0.45)" strokeWidth={1.4} strokeDasharray="4 4" />

              {/* Radius AM (R = (a+b)/2) at center */}
              <line x1={centerX} y1={baseLineY} x2={centerX} y2={baseLineY - Rpx} stroke="#38bdf8" strokeWidth={2} strokeDasharray="5 4" />
              <text x={centerX + 5} y={baseLineY - Rpx / 2} fill="#38bdf8" fontSize={11} fontFamily="monospace">
                R = A = {fmtNum(comp.A, 2)}
              </text>

              {/* Altitude CP = sqrt(ab) = G */}
              <line x1={pX} y1={baseLineY} x2={pX} y2={pY} stroke="#34d399" strokeWidth={3} />
              <text x={pX + 6} y={Math.max(24, (baseLineY + pY) / 2)} fill="#34d399" fontSize={11} fontWeight="bold" fontFamily="monospace">
                CP = G = {fmtNum(comp.G, 2)}
              </text>

              {/* Key Points */}
              <circle cx={cxLeft} cy={baseLineY} r={4} fill="#f8fafc" />
              <circle cx={cxLeft + spanPx} cy={baseLineY} r={4} fill="#f8fafc" />
              <circle cx={centerX} cy={baseLineY} r={4.5} fill="#38bdf8" />
              <circle cx={cDivX} cy={baseLineY} r={5} fill="#f59e0b" />
              <circle cx={pX} cy={pY} r={5.5} fill="#34d399" />

              <text x={cxLeft - 4} y={baseLineY + 18} fill="#cbd5e1" fontSize={11} fontFamily="monospace">A</text>
              <text x={cxLeft + spanPx - 4} y={baseLineY + 18} fill="#cbd5e1" fontSize={11} fontFamily="monospace">B</text>
              <text x={centerX - 4} y={baseLineY + 18} fill="#38bdf8" fontSize={10} fontFamily="monospace">O</text>
              <text x={cDivX - 4} y={baseLineY + 18} fill="#f59e0b" fontSize={11} fontWeight="bold" fontFamily="monospace">C</text>
              <text x={pX - 4} y={Math.max(16, pY - 9)} fill="#34d399" fontSize={11} fontWeight="bold" fontFamily="monospace">P</text>
              <text x={(cxLeft + cDivX) / 2 - 12} y={baseLineY + 32} fill="#f59e0b" fontSize={10.5} fontFamily="monospace">a={fmtNum(aVal, 1)}</text>
              <text x={(cDivX + cxLeft + spanPx) / 2 - 12} y={baseLineY + 32} fill="#a855f7" fontSize={10.5} fontFamily="monospace">b={fmtNum(bVal, 1)}</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
              <label className="block text-amber-300">Left segment a = {fmtNum(aVal, 1)}<input type="range" min={0} max={10} step={0.5} value={aVal} onChange={(e) => setAVal(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <label className="block text-purple-300">Right segment b = {fmtNum(bVal, 1)}<input type="range" min={0} max={10} step={0.5} value={bVal} onChange={(e) => setBVal(Number(e.target.value))} className="w-full accent-purple-400" /></label>
              <button
                type="button"
                onClick={() => { const avg = (aVal + bVal) / 2; setAVal(avg); setBVal(avg); }}
                className="w-full py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 font-semibold"
              >
                Show Equality Condition (Snap a = b = {fmtNum((aVal + bVal) / 2, 1)})
              </button>
            </div>

            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-black/30 p-2"><div className="text-sky-300">AM</div><div className="text-sm font-mono font-bold text-white">{fmtNum(comp.A, 2)}</div></div>
                <div className="rounded-lg bg-black/30 p-2"><div className="text-emerald-300">GM</div><div className="text-sm font-mono font-bold text-white">{fmtNum(comp.G, 2)}</div></div>
                <div className="rounded-lg bg-black/30 p-2"><div className="text-amber-300">AM - GM</div><div className="text-sm font-mono font-bold text-white">{fmtNum(comp.diff, 2)}</div></div>
              </div>
              <div className="text-slate-300 leading-relaxed pt-1">
                {comp.isEqual
                  ? 'C sits at the center O, so altitude CP coincides with radius R (A = G)!'
                  : 'The vertical chord altitude CP inside the semicircle can never exceed its radius R = (a+b)/2.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'maxprod' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#060A16] p-6 space-y-3">
            <div className="text-xs text-cyan-300 font-semibold uppercase tracking-wider">
              Rectangle with Fixed Sum x + y = {fixedSum}
            </div>
            <div
              style={{
                width: `${Math.max(18, (xRect / fixedSum) * 260)}px`,
                height: `${Math.max(18, (yRect / fixedSum) * 260)}px`,
              }}
              className="rounded-xl border-2 border-cyan-400 bg-cyan-500/20 flex items-center justify-center text-xs font-mono text-white transition-all"
            >
              Area = {fmtNum(areaRect, 2)}
            </div>
            <div className="text-xs text-slate-300 font-mono">
              x = {fmtNum(xRect, 2)} · y = {fmtNum(yRect, 2)} · Max Possible = {fmtNum(maxArea, 2)} (at square x = y = {fmtNum(fixedSum / 2, 2)})
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
              <label className="block text-slate-300">Fixed Sum s = {fixedSum}<input type="range" min={4} max={16} step={1} value={fixedSum} onChange={(e) => { const s = Number(e.target.value); setFixedSum(s); setXRect(Math.min(xRect, s - 0.5)); }} className="w-full accent-cyan-400" /></label>
              <label className="block text-amber-300">Side x = {fmtNum(xRect, 2)} (y = {fmtNum(yRect, 2)})<input type="range" min={0.5} max={fixedSum - 0.5} step={0.25} value={xRect} onChange={(e) => setXRect(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              <button type="button" onClick={() => setXRect(fixedSum / 2)} className="w-full py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-semibold">
                Maximize Product (Snap Square x = y = {fixedSum / 2})
              </button>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5">
              <div><InlineMath math={String.raw`xy \le \frac{s^2}{4} = \frac{${fixedSum}^2}{4} = ${fmtNum(maxArea, 2)}`} /></div>
              <div className="text-slate-300">Equality holds iff the rectangle becomes a square!</div>
            </div>
          </div>
        </div>
      )}

      {mode === 'multimean' && (
        <div className="space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
            <label className="block text-slate-300 font-semibold">
              Enter comma-separated nonnegative numbers (e.g. 2, 8, 8 or 1, 4, 16):
            </label>
            <input
              type="text"
              value={listInput}
              onChange={(e) => setListInput(e.target.value)}
              className="w-full rounded-lg bg-black/40 border border-white/15 px-3 py-2 text-sm font-mono text-white"
            />
          </div>
          {hasInvalidToken || listAM === null || listGM === null ? (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              AM–GM domain violation: enter one or more valid nonnegative real numbers (≥ 0).
            </div>
          ) : (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div><div className="text-sky-300">Arithmetic Mean A</div><div className="text-lg font-mono font-bold text-white">{fmtNum(listAM, 4)}</div></div>
              <div><div className="text-emerald-300">Geometric Mean G</div><div className="text-lg font-mono font-bold text-white">{fmtNum(listGM, 4)}</div></div>
              <div><div className="text-amber-300">Comparison</div><div className="text-sm font-bold text-white mt-1">{Math.abs(listAM - listGM) < 1e-8 ? 'Equal (all inputs equal!)' : 'Strict A > G'}</div></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
