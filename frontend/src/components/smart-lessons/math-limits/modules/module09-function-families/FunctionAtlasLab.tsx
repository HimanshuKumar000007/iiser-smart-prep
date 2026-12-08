import React, { useMemo, useState } from 'react';
import { FunctionGraphSVG, CurveSpec, GuideLineSpec, MarkerSpec } from '../../FunctionGraphSVG';
import { fmtNum } from '../../limitsEngine';
import { InlineMath } from '../../MathView';

interface FamilyEntry {
  id: string;
  label: string;
  group: 'Algebraic' | 'Trigonometric' | 'Exp & Log' | 'Inverse Trig' | 'Step & Special';
  formulaTex: string;
  domainTex: string;
  rangeTex: string;
  continuityNote: string;
  discontinuitySummary: string;
  fn: (x: number) => number | null;
  breaks: number[];
  guides: GuideLineSpec[];
  markers: MarkerSpec[];
  xCenter: number;
  yCenter: number;
  halfSpan: number;
}

const FAMILIES: FamilyEntry[] = [
  {
    id: 'rational_hole',
    label: '1 / (x - 1)',
    group: 'Algebraic',
    formulaTex: String.raw`f(x) = \frac{1}{x - 1}`,
    domainTex: String.raw`\mathbb{R} \setminus \{1\}`,
    rangeTex: String.raw`\mathbb{R} \setminus \{0\}`,
    continuityNote: 'Continuous everywhere on its natural domain ℝ \\ {1}.',
    discontinuitySummary: 'Infinite vertical asymptote at x = 1 (not in domain).',
    fn: (x) => (Math.abs(x - 1) < 1e-4 ? null : 1 / (x - 1)),
    breaks: [1],
    guides: [{ orientation: 'vertical', value: 1, color: '#F43F5E', dashed: true }],
    markers: [],
    xCenter: 1,
    yCenter: 0,
    halfSpan: 4.5,
  },
  {
    id: 'abs_x',
    label: '|x|',
    group: 'Algebraic',
    formulaTex: String.raw`f(x) = |x|`,
    domainTex: String.raw`\mathbb{R}`,
    rangeTex: String.raw`[0, \infty)`,
    continuityNote: 'Continuous on all of ℝ (both LHL and RHL equal 0 at the corner).',
    discontinuitySummary: 'No discontinuities (sharp corner at x = 0 affects derivative, not continuity).',
    fn: (x) => Math.abs(x),
    breaks: [],
    guides: [],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#34D399' }],
    xCenter: 0,
    yCenter: 1.5,
    halfSpan: 4,
  },
  {
    id: 'sqrt_x',
    label: '√x',
    group: 'Algebraic',
    formulaTex: String.raw`f(x) = \sqrt{x}`,
    domainTex: String.raw`[0, \infty)`,
    rangeTex: String.raw`[0, \infty)`,
    continuityNote: 'Continuous on [0, ∞); right-continuous at endpoint x = 0.',
    discontinuitySummary: 'Undefined for x < 0 (domain boundary at x = 0).',
    fn: (x) => (x >= 0 ? Math.sqrt(x) : null),
    breaks: [0],
    guides: [],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#34D399' }],
    xCenter: 2,
    yCenter: 1.5,
    halfSpan: 4,
  },
  {
    id: 'tan_x',
    label: 'tan(x)',
    group: 'Trigonometric',
    formulaTex: String.raw`f(x) = \tan x`,
    domainTex: String.raw`\mathbb{R} \setminus \{(2n+1)\tfrac{\pi}{2}\}`,
    rangeTex: String.raw`\mathbb{R}`,
    continuityNote: 'Continuous on every open branch ((2n-1)π/2, (2n+1)π/2).',
    discontinuitySummary: 'Infinite discontinuities at odd multiples of π/2.',
    fn: (x) => (Math.abs(Math.cos(x)) < 1e-4 ? null : Math.tan(x)),
    breaks: [-Math.PI * 1.5, -Math.PI / 2, Math.PI / 2, Math.PI * 1.5],
    guides: [
      { orientation: 'vertical', value: -Math.PI / 2, color: '#F43F5E', dashed: true },
      { orientation: 'vertical', value: Math.PI / 2, color: '#F43F5E', dashed: true },
    ],
    markers: [],
    xCenter: 0,
    yCenter: 0,
    halfSpan: 4.5,
  },
  {
    id: 'sec_x',
    label: 'sec(x)',
    group: 'Trigonometric',
    formulaTex: String.raw`f(x) = \sec x = \frac{1}{\cos x}`,
    domainTex: String.raw`\mathbb{R} \setminus \{(2n+1)\tfrac{\pi}{2}\}`,
    rangeTex: String.raw`(-\infty, -1] \cup [1, \infty)`,
    continuityNote: 'Continuous at all points where cos(x) ≠ 0.',
    discontinuitySummary: 'Infinite vertical asymptotes at x = ±π/2, ±3π/2, ...',
    fn: (x) => (Math.abs(Math.cos(x)) < 1e-4 ? null : 1 / Math.cos(x)),
    breaks: [-Math.PI * 1.5, -Math.PI / 2, Math.PI / 2, Math.PI * 1.5],
    guides: [
      { orientation: 'vertical', value: -Math.PI / 2, color: '#F43F5E', dashed: true },
      { orientation: 'vertical', value: Math.PI / 2, color: '#F43F5E', dashed: true },
    ],
    markers: [],
    xCenter: 0,
    yCenter: 0,
    halfSpan: 4.5,
  },
  {
    id: 'ln_x',
    label: 'ln(x)',
    group: 'Exp & Log',
    formulaTex: String.raw`f(x) = \ln x`,
    domainTex: String.raw`(0, \infty)`,
    rangeTex: String.raw`\mathbb{R}`,
    continuityNote: 'Continuous and strictly increasing across all x > 0.',
    discontinuitySummary: 'Vertical asymptote ln(x) → -∞ as x → 0+.',
    fn: (x) => (x > 1e-5 ? Math.log(x) : null),
    breaks: [0],
    guides: [{ orientation: 'vertical', value: 0, color: '#F43F5E', dashed: true }],
    markers: [],
    xCenter: 2,
    yCenter: 0,
    halfSpan: 3.5,
  },
  {
    id: 'exp_x',
    label: 'eˣ',
    group: 'Exp & Log',
    formulaTex: String.raw`f(x) = e^x`,
    domainTex: String.raw`\mathbb{R}`,
    rangeTex: String.raw`(0, \infty)`,
    continuityNote: 'Continuous everywhere on ℝ; strictly positive.',
    discontinuitySummary: 'No discontinuities (horizontal asymptote y = 0 as x → -∞).',
    fn: (x) => Math.exp(x),
    breaks: [],
    guides: [{ orientation: 'horizontal', value: 0, color: '#64748B', dashed: true }],
    markers: [{ x: 0, y: 1, kind: 'filled', color: '#34D399' }],
    xCenter: 0,
    yCenter: 2,
    halfSpan: 3.5,
  },
  {
    id: 'arcsin_x',
    label: 'arcsin(x)',
    group: 'Inverse Trig',
    formulaTex: String.raw`f(x) = \arcsin x`,
    domainTex: String.raw`[-1, 1]`,
    rangeTex: String.raw`\left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]`,
    continuityNote: 'Continuous on closed [-1, 1] with one-sided continuity at endpoints ±1.',
    discontinuitySummary: 'Undefined outside [-1, 1].',
    fn: (x) => (Math.abs(x) <= 1 + 1e-12 ? Math.asin(Math.max(-1, Math.min(1, x))) : null),
    breaks: [-1, 1],
    guides: [],
    markers: [
      { x: -1, y: -Math.PI / 2, kind: 'filled', color: '#34D399' },
      { x: 1, y: Math.PI / 2, kind: 'filled', color: '#34D399' },
    ],
    xCenter: 0,
    yCenter: 0,
    halfSpan: 2.2,
  },
  {
    id: 'arctan_x',
    label: 'arctan(x)',
    group: 'Inverse Trig',
    formulaTex: String.raw`f(x) = \arctan x`,
    domainTex: String.raw`\mathbb{R}`,
    rangeTex: String.raw`\left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)`,
    continuityNote: 'Continuous on all of ℝ and bounded strictly between ±π/2.',
    discontinuitySummary: 'No discontinuities; horizontal asymptotes y = ±π/2 as x → ±∞.',
    fn: (x) => Math.atan(x),
    breaks: [],
    guides: [
      { orientation: 'horizontal', value: Math.PI / 2, color: '#FBBF24', dashed: true },
      { orientation: 'horizontal', value: -Math.PI / 2, color: '#FBBF24', dashed: true },
    ],
    markers: [],
    xCenter: 0,
    yCenter: 0,
    halfSpan: 5,
  },
  {
    id: 'arcsec_x',
    label: 'arcsec(x)',
    group: 'Inverse Trig',
    formulaTex: String.raw`f(x) = \operatorname{arcsec} x`,
    domainTex: String.raw`(-\infty, -1] \cup [1, \infty)`,
    rangeTex: String.raw`\left[0, \tfrac{\pi}{2}\right) \cup \left(\tfrac{\pi}{2}, \pi\right]`,
    continuityNote: 'Continuous on both rays (-∞, -1] and [1, ∞) with principal horizontal asymptote y = π/2.',
    discontinuitySummary: 'Open gap (-1, 1) completely outside domain.',
    fn: (x) => (Math.abs(x) >= 1 ? Math.acos(Math.max(-1, Math.min(1, 1 / x))) : null),
    breaks: [-1, 1],
    guides: [{ orientation: 'horizontal', value: Math.PI / 2, color: '#FBBF24', dashed: true }],
    markers: [
      { x: -1, y: Math.PI, kind: 'filled', color: '#34D399' },
      { x: 1, y: 0, kind: 'filled', color: '#34D399' },
    ],
    xCenter: 0,
    yCenter: 1.5,
    halfSpan: 4.5,
  },
  {
    id: 'floor_x',
    label: '⌊x⌋ (Floor)',
    group: 'Step & Special',
    formulaTex: String.raw`f(x) = \lfloor x \rfloor`,
    domainTex: String.raw`\mathbb{R}`,
    rangeTex: String.raw`\mathbb{Z}`,
    continuityNote: 'Continuous on every open unit interval (n, n+1) and right-continuous at each integer n.',
    discontinuitySummary: 'Jump discontinuities of size 1 at every integer x ∈ ℤ (LHL = n-1, RHL = n).',
    fn: (x) => Math.floor(x),
    breaks: [-4, -3, -2, -1, 0, 1, 2, 3, 4],
    guides: [],
    markers: [-2, -1, 0, 1, 2].flatMap((n) => [
      { x: n, y: n, kind: 'filled' as const, color: '#34D399' },
      { x: n, y: n - 1, kind: 'open' as const, color: '#F43F5E' },
    ]),
    xCenter: 0,
    yCenter: 0,
    halfSpan: 3.5,
  },
  {
    id: 'frac_x',
    label: '{x} = x - ⌊x⌋',
    group: 'Step & Special',
    formulaTex: String.raw`f(x) = \{x\} = x - \lfloor x \rfloor`,
    domainTex: String.raw`\mathbb{R}`,
    rangeTex: String.raw`[0, 1)`,
    continuityNote: 'Continuous on ℝ \\ ℤ and right-continuous at every integer.',
    discontinuitySummary: 'Sawtooth jump discontinuities at every integer: LHL = 1, RHL = 0 = f(n).',
    fn: (x) => x - Math.floor(x),
    breaks: [-4, -3, -2, -1, 0, 1, 2, 3, 4],
    guides: [],
    markers: [-2, -1, 0, 1, 2].flatMap((n) => [
      { x: n, y: 0, kind: 'filled' as const, color: '#34D399' },
      { x: n, y: 1, kind: 'open' as const, color: '#F43F5E' },
    ]),
    xCenter: 0,
    yCenter: 0.5,
    halfSpan: 3.5,
  },
];

export const FunctionAtlasLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('floor_x');
  const [probeX, setProbeX] = useState<number>(1.0);

  const entry = FAMILIES.find((f) => f.id === selectedId) ?? FAMILIES[0];

  const { curves, probeDisplay } = useMemo(() => {
    const c: CurveSpec[] = [
      {
        fn: entry.fn,
        color: '#38BDF8',
        breaks: entry.breaks,
        width: 2.6,
        label: entry.label,
      },
    ];
    const fVal = entry.fn(probeX);
    const lVal = entry.fn(probeX - 1e-4);
    const rVal = entry.fn(probeX + 1e-4);
    return {
      curves: c,
      probeDisplay: {
        fVal: fVal !== null && Number.isFinite(fVal) ? fmtNum(fVal, 4) : 'undefined',
        lVal: lVal !== null && Number.isFinite(lVal) ? fmtNum(lVal, 4) : 'undefined',
        rVal: rVal !== null && Number.isFinite(rVal) ? fmtNum(rVal, 4) : 'undefined',
      },
    };
  }, [entry, probeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory · Module 09
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5">
            Function Continuity Atlas Explorer
          </h4>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-400/30">
          {entry.group} Family
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {FAMILIES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSelectedId(f.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              selectedId === f.id
                ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <FunctionGraphSVG
            curves={curves}
            markers={entry.markers}
            guides={[
              ...entry.guides,
              { orientation: 'vertical', value: probeX, color: '#38BDF8', dashed: true },
            ]}
            initialHalfSpan={entry.halfSpan}
            initialCenterX={entry.xCenter}
            initialCenterY={entry.yCenter}
            ariaLabel={`${entry.label} continuity graph`}
          />
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5 text-xs">
            <div className="text-base text-white">
              <InlineMath math={entry.formulaTex} />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
              <div>
                <div className="text-slate-400">Natural Domain</div>
                <div className="text-cyan-300 mt-0.5">
                  <InlineMath math={entry.domainTex} />
                </div>
              </div>
              <div>
                <div className="text-slate-400">Range</div>
                <div className="text-emerald-300 mt-0.5">
                  <InlineMath math={entry.rangeTex} />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Probe Point x =</span>
              <span className="font-mono font-bold text-cyan-300">{fmtNum(probeX, 2)}</span>
            </div>
            <input
              type="range"
              min={entry.xCenter - entry.halfSpan + 0.2}
              max={entry.xCenter + entry.halfSpan - 0.2}
              step={0.1}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-cyan-400"
            />
            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[11px]">
              <div className="rounded-lg bg-white/[0.03] p-2">
                <div className="text-slate-400">LHL (x⁻)</div>
                <div className="font-mono text-white mt-0.5">{probeDisplay.lVal}</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2">
                <div className="text-slate-400">f(x)</div>
                <div className="font-mono text-amber-300 mt-0.5">{probeDisplay.fVal}</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2">
                <div className="text-slate-400">RHL (x⁺)</div>
                <div className="font-mono text-white mt-0.5">{probeDisplay.rVal}</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 text-xs text-cyan-100 leading-relaxed space-y-1.5">
            <div>
              <strong className="text-cyan-300">Continuity Behaviour:</strong> {entry.continuityNote}
            </div>
            <div>
              <strong className="text-amber-300">Singularity / Boundary Note:</strong> {entry.discontinuitySummary}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
