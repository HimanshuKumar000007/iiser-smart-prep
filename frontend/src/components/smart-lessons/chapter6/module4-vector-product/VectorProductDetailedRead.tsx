import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Compass,
  Layers,
  Sparkles
} from 'lucide-react';
import { VectorProductLabWidget } from './VectorProductLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function VectorProductDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: DEFINITION & RIGHT-HAND RULE ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Definition & Geometric Direction
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Vector (Cross) Product of Two Vectors
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Unlike the scalar (dot) product which yields a pure number, the <strong>vector product</strong> (or cross product) of two vectors A and B produces an entirely new vector C that is strictly perpendicular to both A and B.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="text-amber-300 font-bold">Formal Mathematical Definition:</div>
          <div className="p-3 rounded-xl bg-black/50 border border-amber-500/30 text-center text-sm sm:text-base text-amber-300 font-bold">
            C = A × B = (A · B · sinθ) n
          </div>
          <ul className="list-disc list-inside space-y-1 text-white/80 text-xs font-heading pt-1">
            <li><strong>A and B:</strong> Magnitudes of vectors A and B (always non-negative scalars).</li>
            <li><strong>θ:</strong> The smaller angle between A and B, where 0 ≤ θ ≤ π (0° to 180°).</li>
            <li><strong>n:</strong> A unit vector perpendicular to the plane containing A and B, with direction determined by the Right-Hand Rule.</li>
          </ul>
        </div>

        {/* Right hand rule explanation */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent border border-cyan-500/30 space-y-2 text-xs sm:text-sm text-white/90 font-heading">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>The Right-Hand Thumb Rule</span>
          </div>
          <p>
            Point the outstretched fingers of your right hand along vector A. Curl your fingers through the smaller angle θ toward vector B. Your erect thumb points unambiguously in the direction of the unit vector n (the direction of A × B).
          </p>
        </div>
      </section>

      {/* ── SECTION 02: ESSENTIAL ALGEBRAIC PROPERTIES ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Algebraic Properties
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Crucial Vector Product Algebraic Identities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-black/40 border border-rose-500/20 space-y-1.5">
            <div className="font-bold text-rose-300 font-mono">1. Anti-Commutative Property</div>
            <div className="p-2 rounded bg-black/60 font-mono text-center text-rose-200">
              A × B = - (B × A)
            </div>
            <p className="text-white/70 font-heading text-xs">
              Swapping order reverses the curling direction, flipping the thumb by 180°. Hence cross product is NOT commutative!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-1.5">
            <div className="font-bold text-emerald-300 font-mono">2. Distributive Over Addition</div>
            <div className="p-2 rounded bg-black/60 font-mono text-center text-emerald-200">
              A × (B + C) = (A × B) + (A × C)
            </div>
            <p className="text-white/70 font-heading text-xs">
              Cross product distributes cleanly across vector additions while strictly preserving left-to-right factor ordering.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1.5">
            <div className="font-bold text-cyan-300 font-mono">3. Collinear / Parallel Vectors</div>
            <div className="p-2 rounded bg-black/60 font-mono text-center text-cyan-200">
              If A ∥ B (θ = 0° or 180°) ==&gt; A × B = 0
            </div>
            <p className="text-white/70 font-heading text-xs">
              Since sin(0°) = sin(180°) = 0. In particular, the self cross-product is always zero: A × A = 0.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 space-y-1.5">
            <div className="font-bold text-amber-300 font-mono">4. Multiplication by a Scalar (λ)</div>
            <div className="p-2 rounded bg-black/60 font-mono text-center text-amber-200">
              λ(A × B) = (λA) × B = A × (λB)
            </div>
            <p className="text-white/70 font-heading text-xs">
              Scalar factors can float freely into either vector operand without altering the directional orientation.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ORTHOGONAL UNIT VECTORS ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Cartesian Unit Vectors
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Cyclic Cross Products of î, ĵ, and k
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          For right-handed Cartesian unit vectors î, ĵ, k, the cross products follow a strict cyclic circle:
        </p>

        <div className="p-4 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 space-y-1">
              <span className="font-bold">Cyclic (Clockwise): Positive</span>
              <div>î × ĵ = k</div>
              <div>ĵ × k = î</div>
              <div>k × î = ĵ</div>
            </div>
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 space-y-1">
              <span className="font-bold">Anti-Cyclic: Negative</span>
              <div>ĵ × î = -k</div>
              <div>k × ĵ = -î</div>
              <div>î × k = -ĵ</div>
            </div>
          </div>
          <div className="p-2 rounded bg-black/40 text-center text-white/60">
            Self-products identically zero: î × î = ĵ × ĵ = k × k = 0
          </div>
        </div>
      </section>

      {/* ── SECTION 04: 3X3 DETERMINANT METHOD ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Component Form & Determinant
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Calculating A × B via 3×3 Matrix Determinant
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Expressing vectors in Cartesian components A = A_x î + A_y ĵ + A_z k and B = B_x î + B_y ĵ + B_z k, the cross product is computed cleanly as:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 text-center font-bold text-cyan-300">
            A × B = î(A_y B_z - A_z B_y) - ĵ(A_x B_z - A_z B_x) + k(A_x B_y - A_y B_x)
          </div>
          <p className="text-xs text-white/70 font-heading">
            Tip for remembering the middle term: î(A_y B_z - A_z B_y) + ĵ(A_z B_x - A_x B_z) + k(A_x B_y - A_y B_x) keeps all signs positive in cyclic alphabetical order (y-z, z-x, x-y).
          </p>
        </div>
      </section>

      {/* ── SECTION 05: GEOMETRIC INTERPRETATION ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Geometric Applications
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Areas of Parallelograms and Triangles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-heading">
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
            <span className="font-bold text-amber-300 font-mono">Area of a Parallelogram</span>
            <p className="text-white/70">
              The magnitude |A × B| equals the base A multiplied by the perpendicular height h = B sinθ:
            </p>
            <div className="p-2 rounded bg-black/60 font-mono text-center text-amber-300 font-bold">
              Area = |A × B|
            </div>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
            <span className="font-bold text-cyan-300 font-mono">Area of a Triangle</span>
            <p className="text-white/70">
              A triangle formed by adjacent sides A and B is exactly half of the parallelogram:
            </p>
            <div className="p-2 rounded bg-black/60 font-mono text-center text-cyan-300 font-bold">
              Area = (1/2) |A × B|
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE SIMULATOR ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Interactive Simulation
          </span>
        </div>
        <VectorProductLabWidget />
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES (ACCORDIONS) ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Fully Solved IISER IAT Exemplars
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Step-by-Step Problem Walkthroughs
        </h2>

        {/* Example 1 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(1)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider">
                Exemplar 01 • Determinant Evaluation and Unit Normal Vector
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                Find a unit vector perpendicular to both vectors A = 2 î - 3 ĵ + k and B = î + 2 ĵ - 2 k.
              </h3>
            </div>
            {openExampleId === 1 ? (
              <ChevronUp className="w-5 h-5 text-amber-400 shrink-0 ml-2" />
            ) : (
              <ChevronDown className="w-5 h-5 text-white/50 shrink-0 ml-2" />
            )}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/5 bg-black/30 space-y-4 text-xs sm:text-sm font-heading">
              <div className="space-y-2 text-white/80">
                <p>
                  <strong>Step 1: Compute Cross Product A × B</strong>
                </p>
                <div className="p-3 rounded bg-black/40 font-mono text-white/90">
                  C_x = (-3)(-2) - (1)(2) = 6 - 2 = 4<br />
                  C_y = (1)(1) - (2)(-2) = 1 + 4 = 5<br />
                  C_z = (2)(2) - (-3)(1) = 4 + 3 = 7<br />
                  C = A × B = 4 î + 5 ĵ + 7 k
                </div>
                <p>
                  <strong>Step 2: Find Magnitude |C|</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  |C| = √(4² + 5² + 7²) = √(16 + 25 + 49) = √90 = 3√10
                </div>
                <p>
                  <strong>Step 3: Construct Unit Normal Vector</strong>
                </p>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300">
                  n = ± C / |C| = ± (4 î + 5 ĵ + 7 k) / (3√10)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Example 2 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(2)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                Exemplar 02 • Area of a Triangle with Position Vectors
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                The vertices of a triangle in 3D space are P(1, 1, 1), Q(1, 2, 3), and R(2, 3, 1). Find the area of the triangle.
              </h3>
            </div>
            {openExampleId === 2 ? (
              <ChevronUp className="w-5 h-5 text-amber-400 shrink-0 ml-2" />
            ) : (
              <ChevronDown className="w-5 h-5 text-white/50 shrink-0 ml-2" />
            )}
          </button>

          {openExampleId === 2 && (
            <div className="p-4 sm:p-6 border-t border-white/5 bg-black/30 space-y-4 text-xs sm:text-sm font-heading">
              <div className="space-y-2 text-white/80">
                <p>
                  <strong>Step 1: Form Adjacent Side Vectors PQ and PR</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-amber-300">
                  PQ = (1-1)î + (2-1)ĵ + (3-1)k = 0 î + 1 ĵ + 2 k<br />
                  PR = (2-1)î + (3-1)ĵ + (1-1)k = 1 î + 2 ĵ + 0 k
                </div>
                <p>
                  <strong>Step 2: Cross Product PQ × PR</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  x-comp: (1)(0) - (2)(2) = -4<br />
                  y-comp: (2)(1) - (0)(0) = +2<br />
                  z-comp: (0)(2) - (1)(1) = -1<br />
                  PQ × PR = -4 î + 2 ĵ - 1 k
                </div>
                <p>
                  <strong>Step 3: Calculate Area = (1/2) |PQ × PR|</strong>
                </p>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300">
                  |PQ × PR| = √((-4)² + 2² + (-1)²) = √(16 + 4 + 1) = √21<br />
                  Area of triangle = (√21) / 2 ≈ 2.29 sq. units
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 08: COMMON TRAPS & SUMMARY ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 08 • Exam Traps & Key Takeaways
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold font-mono text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Common Conceptual Pitfalls</span>
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-white/80 font-heading">
            <li>
              <strong>Trap 1:</strong> Commuting cross products. Writing A × B = B × A loses an essential minus sign, reversing your torque or magnetic force direction!
            </li>
            <li>
              <strong>Trap 2:</strong> Assuming cross product is associative: (A × B) × C ≠ A × (B × C) in general!
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing dot and cross product conditions. For perpendicular vectors A · B = 0, but |A × B| is maximal (AB)!
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to link Angular Velocity and Linear Velocity?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Angular Velocity & Linear Velocity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all cursor-pointer flex items-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>

            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Module</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
