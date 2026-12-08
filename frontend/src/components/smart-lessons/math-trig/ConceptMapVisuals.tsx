import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Check,
  X
} from 'lucide-react';

export function InlineMath({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      output: 'html'
    });
    return (
      <span
        className={`inline-block text-amber-300 font-sans mx-0.5 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code className={`font-mono text-amber-300 ${className}`}>{math}</code>;
  }
}

export function MathExpression({
  latex,
  display = true,
  className = ''
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  try {
    const html = katex.renderToString(latex, {
      displayMode: display,
      throwOnError: false,
      output: 'html'
    });
    return (
      <div
        className={`${display ? 'w-full overflow-x-auto py-1 text-center' : 'inline-block'} ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return (
      <code className={`font-mono text-amber-300 text-xs sm:text-sm ${className}`}>
        {latex}
      </code>
    );
  }
}

// --------------------------------------------------------------------------
// 1. Unit Circle & ASTC Quadrant Visualizer
// --------------------------------------------------------------------------
export function UnitCircleTrigVisualizer() {
  const [angleDeg, setAngleDeg] = useState<number>(60);

  const angles = [
    { deg: 0, rad: '0', sin: '0', cos: '1', tan: '0' },
    { deg: 30, rad: 'π/6', sin: '1/2', cos: '√3/2', tan: '1/√3' },
    { deg: 45, rad: 'π/4', sin: '1/√2', cos: '1/√2', tan: '1' },
    { deg: 60, rad: 'π/3', sin: '√3/2', cos: '1/2', tan: '√3' },
    { deg: 90, rad: 'π/2', sin: '1', cos: '0', tan: 'undefined' },
    { deg: 120, rad: '2π/3', sin: '√3/2', cos: '-1/2', tan: '-√3' },
    { deg: 180, rad: 'π', sin: '0', cos: '-1', tan: '0' },
    { deg: 270, rad: '3π/2', sin: '-1', cos: '0', tan: 'undefined' }
  ];

  const current = angles.find((a) => a.deg === angleDeg) || angles[3];
  const thetaRad = (angleDeg * Math.PI) / 180;
  const cx = 130;
  const cy = 110;
  const r = 75;

  const px = cx + r * Math.cos(thetaRad);
  const py = cy - r * Math.sin(thetaRad);

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
            Interactive Unit Circle
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Coordinates (cos θ, sin θ) &amp; The ASTC Quadrant Rule
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs">
          {angles.map((a) => (
            <button
              key={a.deg}
              onClick={() => setAngleDeg(a.deg)}
              className={`px-2 py-1 rounded font-mono text-xs transition cursor-pointer ${
                angleDeg === a.deg
                  ? 'bg-cyan-500 text-black font-bold shadow-md'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {a.deg}° ({a.rad})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Unit Circle */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5 flex justify-center">
          <svg viewBox="0 0 260 220" className="w-full max-w-[240px] h-auto select-none">
            {/* Unit circle r = 75 */}
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#38BDF8" strokeWidth="2" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="240" y2={cy} stroke="#64748B" strokeWidth="1.5" />
            <line x1={cx} y1="15" x2={cx} y2="205" stroke="#64748B" strokeWidth="1.5" />
            <text x="235" y={cy - 6} fill="#94A3B8" fontSize="10" fontFamily="monospace">x</text>
            <text x={cx + 6} y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">y</text>

            {/* ASTC Quadrant Labels */}
            <text x="180" y="55" fill="#10B981" fontSize="11" fontWeight="bold">I: All +</text>
            <text x="50" y="55" fill="#A855F7" fontSize="11" fontWeight="bold">II: Sin +</text>
            <text x="45" y="175" fill="#F59E0B" fontSize="11" fontWeight="bold">III: Tan +</text>
            <text x="175" y="175" fill="#EC4899" fontSize="11" fontWeight="bold">IV: Cos +</text>

            {/* Radius vector to P(cos θ, sin θ) */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx={px} cy={py} r="5" fill="#F59E0B" />

            {/* Projections on axes */}
            <line x1={px} y1={py} x2={px} y2={cy} stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1={px} y1={py} x2={cx} y2={py} stroke="#34D399" strokeWidth="1.5" strokeDasharray="3 2" />

            <text x={px + 6} y={py - 6} fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="monospace">
              P
            </text>
          </svg>
        </div>

        {/* Trigonometric Values Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
              Angle θ = {current.deg}° ({current.rad} rad)
            </span>
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
              <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-bold">
                cos θ = {current.cos}
              </div>
              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold">
                sin θ = {current.sin}
              </div>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-bold">
                tan θ = {current.tan}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 text-xs space-y-1">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-cyan-300">
              Fundamental Pythagorean Identity
            </span>
            <div className="font-mono text-amber-300 text-xs">
              <InlineMath math="\\cos^2 \\theta + \\sin^2 \\theta = 1 \\implies 1 + \\tan^2 \\theta = \\sec^2 \\theta" />
            </div>
            <p className="text-[10px] text-white/60">
              The x-coordinate is strictly cos θ and y-coordinate is sin θ on the unit circle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 2. Sine vs Cosine Wave Visualizer
// --------------------------------------------------------------------------
export function SineCosineWaveGraphVisualizer() {
  const [wave, setWave] = useState<'sin' | 'cos'>('sin');

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
            Harmonic Wave Analyzer
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Periodic Properties of y = {wave === 'sin' ? 'sin(x)' : 'cos(x)'}
          </h4>
        </div>
        <div className="flex gap-2 text-xs">
          <button
            onClick={() => setWave('sin')}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
              wave === 'sin'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            y = sin(x)
          </button>
          <button
            onClick={() => setWave('cos')}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
              wave === 'cos'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            y = cos(x)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Periodic Wave */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5">
          <svg viewBox="0 0 320 140" className="w-full h-auto select-none">
            {/* Center line (y = 0) */}
            <line x1="20" y1="70" x2="300" y2="70" stroke="#64748B" strokeWidth="1.5" />
            <line x1="160" y1="15" x2="160" y2="125" stroke="#64748B" strokeWidth="1.5" />

            <text x="165" y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">+1</text>
            <text x="165" y="120" fill="#94A3B8" fontSize="10" fontFamily="monospace">-1</text>
            <text x="290" y="65" fill="#94A3B8" fontSize="10" fontFamily="monospace">x</text>

            {/* Key x marks: -2π, -π, 0, π, 2π */}
            <text x="35" y="85" fill="#64748B" fontSize="9" fontFamily="monospace">-2π</text>
            <text x="95" y="85" fill="#64748B" fontSize="9" fontFamily="monospace">-π</text>
            <text x="220" y="85" fill="#64748B" fontSize="9" fontFamily="monospace">π</text>
            <text x="280" y="85" fill="#64748B" fontSize="9" fontFamily="monospace">2π</text>

            {/* Sine Curve */}
            {wave === 'sin' && (
              <path
                d="M 35,70 Q 65,15 95,70 Q 125,125 155,70 Q 190,15 225,70 Q 255,125 285,70"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
              />
            )}

            {/* Cosine Curve */}
            {wave === 'cos' && (
              <path
                d="M 35,25 Q 65,70 95,115 Q 125,70 155,25 Q 190,70 225,115 Q 255,70 285,25"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
              />
            )}
          </svg>
        </div>

        {/* Analytic Invariants Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
              Fundamental Wave Invariants
            </span>
            <div className="font-mono text-amber-300 text-xs">
              Domain: <InlineMath math="(-\\infty, \\infty)" /> · Range: <InlineMath math="[-1, 1]" />
            </div>
            <div className="font-mono text-white/80 text-[11px]">
              Fundamental Period: <InlineMath math="T = 2\\pi" />
            </div>
            <div className="font-mono text-cyan-300 text-[11px]">
              Symmetry: {wave === 'sin' ? 'Odd (sin(-x) = -sin x)' : 'Even (cos(-x) = cos x)'}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-emerald-300">
              Phase Shift Relation
            </span>
            <div className="font-mono text-amber-200 text-xs">
              <InlineMath math="\\cos(x) = \\sin\\left(x + \\frac{\\pi}{2}\\right)" />
            </div>
            Cosine is simply a sine wave advanced in phase by <InlineMath math="\\pi/2" /> radians.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 3. Inverse Trigonometric Principal Branch Visualizer
// --------------------------------------------------------------------------
export function InverseTrigBranchVisualizer() {
  const [fn, setFn] = useState<'asin' | 'acos' | 'atan'>('asin');

  const info = {
    asin: {
      name: 'sin⁻¹(x)',
      domain: '[-1, 1]',
      range: '[-π/2, π/2]',
      symmetry: 'Odd function: sin⁻¹(-x) = -sin⁻¹(x)',
      identity: 'sin⁻¹(x) + cos⁻¹(x) = π/2'
    },
    acos: {
      name: 'cos⁻¹(x)',
      domain: '[-1, 1]',
      range: '[0, π]',
      symmetry: 'Neither even nor odd: cos⁻¹(-x) = π - cos⁻¹(x)',
      identity: 'sin⁻¹(x) + cos⁻¹(x) = π/2'
    },
    atan: {
      name: 'tan⁻¹(x)',
      domain: '(-∞, ∞)',
      range: '(-π/2, π/2)',
      symmetry: 'Odd function: tan⁻¹(-x) = -tan⁻¹(x)',
      identity: 'tan⁻¹(x) + cot⁻¹(x) = π/2'
    }
  };

  const curr = info[fn];

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold">
            Inverse Trigonometric Branches
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Principal Value Branches &amp; Restricted Domains
          </h4>
        </div>
        <div className="flex gap-1.5 text-xs">
          {[
            { id: 'asin', label: 'sin⁻¹(x)' },
            { id: 'acos', label: 'cos⁻¹(x)' },
            { id: 'atan', label: 'tan⁻¹(x)' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFn(item.id as any)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                fn === item.id
                  ? 'bg-purple-500 text-white shadow-md'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Branch Spec Card */}
        <div className="md:col-span-7 bg-[#080C1F] p-5 rounded-xl border border-white/5 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-white font-bold text-sm">{curr.name}</span>
            <span className="text-purple-400 font-bold">Principal Value Branch</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
              <span className="text-[10px] text-white/40 block">Domain</span>
              <InlineMath math={curr.domain} />
            </div>
            <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300">
              <span className="text-[10px] text-white/40 block">Range (Principal Branch)</span>
              <InlineMath math={curr.range} />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-black/30 border border-white/5 text-[11px] text-white/80">
            {curr.symmetry}
          </div>
        </div>

        {/* Co-Function Complementary Law */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">
              Co-Function Complementary Law
            </span>
            <div className="text-sm font-mono text-amber-300">
              <InlineMath math={curr.identity} />
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Sum of complementary inverse trigonometric functions equals π/2 across their mutual domain.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-rose-300 block">Exam Trap:</strong>
              sin⁻¹(sin 2π/3) is NOT 2π/3! Since 2π/3 lies outside [-π/2, π/2], rewrite sin(2π/3) = sin(π - π/3) = sin(π/3) ⟹ answer is π/3.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 4. General Solutions of Trigonometric Equations Visualizer
// --------------------------------------------------------------------------
export function GeneralSolutionTrigVisualizer() {
  const [eqType, setEqType] = useState<'sin' | 'cos' | 'tan'>('sin');

  const eqInfo = {
    sin: {
      eq: '\\sin\\theta = \\sin\\alpha',
      gen: '\\theta = n\\pi + (-1)^n \\alpha \\quad (n \\in \\mathbb{Z})',
      example: '\\sin\\theta = 1/2 \\implies \\theta = n\\pi + (-1)^n \\frac{\\pi}{6}'
    },
    cos: {
      eq: '\\cos\\theta = \\cos\\alpha',
      gen: '\\theta = 2n\\pi \\pm \\alpha \\quad (n \\in \\mathbb{Z})',
      example: '\\cos\\theta = 1/2 \\implies \\theta = 2n\\pi \\pm \\frac{\\pi}{3}'
    },
    tan: {
      eq: '\\tan\\theta = \\tan\\alpha',
      gen: '\\theta = n\\pi + \\alpha \\quad (n \\in \\mathbb{Z})',
      example: '\\tan\\theta = 1 \\implies \\theta = n\\pi + \\frac{\\pi}{4}'
    }
  };

  const curr = eqInfo[eqType];

  return (
    <div className="bg-[#050816] border border-cyan-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
            Trigonometric Equation Solver
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            General Solution Formulas for Periodic Equalities
          </h4>
        </div>
        <div className="flex gap-1.5 text-xs">
          {[
            { id: 'sin', label: 'sin θ = sin α' },
            { id: 'cos', label: 'cos θ = cos α' },
            { id: 'tan', label: 'tan θ = tan α' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setEqType(item.id as any)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                eqType === item.id
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* General Solution Formula Box */}
        <div className="md:col-span-7 bg-[#080C1F] p-5 rounded-xl border border-white/5 space-y-3 font-mono text-xs">
          <div className="text-amber-300 text-sm">
            <InlineMath math={curr.eq} />
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/10 text-cyan-300 text-sm">
            <InlineMath math={curr.gen} />
          </div>
          <div className="text-white/70 text-[11px]">
            <strong className="text-white">Example:</strong> <InlineMath math={curr.example} />
          </div>
        </div>

        {/* Linear a cos θ + b sin θ Box */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
              Linear Trig Combination a cos θ + b sin θ
            </span>
            <div className="text-xs font-mono text-amber-300">
              <InlineMath math="-\\sqrt{a^2 + b^2} \\le a\\cos\\theta + b\\sin\\theta \\le \\sqrt{a^2 + b^2}" />
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Equation <InlineMath math="a\\cos\\theta + b\\sin\\theta = c" /> has real solutions if and only if <InlineMath math="|c| \\le \\sqrt{a^2 + b^2}" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
