import React, { useMemo, useState } from 'react';
import { InlineMath } from '../../MathView';
import { diffQuotientDiagnostic } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type DiffCaseKey = 'corner' | 'cusp' | 'vertical' | 'smooth';

interface DiffCaseDef {
  id: DiffCaseKey;
  label: string;
  tex: string;
  fn: (x: number) => number;
  isContinuousAt0: boolean;
  isDifferentiableAt0: boolean;
  failureMode: string;
  verdictBadge: string;
}

const CASES: DiffCaseDef[] = [
  {
    id: 'corner',
    label: 'Corner |x|',
    tex: String.raw`f(x) = |x|`,
    fn: (x) => Math.abs(x),
    isContinuousAt0: true,
    isDifferentiableAt0: false,
    failureMode: 'LHD = -1 ≠ RHD = +1 (two distinct finite one-sided slopes)',
    verdictBadge: 'Continuous, NOT Differentiable (Corner)',
  },
  {
    id: 'cusp',
    label: 'Cusp x^(2/3)',
    tex: String.raw`f(x) = x^{2/3}`,
    fn: (x) => Math.cbrt(x * x),
    isContinuousAt0: true,
    isDifferentiableAt0: false,
    failureMode: 'LHD → -∞ and RHD → +∞ (opposite infinite one-sided slopes)',
    verdictBadge: 'Continuous, NOT Differentiable (Cusp)',
  },
  {
    id: 'vertical',
    label: 'Vertical x^(1/3)',
    tex: String.raw`f(x) = x^{1/3}`,
    fn: (x) => Math.cbrt(x),
    isContinuousAt0: true,
    isDifferentiableAt0: false,
    failureMode: 'LHD → +∞ and RHD → +∞ (unique vertical tangent, slope not finite)',
    verdictBadge: 'Continuous, NOT Differentiable (Vertical Tangent)',
  },
  {
    id: 'smooth',
    label: 'Smooth x²',
    tex: String.raw`f(x) = x^2`,
    fn: (x) => x * x,
    isContinuousAt0: true,
    isDifferentiableAt0: true,
    failureMode: 'LHD = 0 = RHD (flattens to horizontal tangent line under zoom!)',
    verdictBadge: 'Continuous AND Differentiable',
  },
];

export const DifferentiabilityCornerCuspLab: React.FC = () => {
  const [caseId, setCaseId] = useState<DiffCaseKey>('corner');
  const [h, setH] = useState<number>(0.35);
  const [zoom, setZoom] = useState<number>(1);

  const active = CASES.find((c) => c.id === caseId) ?? CASES[0];
  const diag = useMemo(() => diffQuotientDiagnostic(active.fn, 0, h), [active, h]);

  const W = 450;
  const H = 250;
  const halfSpanX = 2.2 / zoom;
  const halfSpanY = (halfSpanX * H) / W;

  const toSx = (x: number) => ((x + halfSpanX) / (2 * halfSpanX)) * W;
  const toSy = (y: number) => ((halfSpanY - y) / (2 * halfSpanY)) * H;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const x = -halfSpanX + (i / steps) * (2 * halfSpanX);
      const y = active.fn(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [active, halfSpanX, halfSpanY]);

  const leftY = active.fn(-h);
  const rightY = active.fn(h);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 02 Lab · Local Linearity &amp; One-Sided Derivatives
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Corner, Cusp, Vertical Tangent vs Smooth Curve at x = 0
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer ${
                caseId === c.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
            {/* Axes */}
            <line x1={0} y1={toSy(0)} x2={W} y2={toSy(0)} stroke="#334155" strokeWidth={1.2} />
            <line x1={toSx(0)} y1={0} x2={toSx(0)} y2={H} stroke="#334155" strokeWidth={1.2} />

            {/* Curve */}
            <path d={curvePath} fill="none" stroke="#38bdf8" strokeWidth={2.5} />

            {/* Left secant ray */}
            <line
              x1={toSx(-h)}
              y1={toSy(leftY)}
              x2={toSx(0)}
              y2={toSy(0)}
              stroke="#fb7185"
              strokeWidth={2.2}
            />
            <circle cx={toSx(-h)} cy={toSy(leftY)} r={4} fill="#fb7185" />

            {/* Right secant ray */}
            <line
              x1={toSx(0)}
              y1={toSy(0)}
              x2={toSx(h)}
              y2={toSy(rightY)}
              stroke="#34d399"
              strokeWidth={2.2}
            />
            <circle cx={toSx(h)} cy={toSy(rightY)} r={4} fill="#34d399" />

            {/* Origin Point */}
            <circle cx={toSx(0)} cy={toSy(0)} r={4.5} fill="#fbbf24" stroke="#070A18" strokeWidth={1.5} />

            <text x={10} y={18} fill="#fb7185" fontSize="10">
              Rose: Left Secant (-h → 0)
            </text>
            <text x={10} y={32} fill="#34d399" fontSize="10">
              Emerald: Right Secant (0 → +h)
            </text>
            <text x={W - 10} y={18} textAnchor="end" fill="#fbbf24" fontSize="10">
              Zoom: {zoom}x
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
            <InlineMath math={active.tex} className="text-cyan-200 text-sm" />
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                active.isDifferentiableAt0
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
              }`}
            >
              {active.isDifferentiableAt0 ? 'Diff at 0' : 'Non-Diff at 0'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-cyan-300 font-bold">Probe Step h:</span>
                <span className="text-white font-bold">h = {fmtNum(h, 3)}</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.8"
                step="0.01"
                value={h}
                onChange={(e) => setH(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-amber-300 font-bold">Microscope Zoom:</span>
              <div className="flex gap-1">
                {[1, 4, 16].map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setZoom(z)}
                    className={`px-2.5 py-1 rounded text-[11px] border cursor-pointer ${
                      zoom === z
                        ? 'bg-amber-500/25 border-amber-400 text-amber-200 font-bold'
                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    {z}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-rose-300">
              <span>Left Quotient [f(0)-f(-h)]/h:</span>
              <span className="font-bold">{diag.leftSlope !== null ? fmtNum(diag.leftSlope, 4) : 'undef'}</span>
            </div>
            <div className="flex justify-between text-emerald-300">
              <span>Right Quotient [f(h)-f(0)]/h:</span>
              <span className="font-bold">{diag.rightSlope !== null ? fmtNum(diag.rightSlope, 4) : 'undef'}</span>
            </div>
            <div className="pt-1.5 border-t border-white/10 text-slate-300 font-sans leading-relaxed">
              <span className="text-amber-300 font-semibold">Diagnostic: </span>
              {active.failureMode}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
