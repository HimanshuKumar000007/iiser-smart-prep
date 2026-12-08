import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { DiffGraphSVG, DiffSegmentSpec, DiffMarkerSpec } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface PresetFn {
  id: string;
  label: string;
  tex: string;
  fn: (x: number) => number;
  deriv: (x: number) => number | null;
  derivTex: string;
  xCenter: number;
  yCenter: number;
  halfSpan: number;
}

const PRESETS: PresetFn[] = [
  {
    id: 'quadratic',
    label: 'x²',
    tex: String.raw`f(x) = x^2`,
    fn: (x) => x * x,
    deriv: (x) => 2 * x,
    derivTex: String.raw`f'(x) = 2x`,
    xCenter: 1,
    yCenter: 2,
    halfSpan: 3.5,
  },
  {
    id: 'linear',
    label: '2x - 1',
    tex: String.raw`f(x) = 2x - 1`,
    fn: (x) => 2 * x - 1,
    deriv: () => 2,
    derivTex: String.raw`f'(x) = 2`,
    xCenter: 1,
    yCenter: 1,
    halfSpan: 3.5,
  },
  {
    id: 'cubic',
    label: '0.4x³',
    tex: String.raw`f(x) = 0.4x^3`,
    fn: (x) => 0.4 * x * x * x,
    deriv: (x) => 1.2 * x * x,
    derivTex: String.raw`f'(x) = 1.2x^2`,
    xCenter: 1,
    yCenter: 1,
    halfSpan: 3.5,
  },
  {
    id: 'sine',
    label: 'sin(x)',
    tex: String.raw`f(x) = \sin x`,
    fn: (x) => Math.sin(x),
    deriv: (x) => Math.cos(x),
    derivTex: String.raw`f'(x) = \cos x`,
    xCenter: 0.8,
    yCenter: 0,
    halfSpan: 3.5,
  },
  {
    id: 'abs',
    label: '|x|',
    tex: String.raw`f(x) = |x|`,
    fn: (x) => Math.abs(x),
    deriv: (x) => (Math.abs(x) < 1e-8 ? null : x > 0 ? 1 : -1),
    derivTex: String.raw`f'(x) = \operatorname{sgn}(x)\;(x\neq 0)`,
    xCenter: 0,
    yCenter: 1.5,
    halfSpan: 3.5,
  },
];

export const SecantToTangentLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('quadratic');
  const [pointA, setPointA] = useState<number>(1.0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hMag, setHMag] = useState<number>(1.2);
  const [showSecant, setShowSecant] = useState<boolean>(true);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showDerivCurve, setShowDerivCurve] = useState<boolean>(false);
  const [playing, setPlaying] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const h = direction * Math.max(0.02, hMag); // strictly nonzero h inside difference quotient!

  useEffect(() => {
    if (!playing) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      }
      setHMag((prev) => {
        if (prev <= 0.04) {
          setPlaying(false);
          return 0.02;
        }
        return Number((prev * 0.86).toFixed(3));
      });
    }, 120);
    return () => window.clearInterval(id);
  }, [playing]);

  const { fa, fq, dy, mSecant, mTangent, segments, markers } = useMemo(() => {
    const valA = preset.fn(pointA);
    const valQ = preset.fn(pointA + h);
    const deltaY = valQ - valA;
    const secSlope = deltaY / h;
    const tanSlope = preset.deriv(pointA);

    const segList: DiffSegmentSpec[] = [];
    // Increment triangle legs P -> (a+h, f(a)) -> Q
    segList.push(
      { x1: pointA, y1: valA, x2: pointA + h, y2: valA, color: '#94A3B8', dashed: true, width: 1.4, label: `h=${fmtNum(h, 2)}` },
      { x1: pointA + h, y1: valA, x2: pointA + h, y2: valQ, color: '#94A3B8', dashed: true, width: 1.4, label: `Δy=${fmtNum(deltaY, 2)}` }
    );

    if (showSecant) {
      const span = 5;
      segList.push({
        x1: pointA - span,
        y1: valA - secSlope * span,
        x2: pointA + span,
        y2: valA + secSlope * span,
        color: '#FBBF24',
        width: 2.1,
      });
    }

    if (showTangent && tanSlope !== null) {
      const span = 5;
      segList.push({
        x1: pointA - span,
        y1: valA - tanSlope * span,
        x2: pointA + span,
        y2: valA + tanSlope * span,
        color: '#34D399',
        width: 2.2,
        dashed: true,
      });
    }

    const mkList: DiffMarkerSpec[] = [
      { x: pointA, y: valA, kind: 'filled', color: '#38BDF8', label: `P(${fmtNum(pointA, 2)}, ${fmtNum(valA, 2)})` },
      { x: pointA + h, y: valQ, kind: 'filled', color: '#FBBF24', label: 'Q' },
    ];

    return {
      fa: valA,
      fq: valQ,
      dy: deltaY,
      mSecant: secSlope,
      mTangent: tanSlope,
      segments: segList,
      markers: mkList,
    };
  }, [preset, pointA, h, showSecant, showTangent]);

  const handleReset = () => {
    setPlaying(false);
    setPointA(preset.id === 'abs' ? 0 : 1.0);
    setDirection(1);
    setHMag(1.2);
    setShowSecant(true);
    setShowTangent(true);
  };

  return (
    <div ref={containerRef} className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 01
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Secant-to-Tangent Differentiation Studio
          </h4>
          <p className="text-xs text-white/60 mt-0.5">
            Watch point Q(a+h, f(a+h)) approach P(a, f(a)) with nonzero increment h as secant slope approaches the instantaneous derivative.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs font-semibold text-emerald-200 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Shrink h → 0'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setPointA(p.id === 'abs' ? 0 : 1.0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              presetId === p.id
                ? 'bg-amber-500 text-black border-amber-400 font-bold'
                : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              { fn: preset.fn, color: '#38BDF8', width: 2.6, label: preset.label },
              ...(showDerivCurve
                ? [
                    {
                      fn: preset.deriv,
                      color: '#A78BFA',
                      breaks: preset.id === 'abs' ? [0] : [],
                      width: 1.8,
                      dashed: true,
                    },
                  ]
                : []),
            ]}
            segments={segments}
            markers={markers}
            initialHalfSpan={preset.halfSpan}
            initialCenterX={preset.xCenter}
            initialCenterY={preset.yCenter}
            viewKey={preset.id}
            ariaLabel="Secant to tangent line visualization"
          />
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between text-white">
              <InlineMath math={preset.tex} />
              <InlineMath math={preset.derivTex} className="text-violet-300" />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-300">Fixed point P coordinate x = a</span>
                <span className="font-mono font-bold text-cyan-300">{fmtNum(pointA, 2)}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={2.5}
                step={0.1}
                value={pointA}
                onChange={(e) => setPointA(parseFloat(e.target.value))}
                aria-label="Target point x = a"
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-300">Increment magnitude |h| (nonzero)</span>
                <span className="font-mono font-bold text-amber-300">{fmtNum(hMag, 2)}</span>
              </div>
              <input
                type="range"
                min={0.02}
                max={2.0}
                step={0.02}
                value={hMag}
                onChange={(e) => {
                  setPlaying(false);
                  setHMag(parseFloat(e.target.value));
                }}
                aria-label="Increment magnitude |h|"
                className="w-full accent-amber-400"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDirection(-1)}
                className={`flex-1 py-1.5 rounded-lg border font-medium cursor-pointer ${
                  direction === -1 ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                h &lt; 0 (Left)
              </button>
              <button
                type="button"
                onClick={() => setDirection(1)}
                className={`flex-1 py-1.5 rounded-lg border font-medium cursor-pointer ${
                  direction === 1 ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                h &gt; 0 (Right)
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input type="checkbox" checked={showSecant} onChange={(e) => setShowSecant(e.target.checked)} className="accent-amber-400" />
                Secant
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input type="checkbox" checked={showTangent} onChange={(e) => setShowTangent(e.target.checked)} className="accent-emerald-400" />
                Tangent
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input type="checkbox" checked={showDerivCurve} onChange={(e) => setShowDerivCurve(e.target.checked)} className="accent-violet-400" />
                Graph f&apos;(x)
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
              <div className="text-slate-400">Difference Quotient (m_sec)</div>
              <div className="text-base font-mono font-bold text-amber-300 mt-0.5">{fmtNum(mSecant, 4)}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Δy/h = ({fmtNum(fq, 3)} − {fmtNum(fa, 3)}) / {fmtNum(h, 2)} = {fmtNum(dy / h, 4)}
              </div>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
              <div className="text-slate-400">Instantaneous Slope f&apos;(a)</div>
              <div className="text-base font-mono font-bold text-emerald-300 mt-0.5">
                {mTangent !== null ? fmtNum(mTangent, 4) : 'DNE (corner)'}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {mTangent !== null
                  ? `Gap |m_sec − f'(a)| = ${fmtNum(Math.abs(mSecant - mTangent), 4)}`
                  : 'Left slope = -1 ≠ Right slope = +1'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
