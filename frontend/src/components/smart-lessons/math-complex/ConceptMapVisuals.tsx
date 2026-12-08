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
// 1. Argand Plane & Polar Representation Visualizer
// --------------------------------------------------------------------------
export function ArgandPlanePolarVisualizer() {
  const [pointKey, setPointKey] = useState<'p1' | 'p2' | 'p3' | 'p4'>('p1');

  const points = {
    p1: { name: '1 + i√3', a: 1, b: Math.sqrt(3), r: 2, thetaStr: 'π/3', thetaDeg: 60, scaleX: 45, scaleY: -45 },
    p2: { name: '-1 + i', a: -1, b: 1, r: Math.SQRT2, thetaStr: '3π/4', thetaDeg: 135, scaleX: 60, scaleY: -60 },
    p3: { name: '-2 - 2i', a: -2, b: -2, r: Math.sqrt(8), thetaStr: '-3π/4', thetaDeg: -135, scaleX: 35, scaleY: -35 },
    p4: { name: '3 - 4i', a: 3, b: -4, r: 5, thetaStr: '-0.93 rad', thetaDeg: -53.13, scaleX: 25, scaleY: -25 }
  };

  const pt = points[pointKey];
  const cx = 150;
  const cy = 110;
  const targetX = cx + pt.a * pt.scaleX;
  const targetY = cy + pt.b * pt.scaleY;
  const conjY = cy - pt.b * pt.scaleY;

  return (
    <div className="bg-[#050816] border border-purple-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold">
            Interactive Argand Plane
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Vector z, Modulus |z|, Argument &amp; Conjugate z̄
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'p1', label: '1 + i√3' },
            { id: 'p2', label: '-1 + i' },
            { id: 'p3', label: '-2 - 2i' },
            { id: 'p4', label: '3 - 4i' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setPointKey(item.id as any)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                pointKey === item.id
                  ? 'bg-purple-500/20 border border-purple-400 text-purple-300 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              z = {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Argand Plane */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5 flex justify-center">
          <svg viewBox="0 0 300 220" className="w-full max-w-[280px] h-auto select-none">
            {/* Grid circles */}
            <circle cx={cx} cy={cy} r="40" fill="none" stroke="#334155" strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r="80" fill="none" stroke="#334155" strokeDasharray="3 3" />

            {/* Real & Imaginary Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="#64748B" strokeWidth="1.5" />
            <line x1={cx} y1="15" x2={cx} y2="205" stroke="#64748B" strokeWidth="1.5" />

            <text x="275" y={cy - 6} fill="#94A3B8" fontSize="10" fontFamily="monospace">Re(z)</text>
            <text x={cx + 6} y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">Im(z)</text>

            {/* Conjugate Vector z̄ (dashed) */}
            <line
              x1={cx}
              y1={cy}
              x2={targetX}
              y2={conjY}
              stroke="#A855F7"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              strokeOpacity="0.5"
            />
            <circle cx={targetX} cy={conjY} r="4" fill="#A855F7" fillOpacity="0.5" />
            <text x={targetX + 6} y={conjY + 4} fill="#A855F7" fontSize="10" fontFamily="monospace">
              z̄ = {pt.a} - i({pt.b.toFixed(1)})
            </text>

            {/* Main Vector z */}
            <line x1={cx} y1={cy} x2={targetX} y2={targetY} stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx={targetX} cy={targetY} r="5" fill="#38BDF8" />
            <text x={targetX + 6} y={targetY - 6} fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
              z = {pt.name}
            </text>

            {/* Origin O */}
            <text x={cx - 10} y={cy + 12} fill="#64748B" fontSize="10" fontFamily="monospace">O</text>
          </svg>
        </div>

        {/* Mathematical Diagnostics Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">
              Cartesian &amp; Polar Form
            </span>
            <div className="font-mono text-amber-300 text-xs">
              <InlineMath math={`z = ${pt.a} + i(${pt.b.toFixed(2)})`} />
            </div>
            <div className="font-mono text-cyan-300 text-xs">
              <InlineMath math={`|z| = r = \\sqrt{${pt.a}^2 + (${pt.b.toFixed(1)})^2} = ${pt.r.toFixed(2)}`} />
            </div>
            <div className="font-mono text-emerald-300 text-xs">
              <InlineMath math={`\\text{Arg}(z) = \\theta = ${pt.thetaStr} \\quad (${pt.thetaDeg}^\\circ)`} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200 text-xs space-y-1">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-purple-300">
              Euler Exponential Form
            </span>
            <div className="font-mono text-amber-200 text-xs">
              <InlineMath math={`z = r e^{i\\theta} = ${pt.r.toFixed(2)} e^{i(${pt.thetaStr})}`} />
            </div>
            <p className="text-[10px] text-white/60">
              Conjugate reflects across the Real axis: <InlineMath math="z \\bar{z} = |z|^2" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 2. Quadratic Roots & Parabola Discriminant Visualizer
// --------------------------------------------------------------------------
export function QuadraticRootsParabolaVisualizer() {
  const [caseKey, setCaseKey] = useState<'distinct' | 'equal' | 'complex'>('distinct');

  const cases = {
    distinct: {
      name: 'Real & Distinct (D > 0)',
      formula: 'f(x) = x^2 - 4x + 3',
      dStr: 'D = (-4)^2 - 4(1)(3) = 16 - 12 = +4 > 0',
      roots: 'Roots: x = 1, x = 3',
      vertex: '(2, -1)',
      svgPath: 'M 30,30 Q 150,190 270,30',
      axisY: 130,
      r1X: 110,
      r2X: 190
    },
    equal: {
      name: 'Real & Equal (D = 0)',
      formula: 'f(x) = x^2 - 4x + 4',
      dStr: 'D = (-4)^2 - 4(1)(4) = 16 - 16 = 0',
      roots: 'Repeated Root: x = 2 (tangent to x-axis)',
      vertex: '(2, 0)',
      svgPath: 'M 30,30 Q 150,150 270,30',
      axisY: 150,
      r1X: 150,
      r2X: 150
    },
    complex: {
      name: 'Complex Conjugate (D < 0, a > 0)',
      formula: 'f(x) = x^2 - 2x + 3',
      dStr: 'D = (-2)^2 - 4(1)(3) = 4 - 12 = -8 < 0',
      roots: 'Roots: x = 1 ± i√2 (f(x) > 0 ∀ x ∈ ℝ)',
      vertex: '(1, +2)',
      svgPath: 'M 30,30 Q 150,110 270,30',
      axisY: 160,
      r1X: null,
      r2X: null
    }
  };

  const c = cases[caseKey];

  return (
    <div className="bg-[#050816] border border-purple-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
            Discriminant Parabola Lab
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Nature of Roots &amp; Quadratic Sign Behavior
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: 'distinct', label: 'D > 0 (Distinct)' },
            { id: 'equal', label: 'D = 0 (Tangent)' },
            { id: 'complex', label: 'D < 0 (f(x) > 0)' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setCaseKey(item.id as any)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                caseKey === item.id
                  ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Parabola */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5 flex justify-center">
          <svg viewBox="0 0 300 200" className="w-full max-w-[280px] h-auto select-none">
            {/* Real x-axis */}
            <line x1="20" y1={c.axisY} x2="280" y2={c.axisY} stroke="#64748B" strokeWidth="1.5" />
            <text x="275" y={c.axisY - 6} fill="#94A3B8" fontSize="10" fontFamily="monospace">x</text>

            {/* Parabola Curve */}
            <path d={c.svgPath} fill="none" stroke="#F59E0B" strokeWidth="2.5" />

            {/* Root Intersections */}
            {c.r1X !== null && (
              <>
                <circle cx={c.r1X} cy={c.axisY} r="5" fill="#38BDF8" />
                <circle cx={c.r2X} cy={c.axisY} r="5" fill="#38BDF8" />
              </>
            )}

            <text x="150" y="190" fill="#94A3B8" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
              {c.name}
            </text>
          </svg>
        </div>

        {/* Nature of Roots Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
              Quadratic Equation Diagnostics
            </span>
            <div className="font-mono text-amber-300 text-xs">
              <InlineMath math={c.formula} />
            </div>
            <div className="font-mono text-white/80 text-[11px]">
              {c.dStr}
            </div>
            <div className="font-mono text-emerald-300 text-xs font-bold">
              {c.roots}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-amber-300">
              IISER Sign of Expression Theorem
            </span>
            If <InlineMath math="a > 0" /> and <InlineMath math="D < 0" />, the parabola lies ENTIRELY above the x-axis, so <InlineMath math="ax^2 + bx + c > 0" /> for all <InlineMath math="x \in \mathbb{R}" />.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 3. Cube Roots of Unity Visualizer
// --------------------------------------------------------------------------
export function CubeRootsOfUnityVisualizer() {
  const [activeRoot, setActiveRoot] = useState<'1' | 'omega' | 'omega2'>('omega');

  return (
    <div className="bg-[#050816] border border-purple-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
            Roots of Unity Geometry
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Cube Roots of Unity: 1, ω, and ω² on |z| = 1
          </h4>
        </div>
        <div className="flex gap-1.5 text-xs">
          {[
            { id: '1', label: '1 (0°)' },
            { id: 'omega', label: 'ω (120°)' },
            { id: 'omega2', label: 'ω² (240°)' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveRoot(item.id as any)}
              className={`px-2.5 py-1 rounded-lg font-mono text-xs transition cursor-pointer ${
                activeRoot === item.id
                  ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-bold'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Equilateral Triangle on Unit Circle */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5 flex justify-center">
          <svg viewBox="0 0 260 220" className="w-full max-w-[240px] h-auto select-none">
            {/* Center (130, 110), Radius = 80 */}
            <circle cx="130" cy="110" r="80" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="30" y1="110" x2="230" y2="110" stroke="#64748B" strokeWidth="1" />
            <line x1="130" y1="20" x2="130" y2="200" stroke="#64748B" strokeWidth="1" />

            {/* Equilateral Triangle formed by 1, ω, ω² */}
            <polygon
              points="210,110 90,40.7 90,179.3"
              fill="rgba(16,185,129,0.08)"
              stroke="#10B981"
              strokeWidth="2"
            />

            {/* 1 (210, 110) */}
            <circle cx="210" cy="110" r="6" fill={activeRoot === '1' ? '#F59E0B' : '#10B981'} />
            <text x="218" y="114" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="monospace">1</text>

            {/* ω (-1/2, √3/2) ➔ (90, 40.7) */}
            <circle cx="90" cy="40.7" r="6" fill={activeRoot === 'omega' ? '#F59E0B' : '#10B981'} />
            <text x="75" y="36" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="monospace">ω</text>

            {/* ω² (-1/2, -√3/2) ➔ (90, 179.3) */}
            <circle cx="90" cy="179.3" r="6" fill={activeRoot === 'omega2' ? '#F59E0B' : '#10B981'} />
            <text x="75" y="194" fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="monospace">ω²</text>
          </svg>
        </div>

        {/* Fundamental Identities Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
              Core Algebraic Invariants
            </span>
            <div className="font-mono text-amber-300 text-xs">
              <InlineMath math="1 + \\omega + \\omega^2 = 0" />
            </div>
            <div className="font-mono text-cyan-300 text-xs">
              <InlineMath math="\\omega^3 = 1, \\quad \\omega^{3k+r} = \\omega^r" />
            </div>
            <div className="font-mono text-white/80 text-[11px]">
              <InlineMath math="\\omega = e^{i 2\\pi/3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-xs">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-emerald-300">
              Geometric Property
            </span>
            The cube roots of unity form the vertices of an equilateral triangle inscribed inside the unit circle <InlineMath math="|z| = 1" />.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 4. Wavy Curve Method for Linear & Rational Inequalities
// --------------------------------------------------------------------------
export function WavyCurveMethodVisualizer() {
  const [ineqType, setIneqType] = useState<'greater' | 'less'>('greater');

  // Inequality: (x - 1)(x - 3) / (x + 2) > 0 or < 0
  // Critical points: -2 (from denominator, ALWAYS hollow), 1, 3 (from numerator)
  return (
    <div className="bg-[#050816] border border-purple-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold">
            Sign Scheme / Wavy Curve Lab
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Rational Inequality: ((x - 1)(x - 3))/(x + 2) {ineqType === 'greater' ? '> 0' : '< 0'}
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIneqType('greater')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              ineqType === 'greater'
                ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Positive (&gt; 0)
          </button>
          <button
            onClick={() => setIneqType('less')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              ineqType === 'less'
                ? 'bg-rose-500/20 border border-rose-400 text-rose-300'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Negative (&lt; 0)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Wavy Line */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5">
          <svg viewBox="0 0 320 120" className="w-full h-auto select-none">
            {/* Number line */}
            <line x1="20" y1="60" x2="300" y2="60" stroke="#64748B" strokeWidth="2" />

            {/* Critical points: x = -2 (x=70), x = 1 (x=160), x = 3 (x=240) */}
            {/* Wavy curve: Starts above rightmost (x > 3 is +), goes below (1 < x < 3 is -), goes above (-2 < x < 1 is +), goes below (x < -2 is -) */}
            <path
              d="M 30,85 Q 50,85 70,60 Q 115,20 160,60 Q 200,95 240,60 Q 270,30 290,20"
              fill="none"
              stroke="#A855F7"
              strokeWidth="2.5"
            />

            {/* Plus / Minus Signs */}
            <text x="45" y="98" fill="#F43F5E" fontSize="12" fontWeight="bold">(-)</text>
            <text x="110" y="35" fill="#10B981" fontSize="12" fontWeight="bold">(+)</text>
            <text x="195" y="98" fill="#F43F5E" fontSize="12" fontWeight="bold">(-)</text>
            <text x="265" y="35" fill="#10B981" fontSize="12" fontWeight="bold">(+)</text>

            {/* Critical point circles */}
            {/* x = -2 (hollow, denominator) */}
            <circle cx="70" cy="60" r="5" fill="#080C1F" stroke="#F43F5E" strokeWidth="2" />
            <text x="70" y="75" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">-2</text>

            {/* x = 1 (hollow for strict ineq) */}
            <circle cx="160" cy="60" r="5" fill="#080C1F" stroke="#38BDF8" strokeWidth="2" />
            <text x="160" y="75" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">1</text>

            {/* x = 3 (hollow for strict ineq) */}
            <circle cx="240" cy="60" r="5" fill="#080C1F" stroke="#38BDF8" strokeWidth="2" />
            <text x="240" y="75" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">3</text>
          </svg>
        </div>

        {/* Solution Intervals Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">
              Solution Set
            </span>
            <div className="text-sm font-mono text-amber-300">
              {ineqType === 'greater' ? (
                <InlineMath math="x \\in (-2, 1) \\cup (3, \\infty)" />
              ) : (
                <InlineMath math="x \\in (-\\infty, -2) \\cup (1, 3)" />
              )}
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Denominator roots (x = -2) are NEVER included in solution intervals because division by zero is undefined.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-rose-300 block">Wavy Curve Rule:</strong>
              Cross roots with odd multiplicity: curve alternates sign (+ to -). Bounce off roots with even multiplicity: curve remains on the same side (+ to +).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
