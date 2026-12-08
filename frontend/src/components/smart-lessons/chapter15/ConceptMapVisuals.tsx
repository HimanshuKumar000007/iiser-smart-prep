'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Zap,
  Shield,
  Scale,
  Layers,
  Activity,
  Compass,
  Maximize2,
  RotateCw,
  Globe,
  Sparkles,
  Sliders,
  Info
} from 'lucide-react';

/* ── KaTeX Math Renderers ─────────────────────────────────────────────────── */

export function MathExpression({
  expr,
  className = ''
}: {
  expr: string;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return expr;
    }
  }, [expr]);

  return (
    <div
      className={`overflow-x-auto overflow-y-hidden py-1 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({
  expr,
  className = ''
}: {
  expr: string;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: false,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return expr;
    }
  }, [expr]);

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── Visual 1: Electric Dipole Axial vs Equatorial Geometry ───────────────── */

export function ElectricDipoleFieldGeometryVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Electric Dipole Field: Axial vs Equatorial Field Vector Geometry
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          E_axial ≈ 2 · |E_eq| (1/r³ falloff)
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 360 230" className="w-full max-w-[360px] h-auto">
            <defs>
              <marker id="arr-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#06B6D4" />
              </marker>
              <marker id="arr-amber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
              </marker>
              <marker id="arr-purple" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#A855F7" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="20" y1="130" x2="340" y2="130" stroke="#1E293B" strokeWidth="1.2" strokeDasharray="3,3" />
            <line x1="180" y1="20" x2="180" y2="210" stroke="#1E293B" strokeWidth="1.2" strokeDasharray="3,3" />

            {/* Dipole Charges at y = 130 */}
            {/* -q at x = 120 */}
            <circle cx="120" cy="130" r="10" fill="#EF4444" fillOpacity="0.25" stroke="#EF4444" strokeWidth="2" />
            <text x="120" y="134" fill="#FCA5A5" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">−</text>
            <text x="120" y="156" fill="#F87171" fontSize="9" textAnchor="middle" fontFamily="monospace">-q</text>

            {/* +q at x = 240 */}
            <circle cx="240" cy="130" r="10" fill="#3B82F6" fillOpacity="0.25" stroke="#3B82F6" strokeWidth="2" />
            <text x="240" y="134" fill="#93C5FD" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">+</text>
            <text x="240" y="156" fill="#60A5FA" fontSize="9" textAnchor="middle" fontFamily="monospace">+q</text>

            {/* Dipole Moment vector p (-q to +q) */}
            <line x1="135" y1="120" x2="225" y2="120" stroke="#A855F7" strokeWidth="2.5" markerEnd="url(#arr-purple)" />
            <text x="180" y="113" fill="#C084FC" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">p = q(2a) →</text>

            {/* Center O */}
            <circle cx="180" cy="130" r="2.5" fill="#94A3B8" />
            <text x="180" y="145" fill="#94A3B8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">O</text>

            {/* Separation bracket 2a */}
            <line x1="120" y1="166" x2="240" y2="166" stroke="#64748B" strokeWidth="1" />
            <text x="180" y="177" fill="#94A3B8" fontSize="8" textAnchor="middle" fontFamily="monospace">2a</text>

            {/* AXIAL POINT P1 (x = 310, y = 130) */}
            <circle cx="310" cy="130" r="3" fill="#06B6D4" />
            <text x="310" y="145" fill="#38BDF8" fontSize="8.5" textAnchor="middle" fontFamily="sans-serif">P_axial</text>
            {/* E_axial vector pointing RIGHT (along p) */}
            <line x1="310" y1="130" x2="350" y2="130" stroke="#06B6D4" strokeWidth="2.5" markerEnd="url(#arr-cyan)" />
            <text x="330" y="122" fill="#38BDF8" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">E_ax</text>

            {/* EQUATORIAL POINT P2 (x = 180, y = 45) */}
            <circle cx="180" cy="45" r="3" fill="#F59E0B" />
            <text x="195" y="42" fill="#FCD34D" fontSize="8.5" fontFamily="sans-serif">P_eq</text>
            {/* Components from +q (repel up-left) and -q (attract down-left) */}
            <line x1="240" y1="120" x2="180" y2="45" stroke="#3B82F6" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="120" y1="120" x2="180" y2="45" stroke="#EF4444" strokeWidth="1" strokeDasharray="2,2" />
            {/* E_eq vector pointing LEFT (anti-parallel to p) */}
            <line x1="180" y1="45" x2="140" y2="45" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arr-amber)" />
            <text x="160" y="37" fill="#FCD34D" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">E_eq (←)</text>

            {/* Distance labels */}
            <text x="245" y="198" fill="#64748B" fontSize="8" fontFamily="monospace">r &gt;&gt; a limit: E ∝ 1/r³</text>
          </svg>
        </div>

        {/* Analytical Callout */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-400 font-bold block text-[11px]">1. Axial Field Vector (Along Dipole Axis):</span>
            <MathExpression expr="E_{\text{axial}} = \frac{1}{4\pi\varepsilon_0}\frac{2pr}{(r^2 - a^2)^2} \approx \frac{2kp}{r^3}\,\hat{p}" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">Direction: Points <strong className="text-cyan-300">parallel</strong> to dipole moment vector <InlineMath expr="\vec{p}" /> (from <InlineMath expr="-q" /> to <InlineMath expr="+q" />).</p>
          </div>

          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="font-mono text-amber-400 font-bold block text-[11px]">2. Equatorial Field Vector (Broadside-on):</span>
            <MathExpression expr="E_{\text{eq}} = -\frac{1}{4\pi\varepsilon_0}\frac{p}{(r^2 + a^2)^{3/2}} \approx -\frac{kp}{r^3}\,\hat{p}" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">Direction: Points <strong className="text-amber-300">anti-parallel</strong> to <InlineMath expr="\vec{p}" />. Magnitude is exactly half of the axial field: <InlineMath expr="E_{\text{axial}} / E_{\text{eq}} = 2" />.</p>
          </div>

          <div className="p-2 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-[10.5px] text-slate-300">
            <span className="text-cyan-300 font-bold">General Point (r, θ):</span> <InlineMath expr="E = \frac{kp}{r^3}\sqrt{1 + 3\cos^2\theta}" />, inclined at <InlineMath expr="\tan\alpha = \frac{1}{2}\tan\theta" />.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 2: Gauss's Law Applications & Gaussian Geometry ──────────────── */

export function GaussLawSurfacesApplicationsVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Gauss's Law: 3 Canonical Symmetries &amp; Gaussian Surfaces
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          ∮ E · dA = q_enc / ε₀
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Case 1: Infinite Line Charge */}
        <div className="p-3 rounded-xl bg-[#0F1420] border border-white/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-300 font-mono">1. Infinite Line (λ)</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400">Cylindrical</span>
          </div>
          <div className="h-28 flex items-center justify-center bg-[#070A12] rounded-lg border border-white/5">
            <svg viewBox="0 0 140 100" className="w-full h-full max-w-[130px]">
              {/* Central wire */}
              <line x1="70" y1="5" x2="70" y2="95" stroke="#F59E0B" strokeWidth="3" />
              <text x="75" y="20" fill="#F59E0B" fontSize="8" fontFamily="monospace">+λ</text>
              {/* Gaussian Cylinder */}
              <rect x="40" y="25" width="60" height="50" rx="6" fill="#06B6D4" fillOpacity="0.15" stroke="#06B6D4" strokeWidth="1.2" strokeDasharray="3,2" />
              {/* Radial E field vectors */}
              <line x1="70" y1="50" x2="115" y2="50" stroke="#38BDF8" strokeWidth="1.8" />
              <polygon points="115,50 110,47 110,53" fill="#38BDF8" />
              <line x1="70" y1="50" x2="25" y2="50" stroke="#38BDF8" strokeWidth="1.8" />
              <polygon points="25,50 30,47 30,53" fill="#38BDF8" />
              {/* Radius r and length L */}
              <text x="85" y="46" fill="#94A3B8" fontSize="7" fontFamily="monospace">r</text>
              <text x="105" y="72" fill="#94A3B8" fontSize="7" fontFamily="monospace">L</text>
            </svg>
          </div>
          <div className="text-[10px] text-slate-300 space-y-1 font-mono">
            <div>Flux through ends = 0 (<InlineMath expr="\vec{E} \perp d\vec{A}" />)</div>
            <div><InlineMath expr="E(2\pi r L) = \frac{\lambda L}{\varepsilon_0}" /></div>
            <div className="text-cyan-300 font-bold pt-1"><InlineMath expr="E = \frac{\lambda}{2\pi\varepsilon_0 r}" /> (<InlineMath expr="E \propto 1/r" />)</div>
          </div>
        </div>

        {/* Case 2: Infinite Sheet */}
        <div className="p-3 rounded-xl bg-[#0F1420] border border-white/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 font-mono">2. Infinite Sheet (σ)</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400">Pillbox</span>
          </div>
          <div className="h-28 flex items-center justify-center bg-[#070A12] rounded-lg border border-white/5">
            <svg viewBox="0 0 140 100" className="w-full h-full max-w-[130px]">
              {/* Plane sheet edge-on */}
              <rect x="67" y="10" width="6" height="80" rx="1" fill="#F59E0B" fillOpacity="0.4" stroke="#F59E0B" strokeWidth="1" />
              <text x="60" y="20" fill="#F59E0B" fontSize="8" fontFamily="monospace">σ</text>
              {/* Pillbox cylinder */}
              <rect x="35" y="35" width="70" height="30" rx="3" fill="#A855F7" fillOpacity="0.15" stroke="#A855F7" strokeWidth="1.2" strokeDasharray="3,2" />
              {/* E vectors out of flat caps */}
              <line x1="105" y1="50" x2="128" y2="50" stroke="#C084FC" strokeWidth="1.8" />
              <polygon points="128,50 123,47 123,53" fill="#C084FC" />
              <line x1="35" y1="50" x2="12" y2="50" stroke="#C084FC" strokeWidth="1.8" />
              <polygon points="12,50 17,47 17,53" fill="#C084FC" />
              <text x="96" y="44" fill="#94A3B8" fontSize="7" fontFamily="monospace">Area A</text>
            </svg>
          </div>
          <div className="text-[10px] text-slate-300 space-y-1 font-mono">
            <div>Flux through side = 0</div>
            <div><InlineMath expr="2 E A = \frac{\sigma A}{\varepsilon_0}" /></div>
            <div className="text-amber-300 font-bold pt-1"><InlineMath expr="E = \frac{\sigma}{2\varepsilon_0}" /> (Uniform, independent of r!)</div>
          </div>
        </div>

        {/* Case 3: Spherical Shell */}
        <div className="p-3 rounded-xl bg-[#0F1420] border border-white/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-300 font-mono">3. Spherical Shell (q)</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400">Spherical</span>
          </div>
          <div className="h-28 flex items-center justify-center bg-[#070A12] rounded-lg border border-white/5">
            <svg viewBox="0 0 140 100" className="w-full h-full max-w-[130px]">
              {/* Shell radius R */}
              <circle cx="70" cy="50" r="26" fill="none" stroke="#10B981" strokeWidth="2.5" />
              <text x="65" y="48" fill="#10B981" fontSize="7.5" fontFamily="monospace">R, +q</text>
              {/* Gaussian surface r > R */}
              <circle cx="70" cy="50" r="40" fill="#10B981" fillOpacity="0.08" stroke="#34D399" strokeWidth="1" strokeDasharray="3,2" />
              <text x="95" y="85" fill="#34D399" fontSize="6.5" fontFamily="monospace">r &gt; R</text>
              {/* Radial arrow */}
              <line x1="70" y1="50" x2="110" y2="50" stroke="#34D399" strokeWidth="1.5" />
              <polygon points="110,50 105,48 105,52" fill="#34D399" />
              <text x="70" y="60" fill="#EF4444" fontSize="7" textAnchor="middle" fontFamily="monospace">E_in = 0</text>
            </svg>
          </div>
          <div className="text-[10px] text-slate-300 space-y-1 font-mono">
            <div>Inside (r &lt; R): <strong className="text-rose-400">E = 0</strong> (Faraday cage)</div>
            <div>Surface: <InlineMath expr="E_s = \frac{\sigma}{\varepsilon_0}" /></div>
            <div className="text-emerald-300 font-bold pt-1"><InlineMath expr="E_{\text{out}} = \frac{q}{4\pi\varepsilon_0 r^2}" /> (<InlineMath expr="E \propto 1/r^2" />)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Dipole in Uniform Field Torque & Potential Energy Well ─────── */

export function DipoleTorquePotentialEnergyVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-purple-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Dipole in Uniform Electric Field: Couple Forces, Torque &amp; Potential Energy
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
          F_net = 0, τ = p × E, U = -p · E
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Couple Mechanics */}
        <div className="w-full md:w-1/2 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 280 200" className="w-full max-w-[280px] h-auto">
            <defs>
              <marker id="arr-e-field" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#334155" />
              </marker>
              <marker id="arr-force" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
              </marker>
            </defs>

            {/* Uniform Field Lines E pointing right */}
            {[40, 80, 120, 160].map((y) => (
              <line key={y} x1="20" y1={y} x2="260" y2={y} stroke="#334155" strokeWidth="1.2" markerEnd="url(#arr-e-field)" />
            ))}
            <text x="245" y="32" fill="#64748B" fontSize="10" fontWeight="bold" fontFamily="monospace">E →</text>

            {/* Inclined Dipole Rod */}
            <line x1="85" y1="145" x2="195" y2="55" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />

            {/* -q at bottom-left */}
            <circle cx="85" cy="145" r="9" fill="#EF4444" stroke="#EF4444" strokeWidth="2" />
            <text x="85" y="149" fill="#FFFFFF" fontSize="11" fontWeight="bold" textAnchor="middle">-</text>
            {/* Force on -q: F_minus = -qE (points LEFT) */}
            <line x1="85" y1="145" x2="35" y2="145" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arr-force)" />
            <text x="45" y="137" fill="#FCD34D" fontSize="8.5" fontFamily="monospace">-qE (←)</text>

            {/* +q at top-right */}
            <circle cx="195" cy="55" r="9" fill="#3B82F6" stroke="#3B82F6" strokeWidth="2" />
            <text x="195" y="59" fill="#FFFFFF" fontSize="11" fontWeight="bold" textAnchor="middle">+</text>
            {/* Force on +q: F_plus = +qE (points RIGHT) */}
            <line x1="195" y1="55" x2="245" y2="55" stroke="#F59E0B" strokeWidth="2.5" markerEnd="url(#arr-force)" />
            <text x="215" y="47" fill="#FCD34D" fontSize="8.5" fontFamily="monospace">+qE (→)</text>

            {/* Angle θ arc */}
            <line x1="140" y1="100" x2="200" y2="100" stroke="#64748B" strokeWidth="1" strokeDasharray="2,2" />
            <path d="M 170 100 A 30 30 0 0 0 162 82" fill="none" stroke="#A855F7" strokeWidth="1.5" />
            <text x="175" y="93" fill="#C084FC" fontSize="9" fontFamily="serif">θ</text>

            {/* Net Force text */}
            <rect x="25" y="172" width="230" height="20" rx="4" fill="#121622" stroke="#1E2536" strokeWidth="1" />
            <text x="140" y="186" fill="#38BDF8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">
              F_net = (+qE) + (-qE) = 0 | τ = pE sin θ
            </text>
          </svg>
        </div>

        {/* Equilibrium States Matrix */}
        <div className="w-full md:w-1/2 space-y-2 text-xs">
          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            {/* θ = 0 */}
            <div className="p-2 rounded-xl bg-[#121622] border border-emerald-500/30">
              <span className="text-[10px] text-emerald-400 font-bold block">θ = 0° (Aligned)</span>
              <div className="text-[11px] text-white my-0.5">U = -pE</div>
              <div className="text-[9.5px] text-slate-400">τ = 0</div>
              <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-bold block mt-1">
                Stable Eq.
              </span>
            </div>

            {/* θ = 90 */}
            <div className="p-2 rounded-xl bg-[#121622] border border-amber-500/30">
              <span className="text-[10px] text-amber-400 font-bold block">θ = 90° (⟂ Field)</span>
              <div className="text-[11px] text-white my-0.5">U = 0</div>
              <div className="text-[11px] text-amber-300 font-bold">τ = pE (Max)</div>
              <span className="text-[9px] px-1 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold block mt-1">
                Max Torque
              </span>
            </div>

            {/* θ = 180 */}
            <div className="p-2 rounded-xl bg-[#121622] border border-rose-500/30">
              <span className="text-[10px] text-rose-400 font-bold block">θ = 180° (Opposite)</span>
              <div className="text-[11px] text-white my-0.5">U = +pE</div>
              <div className="text-[9.5px] text-slate-400">τ = 0</div>
              <span className="text-[9px] px-1 py-0.2 rounded bg-rose-500/20 text-rose-300 font-bold block mt-1">
                Unstable Eq.
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 space-y-1 text-[11px] text-slate-300">
            <span className="text-purple-300 font-bold font-mono">Work Done in Rotating Dipole:</span>
            <MathExpression expr="W_{\theta_1 \to \theta_2} = \int_{\theta_1}^{\theta_2} \tau\,d\theta = pE(\cos\theta_1 - \cos\theta_2)" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">
              In a non-uniform field, <strong className="text-white">both</strong> net force <InlineMath expr="\vec{F}_{\text{net}} = (\vec{p} \cdot \vec{\nabla})\vec{E} \neq 0" /> and net torque act simultaneously!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive 1: Coulomb's Law & Medium Permittivity Simulator ─────────── */

export function InteractiveCoulombSuperpositionSimulator() {
  const [q1, setQ1] = useState<number>(4); // in microCoulombs (μC)
  const [q2, setQ2] = useState<number>(6); // in microCoulombs (μC)
  const [distanceCm, setDistanceCm] = useState<number>(10); // in cm
  const [dielectricK, setDielectricK] = useState<number>(1); // 1 = Vacuum, 80 = Water

  const rMeters = distanceCm / 100;
  // F = (k / K) * |q1 * q2| / r^2
  // k = 8.98755e9 N m^2 / C^2
  // q in C = q_micro * 1e-6
  const kConst = 8.98755e9;
  const q1C = q1 * 1e-6;
  const q2C = q2 * 1e-6;
  const forceNewtons = (kConst / dielectricK) * (Math.abs(q1C * q2C) / (rMeters * rMeters));
  const isRepulsive = (q1 * q2) > 0;
  const isNeutral = q1 === 0 || q2 === 0;

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-cyan-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Coulomb Force &amp; Dielectric Permittivity Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
          F = (1/4πε₀K) · |q₁q₂| / r²
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* q1 */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Charge q₁:</span>
            <span className={`font-mono font-bold ${q1 > 0 ? 'text-blue-400' : q1 < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
              {q1 > 0 ? `+${q1}` : q1} μC
            </span>
          </div>
          <input
            type="range"
            min={-10}
            max={10}
            step={1}
            value={q1}
            onChange={(e) => setQ1(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>-10 μC</span>
            <span>0</span>
            <span>+10 μC</span>
          </div>
        </div>

        {/* q2 */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Charge q₂:</span>
            <span className={`font-mono font-bold ${q2 > 0 ? 'text-blue-400' : q2 < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
              {q2 > 0 ? `+${q2}` : q2} μC
            </span>
          </div>
          <input
            type="range"
            min={-10}
            max={10}
            step={1}
            value={q2}
            onChange={(e) => setQ2(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>-10 μC</span>
            <span>0</span>
            <span>+10 μC</span>
          </div>
        </div>

        {/* distance r */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Separation (r):</span>
            <span className="font-mono text-amber-400 font-bold">{distanceCm} cm</span>
          </div>
          <input
            type="range"
            min={3}
            max={50}
            step={1}
            value={distanceCm}
            onChange={(e) => setDistanceCm(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>3 cm</span>
            <span>25 cm</span>
            <span>50 cm</span>
          </div>
        </div>

        {/* Dielectric K */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Medium (K = ε_r):</span>
            <span className="font-mono text-emerald-400 font-bold">K = {dielectricK}</span>
          </div>
          <select
            value={dielectricK}
            onChange={(e) => setDielectricK(Number(e.target.value))}
            className="w-full bg-[#0A0D14] border border-white/10 rounded-lg p-1.5 text-xs text-white font-mono focus:border-cyan-400 focus:outline-none"
          >
            <option value={1}>Vacuum / Air (K = 1.0)</option>
            <option value={2.2}>Polyethylene / Oil (K = 2.2)</option>
            <option value={3.8}>Glass / Quartz (K = 3.8)</option>
            <option value={80}>Pure Water (K = 80.4)</option>
          </select>
          <div className="text-[9.5px] font-mono text-slate-400 truncate">
            {dielectricK === 1 ? 'Free space maximum force' : `Force reduced to 1/${dielectricK}x`}
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Electrostatic Force (F):</span>
          <span className="text-sm sm:text-base font-bold text-cyan-300">
            {forceNewtons.toFixed(2)} N
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Force Nature:</span>
          <span className={`text-xs sm:text-sm font-bold block mt-0.5 ${isNeutral ? 'text-slate-400' : isRepulsive ? 'text-amber-400' : 'text-emerald-400'}`}>
            {isNeutral ? 'Zero (Neutral)' : isRepulsive ? 'Repulsive (Like Signs)' : 'Attractive (Unlike Signs)'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Relative Permittivity:</span>
          <span className="text-sm sm:text-base font-bold text-purple-300">
            ε = {(dielectricK * 8.854).toFixed(1)} × 10⁻¹²
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Ratio F_vacuum / F_med:</span>
          <span className="text-sm sm:text-base font-bold text-emerald-300">
            {dielectricK.toFixed(1)} : 1
          </span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Medium Shielding:</strong> When two charges in vacuum are immersed in water (<InlineMath expr="K = 80" />), water dipole orientation screens the charges, weakening the Coulomb attraction/repulsion by an enormous factor of 80! This is why NaCl easily dissociates into <InlineMath expr="\text{Na}^+" /> and <InlineMath expr="\text{Cl}^-" /> in water.
        </p>
      </div>
    </div>
  );
}

/* ── Interactive 2: Gauss's Law Flux & Enclosure Independence Simulator ───── */

export function InteractiveGaussFluxSimulator() {
  const [qEnclosed, setQEnclosed] = useState<number>(5); // nC
  const [qOutside, setQOutside] = useState<number>(20); // nC
  const [surfaceRadius, setSurfaceRadius] = useState<number>(10); // cm
  const [surfaceShape, setSurfaceShape] = useState<'sphere' | 'cube' | 'cylinder'>('sphere');

  // ε_0 = 8.8541878e-12 C^2 / (N m^2)
  const eps0 = 8.8541878e-12;
  const qEncCoulombs = qEnclosed * 1e-9;
  const fluxVal = qEncCoulombs / eps0; // in N m^2 / C

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-emerald-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Gauss's Law: Enclosed vs External Charge Flux Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
          Φ_E = ∮ E · dA = q_enc / ε₀
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* q_enclosed */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Enclosed Charge (q_enc):</span>
            <span className={`font-mono font-bold ${qEnclosed > 0 ? 'text-emerald-400' : qEnclosed < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
              {qEnclosed > 0 ? `+${qEnclosed}` : qEnclosed} nC
            </span>
          </div>
          <input
            type="range"
            min={-15}
            max={15}
            step={1}
            value={qEnclosed}
            onChange={(e) => setQEnclosed(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>-15 nC</span>
            <span>0</span>
            <span>+15 nC</span>
          </div>
        </div>

        {/* q_outside */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">External Charge (q_out):</span>
            <span className="font-mono text-amber-400 font-bold">{qOutside} nC</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={qOutside}
            onChange={(e) => setQOutside(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>0 nC</span>
            <span>50 nC</span>
            <span>100 nC</span>
          </div>
        </div>

        {/* Surface Size */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Surface Radius / Size:</span>
            <span className="font-mono text-cyan-400 font-bold">{surfaceRadius} cm</span>
          </div>
          <input
            type="range"
            min={5}
            max={40}
            step={1}
            value={surfaceRadius}
            onChange={(e) => setSurfaceRadius(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>5 cm</span>
            <span>20 cm</span>
            <span>40 cm</span>
          </div>
        </div>

        {/* Surface Geometry */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Gaussian Surface Shape:</span>
            <span className="font-mono text-purple-400 font-bold capitalize">{surfaceShape}</span>
          </div>
          <select
            value={surfaceShape}
            onChange={(e) => setSurfaceShape(e.target.value as any)}
            className="w-full bg-[#0A0D14] border border-white/10 rounded-lg p-1.5 text-xs text-white font-mono focus:border-emerald-400 focus:outline-none"
          >
            <option value="sphere">Spherical Gaussian Surface</option>
            <option value="cube">Cubical Gaussian Surface</option>
            <option value="cylinder">Arbitrary Cylindrical Surface</option>
          </select>
          <div className="text-[9.5px] font-mono text-slate-400">
            Shape independence invariant
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Total Enclosed Net Flux (Φ):</span>
          <span className="text-sm sm:text-base font-bold text-emerald-300">
            {fluxVal.toFixed(1)} N·m²/C
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Flux Direction:</span>
          <span className={`text-xs sm:text-sm font-bold block mt-0.5 ${qEnclosed > 0 ? 'text-emerald-400' : qEnclosed < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
            {qEnclosed > 0 ? 'Outward (+ve flux)' : qEnclosed < 0 ? 'Inward (-ve flux)' : 'Zero Net Flux'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Flux from External Charge:</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">
            0.00 N·m²/C (Exact)
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Effect of Radius Change:</span>
          <span className="text-xs sm:text-sm font-bold text-cyan-300 block mt-0.5">
            0% Change (Invariant)
          </span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Exam Insight on External Charges:</strong> Notice that changing <InlineMath expr="q_{\text{outside}}" /> or expanding the radius has <strong className="text-emerald-300">zero effect</strong> on total net flux <InlineMath expr="\Phi_E" />! Any field line from an external charge that enters the closed surface MUST also exit it, contributing equal and opposite flux. However, the electric field <InlineMath expr="\vec{E}" /> at individual points on the surface DOES depend on external charges!
        </p>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  ElectricDipoleFieldGeometryVisual,
  GaussLawSurfacesApplicationsVisual,
  DipoleTorquePotentialEnergyVisual,
  InteractiveCoulombSuperpositionSimulator,
  InteractiveGaussFluxSimulator
};
