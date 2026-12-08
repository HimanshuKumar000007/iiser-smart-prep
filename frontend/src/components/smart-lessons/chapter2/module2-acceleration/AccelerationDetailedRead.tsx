import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowLeft,
  Check,
  AlertTriangle,
  FileCheck,
  Table,
  TrendingUp,
  Gauge,
  CheckCircle2,
  Compass,
  Zap,
  Layers
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { VelocityTimeGraphWidget } from './VelocityTimeGraphWidget';
import { AccelerationSolvedExamplesAccordion } from './AccelerationSolvedExamplesAccordion';
import { ACCELERATION_REVISION_SUMMARY } from './accelerationDetailedReadData';

interface AccelerationDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function AccelerationDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: AccelerationDetailedReadProps) {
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
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#120F2E] via-[#0E0C26] to-[#070A18] border border-violet-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-violet-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-violet-500/15 text-violet-300 border border-violet-500/30">
              Module 02 • Core Kinematics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Acceleration
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Average and instantaneous rates of change of velocity, the four-case sign rule for speeding up versus slowing down, and velocity–time graph analysis.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-violet-400" />
              a = dv/dt = d²x/dt²
            </span>
            <span className="flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Negative a ≠ Slowing Down
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              v-t Slope & Signed Area
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — WHAT IS ACCELERATION?                                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 01 • Rate of Velocity Change
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Understanding Changes in Velocity
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In everyday speech, people use the word "acceleration" to mean simply going faster. In physics, however, <strong>acceleration</strong> has a strict vector definition: <em>it is the rate at which an object's velocity changes with respect to time</em>.
          </p>

          <p>
            Because velocity is a vector possessing both magnitude (speed) and direction, an acceleration occurs whenever:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div className="p-3.5 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block font-heading text-xs uppercase">1. Speed Changes</span>
              <p className="text-white/70 text-xs">The magnitude of velocity increases or decreases along the straight line.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
              <span className="text-violet-400 font-bold block font-heading text-xs uppercase">2. Direction Changes</span>
              <p className="text-white/70 text-xs">The vector flips direction (in 1D) or rotates (in 2D circular motion).</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#090D1E] border border-white/5 space-y-1">
              <span className="text-amber-400 font-bold block font-heading text-xs uppercase">3. Both Change</span>
              <p className="text-white/70 text-xs">Magnitude and direction change simultaneously during complex motion.</p>
            </div>
          </div>

          <p>
            In one-dimensional rectilinear motion, the direction is constrained to a single axis, so acceleration reflects how rapidly the signed velocity coordinate <span className="font-mono text-cyan-300">v</span> changes in time.
          </p>
        </div>

        {/* Foundational Introductory Example */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#0A0E24] border border-violet-500/25 space-y-3">
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-300 block font-heading">
            Introductory Example: Speeding Up on a Highway
          </span>
          <p className="text-[14px] text-white/90 leading-relaxed">
            Suppose a car traveling along a straight road increases its velocity from <span className="font-mono text-cyan-300">v₁ = +5.0 m/s</span> to <span className="font-mono text-cyan-300">v₂ = +15.0 m/s</span> in a time interval of <span className="font-mono text-cyan-300">Δt = 5.0 s</span>.
          </p>
          <div
            className="py-1 text-center font-mono text-[16px] text-violet-300"
            dangerouslySetInnerHTML={{ __html: renderMath('a_{\\text{avg}} = \\frac{v_2 - v_1}{\\Delta t} = \\frac{15.0\\text{ m/s} - 5.0\\text{ m/s}}{5.0\\text{ s}} = \\frac{10.0\\text{ m/s}}{5.0\\text{ s}} = +2.0\\text{ m/s}^2', true) }}
          />
          <p className="text-[12.5px] text-white/70">
            <strong>Physical Meaning:</strong> The car gains <span className="font-mono text-emerald-300">+2.0 metres per second</span> of velocity during every single second of motion.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — AVERAGE ACCELERATION                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 02 • Average Acceleration
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Finite Rates: Δv / Δt
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            The <strong>average acceleration</strong> <span className="font-mono text-cyan-300">a_avg</span> over a time interval <span className="font-mono text-white">Δt = t₂ - t₁</span> is defined as the change in velocity divided by the time elapsed:
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#090D1E] border border-white/10 text-center space-y-2">
            <div
              className="text-[20px] sm:text-[24px] font-mono font-bold text-violet-300"
              dangerouslySetInnerHTML={{ __html: renderMath('a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}', true) }}
            />
            <p className="text-[13px] text-white/70 max-w-xl mx-auto">
              Where <span className="font-mono text-cyan-300">v₁</span> is the velocity at time <span className="font-mono text-cyan-300">t₁</span>, and <span className="font-mono text-cyan-300">v₂</span> is the velocity at time <span className="font-mono text-cyan-300">t₂</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[13px]">
            <div className="p-3.5 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-white/50 block font-sans text-xs">SI Unit:</span>
              <span className="font-mono font-bold text-cyan-300 text-[15px]">m/s² (or m·s⁻²)</span>
              <p className="text-white/60 text-xs">Read as "metres per second squared" or "metres per second per second".</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-white/50 block font-sans text-xs">Dimensional Formula:</span>
              <span className="font-mono font-bold text-emerald-400 text-[15px]">[M⁰ L T⁻²]</span>
              <p className="text-white/60 text-xs">Derived from [Velocity] / [Time] = [L T⁻¹] / [T] = [L T⁻²].</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — INSTANTANEOUS ACCELERATION                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 03 • The Differential Definition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Acceleration at a Particular Instant
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Just as instantaneous velocity was obtained by taking the limit of average velocity as <span className="font-mono text-cyan-300">Δt → 0</span>, the <strong>instantaneous acceleration</strong> is defined as the limiting value of the average acceleration over an infinitesimal time interval:
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-violet-500/30 text-center space-y-3 shadow-xl">
            <div
              className="text-[22px] sm:text-[26px] font-mono font-bold text-violet-200"
              dangerouslySetInnerHTML={{ __html: renderMath('a(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta v}{\\Delta t} = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}', true) }}
            />
            <p className="text-[13px] text-white/70 max-w-2xl mx-auto">
              Instantaneous acceleration is both the <strong>first derivative of velocity</strong> with respect to time (<span className="font-mono text-cyan-300">dv/dt</span>) and the <strong>second derivative of position</strong> with respect to time (<span className="font-mono text-cyan-300">d²x/dt²</span>).
            </p>
          </div>

          {/* Worked Calculus Derivation */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
            <span className="text-[12px] font-bold uppercase tracking-wider text-violet-300 block font-heading">
              Calculus Derivation Example
            </span>
            <p className="text-[14px] text-white/85 leading-relaxed">
              Suppose a particle\'s velocity varies according to <span className="font-mono text-cyan-300">v(t) = 4t² + 3t</span>. Differentiating with respect to time:
            </p>
            <div
              className="py-1 text-center font-mono text-[16px] text-emerald-300"
              dangerouslySetInnerHTML={{ __html: renderMath('a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(4t^2 + 3t) = 8t + 3 \\text{ m/s}^2', true) }}
            />
            <p className="text-[13px] text-white/70">
              At <span className="font-mono text-white">t = 0 s</span>: <span className="font-mono text-cyan-300">a(0) = +3 m/s²</span>. At <span className="font-mono text-white">t = 3 s</span>: <span className="font-mono text-cyan-300">a(3) = 8(3) + 3 = +27 m/s²</span>. Because acceleration depends on time <span className="font-mono">t</span>, the acceleration itself is changing (non-uniform).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — POSITIVE AND NEGATIVE ACCELERATION                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-rose-400 font-heading">
            Section 04 • The Crucial Direction Rule
          </h2>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Direction Matters More Than Sign Alone
          </h3>
          <p className="text-[14.5px] sm:text-[15.5px] text-[#CAD4E5] leading-relaxed">
            One of the most persistent misconceptions in physics is believing that positive acceleration always means speeding up, and negative acceleration always means slowing down. <strong>This is completely false!</strong>
          </p>
        </div>

        {/* Master Rule Alert Box */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/30 via-[#100C24] to-cyan-950/30 border border-rose-500/30 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold font-heading text-[14px] uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>The Universal Sign-Matching Rule</span>
          </div>
          <div
            className="py-1 text-center font-mono text-[16px] sm:text-[18px] text-cyan-200"
            dangerouslySetInnerHTML={{ __html: renderMath('v \\cdot a > 0 \\implies \\text{SPEEDING UP}, \\quad v \\cdot a < 0 \\implies \\text{SLOWING DOWN}', true) }}
          />
          <p className="text-[13px] text-white/80 text-center">
            Speed increases when velocity and acceleration share the <strong>same sign</strong>. Speed decreases when velocity and acceleration have <strong>opposite signs</strong>.
          </p>
        </div>

        {/* 4-Case Comparison Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[13px]">
          {/* Case 1 */}
          <div className="p-4 rounded-xl bg-[#080D1D] border border-emerald-500/25 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-emerald-400 font-bold font-heading text-xs uppercase">Case 1: v &gt; 0, a &gt; 0</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">SPEEDING UP</span>
            </div>
            <p className="text-white/80 text-xs">
              Particle moves rightward (<span className="font-mono text-cyan-300">v &gt; 0</span>) and is pushed rightward (<span className="font-mono text-cyan-300">a &gt; 0</span>). Speed increases: e.g. <span className="font-mono text-white">+10 m/s ⟶ +15 m/s</span>.
            </p>
          </div>

          {/* Case 2 */}
          <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/25 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-amber-400 font-bold font-heading text-xs uppercase">Case 2: v &gt; 0, a &lt; 0</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">SLOWING DOWN</span>
            </div>
            <p className="text-white/80 text-xs">
              Particle moves rightward (<span className="font-mono text-cyan-300">v &gt; 0</span>) but brakes leftward (<span className="font-mono text-rose-300">a &lt; 0</span>). Speed decreases: e.g. <span className="font-mono text-white">+15 m/s ⟶ +5 m/s</span>.
            </p>
          </div>

          {/* Case 3 */}
          <div className="p-4 rounded-xl bg-[#080D1D] border border-emerald-500/25 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-emerald-400 font-bold font-heading text-xs uppercase">Case 3: v &lt; 0, a &lt; 0</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">SPEEDING UP!</span>
            </div>
            <p className="text-white/80 text-xs">
              Particle moves leftward (<span className="font-mono text-rose-300">v &lt; 0</span>) and is pushed leftward (<span className="font-mono text-rose-300">a &lt; 0</span>). Speed increases in negative direction: e.g. <span className="font-mono text-white">-10 m/s ⟶ -20 m/s</span>!
            </p>
          </div>

          {/* Case 4 */}
          <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/25 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-amber-400 font-bold font-heading text-xs uppercase">Case 4: v &lt; 0, a &gt; 0</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">SLOWING DOWN</span>
            </div>
            <p className="text-white/80 text-xs">
              Particle moves leftward (<span className="font-mono text-rose-300">v &lt; 0</span>) but experiences a rightward pull (<span className="font-mono text-cyan-300">a &gt; 0</span>). Speed decreases: e.g. <span className="font-mono text-white">-20 m/s ⟶ -5 m/s</span>.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#060A18] border border-white/5 space-y-2 text-[13px] text-white/80">
          <div>
            <strong className="text-violet-300 font-heading">Domain of Validity:</strong> The sign comparison rules (<span className="font-mono text-cyan-300">v · a &gt; 0</span> vs <span className="font-mono text-rose-300">v · a &lt; 0</span>) apply while velocity is <strong>nonzero (<span className="font-mono text-white">v ≠ 0</span>)</strong>.
          </div>
          <div className="pt-1 text-white/70">
            <strong className="text-amber-300 font-heading">What Happens When v = 0?</strong> At the exact turning instant where instantaneous velocity is zero (<span className="font-mono text-cyan-300">v = 0</span>, such as the highest point of a vertically thrown projectile), the product <span className="font-mono text-white">v · a = 0</span>. We describe the motion immediately before and after this instant:
            <ul className="list-disc pl-5 pt-1 space-y-1 text-xs">
              <li><strong>Immediately before v = 0:</strong> Velocity opposes acceleration, so the object is <em>slowing down to a momentary halt</em>.</li>
              <li><strong>Immediately after v = 0:</strong> The object begins <em>speeding up from rest</em> in the direction of the non-zero acceleration vector <span className="font-mono text-white">a</span>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — UNIFORM AND NONUNIFORM ACCELERATION                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 05 • Types of Accelerated Motion
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Constant Velocity vs Uniform vs Non-Uniform Acceleration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Category 1: Constant Velocity */}
          <div className="p-5 rounded-2xl bg-[#080D1D] border border-white/10 space-y-2.5">
            <span className="text-white/90 font-bold text-[14px] font-heading block">
              1. Constant Velocity (a = 0)
            </span>
            <p className="text-[12.5px] text-white/70 leading-relaxed">
              Velocity remains completely invariant over time (<span className="font-mono text-cyan-300">v(t) = u</span>).
            </p>
            <ul className="space-y-1 text-[12px] text-white/70 list-disc pl-4">
              <li>Acceleration is identically zero (<span className="font-mono text-white">a = 0</span>).</li>
              <li>v-t graph is a horizontal straight line.</li>
              <li>x-t graph is a straight inclined line (<span className="font-mono text-cyan-300">x(t) = x₀ + ut</span>).</li>
              <li>No curve or curvature in position curve.</li>
            </ul>
          </div>

          {/* Category 2: Uniform Acceleration */}
          <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-2.5">
            <span className="text-cyan-300 font-bold text-[14px] font-heading block">
              2. Uniform Acceleration (a = const ≠ 0)
            </span>
            <p className="text-[12.5px] text-white/70 leading-relaxed">
              Velocity changes linearly by equal amounts in equal time intervals (<span className="font-mono text-cyan-300">v = u + at</span>).
            </p>
            <ul className="space-y-1 text-[12px] text-white/70 list-disc pl-4">
              <li>Instantaneous acceleration equals average acceleration at all times.</li>
              <li>v-t graph is a straight inclined line with constant slope <span className="font-mono text-white">a</span>.</li>
              <li>General position function is quadratic: <span className="font-mono text-cyan-300">x(t) = x₀ + ut + ½at²</span>.</li>
              <li>x-t graph is parabolic. The special relation <span className="font-mono text-amber-300">x ∝ t²</span> holds <em>only</em> if <span className="font-mono text-white">x₀ = 0</span> and <span className="font-mono text-white">u = 0</span>!</li>
              <li>Standard kinematic equations apply strictly.</li>
            </ul>
          </div>

          {/* Category 3: Non-Uniform Acceleration */}
          <div className="p-5 rounded-2xl bg-[#080D1D] border border-violet-500/20 space-y-2.5">
            <span className="text-violet-300 font-bold text-[14px] font-heading block">
              3. Variable Acceleration (a = a(t), a(x))
            </span>
            <p className="text-[12.5px] text-white/70 leading-relaxed">
              Velocity does not change linearly; acceleration varies across time, position, or velocity.
            </p>
            <ul className="space-y-1 text-[12px] text-white/70 list-disc pl-4">
              <li>Instantaneous acceleration changes from moment to moment.</li>
              <li>v-t graph is curved; x-t graph is non-parabolic.</li>
              <li>Kinematic equations (<span className="font-mono text-rose-300">v = u + at</span>) <strong>FAIL and must not be used</strong>!</li>
              <li>Requires calculus integration: <span className="font-mono text-emerald-300">v = ∫ a dt</span> and <span className="font-mono text-emerald-300">x = ∫ v dt</span>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — VELOCITY–TIME GRAPHS                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 06 • Velocity–Time Graphs
          </h2>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Finding Acceleration from Slope & Displacement from Area
          </h3>
          <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
            The velocity-time graph is the most informative graph in kinematics because it directly yields both acceleration (via slope) and displacement (via integral area).
          </p>
        </div>

        {/* 2 Golden Rules of v-t Graphs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2">
            <span className="text-cyan-400 font-bold text-[14px] font-heading block">
              1. Slope = Instantaneous Acceleration
            </span>
            <div
              className="py-1 text-center font-mono text-[16px] text-cyan-300"
              dangerouslySetInnerHTML={{ __html: renderMath('\\text{Slope of } v(t) = \\frac{dv}{dt} = a(t)', true) }}
            />
            <p className="text-[12.5px] text-white/70">
              Upward slope ⟹ <span className="font-mono text-emerald-300">a &gt; 0</span>; Horizontal line ⟹ <span className="font-mono text-amber-300">a = 0</span> (constant v); Downward slope ⟹ <span className="font-mono text-rose-300">a &lt; 0</span>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-violet-500/25 space-y-2">
            <span className="text-violet-400 font-bold text-[14px] font-heading block">
              2. Area Under Curve = Displacement & Distance
            </span>
            <div
              className="py-1 text-center font-mono text-[15px] text-violet-300"
              dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x = \\int v dt \\; (\\text{Signed Area}), \\quad d = \\int |v| dt \\; (\\text{Total Area})', true) }}
            />
            <p className="text-[12.5px] text-white/70">
              Area above time axis contributes positive displacement; area below time axis contributes negative displacement.
            </p>
          </div>
        </div>

        {/* Embedded Interactive Educational v-t Widget */}
        <VelocityTimeGraphWidget />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — FULLY SOLVED INSTRUCTIONAL EXAMPLES                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 07 • Fully Solved Instructional Examples
          </h2>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Mastering Acceleration & Graph Problems
          </h3>
          <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
            Examine these step-by-step solved instructional examples. Each problem details physical setups, formula choice, calculus derivations or geometric areas, final units, and critical exam pitfalls.
          </p>
        </div>

        {/* Solved Examples Accordion */}
        <AccelerationSolvedExamplesAccordion />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FINAL REVISION SHEET                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="acc-sec-08" className="space-y-8 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-violet-400 font-heading">
            Section 08 • Final Revision Summary
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#120F2E] via-[#0E0C26] to-[#070A18] border border-violet-500/20 space-y-6 shadow-2xl">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Module 02 Synthesis: Acceleration & Graph Rules
            </h3>
            <p className="text-[13.5px] sm:text-[14px] text-white/70 leading-relaxed">
              Consolidate your mastery of acceleration principles before advancing to Kinematic Equations in Module 03.
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACCELERATION_REVISION_SUMMARY.keyTakeaways.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#070A16] border border-white/5 space-y-1.5">
                <h4 className="text-[13.5px] font-bold text-violet-300 font-heading">
                  {item.title}
                </h4>
                <p className="text-[12.5px] text-white/70 leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>

          {/* Rapid Decision Table */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-white font-bold text-[13.5px] font-heading">
              <Table className="w-4 h-4 text-violet-400" />
              <span>Rapid Comparison & Definitions Table</span>
            </div>
            <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/10 bg-[#070A16] touch-pan-x">
              <table className="w-full text-left border-collapse text-[12px] sm:text-[12.5px] min-w-[480px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/70">
                    <th className="p-3 font-semibold font-heading">Concept</th>
                    <th className="p-3 font-semibold font-heading">Formula</th>
                    <th className="p-3 font-semibold font-heading">Physical Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {ACCELERATION_REVISION_SUMMARY.rapidCheatSheet.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-medium text-violet-300">{row.concept}</td>
                      <td className="p-3 font-mono text-[12px] text-cyan-200">{row.formula}</td>
                      <td className="p-3 text-white/70">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Completion Action Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-violet-500/15 to-cyan-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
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
                    ? 'Module 02 progress saved. Proceed to Module 03 whenever you are ready.'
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

          {/* Navigation Controls */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5">
            {hasPrevConcept && onPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev: Module 01 • Velocity & Speed</span>
              </button>
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-600 hover:from-violet-400 hover:to-cyan-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-violet-500/20"
              >
                <span>Next: Module 03 • Kinematic Equations</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
