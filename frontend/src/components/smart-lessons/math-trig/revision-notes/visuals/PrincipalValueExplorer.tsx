import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type InvFn = 'asin' | 'acos' | 'atan' | 'acot' | 'asec' | 'acsc';

interface InvMeta {
  name: string;
  latex: string;
  domain: string;
  range: string;
  calc: (x: number) => { rad: number; exactRad: string; deg: number } | null;
  validMin: number;
  validMax: number;
  presets: { label: string; val: number }[];
}

const INV_META: Record<InvFn, InvMeta> = {
  asin: {
    name: 'Inverse Sine',
    latex: 'y = \\sin^{-1}x',
    domain: '[-1, 1]',
    range: '[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]',
    validMin: -1,
    validMax: 1,
    calc: (x) => {
      if (x < -1 || x > 1) return null;
      const rad = Math.asin(x);
      return { rad, exactRad: `${((rad * 180) / Math.PI).toFixed(1)}^\\circ`, deg: (rad * 180) / Math.PI };
    },
    presets: [
      { label: '-1', val: -1 },
      { label: '-√3/2', val: -0.866 },
      { label: '-1/2', val: -0.5 },
      { label: '0', val: 0 },
      { label: '1/2', val: 0.5 },
      { label: '√3/2', val: 0.866 },
      { label: '1', val: 1 },
    ],
  },
  acos: {
    name: 'Inverse Cosine',
    latex: 'y = \\cos^{-1}x',
    domain: '[-1, 1]',
    range: '[0, \\pi]',
    validMin: -1,
    validMax: 1,
    calc: (x) => {
      if (x < -1 || x > 1) return null;
      const rad = Math.acos(x);
      return { rad, exactRad: `${((rad * 180) / Math.PI).toFixed(1)}^\\circ`, deg: (rad * 180) / Math.PI };
    },
    presets: [
      { label: '-1', val: -1 },
      { label: '-√3/2', val: -0.866 },
      { label: '-1/2', val: -0.5 },
      { label: '0', val: 0 },
      { label: '1/2', val: 0.5 },
      { label: '√3/2', val: 0.866 },
      { label: '1', val: 1 },
    ],
  },
  atan: {
    name: 'Inverse Tangent',
    latex: 'y = \\tan^{-1}x',
    domain: '\\mathbb{R}',
    range: '(-\\frac{\\pi}{2}, \\frac{\\pi}{2})',
    validMin: -3,
    validMax: 3,
    calc: (x) => {
      const rad = Math.atan(x);
      return { rad, exactRad: `${((rad * 180) / Math.PI).toFixed(1)}^\\circ`, deg: (rad * 180) / Math.PI };
    },
    presets: [
      { label: '-√3', val: -1.732 },
      { label: '-1', val: -1 },
      { label: '-1/√3', val: -0.577 },
      { label: '0', val: 0 },
      { label: '1/√3', val: 0.577 },
      { label: '1', val: 1 },
      { label: '√3', val: 1.732 },
    ],
  },
  acot: {
    name: 'Inverse Cotangent',
    latex: 'y = \\cot^{-1}x',
    domain: '\\mathbb{R}',
    range: '(0, \\pi)',
    validMin: -3,
    validMax: 3,
    calc: (x) => {
      // NCERT convention: range is (0, pi)
      const rad = x === 0 ? Math.PI / 2 : x > 0 ? Math.atan(1 / x) : Math.PI + Math.atan(1 / x);
      return { rad, exactRad: `${((rad * 180) / Math.PI).toFixed(1)}^\\circ`, deg: (rad * 180) / Math.PI };
    },
    presets: [
      { label: '-√3', val: -1.732 },
      { label: '-1', val: -1 },
      { label: '0', val: 0 },
      { label: '1', val: 1 },
      { label: '√3', val: 1.732 },
    ],
  },
  asec: {
    name: 'Inverse Secant',
    latex: 'y = \\sec^{-1}x',
    domain: '(-\\infty, -1] \\cup [1, \\infty)',
    range: '[0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}',
    validMin: -3,
    validMax: 3,
    calc: (x) => {
      if (Math.abs(x) < 1) return null;
      const rad = Math.acos(1 / x);
      return { rad, exactRad: `${((rad * 180) / Math.PI).toFixed(1)}^\\circ`, deg: (rad * 180) / Math.PI };
    },
    presets: [
      { label: '-2', val: -2 },
      { label: '-√2', val: -1.414 },
      { label: '-1', val: -1 },
      { label: '1', val: 1 },
      { label: '√2', val: 1.414 },
      { label: '2', val: 2 },
    ],
  },
  acsc: {
    name: 'Inverse Cosecant',
    latex: 'y = \\csc^{-1}x',
    domain: '(-\\infty, -1] \\cup [1, \\infty)',
    range: '[-\\frac{\\pi}{2}, \\frac{\\pi}{2}] \\setminus \\{0\\}',
    validMin: -3,
    validMax: 3,
    calc: (x) => {
      if (Math.abs(x) < 1) return null;
      const rad = Math.asin(1 / x);
      return { rad, exactRad: `${((rad * 180) / Math.PI).toFixed(1)}^\\circ`, deg: (rad * 180) / Math.PI };
    },
    presets: [
      { label: '-2', val: -2 },
      { label: '-√2', val: -1.414 },
      { label: '-1', val: -1 },
      { label: '1', val: 1 },
      { label: '√2', val: 1.414 },
      { label: '2', val: 2 },
    ],
  },
};

export const PrincipalValueExplorer: React.FC = () => {
  const [selectedFn, setSelectedFn] = useState<InvFn>('asin');
  const [inputVal, setInputVal] = useState<number>(0.5);

  const meta = INV_META[selectedFn];
  const result = meta.calc(inputVal);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Inverse Functions & Principal Branches
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Principal Value Resolver: Domains, Ranges & Angle Reductions
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
          {(['asin', 'acos', 'atan', 'acot', 'asec', 'acsc'] as InvFn[]).map((fn) => (
            <button
              key={fn}
              onClick={() => {
                setSelectedFn(fn);
                const nextMeta = INV_META[fn];
                setInputVal(nextMeta.presets[Math.floor(nextMeta.presets.length / 2)].val);
              }}
              className={`px-2 py-0.5 rounded transition-all ${
                selectedFn === fn ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {fn}
            </button>
          ))}
        </div>
      </div>

      {/* Input Presets */}
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
        <span className="text-white/50 text-[11px] mr-1">Standard Inputs (x):</span>
        {meta.presets.map((p) => (
          <button
            key={p.label}
            onClick={() => setInputVal(p.val)}
            className={`px-2 py-0.5 rounded text-[11px] transition-all ${
              Math.abs(inputVal - p.val) < 0.01
                ? 'bg-cyan-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="space-y-1 font-mono text-xs">
        <div className="flex justify-between">
          <span className="text-white/70">Continuous Input x:</span>
          <span className="text-amber-300 font-bold">{inputVal.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min={meta.validMin}
          max={meta.validMax}
          step="0.05"
          value={inputVal}
          onChange={(e) => setInputVal(parseFloat(e.target.value))}
          className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
        />
      </div>

      {/* Result Display */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 bg-[#090D22] p-4 rounded-xl border border-white/10 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-cyan-400 font-bold text-sm">
              <InlineMath math={meta.latex} />
            </span>
            <span className="text-white/50 text-[10.5px]">NCERT Standard Branch</span>
          </div>

          {result ? (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
              <span className="text-emerald-400 font-bold text-[11px] block">
                Principal Value Result:
              </span>
              <div className="text-xl sm:text-2xl font-bold text-white">
                θ = {result.deg.toFixed(2)}°
              </div>
              <div className="text-amber-300 font-bold text-sm">
                ≈ {result.rad.toFixed(4)} radians
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 space-y-1">
              <span className="font-bold block text-sm">Undefined for x = {inputVal}</span>
              <p className="text-[11px] text-white/70">
                Input lies outside the real domain <InlineMath math={meta.domain} />.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-white/5 p-2 rounded-lg">
              <span className="text-white/50 block text-[10px]">Domain:</span>
              <span className="text-white font-bold"><InlineMath math={meta.domain} /></span>
            </div>
            <div className="bg-white/5 p-2 rounded-lg">
              <span className="text-white/50 block text-[10px]">Principal Range:</span>
              <span className="text-amber-300 font-bold"><InlineMath math={meta.range} /></span>
            </div>
          </div>
        </div>

        {/* Conceptual Trap Card */}
        <div className="md:col-span-5 space-y-2 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2 text-amber-200">
            <span className="font-bold block text-[11px] text-amber-400">
              ★ Essential IISER Principal Trap:
            </span>
            <p className="text-[11px] leading-relaxed text-white/80">
              Is <InlineMath math="\sin^{-1}(\sin \theta) = \theta" /> always true?
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] space-y-1 border border-white/5 text-white/90">
              <div>• <strong>NO!</strong> Only if <InlineMath math="\theta \in [-\pi/2, \pi/2]" />.</div>
              <div>• For <InlineMath math="\sin^{-1}(\sin \frac{5\pi}{6})" />:</div>
              <div className="text-amber-300 font-bold">
                Answer is <InlineMath math="\frac{\pi}{6}" />, NOT <InlineMath math="\frac{5\pi}{6}" />!
              </div>
              <div className="text-white/60 text-[10px]">
                Reason: <InlineMath math="\frac{5\pi}{6} \notin [-\frac{\pi}{2}, \frac{\pi}{2}]" />. We fold it into the principal branch: <InlineMath math="\sin(\frac{5\pi}{6}) = \sin(\pi - \frac{\pi}{6}) = \sin(\frac{\pi}{6})" />.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
