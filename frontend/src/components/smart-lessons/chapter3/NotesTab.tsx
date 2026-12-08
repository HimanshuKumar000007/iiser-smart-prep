import { useState } from 'react';
import {
  FileText,
  Sparkles,
  Zap,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Lightbulb,
  PenTool
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { CONCEPTS } from './chapter3Data';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH3_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 39-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter3_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(0);

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter3_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const currentConcept = CONCEPTS[activeModuleIdx] || CONCEPTS[0];

  const MODULE_NOTES: Record<number, {
    keyTakeaways: string[];
    coreFormulas: { name: string; latex: string; note: string }[];
    examPitfalls: string[];
    iiserHighYieldRule: string;
  }> = {
    0: {
      keyTakeaways: [
        'A vector quantity possesses both magnitude and direction AND strictly obeys the triangle law of vector addition.',
        'Current, pressure, surface tension, and time have magnitude and directional sense or sign, yet are scalars because they add algebraically.',
        'A unit vector Â = A/|A| is purely dimensionless and unitless, functioning solely as a directional pointer in 3D Euclidean space.',
        'Zero / Null vector has zero magnitude and arbitrary, indeterminate direction (e.g. A + (-A) = 0).',
      ],
      coreFormulas: [
        { name: 'Unit Vector', latex: '\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|}', note: '|Â| = 1, [Â] = M⁰L⁰T⁰' },
        { name: 'Displacement Vector', latex: '\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1', note: 'Depends solely on endpoints' },
      ],
      examPitfalls: [
        'Do not assume every quantity with direction is a vector. Always test triangle law compliance.',
        'Never state that a zero vector has "no direction" — it has indeterminate/arbitrary direction.',
      ],
      iiserHighYieldRule: 'Quantities like current and pressure do NOT rotate or follow vector transform matrices under coordinate rotation. Hence they are true tensors of rank 0 (scalars).',
    },
    1: {
      keyTakeaways: [
        'Multiplying vector A by a pure scalar λ scales magnitude by |λ|: |λA| = |λ||A|.',
        'If λ > 0, direction is identical. If λ < 0, direction is reversed by exactly 180°.',
        'If λ has physical dimensions (e.g. mass m [M] multiplying acceleration a [LT⁻²]), the product has completely new dimensions: [F] = [MLT⁻²].',
      ],
      coreFormulas: [
        { name: 'Scalar Multiplier Magnitude', latex: '|\\lambda \\vec{A}| = |\\lambda| |\\vec{A}|', note: 'Magnitude is strictly positive' },
        { name: 'Opposite Vector', latex: '-\\vec{A} = (-1)\\vec{A}', note: 'Equal magnitude, reversed direction' },
      ],
      examPitfalls: [
        'A vector cannot have negative magnitude: |-3 A| = +3 A, never -3.',
        'Distinguish multiplying by a scalar number vs dot product of two vectors (which produces a scalar from two vectors).',
      ],
      iiserHighYieldRule: 'Newton\'s Second Law F = ma is fundamentally a scalar multiplication of vector a by scalar mass m.',
    },
    2: {
      keyTakeaways: [
        'Triangle Law: If two vectors are represented head-to-tail by two sides of a triangle in order, the closing third side from tail of first to head of second represents the resultant vector.',
        'Parallelogram Law: If two vectors are represented tail-to-tail as adjacent sides of a parallelogram, the diagonal drawn from their common tail represents their resultant vector.',
        'Vector subtraction is defined as adding the negative: A - B = A + (-B).',
        'Polygon Law generalizes head-to-tail addition to n vectors.',
      ],
      coreFormulas: [
        { name: 'Triangle Law', latex: '\\vec{R} = \\vec{A} + \\vec{B}', note: 'Closing vector from tail of A to head of B' },
        { name: 'Subtraction', latex: '\\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})', note: 'Reverse B by 180° then add' },
      ],
      examPitfalls: [
        'Never place vectors head-to-head for triangle law; order must be head of first touching tail of second.',
        'In parallelogram law, the other diagonal represents A - B, not A + B.',
      ],
      iiserHighYieldRule: 'If a closed polygon of n vectors placed head-to-tail returns to the starting origin, the resultant vector is identically 0.',
    },
    3: {
      keyTakeaways: [
        'Any 2D vector A can be uniquely resolved into orthogonal components: A = Ax î + Ay ĵ.',
        'If angle θ is with horizontal x-axis: Ax = A cos θ, Ay = A sin θ.',
        'Magnitude A = √(Ax² + Ay²).',
        'Direction must account for signs of Ax and Ay (4-quadrant atan2).',
        'In 3D, direction cosines satisfy l² + m² + n² = cos²α + cos²β + cos²γ = 1.',
      ],
      coreFormulas: [
        { name: 'Components', latex: 'A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta', note: 'Orthogonal decomposition' },
        { name: '3D Direction Cosines', latex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1', note: 'Sum of squares always equals 1' },
      ],
      examPitfalls: [
        'Do not blindly use cos for x and sin for y; if the angle is measured from the vertical y-axis, Ay = A cos θ and Ax = A sin θ.',
        'Watch out for sin²α + sin²β + sin²γ = 2 (since cos² + sin² = 1 for each).',
      ],
      iiserHighYieldRule: 'Always identify which axis the angle θ is adjacent to: the adjacent side ALWAYS gets cos θ.',
    },
    4: {
      keyTakeaways: [
        'Analytical Magnitude: R = √(A² + B² + 2AB cos θ) where θ is the angle between tail-to-tail vectors.',
        'Direction Angle: tan α = (B sin θ)/(A + B cos θ) relative to vector A.',
        'When θ = 0°: R_max = A + B.',
        'When θ = 180°: R_min = |A - B|.',
        'When θ = 90°: R = √(A² + B²).',
        'If |A| = |B|, then R = 2A cos(θ/2) and α = θ/2.',
      ],
      coreFormulas: [
        { name: 'Resultant Magnitude', latex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}', note: '0 ≤ θ ≤ π' },
        { name: 'Angle with A', latex: '\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}', note: 'Direction of resultant' },
      ],
      examPitfalls: [
        'θ is the angle between tails, NOT the external angle.',
        'If R is perpendicular to A, the denominator must vanish: A + B cos θ = 0.',
      ],
      iiserHighYieldRule: 'If |A + B| = |A - B|, then the vectors are strictly orthogonal: θ = 90°.',
    },
    5: {
      keyTakeaways: [
        'Position vector in 2D: r(t) = x(t) î + y(t) ĵ.',
        'Instantaneous velocity v = dr/dt = vx î + vy ĵ; always tangent to the trajectory path.',
        'Instantaneous speed |v| = √(vx² + vy²).',
        'Acceleration a = dv/dt = ax î + ay ĵ; can be resolved into tangential acceleration (changes speed) and normal/centripetal acceleration (changes direction).',
      ],
      coreFormulas: [
        { name: 'Velocity Vector', latex: '\\vec{v}(t) = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j}', note: 'Strictly tangent to curve' },
        { name: 'Speed', latex: 'v = |\\vec{v}| = \\sqrt{v_x^2 + v_y^2}', note: 'Scalar magnitude of velocity' },
      ],
      examPitfalls: [
        'Average speed is NOT equal to the magnitude of average velocity unless motion is unidirectional along a straight line.',
        'Velocity is always tangent to trajectory; acceleration does NOT have to be tangent.',
      ],
      iiserHighYieldRule: 'If a is perpendicular to v at every instant, speed |v| remains constant (curvature without speed change).',
    },
    6: {
      keyTakeaways: [
        'Principle of Independence: 2D motion with constant acceleration can be analyzed as two simultaneous, completely independent 1D motions along x and y.',
        'x-motion: vx = v₀x + ax t, x = x₀ + v₀x t + ½ ax t².',
        'y-motion: vy = v₀y + ay t, y = y₀ + v₀y t + ½ ay t².',
        'Eliminating time t between x(t) and y(t) yields the Cartesian trajectory curve equation y(x).',
      ],
      coreFormulas: [
        { name: 'Vector Velocity', latex: '\\vec{v}(t) = \\vec{v}_0 + \\vec{a}t', note: 'Independent component evolution' },
        { name: 'Vector Position', latex: '\\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2}\\vec{a}t^2', note: 'Constant 2D acceleration' },
      ],
      examPitfalls: [
        'Never mix x and y components into the same scalar formula. Solve x with ax and y with ay.',
        'Remember acceleration must be constant in both magnitude AND direction for these equations to hold.',
      ],
      iiserHighYieldRule: 'In problems where vx or vy reaches zero, solve time t from that 1D equation first, then substitute into the other dimension.',
    },
    7: {
      keyTakeaways: [
        'Horizontal motion is UNIFORM: ax = 0, vx = u cos θ = constant.',
        'Vertical motion is UNDER GRAVITY: ay = -g, vy = u sin θ - gt.',
        'Trajectory is a parabola: y = x tan θ - [g / (2u² cos² θ)] x² = x tan θ (1 - x/R).',
        'Time of flight: T = 2 u sin θ / g.',
        'Maximum height: H = u² sin² θ / (2g).',
        'Horizontal range: R = u² sin 2θ / g.',
        'Max range R_max = u²/g at launch angle θ = 45°.',
        'Complementary launch angles θ and (90° - θ) produce identical range R.',
      ],
      coreFormulas: [
        { name: 'Trajectory Equation', latex: 'y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)', note: 'Parabolic profile' },
        { name: 'Range-Height Link', latex: 'R = \\frac{4H}{\\tan\\theta}', note: 'Rapid IISER shortcut' },
        { name: 'Complementary Heights', latex: 'R = 4\\sqrt{H_1 H_2}', note: 'For θ and 90° - θ' },
      ],
      examPitfalls: [
        'At apex, speed is NOT zero! It equals vx = u cos θ.',
        'Standard formulas for T, H, R apply ONLY to level ground where launch and landing heights are identical.',
      ],
      iiserHighYieldRule: 'For horizontal projection from height h: time of flight t = √(2h/g), range R = u √(2h/g), vertical landing speed vy = √(2gh).',
    },
    8: {
      keyTakeaways: [
        'Uniform Circular Motion (UCM) is motion along a circle at CONSTANT SPEED |v|.',
        'Velocity vector continuously changes direction; hence acceleration is NON-ZERO.',
        'Centripetal acceleration points strictly toward the center: ac = v²/r = ω²r = 4π²r/T².',
        'Angular speed ω = dθ/dt = 2π/T = 2πν.',
        'In UCM, tangential acceleration at = 0. If speed varies (non-uniform), total acceleration a = √(ac² + at²).',
      ],
      coreFormulas: [
        { name: 'Centripetal Acceleration', latex: 'a_c = \\frac{v^2}{r} = \\omega^2 r', note: 'Always radially inward' },
        { name: 'Linear-Angular Speed', latex: 'v = \\omega r', note: 'Tangential relation' },
        { name: 'Vector Form', latex: '\\vec{a}_c = -\\omega^2 \\vec{r}', note: 'Opposite to position vector from center' },
      ],
      examPitfalls: [
        'Acceleration in UCM is NOT constant because its direction rotates continuously as the particle orbits.',
        'Do not confuse angular velocity ω (rad/s) with frequency ν (Hz or rev/s): ω = 2πν.',
      ],
      iiserHighYieldRule: 'In half a revolution (θ = π): change in velocity |Δv| = 2v, while change in speed Δ|v| = 0.',
    },
  };

  const currentNotes = MODULE_NOTES[activeModuleIdx] || MODULE_NOTES[0];

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16">
      {/* Primary Mode Navigation Bar: Handwritten Notes vs Text Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#090D22] border border-white/10 shadow-lg">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => handleModeChange('handwritten')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'handwritten'
                ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Handwritten Notes (39 Pages)</span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/20 text-black font-extrabold">
              CLOUD
            </span>
          </button>

          <button
            onClick={() => handleModeChange('summary')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'summary'
                ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>High-Yield Text Summary</span>
          </button>
        </div>
      </div>

      {/* ── Mode 1: Premium Handwritten Notes Reader (DEFAULT) ─────────── */}
      {activeNotesMode === 'handwritten' && (
        <RevisionNotesReader
          initialData={PHYSICS_CH3_REVISION_NOTES}
          chapterId="physics-ch3"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
          {/* Header Banner */}
          <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#120F1F] via-[#090D22] to-[#050714] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="space-y-2.5 sm:space-y-3 relative z-10">
              <div className="flex items-center gap-2">
                <span className="p-1.5 sm:p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
                  Comprehensive High-Yield Revision • Chapter 03
                </span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
                Motion in a Plane Quick Revision Notes
              </h2>
              <p className="text-xs sm:text-sm text-white/60 max-w-2xl leading-relaxed">
                Condensed exam takeaways, essential mathematical equations, frequent trap alerts, and IISER scoring principles filtered across all 9 modules.
              </p>
            </div>

            {/* Module Filter Pills */}
            <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {CONCEPTS.map((c, idx) => (
                <button
                  key={c.id}
                  onClick={() => setActiveModuleIdx(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-heading ${
                    activeModuleIdx === idx
                      ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                      : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
                  }`}
                >
                  M0{c.id}: {c.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Module Overview Card */}
          <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 inline-block mb-1">
                  Module 0{currentConcept.id} Revision Dossier
                </span>
                <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
                  {currentConcept.title}
                </h3>
              </div>
              <span className="text-xs font-mono text-white/40">
                {currentConcept.duration} read
              </span>
            </div>

            {/* Key Takeaways */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs uppercase font-mono tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Essential Conceptual Takeaways</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {currentNotes.keyTakeaways.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 sm:p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5 font-bold">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Formulas */}
            {currentNotes.coreFormulas.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-purple-300 font-bold text-xs uppercase font-mono tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Core Mathematical Relations</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentNotes.coreFormulas.map((f, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs text-white/50 font-mono">
                        <span>{f.name}</span>
                        <span className="text-[11px] text-white/40">{f.note}</span>
                      </div>
                      <div
                        className="text-base text-purple-200 py-1"
                        dangerouslySetInnerHTML={{ __html: renderMath(f.latex) }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Traps & IISER High-Yield Rule */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Pitfalls */}
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase font-mono tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Exam Traps to Avoid</span>
                </div>
                <ul className="space-y-1.5 text-xs text-rose-200/80 leading-relaxed font-heading">
                  {currentNotes.examPitfalls.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* IISER High-Yield Rule */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase font-mono tracking-wider">
                  <Lightbulb className="w-4 h-4" />
                  <span>IISER IAT High-Yield Principle</span>
                </div>
                <p className="text-xs text-amber-200/90 leading-relaxed font-heading">
                  {currentNotes.iiserHighYieldRule}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
