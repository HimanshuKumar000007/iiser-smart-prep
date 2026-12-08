import React, { useMemo, useState } from 'react';
import { FunctionGraphSVG, CurveSpec, GuideLineSpec, MarkerSpec } from '../../FunctionGraphSVG';
import { fmtNum } from '../../limitsEngine';
import { InlineMath } from '../../MathView';

type ModeKey = 'composition' | 'abs_counter' | 'ivt';

interface CompositionPreset {
  id: string;
  label: string;
  formulaTex: string;
  fn: (x: number) => number | null;
  breaks: number[];
  domainText: string;
  rangeNote: string;
  continuityText: string;
  xCenter: number;
  halfSpan: number;
}

const COMP_PRESETS: CompositionPreset[] = [
  {
    id: 'abs_sin',
    label: '|sin(x)|',
    formulaTex: String.raw`h(x) = |\sin x|`,
    fn: (x) => Math.abs(Math.sin(x)),
    breaks: [],
    domainText: 'ℝ',
    rangeNote: '[0, 1]',
    continuityText: 'Continuous everywhere (composition of continuous |u| and sin x); non-differentiable corners at x = nπ.',
    xCenter: 0,
    halfSpan: 4.5,
  },
  {
    id: 'sin_abs',
    label: 'sin(|x|)',
    formulaTex: String.raw`h(x) = \sin|x|`,
    fn: (x) => Math.sin(Math.abs(x)),
    breaks: [],
    domainText: 'ℝ',
    rangeNote: '[-1, 1]',
    continuityText: 'Continuous everywhere since |x| is continuous on ℝ and sin u is continuous on ℝ (corner at x = 0).',
    xCenter: 0,
    halfSpan: 4.5,
  },
  {
    id: 'sqrt_one_minus_x2',
    label: '√(1 - x²)',
    formulaTex: String.raw`h(x) = \sqrt{1 - x^2}`,
    fn: (x) => (1 - x * x >= -1e-12 ? Math.sqrt(Math.max(0, 1 - x * x)) : null),
    breaks: [-1, 1],
    domainText: '[-1, 1]',
    rangeNote: '[0, 1]',
    continuityText: 'Continuous on closed [-1, 1]: 1 - x² ≥ 0 feeds continuous √u; one-sided continuous at endpoints ±1.',
    xCenter: 0,
    halfSpan: 2.2,
  },
  {
    id: 'one_over_cos',
    label: '1 / cos(x)',
    formulaTex: String.raw`h(x) = \frac{1}{\cos x} = \sec x`,
    fn: (x) => {
      const c = Math.cos(x);
      return Math.abs(c) < 1e-4 ? null : 1 / c;
    },
    breaks: [-Math.PI * 1.5, -Math.PI / 2, Math.PI / 2, Math.PI * 1.5],
    domainText: 'ℝ \\ {(2n+1)π/2}',
    rangeNote: '(-∞, -1] ∪ [1, ∞)',
    continuityText: 'Quotient 1/cos(x) is continuous at every point of its domain where denominator cos(x) ≠ 0.',
    xCenter: 0,
    halfSpan: 4.5,
  },
];

export const CompositionContinuityLab: React.FC = () => {
  const [mode, setMode] = useState<ModeKey>('composition');
  const [presetId, setPresetId] = useState<string>('sqrt_one_minus_x2');
  const [ivtC, setIvtC] = useState<number>(0);

  const preset = COMP_PRESETS.find((p) => p.id === presetId) ?? COMP_PRESETS[0];

  const { curves, markers, guides, summary } = useMemo(() => {
    if (mode === 'composition') {
      const c: CurveSpec[] = [
        {
          fn: preset.fn,
          color: '#38BDF8',
          breaks: preset.breaks,
          width: 2.6,
          label: preset.label,
        },
      ];
      const m: MarkerSpec[] = [];
      if (preset.id === 'sqrt_one_minus_x2') {
        m.push(
          { x: -1, y: 0, kind: 'filled', color: '#34D399' },
          { x: 1, y: 0, kind: 'filled', color: '#34D399' }
        );
      }
      const g: GuideLineSpec[] =
        preset.id === 'one_over_cos'
          ? [
              { orientation: 'vertical', value: -Math.PI / 2, color: '#F43F5E', dashed: true },
              { orientation: 'vertical', value: Math.PI / 2, color: '#F43F5E', dashed: true },
            ]
          : [];
      return {
        curves: c,
        markers: m,
        guides: g,
        summary: preset.continuityText,
      };
    }

    if (mode === 'abs_counter') {
      // f(x) = -1 for x < 0, +1 for x >= 0 -> discontinuous jump at 0
      // |f(x)| = 1 everywhere -> continuous everywhere!
      const fnF = (x: number) => (x < 0 ? -1 : 1);
      const fnAbsF = () => 1;
      return {
        curves: [
          { fn: fnF, color: '#F43F5E', breaks: [0], width: 2.5, label: 'f(x)' },
          { fn: fnAbsF, color: '#34D399', width: 2.5, dashed: true, label: '|f(x)| = 1' },
        ] as CurveSpec[],
        markers: [
          { x: 0, y: -1, kind: 'open', color: '#F43F5E' },
          { x: 0, y: 1, kind: 'filled', color: '#34D399' },
        ] as MarkerSpec[],
        guides: [{ orientation: 'vertical', value: 0, color: '#64748B', dashed: true }] as GuideLineSpec[],
        summary:
          'Discontinuous f(x) can still produce continuous |f(x)|! Here f jumps from -1 to +1 at x = 0, yet |f(x)| = 1 is constant and continuous everywhere.',
      };
    }

    // IVT mode: f(x) = x^3 - 3x + 0.5 on [-2, 2.2]
    // f(-2) = -8 + 6 + 0.5 = -1.5, f(2) = 8 - 6 + 0.5 = 2.5
    const fnIvt = (x: number) => x * x * x - 3 * x + 0.5;
    // Find all roots of f(x) = ivtC on [-2, 2] by fine bracketing + bisection
    const hits: MarkerSpec[] = [];
    const steps = 400;
    const xLo = -2;
    const xHi = 2;
    for (let i = 0; i < steps; i++) {
      const a = xLo + ((xHi - xLo) * i) / steps;
      const b = xLo + ((xHi - xLo) * (i + 1)) / steps;
      const va = fnIvt(a) - ivtC;
      const vb = fnIvt(b) - ivtC;
      if (va === 0 || (va * vb < 0)) {
        let lo = a;
        let hi = b;
        for (let k = 0; k < 24; k++) {
          const mid = (lo + hi) / 2;
          const vm = fnIvt(mid) - ivtC;
          if ((fnIvt(lo) - ivtC) * vm <= 0) hi = mid;
          else lo = mid;
        }
        const rootX = (lo + hi) / 2;
        if (!hits.some((h) => Math.abs(h.x - rootX) < 0.05)) {
          hits.push({ x: rootX, y: ivtC, kind: 'filled', color: '#FBBF24' });
        }
      }
    }
    return {
      curves: [{ fn: fnIvt, color: '#38BDF8', width: 2.6, label: 'x³ - 3x + 0.5' }] as CurveSpec[],
      markers: [
        { x: -2, y: fnIvt(-2), kind: 'filled', color: '#34D399' },
        { x: 2, y: fnIvt(2), kind: 'filled', color: '#34D399' },
        ...hits,
      ] as MarkerSpec[],
      guides: [
        { orientation: 'horizontal', value: ivtC, color: '#FBBF24', dashed: true, label: `y = ${fmtNum(ivtC, 2)}` },
      ] as GuideLineSpec[],
      summary: `f(-2) = -1.5 and f(2) = 2.5. Any target y = ${fmtNum(ivtC, 2)} between -1.5 and 2.5 hits at least one root (${hits.length} crossing${hits.length === 1 ? '' : 's'} shown, proving IVT guarantees existence, not uniqueness).`,
    };
  }, [mode, preset, ivtC]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory · Module 08
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5">
            Composition, Absolute-Value Converse &amp; IVT Explorer
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['composition', 'Compositions & Quotients'],
              ['abs_counter', '|f| Converse Counterexample'],
              ['ivt', 'IVT Existence vs Uniqueness'],
            ] as [ModeKey, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                mode === k
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'composition' && (
        <div className="flex flex-wrap gap-2">
          {COMP_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                presetId === p.id
                  ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                  : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {mode === 'ivt' && (
        <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium">
              Target horizontal value <InlineMath math={String.raw`y = C`} /> inside <InlineMath math="[-1.5, 2.5]" />
            </span>
            <span className="font-mono font-bold text-amber-300">C = {fmtNum(ivtC, 2)}</span>
          </div>
          <input
            type="range"
            min={-1.5}
            max={2.5}
            step={0.05}
            value={ivtC}
            onChange={(e) => setIvtC(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>Notice: when -1.5 &lt; C &lt; 2.5, some C produce 3 intersections (uniqueness is NOT guaranteed)!</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <FunctionGraphSVG
            curves={curves}
            markers={markers}
            guides={guides}
            initialHalfSpan={mode === 'composition' ? preset.halfSpan : mode === 'ivt' ? 3.2 : 3.5}
            initialCenterX={mode === 'composition' ? preset.xCenter : 0}
            initialCenterY={mode === 'ivt' ? 0.5 : 0}
            ariaLabel="Continuity laws and IVT interactive graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3">
          {mode === 'composition' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-xs">
              <div className="text-slate-400 uppercase tracking-wider font-semibold">Selected Function</div>
              <div className="text-base text-white">
                <InlineMath math={preset.formulaTex} />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <div>
                  <span className="text-slate-400">Domain:</span>
                  <div className="font-mono text-cyan-300 mt-0.5">{preset.domainText}</div>
                </div>
                <div>
                  <span className="text-slate-400">Range:</span>
                  <div className="font-mono text-emerald-300 mt-0.5">{preset.rangeNote}</div>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 text-xs sm:text-[13px] text-cyan-100 leading-relaxed">
            <div className="font-bold uppercase tracking-wider text-cyan-300 mb-1">
              Diagnostic Observation
            </div>
            {summary}
          </div>

          <div className="rounded-xl bg-white/[0.025] border border-white/10 p-4 text-xs text-slate-300 space-y-1.5">
            <div className="font-semibold text-white">Key Continuity Pitfalls Highlighted</div>
            <p>• Quotients <InlineMath math="f/g" /> require <InlineMath math={String.raw`g(a) \neq 0`} />.</p>
            <p>• Continuous <InlineMath math="|f|" /> does not force <InlineMath math="f" /> to be continuous.</p>
            <p>• IVT requires continuity on <InlineMath math="[a,b]" /> and asserts at least one root, not uniqueness unless strictly monotonic.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
