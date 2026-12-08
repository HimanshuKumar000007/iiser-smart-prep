import React, { useState, useMemo } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const LimitLawsSqueezeLab: React.FC = () => {
  const [squeezeExample, setSqueezeExample] = useState<'x2sin' | 'cossin'>('x2sin');
  const [probeX, setProbeX] = useState<number>(0.25);

  const model = useMemo(() => {
    if (squeezeExample === 'x2sin') {
      return {
        title: 'f(x) = x² sin(1/x) squeezed between -x² and +x²',
        lowerName: 'g(x) = -x²',
        upperName: 'h(x) = +x²',
        target: 0,
        limitVal: 0,
        lowerFn: (x: number) => -x * x,
        midFn: (x: number) => (Math.abs(x) < 1e-12 ? 0 : x * x * Math.sin(1 / x)),
        upperFn: (x: number) => x * x,
        xRange: [-0.6, 0.6] as [number, number],
        yRange: [-0.4, 0.4] as [number, number],
        latex: '-x^2 \\le x^2 \\sin\\left(\\frac{1}{x}\\right) \\le x^2',
      };
    } else {
      return {
        title: 'cos(x) ≤ sin(x)/x ≤ 1 squeezed near x = 0',
        lowerName: 'g(x) = cos(x)',
        upperName: 'h(x) = 1',
        target: 0,
        limitVal: 1,
        lowerFn: (x: number) => Math.cos(x),
        midFn: (x: number) => (Math.abs(x) < 1e-12 ? 1 : Math.sin(x) / x),
        upperFn: (_: number) => 1,
        xRange: [-1.4, 1.4] as [number, number],
        yRange: [0.5, 1.1] as [number, number],
        latex: '\\cos x \\le \\frac{\\sin x}{x} \\le 1 \\quad (x \\in (-\\pi/2, \\pi/2))',
      };
    }
  }, [squeezeExample]);

  const lowerVal = model.lowerFn(probeX);
  const midVal = model.midFn(probeX);
  const upperVal = model.upperFn(probeX);

  // SVG Coordinates
  const svgW = 460;
  const svgH = 220;
  const pad = { left: 40, right: 30, top: 20, bottom: 30 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const toX = (x: number) => {
    const [minX, maxX] = model.xRange;
    return pad.left + ((x - minX) / (maxX - minX)) * plotW;
  };

  const toY = (y: number) => {
    const [minY, maxY] = model.yRange;
    return pad.top + plotH - ((y - minY) / (maxY - minY)) * plotH;
  };

  // Paths
  const { lowerPath, midPath, upperPath } = useMemo(() => {
    const steps = 140;
    const [minX, maxX] = model.xRange;
    const lPts: string[] = [];
    const mPts: string[] = [];
    const uPts: string[] = [];

    for (let i = 0; i <= steps; i++) {
      const x = minX + (i / steps) * (maxX - minX);
      const ly = model.lowerFn(x);
      const my = model.midFn(x);
      const uy = model.upperFn(x);

      const sx = toX(x);
      lPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${toY(ly).toFixed(1)}`);
      mPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${toY(my).toFixed(1)}`);
      uPts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${toY(uy).toFixed(1)}`);
    }

    return {
      lowerPath: lPts.join(' '),
      midPath: mPts.join(' '),
      upperPath: uPts.join(' '),
    };
  }, [model]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 03 Lab: Squeeze / Sandwich Theorem Explorer
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Bounded Oscillations &amp; Envelope Pincer Collapse
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => {
              setSqueezeExample('x2sin');
              setProbeX(0.2);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              squeezeExample === 'x2sin'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            x² sin(1/x)
          </button>
          <button
            onClick={() => {
              setSqueezeExample('cossin');
              setProbeX(0.4);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              squeezeExample === 'cossin'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            cos(x) ≤ sin(x)/x ≤ 1
          </button>
        </div>
      </div>

      {/* SVG Canvas and Pincer Readout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto select-none font-mono">
            {/* Axis */}
            <line
              x1={pad.left}
              y1={toY(0)}
              x2={pad.left + plotW}
              y2={toY(0)}
              stroke="#334155"
              strokeWidth={1}
            />
            <line
              x1={toX(0)}
              y1={pad.top}
              x2={toX(0)}
              y2={pad.top + plotH}
              stroke="#334155"
              strokeWidth={1}
            />

            {/* Upper Bound Envelope */}
            <path d={upperPath} fill="none" stroke="#10b981" strokeWidth={1.8} strokeDasharray="3 2" />
            {/* Lower Bound Envelope */}
            <path d={lowerPath} fill="none" stroke="#06b6d4" strokeWidth={1.8} strokeDasharray="3 2" />
            {/* Squeezed Function */}
            <path d={midPath} fill="none" stroke="#f59e0b" strokeWidth={2.2} />

            {/* Target Origin Point */}
            <circle cx={toX(model.target)} cy={toY(model.limitVal)} r={4} fill="#ffffff" />

            {/* Probe Line across bounds */}
            <line
              x1={toX(probeX)}
              y1={toY(lowerVal)}
              x2={toX(probeX)}
              y2={toY(upperVal)}
              stroke="#ec4899"
              strokeWidth={1.5}
            />
            <circle cx={toX(probeX)} cy={toY(upperVal)} r={3.5} fill="#10b981" />
            <circle cx={toX(probeX)} cy={toY(midVal)} r={4.5} fill="#f59e0b" stroke="#ffffff" strokeWidth={1} />
            <circle cx={toX(probeX)} cy={toY(lowerVal)} r={3.5} fill="#06b6d4" />
          </svg>

          <div className="text-[10px] text-white/50 font-mono mt-1 text-center">
            Emerald: Upper envelope h(x) | Amber: Squeezed f(x) | Cyan: Lower envelope g(x)
          </div>
        </div>

        {/* Diagnostic Panel */}
        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          {/* Probe Slider x */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-pink-300 font-bold">Approach Probe (x):</span>
              <span className="text-white font-bold bg-pink-500/20 px-2 py-0.5 rounded">
                x = {probeX.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min={squeezeExample === 'x2sin' ? '0.02' : '0.05'}
              max={squeezeExample === 'x2sin' ? '0.5' : '1.2'}
              step="0.01"
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>

          {/* Bound Values */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-emerald-300">
              <span>Upper h(x):</span>
              <span className="font-bold">{upperVal.toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded">
              <span>Middle f(x):</span>
              <span className="font-bold">{midVal.toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-cyan-300">
              <span>Lower g(x):</span>
              <span className="font-bold">{lowerVal.toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-pink-300 pt-1 border-t border-white/10 font-bold">
              <span>Envelope Gap (h - g):</span>
              <span>{(upperVal - lowerVal).toFixed(4)}</span>
            </div>
          </div>

          {/* Squeeze Conclusion */}
          <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/40 text-emerald-200 space-y-1">
            <div className="font-bold">✓ Squeeze Theorem Invariant:</div>
            <div className="text-[11px] text-white/80">
              As x → 0, both bounds pinch together:
              <div className="text-center font-bold text-cyan-300 py-1">
                <InlineMath math={`\\lim_{x \\to 0} g(x) = \\lim_{x \\to 0} h(x) = ${model.limitVal} \\implies \\lim_{x \\to 0} f(x) = ${model.limitVal}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
