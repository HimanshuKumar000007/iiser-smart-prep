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
  Disc
} from 'lucide-react';
import { AngularVelocityLabWidget } from './AngularVelocityLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function AngularVelocityDetailedRead({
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
      {/* ── SECTION 01: PURE ROTATION & ANGULAR DISPLACEMENT ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Kinematics of Fixed-Axis Rotation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Pure Rotation of a Rigid Body About a Fixed Axis
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          A body is called a <strong>rigid body</strong> if the distance between any two of its constituent particles remains perfectly invariable under all external forces. When a rigid body rotates about a fixed axis:
        </p>

        <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-white/80 font-heading pl-2">
          <li>
            Every particle of the body moves in a circular path located in a plane perpendicular to the rotation axis.
          </li>
          <li>
            The center of each circular trajectory lies directly on the rotation axis.
          </li>
          <li>
            Any particle residing directly on the fixed rotation axis remains permanently at rest (v = 0).
          </li>
          <li>
            <strong className="text-amber-300">Universal Property:</strong> In any given time interval Δt, all particles of the rigid body sweep out the exact same angular displacement Δθ!
          </li>
        </ul>
      </section>

      {/* ── SECTION 02: AXIAL VECTOR NATURE OF ANGULAR VELOCITY ───────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Angular Velocity as an Axial Vector
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Vector ω Points Along the Axis of Rotation
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          The instantaneous angular velocity ω is defined as the time rate of change of angular position:
        </p>

        <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/20 text-center font-mono text-sm sm:text-base text-amber-300">
          ω = dθ / dt  (units: radians per second, rad/s)
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="flex items-center gap-2 text-cyan-300 font-bold">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Direction of the Angular Velocity Vector ω</span>
          </div>
          <p className="text-xs text-white/80 font-heading">
            Angular velocity is an <strong>axial vector</strong> (or pseudo-vector). Its direction is assigned along the fixed axis of rotation according to the Right-Hand Screw Rule:
          </p>
          <div className="p-3 rounded-lg bg-black/50 border border-cyan-500/30 text-center text-cyan-200">
            Curl the fingers of your right hand in the direction of the body's rotation. Your extended thumb points in the direction of the angular velocity vector ω!
          </div>
          <p className="text-xs text-white/70 font-heading">
            If a disc spins counterclockwise in the xy-plane, ω points along the +z axis (out of the page: ⊙). If it spins clockwise, ω points along the -z axis (into the page: ⊗).
          </p>
        </div>
      </section>

      {/* ── SECTION 03: VECTOR RELATION V = OMEGA X R ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Fundamental Vector Relation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Connecting Linear Velocity and Angular Velocity
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Let O be any origin chosen anywhere on the fixed axis of rotation, and let r be the position vector of a particle P in the rigid body:
        </p>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-transparent to-transparent border border-amber-500/30 space-y-3">
          <div className="p-3 rounded-xl bg-black/60 border border-amber-500/40 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
            v = ω × r
            <p className="text-xs sm:text-sm text-white/80 font-heading">Here, the position vector <code className="text-amber-300">r</code> is measured from a point <strong>on</strong> the fixed rotation axis, not from the axis itself.</p>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            Let us inspect the magnitude and direction given by this cross product:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs text-white/80 font-heading pl-2">
            <li>
              <strong>Magnitude:</strong> |v| = |ω × r| = ω · r · sinφ, where φ is the angle between the rotation axis (ω) and the position vector r. Notice that r · sinφ is precisely the perpendicular distance r_⊥ of particle P from the rotation axis!
            </li>
            <li>
              <strong>Scalar Law:</strong> v = ω · r_⊥. Linear speed is directly proportional to the perpendicular distance from the axis!
            </li>
            <li>
              <strong>Direction:</strong> By the right-hand rule, ω × r is always tangent to the circular trajectory and points in the instantaneous direction of motion.
            </li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 04: RADIAL VS TANGENTIAL ACCELERATION ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Total Linear Acceleration
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Tangential, Centripetal, and Total Acceleration
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Differentiating the linear velocity relation v = ω × r with respect to time:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-2.5 rounded bg-black/40 text-center">
            a = d(v)/dt = (dω/dt) × r + ω × (dr/dt) = α × r + ω × v
          </div>
          <p className="text-xs text-white/70 font-heading">
            This vector naturally splits into two mutually perpendicular components:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 space-y-1">
              <span className="font-bold font-mono">1. Tangential Acceleration (a_t):</span>
              <div>a_t = α × r</div>
              <div>Magnitude: a_t = α · r_⊥</div>
              <p className="font-heading text-[11px] text-white/70">
                Responsible for changing the magnitude of linear speed. If α = 0 (uniform rotation), a_t = 0.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 space-y-1">
              <span className="font-bold font-mono">2. Radial / Centripetal Accel (a_r):</span>
              <div>a_r = ω × v</div>
              <div>Magnitude: a_r = ω² · r_⊥ = v² / r_⊥</div>
              <p className="font-heading text-[11px] text-white/70">
                Points perpendicularly toward the rotation axis. Responsible for turning the velocity direction.
              </p>
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-black/50 border border-emerald-500/30 text-center font-bold text-emerald-300">
            Total Linear Acceleration: |a| = √[(a_t)² + (a_r)²] = √[(α · r_⊥)² + (ω² · r_⊥)²]
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATOR ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Simulation
          </span>
        </div>
        <AngularVelocityLabWidget />
      </section>

      {/* ── SECTION 06: WORKED EXAMPLES (ACCORDIONS) ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Fully Solved IISER IAT Exemplars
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
                Exemplar 01 • Tangential vs Radial Acceleration Ratio
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A rigid disc starts from rest at t = 0 with constant angular acceleration α = 2 rad/s². At what time t will the net acceleration of a rim particle make an angle of 45° with its velocity vector?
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
                  <strong>Step 1: Understand the Geometry of Acceleration</strong>
                </p>
                <p>
                  The velocity vector v is purely tangential. Therefore, making an angle of 45° with the velocity vector means the tangential acceleration and the radial acceleration must be equal in magnitude:
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-center text-amber-300">
                  tan(45°) = a_r / a_t = 1  ==&gt;  a_r = a_t
                </div>
                <p>
                  <strong>Step 2: Express in Terms of Angular Kinematics</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  a_t = α · r<br />
                  a_r = ω² · r<br />
                  Since disc starts from rest: ω = α · t<br />
                  a_r = (α · t)² · r = α² · t² · r
                </div>
                <p>
                  <strong>Step 3: Equate and Solve for t</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  α² · t² · r = α · r<br />
                  α · t² = 1  ==&gt;  t = 1 / √α<br />
                  Given α = 2 rad/s²: t = 1 / √2 ≈ 0.707 s
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  At t = 1/√2 s (approx 0.71 seconds), the net linear acceleration makes exactly 45° with the tangential velocity!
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
                Exemplar 02 • Constant Linear Speed Scanning of an Optical Disc
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A Compact Disc (CD) player reads data at a constant linear speed v = 1.3 m/s. The inner audio track has radius r₁ = 2.5 cm, and the outermost track has radius r₂ = 5.8 cm. Compare the rotational speed (in RPM) at the inner track versus the outer track.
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
                  <strong>Step 1: Formula for Angular Speed</strong>
                </p>
                <p>
                  Since linear speed is held constant: v = ω · r  ==&gt;  ω = v / r.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  Inner track: ω₁ = 1.3 / 0.025 = 52.0 rad/s<br />
                  Outer track: ω₂ = 1.3 / 0.058 ≈ 22.41 rad/s
                </div>
                <p>
                  <strong>Step 2: Convert to RPM (Revolutions Per Minute)</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  N (RPM) = ω · (60 / 2π)<br />
                  N₁ = 52.0 · (60 / 2π) ≈ 496.6 RPM<br />
                  N₂ = 22.41 · (60 / 2π) ≈ 214.0 RPM
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  As the laser pickup moves from the inside to the outside, the motor must continuously decelerate from ~497 RPM down to ~214 RPM to maintain constant linear scanning speed!
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 07: COMMON TRAPS & SUMMARY ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Exam Traps & Key Takeaways
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold font-mono text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Common Conceptual Pitfalls</span>
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-white/80 font-heading">
            <li>
              <strong>Trap 1:</strong> Using the total distance from the origin r instead of the perpendicular distance to the rotation axis r_⊥. Only the perpendicular distance matters in v = ω r_⊥!
            </li>
            <li>
              <strong>Trap 2:</strong> Reversing cross product order: writing v = r × ω will give the opposite velocity direction (-v)!
            </li>
            <li>
              <strong>Trap 3:</strong> Forgetting that even at constant angular velocity (α = 0), a particle on a rotating body still has a non-zero linear acceleration (a_r = ω² r_⊥)!
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Torque and Angular Momentum?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Torque & Angular Momentum.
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
