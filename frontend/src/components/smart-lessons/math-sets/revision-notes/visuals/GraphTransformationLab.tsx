import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { FunctionGraphSvg } from './FunctionGraphSvg';
import { sampleDiscontinuousBranches } from './mathPlotUtils';

type LabBaseId = 'modulus' | 'quadratic' | 'cubic' | 'reciprocal' | 'sqrt' | 'floor' | 'sine';

interface LabBaseConfig {
  id: LabBaseId;
  label: string;
  baseSymbol: string;
  evalFn: (u: number) => number;
  jumpLimit: number;
  baseVertex: [number, number] | null;
}

const LAB_BASES: LabBaseConfig[] = [
  { id: 'modulus', label: '|x|', baseSymbol: '|x|', evalFn: (u) => Math.abs(u), jumpLimit: 10, baseVertex: [0, 0] },
  { id: 'quadratic', label: 'x²', baseSymbol: 'x^2', evalFn: (u) => u * u, jumpLimit: 10, baseVertex: [0, 0] },
  { id: 'cubic', label: 'x³', baseSymbol: 'x^3', evalFn: (u) => u * u * u, jumpLimit: 10, baseVertex: [0, 0] },
  {
    id: 'reciprocal',
    label: '1/x',
    baseSymbol: '\\frac{1}{x}',
    evalFn: (u) => (Math.abs(u) < 0.06 ? NaN : 1 / u),
    jumpLimit: 2.5,
    baseVertex: null,
  },
  {
    id: 'sqrt',
    label: '√x',
    baseSymbol: '\\sqrt{x}',
    evalFn: (u) => (u < 0 ? NaN : Math.sqrt(u)),
    jumpLimit: 10,
    baseVertex: [0, 0],
  },
  { id: 'floor', label: '⌊x⌋', baseSymbol: '\\lfloor x \\rfloor', evalFn: (u) => Math.floor(u), jumpLimit: 0.7, baseVertex: null },
  { id: 'sine', label: 'sin(x)', baseSymbol: '\\sin(x)', evalFn: (u) => Math.sin(u), jumpLimit: 10, baseVertex: null },
];

export const GraphTransformationLab: React.FC = () => {
  const [baseId, setBaseId] = useState<LabBaseId>('modulus');
  const [a, setA] = useState<number>(1);
  const [b, setB] = useState<number>(1);
  const [h, setH] = useState<number>(0);
  const [k, setK] = useState<number>(0);
  const [absOuter, setAbsOuter] = useState<boolean>(false);
  const [absInner, setAbsInner] = useState<boolean>(false);

  const base = LAB_BASES.find((item) => item.id === baseId) || LAB_BASES[0];

  const handleReset = () => {
    setA(1);
    setB(1);
    setH(0);
    setK(0);
    setAbsOuter(false);
    setAbsInner(false);
  };

  const evalOriginal = (x: number) => base.evalFn(x);
  const evalTransformed = (x: number) => {
    const xInput = absInner ? Math.abs(x) : x;
    const innerArg = b * (xInput - h);
    const raw = base.evalFn(innerArg);
    if (!Number.isFinite(raw)) return NaN;
    const y = a * raw + k;
    return absOuter ? Math.abs(y) : y;
  };

  const originalBranches = sampleDiscontinuousBranches(evalOriginal, -5, 5, -5, 5, 240, base.jumpLimit);
  const transformedBranches = sampleDiscontinuousBranches(evalTransformed, -5, 5, -5, 5, 260, base.jumpLimit + Math.abs(a));

  const formatInnerVar = () => {
    const varTerm = absInner ? '|x|' : 'x';
    const shifted = h === 0 ? varTerm : h > 0 ? `${varTerm} - ${h}` : `${varTerm} + ${Math.abs(h)}`;
    if (b === 1) return shifted;
    if (b === -1) return `-(${shifted})`;
    return `${b}(${shifted})`;
  };

  const buildFormulaLatex = () => {
    const inner = formatInnerVar();
    let core = '';
    switch (baseId) {
      case 'modulus':
        core = `|${inner}|`;
        break;
      case 'quadratic':
        core = h === 0 && b === 1 && !absInner ? 'x^2' : `(${inner})^2`;
        break;
      case 'cubic':
        core = h === 0 && b === 1 && !absInner ? 'x^3' : `(${inner})^3`;
        break;
      case 'reciprocal':
        core = `\\frac{1}{${inner}}`;
        break;
      case 'sqrt':
        core = `\\sqrt{${inner}}`;
        break;
      case 'floor':
        core = `\\lfloor ${inner} \\rfloor`;
        break;
      case 'sine':
        core = `\\sin(${inner})`;
        break;
    }

    const prefix = a === 1 ? '' : a === -1 ? '-' : `${a}`;
    const suffix = k === 0 ? '' : k > 0 ? ` + ${k}` : ` - ${Math.abs(k)}`;
    const expr = `${prefix}${core}${suffix}`;
    return absOuter ? `y = \\left|${expr}\\right|` : `y = ${expr}`;
  };

  // Compute readable Range & Vertex insight for common curves
  const getTelemetry = () => {
    const vertex = base.baseVertex && !absInner ? `(${h}, ${absOuter ? Math.abs(k) : k})` : absInner ? 'Symmetric across y-axis' : 'No single vertex';
    let rangeTex = '\\text{See plotted curve}';

    if (baseId === 'modulus' || baseId === 'quadratic' || baseId === 'sqrt') {
      if (a > 0) {
        rangeTex = absOuter ? `[${k >= 0 ? k : 0}, \\infty)` : `[${k}, \\infty)`;
      } else if (a < 0) {
        rangeTex = absOuter ? `[0, \\infty)` : `(-\\infty, ${k}]`;
      } else {
        rangeTex = `\\{${absOuter ? Math.abs(k) : k}\\}`;
      }
    } else if (baseId === 'cubic') {
      rangeTex = absOuter ? '[0, \\infty)' : (a === 0 ? `\\{${k}\\}` : '\\mathbb{R}');
    } else if (baseId === 'sine') {
      const amp = Math.abs(a);
      const low = k - amp;
      const high = k + amp;
      if (absOuter) {
        const minAbs = low <= 0 && high >= 0 ? 0 : Math.min(Math.abs(low), Math.abs(high));
        const maxAbs = Math.max(Math.abs(low), Math.abs(high));
        rangeTex = `[${Number(minAbs.toFixed(1))}, ${Number(maxAbs.toFixed(1))}]`;
      } else {
        rangeTex = `[${Number(low.toFixed(1))}, ${Number(high.toFixed(1))}]`;
      }
    } else if (baseId === 'reciprocal') {
      rangeTex = a === 0 ? `\\{${k}\\}` : absOuter ? '[0, \\infty)' : `\\mathbb{R} \\setminus \\{${k}\\}`;
    } else if (baseId === 'floor') {
      rangeTex = a === 0 ? `\\{${k}\\}` : 'a\\mathbb{Z} + k';
    }

    return { vertex, rangeTex };
  };

  const telemetry = getTelemetry();

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-amber-500/30 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Graph Transformation Lab
          </span>
          <span className="text-[11px] text-white/60">
            Change parameters to observe shifts, reflections, scaling, and modulus folds in real time.
          </span>
        </div>

        <button
          onClick={handleReset}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset graph
        </button>
      </div>

      {/* Base curve selector */}
      <div className="flex flex-wrap gap-1.5">
        {LAB_BASES.map((item) => (
          <button
            key={item.id}
            onClick={() => setBaseId(item.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              baseId === item.id
                ? 'bg-amber-500 text-black'
                : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Graph Canvas & Legend */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10 text-center">
            <BlockMath math={buildFormulaLatex()} />
          </div>

          <FunctionGraphSvg
            ariaLabel={`Transformed graph of ${base.label} alongside original reference curve`}
            branches={transformedBranches}
            referenceCurves={[
              { branches: originalBranches, dashed: true, stroke: 'rgba(148,163,184,0.45)' },
            ]}
            xRange={[-5, 5]}
            yRange={[-5, 5]}
            heightClass="h-64 sm:h-72"
            primaryStroke="#f59e0b"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/65 px-1">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-amber-300">
                <span className="w-3 h-0.5 bg-amber-400 inline-block" /> Transformed function
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 border-t border-dashed border-slate-400 inline-block" /> Original function
              </span>
            </div>
          </div>
        </div>

        {/* Sliders & Live Telemetry */}
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/80">Vertical scale (a)</span>
                <strong className={a < 0 ? 'text-rose-300' : 'text-amber-300'}>{a.toFixed(1)}</strong>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.5}
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/80">Horizontal scale (b)</span>
                <strong className={b < 0 ? 'text-rose-300' : 'text-cyan-300'}>{b.toFixed(1)}</strong>
              </div>
              <input
                type="range"
                min={-2}
                max={2}
                step={0.5}
                value={b}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setB(v === 0 ? 0.5 : v);
                }}
                className="w-full accent-cyan-400"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/80">Horizontal shift (h)</span>
                <strong className="text-emerald-300">{h}</strong>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.5}
                value={h}
                onChange={(e) => setH(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-white/80">Vertical shift (k)</span>
                <strong className="text-purple-300">{k}</strong>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.5}
                value={k}
                onChange={(e) => setK(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </label>

            {/* Modulus Toggles */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => setAbsOuter(!absOuter)}
                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-bold border transition cursor-pointer ${
                  absOuter
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/75 border-white/10'
                }`}
              >
                y = |f(x)| {absOuter ? 'ON' : 'OFF'}
              </button>
              <button
                onClick={() => setAbsInner(!absInner)}
                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-bold border transition cursor-pointer ${
                  absInner
                    ? 'bg-cyan-500 text-black border-cyan-400'
                    : 'bg-white/5 text-white/75 border-white/10'
                }`}
              >
                y = f(|x|) {absInner ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
              <span className="text-[10px] font-mono uppercase text-white/45 block mb-1">Key Anchor / Vertex</span>
              <strong className="text-sm font-mono text-white">{telemetry.vertex}</strong>
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
              <span className="text-[10px] font-mono uppercase text-white/45 block mb-1">Transformed Range</span>
              <InlineMath math={telemetry.rangeTex} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
