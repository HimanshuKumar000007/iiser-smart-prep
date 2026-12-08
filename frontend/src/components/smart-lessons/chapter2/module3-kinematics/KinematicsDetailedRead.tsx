import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  AlertTriangle,
  FileCheck,
  Table,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Zap,
  Layers,
  Compass,
  Flame,
  Award
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { KinematicDerivationGraphWidget } from './KinematicDerivationGraphWidget';
import { KinematicsSolvedExamplesAccordion } from './KinematicsSolvedExamplesAccordion';
import { KINEMATICS_REVISION_SUMMARY } from './kinematicsDetailedReadData';

interface KinematicsDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
}

export function KinematicsDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = false,
  hasPrevConcept = true,
  allModulesCompleted = false,
}: KinematicsDetailedReadProps) {
  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-16 animate-in fade-in duration-300">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#1E170A] via-[#161208] to-[#0A0D1A] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 03 • Culmination of 1D Motion
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 32 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Kinematic Equations for Uniformly Accelerated Motion
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Rigorous derivation of the three fundamental kinematic relations, the constant-acceleration prerequisite, vertical free-fall dynamics, stopping mechanics, and multi-stage motion synthesis.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              v = u + at
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              s = ut + ½at²
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              v² = u² + 2as
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              s_n = u + ½a(2n - 1)
            </span>
          </div>
        </div>
      </div>

      {/* ── SECTION 01: PREREQUISITE ASSUMPTION ────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            01
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
            The Fundamental Prerequisite: Constant Acceleration
          </h2>
        </div>

        <div className="prose prose-invert max-w-none text-white/80 space-y-4 text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <p>
            Before writing down a single formula, the most vital lesson in 1D kinematics is understanding <strong>when these equations apply</strong> and, equally crucially, <strong>when they fail</strong>.
          </p>

          <div className="p-5 rounded-2xl bg-[#090D1E] border border-amber-500/25 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-semibold font-heading text-base">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              The Invariant Prerequisite Condition
            </div>
            <p className="text-[14px] text-white/90">
              The kinematic equations derived in this module are strictly valid <strong>if and only if</strong> the linear acceleration <span dangerouslySetInnerHTML={{ __html: renderMath('a') }} /> of the particle is completely constant in both magnitude and direction throughout the elapsed time interval:
            </p>
            <div
              className="py-2.5 px-4 rounded-xl bg-[#050814] border border-amber-500/30 text-amber-200 text-center text-base"
              dangerouslySetInnerHTML={{ __html: renderMath('\\mathbf{a} = \\text{constant} \\iff \\frac{d\\mathbf{a}}{dt} = \\mathbf{0} \\quad (\\text{Jerk} = 0)', true) }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-[13px] uppercase tracking-wider font-heading">
                <CheckCircle2 className="w-4 h-4" />
                Permitted Situations (Constant a)
              </div>
              <ul className="space-y-1.5 text-[13px] text-white/75">
                <li>• Free-fall under gravity near Earth&apos;s surface (<span dangerouslySetInnerHTML={{ __html: renderMath('a = -g = -9.8\\text{ m/s}^2') }} />).</li>
                <li>• Uniform braking with constant retarding friction force.</li>
                <li>• Particle released in a uniform electrostatic field (<span dangerouslySetInnerHTML={{ __html: renderMath('a = qE/m = \\text{const}') }} />).</li>
                <li>• Inclined plane motion without air resistance (<span dangerouslySetInnerHTML={{ __html: renderMath('a = g\\sin\\theta') }} />).</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-[13px] uppercase tracking-wider font-heading">
                <AlertTriangle className="w-4 h-4" />
                Forbidden Situations (Variable a)
              </div>
              <ul className="space-y-1.5 text-[13px] text-white/75">
                <li>• Simple Harmonic Motion (<span dangerouslySetInnerHTML={{ __html: renderMath('a = -\\omega^2 x') }} /> depends on position).</li>
                <li>• Air drag / aerodynamic resistance (<span dangerouslySetInnerHTML={{ __html: renderMath('F_{\\text{drag}} \\propto v^2') }} />).</li>
                <li>• Viscous damping in fluids (<span dangerouslySetInnerHTML={{ __html: renderMath('a = -bv') }} />).</li>
                <li>• Variable propulsion forces (<span dangerouslySetInnerHTML={{ __html: renderMath('F(t) = kt') }} />).</li>
              </ul>
              <p className="text-[11.5px] text-rose-300/80 pt-1 font-mono">
                → In all variable-a scenarios, direct calculus integration (<span dangerouslySetInnerHTML={{ __html: renderMath('v = \\int a\\,dt') }} />, <span dangerouslySetInnerHTML={{ __html: renderMath('x = \\int v\\,dt') }} />) MUST be used!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: EQUATION 1 (v = u + at) ───────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            02
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Equation 1: The Velocity–Time Relation
          </h2>
        </div>

        <div className="prose prose-invert max-w-none text-white/80 space-y-4 text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <p>
            Consider a point particle moving along the x-axis with an initial velocity <span dangerouslySetInnerHTML={{ __html: renderMath('u') }} /> at time <span dangerouslySetInnerHTML={{ __html: renderMath('t = 0') }} />. Under a constant acceleration <span dangerouslySetInnerHTML={{ __html: renderMath('a') }} />, its final velocity after an elapsed time duration <span dangerouslySetInnerHTML={{ __html: renderMath('t') }} /> becomes <span dangerouslySetInnerHTML={{ __html: renderMath('v') }} />.
          </p>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/25 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Algebraic & Calculus Derivation
            </span>
            <p className="text-[14px] text-white/90">
              By the fundamental differential definition of instantaneous acceleration:
            </p>
            <div
              className="py-1 px-3 rounded-lg bg-[#060814] text-cyan-200 inline-block text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('a = \\frac{dv}{dt} \\implies dv = a\\,dt') }}
            />
            <p className="text-[14px] text-white/90">
              Integrating both sides over the boundary conditions from <span dangerouslySetInnerHTML={{ __html: renderMath('t = 0') }} /> (where <span dangerouslySetInnerHTML={{ __html: renderMath('v = u') }} />) to time <span dangerouslySetInnerHTML={{ __html: renderMath('t') }} /> (where <span dangerouslySetInnerHTML={{ __html: renderMath('v = v(t)') }} />):
            </p>
            <div
              className="py-2.5 px-4 rounded-xl bg-[#060814] border border-cyan-500/20 text-cyan-200 text-center text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('\\int_{u}^{v} dv = \\int_{0}^{t} a\\,dt = a \\int_{0}^{t} dt \\implies [v - u] = a(t - 0)', true) }}
            />
            <div
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-amber-500/10 border border-amber-500/40 text-amber-200 text-center text-lg font-bold"
              dangerouslySetInnerHTML={{ __html: renderMath('v = u + at', true) }}
            />
          </div>

          <div className="p-4 rounded-2xl bg-[#080D20] border border-white/5 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white/50 block font-heading">
              Physical Intuition of v = u + at
            </span>
            <p className="text-[13.5px] text-white/80">
              The product <span dangerouslySetInnerHTML={{ __html: renderMath('at') }} /> represents the <strong>total velocity accumulated</strong> due to acceleration over duration <span dangerouslySetInnerHTML={{ __html: renderMath('t') }} />. If <span dangerouslySetInnerHTML={{ __html: renderMath('a') }} /> and <span dangerouslySetInnerHTML={{ __html: renderMath('u') }} /> have the same sign, the magnitude of velocity increases. If they have opposite signs, the product acts against the initial velocity, bringing the body to a momentary halt (<span dangerouslySetInnerHTML={{ __html: renderMath('v = 0') }} /> at <span dangerouslySetInnerHTML={{ __html: renderMath('t_{\\text{stop}} = -u/a') }} />) before reversing direction.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: EQUATION 2 (s = ut + ½at²) ────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            03
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Equation 2: The Position–Time Relation
          </h2>
        </div>

        <div className="prose prose-invert max-w-none text-white/80 space-y-4 text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <p>
            Equation 2 relates the net linear displacement <span dangerouslySetInnerHTML={{ __html: renderMath('s = x - x_0') }} /> to the initial velocity, acceleration, and elapsed time.
          </p>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/25 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Calculus Derivation via Integration
            </span>
            <p className="text-[14px] text-white/90">
              From the definition of instantaneous velocity <span dangerouslySetInnerHTML={{ __html: renderMath('v = \\frac{dx}{dt}') }} />, we have <span dangerouslySetInnerHTML={{ __html: renderMath('dx = v\\,dt') }} />. Substituting the velocity function <span dangerouslySetInnerHTML={{ __html: renderMath('v(t) = u + at') }} />:
            </p>
            <div
              className="py-2.5 px-4 rounded-xl bg-[#060814] border border-cyan-500/20 text-cyan-200 text-center text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('\\int_{x_0}^{x} dx = \\int_{0}^{t} (u + at)\\,dt = u\\int_{0}^{t} dt + a\\int_{0}^{t} t\\,dt', true) }}
            />
            <p className="text-[14px] text-white/90">
              Evaluating the definite integrals with <span dangerouslySetInnerHTML={{ __html: renderMath('\\int t\\,dt = \\frac{1}{2}t^2') }} />:
            </p>
            <div
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-amber-500/10 border border-amber-500/40 text-amber-200 text-center text-lg font-bold"
              dangerouslySetInnerHTML={{ __html: renderMath('s = x - x_0 = ut + \\frac{1}{2}at^2', true) }}
            />
          </div>

          <div className="p-4 rounded-2xl bg-[#080D20] border border-white/5 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-white/50 block font-heading">
              Geometric Decomposition of the v-t Curve: Signed Displacement
            </span>
            <p className="text-[13.5px] text-white/80">
              On a velocity–time graph with constant acceleration slope <span dangerouslySetInnerHTML={{ __html: renderMath('a') }} />, the geometric area bounded between the curve and the time axis represents the <strong>signed net displacement</strong> (<span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x') }} />), not necessarily the total scalar distance:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[13px]">
              <div className="p-3 rounded-xl bg-[#050814] border border-cyan-500/20">
                <strong className="text-cyan-300 block mb-1">1. Base Rectangle (<span dangerouslySetInnerHTML={{ __html: renderMath('u \\cdot t') }} />):</strong>
                Signed displacement the particle would cover if it continued at constant initial velocity <span dangerouslySetInnerHTML={{ __html: renderMath('u') }} />. (If <span dangerouslySetInnerHTML={{ __html: renderMath('u < 0') }} />, this rectangular area is negative).
              </div>
              <div className="p-3 rounded-xl bg-[#050814] border border-amber-500/20">
                <strong className="text-amber-300 block mb-1">2. Upper Triangle (<span dangerouslySetInnerHTML={{ __html: renderMath('\\frac{1}{2}at^2') }} />):</strong>
                Signed change in displacement caused specifically by acceleration (<span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta v = at') }} />). If acceleration is negative, this area subtracts algebraically from the displacement.
              </div>
            </div>
            <p className="text-xs text-white/60 pt-1">
              <strong>Crucial Rule:</strong> If velocity changes sign during interval <span dangerouslySetInnerHTML={{ __html: renderMath('t') }} />, regions above the time axis yield positive displacement (<span dangerouslySetInnerHTML={{ __html: renderMath('+A') }} />) while regions below yield negative displacement (<span dangerouslySetInnerHTML={{ __html: renderMath('-A') }} />). Net displacement is their algebraic sum (<span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x = A_+ - A_-') }} />), whereas total distance is their absolute sum (<span dangerouslySetInnerHTML={{ __html: renderMath('d = A_+ + A_-') }} />).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: EQUATION 3 (v² = u² + 2as) ────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            04
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Equation 3: The Velocity–Displacement Relation (Eliminating Time)
          </h2>
        </div>

        <div className="prose prose-invert max-w-none text-white/80 space-y-4 text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <p>
            In many real-world and competitive examination problems, the time duration <span dangerouslySetInnerHTML={{ __html: renderMath('t') }} /> is neither given nor requested (for example, determining the distance required to bring a train to rest from a given speed). Equation 3 directly connects initial velocity, final velocity, acceleration, and displacement by eliminating <span dangerouslySetInnerHTML={{ __html: renderMath('t') }} />.
          </p>

          <div className="p-5 rounded-2xl bg-[#0B1024] border border-cyan-500/25 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
              Derivation via Chain Rule & Energy Analogy
            </span>
            <p className="text-[14px] text-white/90">
              Using the chain rule representation of acceleration <span dangerouslySetInnerHTML={{ __html: renderMath('a = v\\frac{dv}{dx}') }} />:
            </p>
            <div
              className="py-1 px-3 rounded-lg bg-[#060814] text-cyan-200 inline-block text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('a\\,dx = v\\,dv') }}
            />
            <p className="text-[14px] text-white/90">
              Integrating both sides from position <span dangerouslySetInnerHTML={{ __html: renderMath('x_0') }} /> to <span dangerouslySetInnerHTML={{ __html: renderMath('x') }} /> (where speed changes from <span dangerouslySetInnerHTML={{ __html: renderMath('u') }} /> to <span dangerouslySetInnerHTML={{ __html: renderMath('v') }} />):
            </p>
            <div
              className="py-2.5 px-4 rounded-xl bg-[#060814] border border-cyan-500/20 text-cyan-200 text-center text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('a \\int_{x_0}^{x} dx = \\int_{u}^{v} v\\,dv \\implies a(x - x_0) = \\left[ \\frac{v^2}{2} \\right]_{u}^{v} = \\frac{v^2 - u^2}{2}', true) }}
            />
            <div
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-amber-500/10 border border-amber-500/40 text-amber-200 text-center text-lg font-bold"
              dangerouslySetInnerHTML={{ __html: renderMath('v^2 = u^2 + 2as \\iff v^2 - u^2 = 2as', true) }}
            />
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider font-heading">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Direct Connection to the Work-Energy Theorem
            </div>
            <p className="text-[13.5px] text-white/80">
              Multiplying both sides by <span dangerouslySetInnerHTML={{ __html: renderMath('\\frac{1}{2}m') }} /> (where <span dangerouslySetInnerHTML={{ __html: renderMath('m') }} /> is the particle mass):
            </p>
            <div
              className="py-1.5 px-3 rounded-lg bg-[#060814] text-amber-200 text-xs inline-block"
              dangerouslySetInnerHTML={{ __html: renderMath('\\frac{1}{2}mv^2 - \\frac{1}{2}mu^2 = (ma)s = F_{\\text{net}} \\cdot s = W_{\\text{net}}') }}
            />
            <p className="text-[12.5px] text-white/70">
              This demonstrates that Equation 3 is nothing other than the mechanical Work–Energy theorem expressed in pure kinematic parameters!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: SUPPLEMENTARY EQUATIONS ───────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            05
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Supplementary Equations: Average Velocity & The nth-Second Formula
          </h2>
        </div>

        <div className="prose prose-invert max-w-none text-white/80 space-y-4 text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Average Velocity Formulation */}
            <div className="p-5 rounded-2xl bg-[#090E22] border border-cyan-500/20 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
                Equation 4: Average Velocity Formulation
              </span>
              <div
                className="py-2 px-3 rounded-xl bg-[#050814] border border-cyan-500/30 text-cyan-200 text-center text-base font-bold"
                dangerouslySetInnerHTML={{ __html: renderMath('s = \\left( \\frac{u + v}{2} \\right) t', true) }}
              />
              <p className="text-[13px] text-white/75 leading-relaxed">
                When acceleration is uniform, the velocity changes linearly with time. Hence, the true time-averaged velocity is simply the arithmetic mean of initial and final velocities:
              </p>
              <div
                className="py-1 px-2.5 rounded bg-[#060814] text-white/70 text-xs inline-block"
                dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg}} = \\frac{u + v}{2} \\quad (\\text{ONLY valid for constant } a!)') }}
              />
              <p className="text-[12px] text-rose-300">
                Warning: If <span dangerouslySetInnerHTML={{ __html: renderMath('a(t)') }} /> is non-uniform, <span dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg}} \\neq \\frac{u+v}{2}') }} />!
              </p>
            </div>

            {/* nth Second Formula */}
            <div className="p-5 rounded-2xl bg-[#090E22] border border-amber-500/20 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block font-heading">
                Equation 5: Displacement in the n-th Second (Dimensionally Explicit)
              </span>
              <div
                className="py-2 px-3 rounded-xl bg-[#050814] border border-amber-500/30 text-amber-200 text-center text-sm font-bold"
                dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x_n = u\\,\\Delta t + \\frac{1}{2}a(2n - 1)(\\Delta t)^2', true) }}
              />
              <p className="text-[12.5px] text-white/75 leading-relaxed">
                where <span className="font-mono text-cyan-300">Δt = 1 s</span> for the conventional <span className="font-mono">n</span>-th second problem, <span className="font-mono text-white">n = 1, 2, 3, ...</span>, and <span className="font-mono text-amber-300">Δx_n</span> represents the net displacement covered during that specific <span className="font-mono">n</span>-th interval:
              </p>
              <div
                className="py-1 px-2.5 rounded bg-[#060814] text-white/70 text-xs inline-block"
                dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x_n = x(n\\,\\Delta t) - x((n - 1)\\,\\Delta t)') }}
              />
              <div className="p-2.5 rounded-lg bg-[#050814] border border-white/5 space-y-1.5 text-[11.5px] text-white/70">
                <p>
                  <strong className="text-amber-300">Abbreviated Textbook Notation:</strong> Setting <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta t = 1\\text{ s}') }} /> yields the familiar formula <span dangerouslySetInnerHTML={{ __html: renderMath('s_n = u + \\frac{a}{2}(2n - 1)') }} />. The factor <span dangerouslySetInnerHTML={{ __html: renderMath('(2n - 1)') }} /> carries an implicit unit of seconds, ensuring strict dimensional homogeneity.
                </p>
                <p>
                  <strong className="text-rose-300">Reversal Caveat:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x_n') }} /> is displacement, NOT distance! If the particle reverses direction during the <span className="font-mono">n</span>-th second, distance exceeds <span dangerouslySetInnerHTML={{ __html: renderMath('|\\Delta x_n|') }} />.
                </p>
                <p>
                  <strong className="text-emerald-300">Galileo&apos;s 1:3:5:7 Ratio:</strong> The classic odd-integer ratio of distances strictly requires starting from rest (<span dangerouslySetInnerHTML={{ __html: renderMath('u = 0') }} />), with constant acceleration, and with zero direction reversal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE DERIVATION & APPLICATION LAB ──────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            06
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Interactive Kinematic Derivation & Free-Fall Lab
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Deconstruct the geometric area under a v-t curve or analyze full vertical free-fall dynamics.
            </p>
          </div>
        </div>

        {/* The Interactive Dual-View Widget */}
        <KinematicDerivationGraphWidget />

        {/* Deep Conceptual Mechanics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Stopping Mechanics Card */}
          <div className="p-5 rounded-2xl bg-[#090E24] border border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm font-heading">
              <Flame className="w-4 h-4 text-amber-400" />
              1. Stopping Distance & Stopping Time
            </div>
            <p className="text-[13px] text-white/80 leading-relaxed">
              When a vehicle moving at speed <span dangerouslySetInnerHTML={{ __html: renderMath('u') }} /> applies uniform brakes (<span dangerouslySetInnerHTML={{ __html: renderMath('a = -a_{\\text{brake}}') }} />) until it halts (<span dangerouslySetInnerHTML={{ __html: renderMath('v = 0') }} />):
            </p>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#050814] border border-amber-500/20 text-amber-200">
                <span className="text-white/60 block mb-0.5">Stopping Time (<span dangerouslySetInnerHTML={{ __html: renderMath('v = u - at = 0') }} />):</span>
                <span dangerouslySetInnerHTML={{ __html: renderMath('t_{\\text{stop}} = \\frac{u}{a} \\implies t_{\\text{stop}} \\propto u') }} /> (Doubling speed doubles stopping time).
              </div>
              <div className="p-2.5 rounded-lg bg-[#050814] border border-rose-500/20 text-rose-200">
                <span className="text-white/60 block mb-0.5">Stopping Distance (<span dangerouslySetInnerHTML={{ __html: renderMath('0 = u^2 - 2as') }} />):</span>
                <span dangerouslySetInnerHTML={{ __html: renderMath('d_{\\text{stop}} = \\frac{u^2}{2a} \\implies d_{\\text{stop}} \\propto u^2') }} /> (Doubling speed <strong>quadruples</strong> stopping distance!).
              </div>
            </div>
          </div>

          {/* Vertical Free Fall Key Rules */}
          <div className="p-5 rounded-2xl bg-[#090E24] border border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm font-heading">
              <Compass className="w-4 h-4 text-cyan-400" />
              2. Symmetries of Vertical Free Fall Under Gravity
            </div>
            <div className="p-2.5 rounded-lg bg-[#050814] text-[11px] text-white/70 space-y-1 border border-white/5">
              <strong className="text-cyan-300 block font-heading uppercase tracking-wider">Governing Assumptions:</strong>
              <p>• Approximately constant gravitational field (<span dangerouslySetInnerHTML={{ __html: renderMath('g = 9.8\\text{ m/s}^2') }} /> near Earth&apos;s surface).</p>
              <p>• Negligible air resistance (pure aerodynamic drag = 0).</p>
              <p>• Consistent coordinate direction: Upward chosen as positive (+y) ⟹ <span dangerouslySetInnerHTML={{ __html: renderMath('a = -g') }} /> throughout entire flight.</p>
            </div>
            <div className="space-y-1.5 text-xs text-white/75">
              <div className="p-2 rounded-lg bg-[#050814] flex justify-between items-center">
                <span>Maximum Height Attained:</span>
                <span className="font-mono text-cyan-300 font-bold" dangerouslySetInnerHTML={{ __html: renderMath('H_{\\text{max}} = \\frac{u^2}{2g}') }} />
              </div>
              <div className="p-2 rounded-lg bg-[#050814] flex justify-between items-center">
                <span>Time of Ascent (<span dangerouslySetInnerHTML={{ __html: renderMath('t_a') }} />):</span>
                <span className="font-mono text-cyan-300 font-bold" dangerouslySetInnerHTML={{ __html: renderMath('t_a = \\frac{u}{g}') }} />
              </div>
              <div className="p-2 rounded-lg bg-[#050814] flex justify-between items-center">
                <span>Total Time of Flight (<span dangerouslySetInnerHTML={{ __html: renderMath('T') }} />):</span>
                <span className="font-mono text-cyan-300 font-bold" dangerouslySetInnerHTML={{ __html: renderMath('T = \\frac{2u}{g} = 2t_a') }} />
              </div>
              <p className="text-[11px] text-white/60 pl-1">
                Note: <span dangerouslySetInnerHTML={{ __html: renderMath('T = 2u/g') }} /> strictly applies when the body returns to the <strong>exact same launch height</strong> under constant <span dangerouslySetInnerHTML={{ __html: renderMath('g') }} /> without air resistance.
              </p>
              <div className="p-2 rounded-lg bg-[#050814] text-emerald-300 text-[11.5px]">
                <strong>At the Highest Point:</strong> Instantaneous velocity <span dangerouslySetInnerHTML={{ __html: renderMath('v = 0') }} />, but acceleration is <strong>never zero</strong>: <span dangerouslySetInnerHTML={{ __html: renderMath('a = -g = -9.8\\text{ m/s}^2') }} /> downward!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            07
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Fully Solved Instructional Examples
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Step-by-step mathematical reasoning through 8 prototypical IISER IAT mechanics scenarios.
            </p>
          </div>
        </div>

        {/* The Solved Examples Accordion */}
        <KinematicsSolvedExamplesAccordion />
      </section>

      {/* ── SECTION 08: REVISION SUMMARY & CHAPTER COMPLETION ─────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center border border-amber-500/30">
            08
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Chapter 02 Master Synthesis & Revision Grid
            </h2>
            <p className="text-xs sm:text-sm text-white/60">
              Essential high-yield kinematic equations, sign convention checklists, and examination cheat sheet.
            </p>
          </div>
        </div>

        {/* Master Kinematic Equations Reference Table */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1024] border border-white/10 space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm uppercase tracking-wider font-heading">
            <Table className="w-4 h-4 shrink-0" />
            <span>Master Kinematic Equations (Uniform Acceleration Only)</span>
          </div>

          <div className="overflow-x-auto touch-pan-x -mx-1 px-1 sm:mx-0 sm:px-0">
            <table className="w-full text-left text-[12px] sm:text-[13px] border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-white/10 text-white/50 text-[10.5px] sm:text-[11px] uppercase tracking-wider font-mono">
                  <th className="py-2.5 px-3">Equation</th>
                  <th className="py-2.5 px-3">Variables Connected</th>
                  <th className="py-2.5 px-3">Independent Variable Missing</th>
                  <th className="py-2.5 px-3">Best Used When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono text-cyan-300 font-semibold">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('v = u + at') }} />
                  </td>
                  <td className="py-3 px-3">v, u, a, t</td>
                  <td className="py-3 px-3 text-amber-400 font-mono">Displacement (s)</td>
                  <td className="py-3 px-3">Finding final velocity or time elapsed without knowing position.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono text-cyan-300 font-semibold">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('s = ut + \\frac{1}{2}at^2') }} />
                  </td>
                  <td className="py-3 px-3">s, u, a, t</td>
                  <td className="py-3 px-3 text-amber-400 font-mono">Final Velocity (v)</td>
                  <td className="py-3 px-3">Finding position or distance fallen after elapsed duration t.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono text-cyan-300 font-semibold">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('v^2 = u^2 + 2as') }} />
                  </td>
                  <td className="py-3 px-3">v, u, a, s</td>
                  <td className="py-3 px-3 text-amber-400 font-mono">Time (t)</td>
                  <td className="py-3 px-3">Stopping distances, impact speeds, or problems with no clock data.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono text-cyan-300 font-semibold">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('s = \\left(\\frac{u+v}{2}\\right)t') }} />
                  </td>
                  <td className="py-3 px-3">s, u, v, t</td>
                  <td className="py-3 px-3 text-amber-400 font-mono">Acceleration (a)</td>
                  <td className="py-3 px-3">Uniform acceleration where initial and final speeds are given directly.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono text-cyan-300 font-semibold">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('s_n = u + \\frac{a}{2}(2n-1)') }} />
                  </td>
                  <td className="py-3 px-3">s_n, u, a, n</td>
                  <td className="py-3 px-3 text-amber-400 font-mono">Continuous Time (t)</td>
                  <td className="py-3 px-3">Ratios of distances in consecutive seconds (e.g. 1 : 3 : 5 : 7).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Standardized Single Module 03 Completion Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-amber-500/15 to-cyan-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/10 text-white/50'
            }`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
                {isCompleted ? 'Module Completed' : "You've finished the reading content."}
              </h4>
              <p className="text-[12px] sm:text-[12.5px] text-white/70">
                {isCompleted
                  ? 'Module 03 progress saved. Theoretical foundation for Chapter 02 complete.'
                  : "Mark this module complete when you're ready to update your chapter progress."}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center sm:justify-end">
            <button
              onClick={onToggleComplete}
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold'
              }`}
            >
              {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : null}
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Chapter 02 Completion Banner (Only when backend/state confirms all 3 modules complete!) */}
        {allModulesCompleted && (
          <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-emerald-500/20 via-cyan-500/15 to-emerald-500/20 border border-emerald-500/40 text-center space-y-3 shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/30 text-emerald-300 mx-auto flex items-center justify-center border border-emerald-500/50">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
              Chapter 02: Motion in a Straight Line Mastered!
            </h3>
            <p className="text-xs sm:text-[14px] text-white/80 max-w-xl mx-auto">
              All 3 modules (Instantaneous Velocity & Speed, Acceleration, and Kinematic Equations) are completed. You are ready to solve high-yield practice questions or proceed to the next chapter.
            </p>
          </div>
        )}

        {/* Clear Module Navigation Footer */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#080D20] hover:bg-[#101738] border border-white/10 text-white/80 hover:text-white text-xs font-bold font-heading flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Module: Module 02 (Acceleration)</span>
            </button>
          )}

          <div className="text-xs text-white/40 font-mono text-center sm:text-right">
            Module 3 of 3 in Chapter 02
          </div>
        </div>
      </section>
    </div>
  );
}
