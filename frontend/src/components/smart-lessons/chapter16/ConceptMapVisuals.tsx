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
  BatteryCharging,
  Sliders,
  Info,
  CheckCircle2,
  AlertTriangle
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

/* ── Visual 1: Equipotential Surfaces & Field Gradient Geometry ───────────── */

export function EquipotentialSurfaceGradientVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Equipotential Surfaces vs Electric Field Lines: E ⟂ Equipotential &amp; E = -dV/dr
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          W_AB = 0 on Equipotential
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-3/5 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 350 210" className="w-full max-w-[350px] h-auto">
            <defs>
              <marker id="arr-e-field-red" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#F87171" />
              </marker>
              <marker id="arr-work-path" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#34D399" />
              </marker>
            </defs>

            {/* SECTION 1: Uniform Field with Planar Equipotentials */}
            <text x="15" y="18" fill="#38BDF8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              1. Uniform E-Field (Parallel Equipotential Planes)
            </text>

            {/* E-field lines pointing down */}
            {[50, 110, 170, 230, 290].map((x) => (
              <g key={x}>
                <line x1={x} y1="30" x2={x} y2="105" stroke="#F87171" strokeWidth="1.2" markerEnd="url(#arr-e-field-red)" />
              </g>
            ))}
            <text x="305" y="70" fill="#F87171" fontSize="9" fontFamily="monospace" fontWeight="bold">E →</text>

            {/* Equipotential dashed lines (perpendicular to E) */}
            <line x1="30" y1="42" x2="310" y2="42" stroke="#22D3EE" strokeWidth="1.6" strokeDasharray="4,3" />
            <text x="315" y="45" fill="#22D3EE" fontSize="8" fontFamily="monospace">V₁ = 30 V</text>

            <line x1="30" y1="68" x2="310" y2="68" stroke="#22D3EE" strokeWidth="1.6" strokeDasharray="4,3" />
            <text x="315" y="71" fill="#22D3EE" fontSize="8" fontFamily="monospace">V₂ = 20 V</text>

            <line x1="30" y1="94" x2="310" y2="94" stroke="#22D3EE" strokeWidth="1.6" strokeDasharray="4,3" />
            <text x="315" y="97" fill="#22D3EE" fontSize="8" fontFamily="monospace">V₃ = 10 V</text>

            {/* Displacement path on V₂ = 20V (A to B) */}
            <circle cx="90" cy="68" r="3.5" fill="#34D399" />
            <text x="82" y="62" fill="#34D399" fontSize="8" fontFamily="monospace">A</text>
            <line x1="90" y1="68" x2="190" y2="68" stroke="#34D399" strokeWidth="1.8" strokeDasharray="2,2" markerEnd="url(#arr-work-path)" />
            <circle cx="190" cy="68" r="3.5" fill="#34D399" />
            <text x="195" y="62" fill="#34D399" fontSize="8" fontFamily="monospace">B</text>
            <text x="140" y="80" fill="#34D399" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
              ΔV = 0 ⟹ W_AB = qΔV = 0
            </text>

            {/* Right angle symbol at intersection */}
            <rect x="110" y="68" width="6" height="6" fill="none" stroke="#F59E0B" strokeWidth="1" />

            {/* SECTION 2: Point Charge Radial Field & Concentric Equipotential Spheres */}
            <text x="15" y="132" fill="#A855F7" fontSize="9" fontFamily="monospace" fontWeight="bold">
              2. Point Charge (+q) Concentric Spherical Equipotentials (V ∝ 1/r)
            </text>

            {/* Center +q */}
            <circle cx="100" cy="170" r="8" fill="#3B82F6" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="100" y="173" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">+</text>

            {/* Equipotential circles */}
            <circle cx="100" cy="170" r="20" fill="none" stroke="#22D3EE" strokeWidth="1.2" strokeDasharray="3,2" />
            <text x="100" y="146" fill="#22D3EE" fontSize="7" textAnchor="middle" fontFamily="monospace">V = 60 V</text>

            <circle cx="100" cy="170" r="32" fill="none" stroke="#22D3EE" strokeWidth="1.2" strokeDasharray="3,2" />
            <text x="100" y="134" fill="#22D3EE" fontSize="7" textAnchor="middle" fontFamily="monospace">V = 30 V</text>

            {/* Gradient spacing observation */}
            <text x="180" y="165" fill="#94A3B8" fontSize="8" fontFamily="sans-serif">
              Spacing increases with distance:
            </text>
            <text x="180" y="178" fill="#F59E0B" fontSize="8" fontFamily="monospace">
              |E| = |ΔV / Δr| (Stronger field = Closer surfaces)
            </text>
          </svg>
        </div>

        {/* Analytical Callout */}
        <div className="w-full md:w-2/5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-400 font-bold block text-[11px]">1. Zero Work Property:</span>
            <MathExpression expr="W_{A \to B} = q(V_B - V_A) = 0" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">Because <InlineMath expr="V_A = V_B" /> on an equipotential surface, no work is done by or against electrostatic forces when moving a charge along the surface.</p>
          </div>

          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="font-mono text-amber-400 font-bold block text-[11px]">2. Orthogonal Field Rule (E ⟂ Equipotential):</span>
            <MathExpression expr="\vec{E} = -\vec{\nabla} V = -\frac{dV}{dr}\,\hat{r}" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">If <InlineMath expr="\vec{E}" /> had a tangential component along the surface, moving a charge along it would require non-zero work, violating the definition of an equipotential.</p>
          </div>

          <div className="p-2 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-[10.5px] text-slate-300">
            <span className="text-cyan-300 font-bold">Field Direction:</span> <InlineMath expr="\vec{E}" /> always points in the direction of the <strong className="text-white">steepest decrease</strong> in potential!
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 2: Dielectric Slab Polarization & Bound Charges ───────────────── */

export function DielectricSlabPolarizationVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Dielectric Slab Polarization: Bound Charge Densities &amp; Field Attenuation
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          E_net = E₀ / κ
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* SVG Diagram */}
        <div className="w-full md:w-1/2 flex justify-center bg-[#070A12] p-2 rounded-xl border border-white/5">
          <svg viewBox="0 0 320 200" className="w-full max-w-[320px] h-auto">
            {/* Top Positive Plate */}
            <rect x="40" y="25" width="240" height="12" rx="2" fill="#3B82F6" stroke="#60A5FA" strokeWidth="1" />
            <text x="160" y="34" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              +σ₀ (Free Positive Charges)
            </text>

            {/* Bottom Negative Plate */}
            <rect x="40" y="165" width="240" height="12" rx="2" fill="#EF4444" stroke="#F87171" strokeWidth="1" />
            <text x="160" y="174" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              -σ₀ (Free Negative Charges)
            </text>

            {/* Dielectric Slab in Middle */}
            <rect x="60" y="65" width="200" height="70" rx="4" fill="#10B981" fillOpacity="0.15" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3,2" />
            <text x="70" y="102" fill="#34D399" fontSize="10" fontWeight="bold" fontFamily="monospace">
              κ &gt; 1
            </text>

            {/* Bound Surface Charges inside slab */}
            {/* Induced negative bound charges on top boundary */}
            <rect x="65" y="68" width="190" height="10" rx="1" fill="#EF4444" fillOpacity="0.3" />
            <text x="160" y="76" fill="#FCA5A5" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              -σ_p = -σ₀(1 - 1/κ)
            </text>

            {/* Induced positive bound charges on bottom boundary */}
            <rect x="65" y="122" width="190" height="10" rx="1" fill="#3B82F6" fillOpacity="0.3" />
            <text x="160" y="130" fill="#93C5FD" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              +σ_p = +σ₀(1 - 1/κ)
            </text>

            {/* Electric Field Vectors */}
            {/* E0 External Field (Downwards) */}
            <line x1="280" y1="42" x2="280" y2="160" stroke="#38BDF8" strokeWidth="2" />
            <polygon points="280,160 276,152 284,152" fill="#38BDF8" />
            <text x="290" y="105" fill="#38BDF8" fontSize="8.5" fontFamily="monospace">E₀</text>

            {/* Ep Polarization Field (Upwards) inside slab */}
            <line x1="160" y1="118" x2="160" y2="82" stroke="#F59E0B" strokeWidth="1.8" />
            <polygon points="160,82 157,89 163,89" fill="#F59E0B" />
            <text x="165" y="103" fill="#F59E0B" fontSize="8" fontFamily="monospace">E_p ↑</text>

            {/* Net field text */}
            <rect x="80" y="142" width="160" height="16" rx="3" fill="#121622" stroke="#1E2536" strokeWidth="1" />
            <text x="160" y="153" fill="#34D399" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              E_net = E₀ - E_p = E₀ / κ
            </text>
          </svg>
        </div>

        {/* Analytical Derivation Box */}
        <div className="w-full md:w-1/2 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="font-mono text-emerald-400 font-bold block text-[11px]">1. Bound Induced Surface Charge Density:</span>
            <MathExpression expr="\sigma_p = \sigma_0\left(1 - \frac{1}{\kappa}\right) = P" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">For a perfect conductor (<InlineMath expr="\kappa = \infty" />), <InlineMath expr="\sigma_p = \sigma_0" />, completely cancelling the internal field (<InlineMath expr="E_{\text{in}} = 0" />).</p>
          </div>

          <div className="p-2.5 rounded-xl bg-[#121622] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-400 font-bold block text-[11px]">2. Partial Slab of Thickness t in Gap d:</span>
            <MathExpression expr="C = \frac{\varepsilon_0 A}{d - t\left(1 - \frac{1}{\kappa}\right)}" className="text-[11px]" />
            <p className="text-[10px] text-slate-400">Inserting a conducting slab (<InlineMath expr="\kappa = \infty" />) of thickness t reduces the effective plate spacing to <InlineMath expr="d - t" />, giving <InlineMath expr="C = \frac{\varepsilon_0 A}{d - t}" />.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Battery Connected vs Disconnected Dielectric Matrix ─────────── */

export function CapacitorBatteryConnectedVsDisconnectedVisual() {
  return (
    <div className="p-4 rounded-2xl bg-[#0B0E17] border border-white/10 space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <BatteryCharging className="w-4 h-4 text-amber-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Dielectric Insertion: Battery Connected vs Disconnected Master Comparison
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
          IISER IAT High-Yield Matrix
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        {/* Case 1: Battery Disconnected */}
        <div className="p-3.5 rounded-xl bg-[#121622] border border-cyan-500/30 space-y-2">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-bold text-cyan-300">Case A: Battery Disconnected</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400">Q = const</span>
          </div>

          <div className="space-y-1.5 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Charge (Q):</span>
              <strong className="text-white">Q = Q₀ (Constant)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Capacitance (C):</span>
              <strong className="text-emerald-400">C = κ C₀ (Increases)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Voltage (V):</span>
              <strong className="text-rose-400">V = V₀ / κ (Decreases)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Electric Field (E):</span>
              <strong className="text-rose-400">E = E₀ / κ (Decreases)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Stored Energy (U):</span>
              <strong className="text-rose-400">U = U₀ / κ (Decreases)</strong>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-[10px] text-slate-300 font-sans leading-relaxed">
            <strong className="text-cyan-300 font-mono">Why energy decreases:</strong> The dielectric is sucked into the capacitor by electrostatic fringe attraction; an external agent must do negative work to hold it back!
          </div>
        </div>

        {/* Case 2: Battery Connected */}
        <div className="p-3.5 rounded-xl bg-[#121622] border border-amber-500/30 space-y-2">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-bold text-amber-300">Case B: Battery Kept Connected</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400">V = const</span>
          </div>

          <div className="space-y-1.5 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Voltage (V):</span>
              <strong className="text-white">V = V₀ (Constant)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Capacitance (C):</span>
              <strong className="text-emerald-400">C = κ C₀ (Increases)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Charge (Q):</span>
              <strong className="text-emerald-400">Q = κ Q₀ (Increases)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Electric Field (E):</span>
              <strong className="text-white">E = V₀/d = E₀ (Constant)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Stored Energy (U):</span>
              <strong className="text-emerald-400">U = κ U₀ (Increases)</strong>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-amber-950/30 border border-amber-500/20 text-[10px] text-slate-300 font-sans leading-relaxed">
            <strong className="text-amber-300 font-mono">Energy source:</strong> The battery supplies extra charge <InlineMath expr="\Delta Q = (\kappa - 1)Q_0" />, doing work <InlineMath expr="W_{\text{batt}} = \Delta Q \cdot V_0 = 2\Delta U" /> (50% stored, 50% dissipated/external).
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive 1: Point Charge & Dipole Potential Simulator ─────────────── */

export function InteractivePotentialDipoleSimulator() {
  const [chargeMicroC, setChargeMicroC] = useState<number>(2); // μC
  const [dipoleMomentUnits, setDipoleMomentUnits] = useState<number>(4); // × 10^-10 C m
  const [distanceCm, setDistanceCm] = useState<number>(10); // cm
  const [angleDeg, setAngleDeg] = useState<number>(60); // degrees

  const rMeters = distanceCm / 100;
  const kConst = 8.98755e9;

  // Point charge potential: V = kq / r
  const qCoulombs = chargeMicroC * 1e-6;
  const vPointVolts = (kConst * qCoulombs) / rMeters;

  // Dipole potential: V = (k p cos theta) / r^2
  const pCoulombMeters = dipoleMomentUnits * 1e-10;
  const angleRad = (angleDeg * Math.PI) / 180;
  const cosTheta = Math.cos(angleRad);
  const vDipoleVolts = (kConst * pCoulombMeters * cosTheta) / (rMeters * rMeters);

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-cyan-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Potential Simulator: Point Charge vs Electric Dipole
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
          V_dipole = (kp cos θ) / r²
        </span>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* Point Charge q */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Source Charge (q):</span>
            <span className={`font-mono font-bold ${chargeMicroC >= 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
              {chargeMicroC > 0 ? `+${chargeMicroC}` : chargeMicroC} μC
            </span>
          </div>
          <input
            type="range"
            min={-10}
            max={10}
            step={1}
            value={chargeMicroC}
            onChange={(e) => setChargeMicroC(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>-10 μC</span>
            <span>0</span>
            <span>+10 μC</span>
          </div>
        </div>

        {/* Dipole Moment p */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Dipole Moment (p):</span>
            <span className="font-mono text-purple-400 font-bold">{dipoleMomentUnits} × 10⁻¹⁰ C·m</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={dipoleMomentUnits}
            onChange={(e) => setDipoleMomentUnits(Number(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>

        {/* Observation Angle θ */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Angle to Dipole Axis (θ):</span>
            <span className="font-mono text-amber-400 font-bold">{angleDeg}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={180}
            step={5}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>0° (Axial +)</span>
            <span>90° (Eq)</span>
            <span>180° (Axial -)</span>
          </div>
        </div>

        {/* Distance r */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Distance (r):</span>
            <span className="font-mono text-emerald-400 font-bold">{distanceCm} cm</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={1}
            value={distanceCm}
            onChange={(e) => setDistanceCm(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>5 cm</span>
            <span>25 cm</span>
            <span>50 cm</span>
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Point Charge Potential (V):</span>
          <span className={`text-sm sm:text-base font-bold ${vPointVolts >= 0 ? 'text-cyan-300' : 'text-rose-400'}`}>
            {(vPointVolts / 1000).toFixed(1)} kV
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Dipole Potential (V_dip):</span>
          <span className={`text-sm sm:text-base font-bold ${Math.abs(vDipoleVolts) < 0.01 ? 'text-emerald-400' : vDipoleVolts > 0 ? 'text-purple-300' : 'text-rose-400'}`}>
            {Math.abs(vDipoleVolts) < 0.01 ? '0.00 V' : `${vDipoleVolts.toFixed(2)} V`}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">cos(θ) Factor:</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">
            {cosTheta.toFixed(3)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Equatorial Plane Test:</span>
          <span className={`text-xs sm:text-sm font-bold block mt-0.5 ${angleDeg === 90 ? 'text-emerald-400' : 'text-slate-400'}`}>
            {angleDeg === 90 ? 'V = 0 (Strictly Zero!)' : `Off-axis (${angleDeg}°)`}
          </span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Exam Insight on Dipole Equatorial Plane:</strong> When <InlineMath expr="\theta = 90^\circ" />, <InlineMath expr="\cos 90^\circ = 0" />, so the potential is <strong className="text-emerald-400">identically zero everywhere</strong> on the entire perpendicular bisector plane! However, the electric field on this plane is <strong className="text-amber-300">NOT zero</strong> (<InlineMath expr="E_{\text{eq}} = kp/r^3" />). This proves that <InlineMath expr="V = 0" /> does not imply <InlineMath expr="E = 0" />.
        </p>
      </div>
    </div>
  );
}

/* ── Interactive 2: Series & Parallel Capacitor Network Simulator ─────────── */

export function InteractiveCapacitorNetworkSimulator() {
  const [c1MicroF, setC1MicroF] = useState<number>(6); // μF
  const [c2MicroF, setC2MicroF] = useState<number>(12); // μF
  const [appliedVoltage, setAppliedVoltage] = useState<number>(24); // V
  const [networkType, setNetworkType] = useState<'series' | 'parallel'>('series');

  // Series: 1/C_eq = 1/C1 + 1/C2 => C_eq = (C1*C2)/(C1+C2)
  // Parallel: C_eq = C1 + C2
  const cEq = networkType === 'series'
    ? (c1MicroF * c2MicroF) / (c1MicroF + c2MicroF)
    : c1MicroF + c2MicroF;

  // Stored Energy: U = 0.5 * C_eq * V^2 (in μJ)
  const storedEnergyMicroJ = 0.5 * cEq * (appliedVoltage * appliedVoltage);

  // Individual parameters
  let q1 = 0;
  let q2 = 0;
  let v1 = 0;
  let v2 = 0;

  if (networkType === 'series') {
    const qTotal = cEq * appliedVoltage; // μC
    q1 = qTotal;
    q2 = qTotal;
    v1 = qTotal / c1MicroF;
    v2 = qTotal / c2MicroF;
  } else {
    v1 = appliedVoltage;
    v2 = appliedVoltage;
    q1 = c1MicroF * appliedVoltage;
    q2 = c2MicroF * appliedVoltage;
  }

  // Charge sharing dissipation (if C1 at V is connected to uncharged C2):
  // Delta U = 0.5 * (C1*C2)/(C1+C2) * V^2
  const chargeSharingLossMicroJ = 0.5 * ((c1MicroF * c2MicroF) / (c1MicroF + c2MicroF)) * (appliedVoltage * appliedVoltage);

  return (
    <div className="p-4 rounded-2xl bg-[#0E111A] border border-emerald-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
            Interactive Capacitor Networks &amp; Charge-Sharing Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
          {networkType === 'series' ? '1/C_s = 1/C₁ + 1/C₂' : 'C_p = C₁ + C₂'}
        </span>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {/* Network Mode */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <span className="font-mono text-slate-300 text-[11px] block">Network Combination:</span>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              onClick={() => setNetworkType('series')}
              className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                networkType === 'series'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              Series
            </button>
            <button
              onClick={() => setNetworkType('parallel')}
              className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                networkType === 'parallel'
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              Parallel
            </button>
          </div>
          <div className="text-[9.5px] font-mono text-slate-400 truncate pt-0.5">
            {networkType === 'series' ? 'Same charge Q, voltages divide' : 'Same voltage V, charges divide'}
          </div>
        </div>

        {/* Capacitor C1 */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Capacitance C₁:</span>
            <span className="font-mono text-cyan-400 font-bold">{c1MicroF} μF</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={c1MicroF}
            onChange={(e) => setC1MicroF(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>1 μF</span>
            <span>10 μF</span>
            <span>20 μF</span>
          </div>
        </div>

        {/* Capacitor C2 */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Capacitance C₂:</span>
            <span className="font-mono text-purple-400 font-bold">{c2MicroF} μF</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={c2MicroF}
            onChange={(e) => setC2MicroF(Number(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>1 μF</span>
            <span>10 μF</span>
            <span>20 μF</span>
          </div>
        </div>

        {/* Applied Voltage */}
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-slate-300 text-[11px]">Battery Voltage (V):</span>
            <span className="font-mono text-amber-400 font-bold">{appliedVoltage} V</span>
          </div>
          <input
            type="range"
            min={6}
            max={60}
            step={2}
            value={appliedVoltage}
            onChange={(e) => setAppliedVoltage(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9.5px] font-mono text-slate-400">
            <span>6 V</span>
            <span>30 V</span>
            <span>60 V</span>
          </div>
        </div>
      </div>

      {/* Output Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Equivalent C_eq:</span>
          <span className="text-sm sm:text-base font-bold text-emerald-300">
            {cEq.toFixed(2)} μF
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Voltages (V₁, V₂):</span>
          <span className="text-xs sm:text-sm font-bold text-cyan-300 block mt-0.5">
            {v1.toFixed(1)} V, {v2.toFixed(1)} V
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Total Stored Energy (U):</span>
          <span className="text-sm sm:text-base font-bold text-amber-300">
            {(storedEnergyMicroJ / 1000).toFixed(2)} mJ
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#121622] border border-white/5">
          <span className="text-[10px] text-slate-400 block">Sharing Dissipation Loss:</span>
          <span className="text-sm sm:text-base font-bold text-rose-400">
            {(chargeSharingLossMicroJ / 1000).toFixed(2)} mJ
          </span>
        </div>
      </div>

      <div className="p-2.5 rounded-xl bg-[#141824] border border-white/5 text-[11px] text-slate-300 flex items-start gap-2">
        <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Charge Sharing Loss Invariance:</strong> If capacitor <InlineMath expr="C_1" /> charged to voltage <InlineMath expr="V" /> is disconnected from the battery and connected in parallel with uncharged <InlineMath expr="C_2" />, total charge is conserved (<InlineMath expr="Q_{\text{total}} = C_1 V" />), but electrostatic energy is <strong className="text-rose-400">inevitably lost</strong> as heat: <InlineMath expr="\Delta U_{\text{loss}} = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2} V^2" />. If <InlineMath expr="C_1 = C_2" />, exactly <strong className="text-white">50% of the initial energy</strong> is lost!
        </p>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  EquipotentialSurfaceGradientVisual,
  DielectricSlabPolarizationVisual,
  CapacitorBatteryConnectedVsDisconnectedVisual,
  InteractivePotentialDipoleSimulator,
  InteractiveCapacitorNetworkSimulator
};
