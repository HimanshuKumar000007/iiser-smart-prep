'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Compass,
  Scale,
  Sparkles,
  Globe,
  ArrowUpRight,
  Layers,
  Zap,
  Shield,
  Activity,
  Sliders,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

/* ── KaTeX Math Rendering Components ──────────────────────────────────────── */

export function MathExpression({ expr, className = '' }: { expr: string; className?: string }) {
  let html = '';
  try {
    html = katex.renderToString(expr, {
      displayMode: true,
      throwOnError: false
    });
  } catch {
    html = `<span class="font-mono text-xs text-amber-300">${expr}</span>`;
  }

  return (
    <div
      className={`overflow-x-auto no-scrollbar py-1 text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({ expr, className = '' }: { expr: string; className?: string }) {
  let html = '';
  try {
    html = katex.renderToString(expr, {
      displayMode: false,
      throwOnError: false
    });
  } catch {
    html = `<span class="font-mono text-xs text-amber-300">${expr}</span>`;
  }

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── 1. Kepler's Laws Visual (Orbits, Equal Areas & Harmonic Periods) ─────── */

export function KeplersLawsVisual() {
  const [activeLaw, setActiveLaw] = useState<1 | 2 | 3>(2);

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider">
          Kepler's Laws of Planetary Motion
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setActiveLaw(1)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              activeLaw === 1 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            1. Orbits (Ellipse)
          </button>
          <button
            onClick={() => setActiveLaw(2)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              activeLaw === 2 ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            2. Areas (dA/dt)
          </button>
          <button
            onClick={() => setActiveLaw(3)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              activeLaw === 3 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            3. Periods (T² ∝ a³)
          </button>
        </div>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Major and Minor Axes (dashed) */}
          <line x1="30" y1="65" x2="290" y2="65" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="160" y1="20" x2="160" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

          {/* Elliptical Orbit: center (160, 65), rx=110, ry=45 */}
          <ellipse cx="160" cy="65" rx="110" ry="45" fill="none" stroke="#64748B" strokeWidth="1.5" />

          {/* Sun at Primary Focus (x = 160 - 55 = 105, y = 65) */}
          <circle cx="105" cy="65" r="8" fill="#F59E0B" />
          <circle cx="105" cy="65" r="12" fill="none" stroke="#F59E0B" strokeOpacity="0.4" strokeWidth="1.5" />
          <text x="105" y="85" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Sun (Focus)
          </text>

          {/* Perihelion (closest, left: x = 50, y = 65) */}
          <circle cx="50" cy="65" r="4.5" fill="#38BDF8" />
          <text x="45" y="55" fill="#38BDF8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Perihelion (v_max)
          </text>

          {/* Aphelion (furthest, right: x = 270, y = 65) */}
          <circle cx="270" cy="65" r="4.5" fill="#34D399" />
          <text x="270" y="55" fill="#34D399" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            Aphelion (v_min)
          </text>

          {/* Equal Area Swept Sectors (Law 2) */}
          {activeLaw === 2 && (
            <>
              {/* Perihelion Sector: wide angle, short radius */}
              <path
                d="M 105 65 L 50 65 A 110 45 0 0 1 58 40 Z"
                fill="rgba(56, 189, 248, 0.25)"
                stroke="#38BDF8"
                strokeWidth="1"
              />
              <text x="75" y="48" fill="#38BDF8" fontSize="8" fontFamily="monospace">Area ΔA</text>

              {/* Aphelion Sector: narrow angle, long radius */}
              <path
                d="M 105 65 L 270 65 A 110 45 0 0 0 262 50 Z"
                fill="rgba(52, 211, 153, 0.25)"
                stroke="#34D399"
                strokeWidth="1"
              />
              <text x="210" y="54" fill="#34D399" fontSize="8" fontFamily="monospace">Area ΔA</text>
            </>
          )}
        </svg>
      </div>

      <div className="text-xs pt-1 px-1 border-t border-white/[0.06] space-y-1">
        {activeLaw === 1 && (
          <p className="text-slate-300">
            <strong className="text-amber-400">1st Law (Orbits): </strong>
            All planets move in elliptical orbits with the Sun situated at one focus. The semi-major axis is <InlineMath expr="a = \frac{r_p + r_a}{2}" />.
          </p>
        )}
        {activeLaw === 2 && (
          <p className="text-slate-300">
            <strong className="text-sky-400">2nd Law (Areas): </strong>
            A line connecting planet to Sun sweeps equal areas in equal intervals of time: <InlineMath expr="\frac{dA}{dt} = \frac{L}{2m} = \text{const}" />. Speed is fastest at perihelion (<InlineMath expr="r_p v_p = r_a v_a" />).
          </p>
        )}
        {activeLaw === 3 && (
          <p className="text-slate-300">
            <strong className="text-emerald-400">3rd Law (Periods): </strong>
            The square of the orbital period is proportional to the cube of the semi-major axis: <InlineMath expr="T^2 = \frac{4\pi^2}{GM} a^3" />.
          </p>
        )}
      </div>
    </div>
  );
}

/* ── 2. Earth Radial Gravity Profile (Inside Linear, Outside Inverse-Square) ─ */

export function EarthGravityProfileVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
          Complete Gravity Profile: Interior Linear vs Exterior Inverse-Square
        </span>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Peak at Surface (r = R)
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Axes */}
          <line x1="30" y1="105" x2="300" y2="105" stroke="#475569" strokeWidth="1.5" />
          <line x1="45" y1="15" x2="45" y2="115" stroke="#475569" strokeWidth="1.5" />
          <text x="295" y="118" fill="#94A3B8" fontSize="10" fontFamily="monospace">r</text>
          <text x="32" y="18" fill="#94A3B8" fontSize="10" fontFamily="monospace">g(r)</text>

          {/* Surface boundary line r = R (x = 130) */}
          <line x1="130" y1="20" x2="130" y2="105" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="130" y="118" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">r = R (Surface)</text>

          {/* Peak Gravity Label g_0 = 9.8 m/s² */}
          <circle cx="130" cy="30" r="4.5" fill="#F59E0B" stroke="#fff" strokeWidth="1" />
          <text x="130" y="22" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">g₀ = 9.8 m/s²</text>

          {/* Interior Profile (r <= R): Straight line from (45, 105) to (130, 30) */}
          <line x1="45" y1="105" x2="130" y2="30" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="75" y="60" fill="#38BDF8" fontSize="9" fontWeight="bold" fontFamily="monospace">g ∝ r</text>

          {/* Exterior Profile (r >= R): 1/r² curve from (130, 30) to (290, 95) */}
          <path d="M 130 30 Q 180 80 290 98" fill="none" stroke="#A78BFA" strokeWidth="2.5" />
          <text x="220" y="65" fill="#A78BFA" fontSize="9" fontWeight="bold" fontFamily="monospace">g ∝ 1/r²</text>

          {/* Zero at Center (r = 0) */}
          <circle cx="45" cy="105" r="3.5" fill="#EF4444" />
          <text x="45" y="125" fill="#EF4444" fontSize="8" textAnchor="middle" fontFamily="monospace">r=0 (g=0)</text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
        <div className="p-2 rounded bg-[#0B0D14] border border-white/[0.04]">
          <span className="text-sky-300 font-mono block text-[10px]">Interior Depth (r &le; R):</span>
          <span className="text-slate-300"><InlineMath expr="g(d) = g_0(1 - d/R)" /> (Linear decrease)</span>
        </div>
        <div className="p-2 rounded bg-[#0B0D14] border border-white/[0.04]">
          <span className="text-violet-300 font-mono block text-[10px]">Exterior Altitude (r &ge; R):</span>
          <span className="text-slate-300"><InlineMath expr="g(h) = g_0 [R/(R+h)]^2" /> (Inverse-square)</span>
        </div>
      </div>
    </div>
  );
}

/* ── 3. Gravitational Potential Energy Well Visual (U = -GMm/r) ──────────── */

export function GravitationalPotentialWellVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-violet-400 font-semibold uppercase tracking-wider">
          Gravitational Potential Well: U(r) = -GMm/r &amp; Bound State
        </span>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          U(∞) = 0
        </span>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Axis: U = 0 line at y = 25 */}
          <line x1="30" y1="25" x2="300" y2="25" stroke="#475569" strokeWidth="1.5" />
          <text x="270" y="18" fill="#94A3B8" fontSize="9" fontFamily="monospace">U = 0 (r → ∞)</text>

          {/* Radial axis */}
          <line x1="45" y1="15" x2="45" y2="120" stroke="#475569" strokeWidth="1.5" />
          <text x="32" y="118" fill="#94A3B8" fontSize="9" fontFamily="monospace">-U</text>

          {/* Earth's Surface r = R line */}
          <line x1="100" y1="25" x2="100" y2="115" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="100" y="125" fill="#F59E0B" fontSize="9" textAnchor="middle" fontFamily="monospace">r = R</text>

          {/* Potential Curve U(r) = -1/r in negative region */}
          <path d="M 100 100 Q 150 45 290 30" fill="none" stroke="#A78BFA" strokeWidth="2.5" />

          {/* Surface Potential Point */}
          <circle cx="100" cy="100" r="4.5" fill="#FB7185" />
          <text x="135" y="103" fill="#FB7185" fontSize="9" fontWeight="bold" fontFamily="monospace">U_surface = -GMm/R</text>

          {/* Binding Energy Arrow (Lifting to escape) */}
          <line x1="100" y1="100" x2="100" y2="28" stroke="#34D399" strokeWidth="2" strokeDasharray="2 2" />
          <polygon points="100,25 97,32 103,32" fill="#34D399" />
          <text x="110" y="65" fill="#34D399" fontSize="8" fontWeight="bold" fontFamily="monospace">ΔU = +GMm/R (Escape)</text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Because gravity is strictly attractive, the potential energy is negative everywhere (<InlineMath expr="U < 0" />) relative to the zero datum at infinity (<InlineMath expr="r = \infty" />). Negative energy signifies a <strong>bound gravitational state</strong>. To elevate a mass to height <InlineMath expr="h" />, the work required is <InlineMath expr="\Delta U = \frac{mgh}{1 + h/R}" />, which reduces to <InlineMath expr="mgh" /> only when <InlineMath expr="h \ll R" />.
      </p>
    </div>
  );
}

/* ── 4. Escape Speed & Trajectory Regimes Visual ─────────────────────────── */

export function EscapeSpeedLaunchVisual() {
  const [speedTier, setSpeedTier] = useState<'sub' | 'orbit' | 'escape' | 'hyperbolic'>('escape');

  const tiers = {
    sub: { title: 'Sub-Orbital (v < v_o ≈ 7.9 km/s)', desc: 'Falls back to Earth along a ballistic ellipse intersecting surface.', color: '#FB7185' },
    orbit: { title: 'Circular LEO Orbit (v = v_o = √(gR) ≈ 7.9 km/s)', desc: 'Continuous free-fall into closed circular orbit around Earth.', color: '#38BDF8' },
    escape: { title: 'Escape Velocity (v = v_e = √(2gR) ≈ 11.2 km/s)', desc: 'Parabolic trajectory overcoming gravity with exactly zero residual speed at infinity.', color: '#F59E0B' },
    hyperbolic: { title: 'Hyperbolic Unbound Flight (v > v_e)', desc: 'Escapes Earth completely with positive residual speed v_∞ = √(v² - v_e²).', color: '#10B981' }
  };

  const curr = tiers[speedTier];

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-mono text-amber-400 font-semibold uppercase tracking-wider">
          Launch Speeds: v_esc = √(2GM/R) = √(2) v_orbital ≈ 11.2 km/s
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setSpeedTier('sub')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              speedTier === 'sub' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            v &lt; 7.9 km/s
          </button>
          <button
            onClick={() => setSpeedTier('orbit')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              speedTier === 'orbit' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            v = 7.9 km/s
          </button>
          <button
            onClick={() => setSpeedTier('escape')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              speedTier === 'escape' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            v = 11.2 km/s
          </button>
          <button
            onClick={() => setSpeedTier('hyperbolic')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              speedTier === 'hyperbolic' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            v &gt; 11.2 km/s
          </button>
        </div>
      </div>

      <div className="relative w-full h-36 bg-[#121622] rounded-lg border border-white/[0.06] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 320 130" className="w-full h-full max-w-[320px]">
          {/* Earth Circle at bottom left */}
          <circle cx="80" cy="95" r="45" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <text x="80" y="100" fill="#94A3B8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">Earth</text>

          {/* Launch point on Earth's top (x = 80, y = 50) */}
          <circle cx="80" cy="50" r="4" fill="#F59E0B" />

          {/* Trajectories based on speed tier */}
          {speedTier === 'sub' && (
            <path d="M 80 50 Q 120 30 115 75" fill="none" stroke="#FB7185" strokeWidth="2.5" />
          )}

          {speedTier === 'orbit' && (
            <ellipse cx="80" cy="95" rx="60" ry="60" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 4" />
          )}

          {speedTier === 'escape' && (
            <path d="M 80 50 Q 140 10 300 20" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          )}

          {speedTier === 'hyperbolic' && (
            <path d="M 80 50 Q 110 5 300 10" fill="none" stroke="#10B981" strokeWidth="2.5" />
          )}
        </svg>
      </div>

      <div className="space-y-1 text-xs">
        <div className="flex items-center justify-between font-mono font-semibold" style={{ color: curr.color }}>
          <span>{curr.title}</span>
          <span>v_e = √2 v_o</span>
        </div>
        <p className="text-slate-400 text-[11px] leading-relaxed">{curr.desc}</p>
      </div>
    </div>
  );
}

/* ── 5. Satellite Orbital Energy Triad Visual (K = -E, U = 2E, U = -2K) ───── */

export function SatelliteOrbitalEnergyTriadVisual() {
  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">
          Satellite Orbital Energy Triad (Virial Theorem)
        </span>
        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          K = -E, U = 2E
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Kinetic Energy (K &gt; 0)</span>
          <div className="text-xs font-mono font-bold text-sky-300">
            <InlineMath expr="K = +\frac{GMm}{2r}" />
          </div>
          <span className="text-[10px] text-slate-400 block">Strictly positive scalar</span>
        </div>

        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Potential Energy (U &lt; 0)</span>
          <div className="text-xs font-mono font-bold text-rose-300">
            <InlineMath expr="U = -\frac{GMm}{r}" />
          </div>
          <span className="text-[10px] text-slate-400 block">Twice the magnitude of E</span>
        </div>

        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] text-center space-y-1">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Total Energy (E &lt; 0)</span>
          <div className="text-xs font-mono font-bold text-emerald-300">
            <InlineMath expr="E = -\frac{GMm}{2r}" />
          </div>
          <span className="text-[10px] text-slate-400 block">Binding Energy = +GMm/(2r)</span>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-amber-500/10 border-l-2 border-amber-500 text-xs text-amber-200">
        <strong className="text-amber-300">IISER IAT Golden Rule: </strong>
        <InlineMath expr="U = -2K = 2E" /> and <InlineMath expr="K = -E = \frac{1}{2}|U|" />. If a satellite drops into a lower orbit (<InlineMath expr="r" /> decreases), its potential energy decreases (<InlineMath expr="U" /> becomes more negative), total energy decreases, but its orbital speed and kinetic energy INCREASE!
      </div>
    </div>
  );
}

/* ── 6. Interactive Gravity Simulator (Altitude vs Depth) ─────────────────── */

export function InteractiveGravityAltitudeDepthSimulator() {
  const [mode, setMode] = useState<'altitude' | 'depth'>('altitude');
  const [distanceKm, setDistanceKm] = useState<number>(1000); // km

  const R = 6400; // Earth radius in km
  const g0 = 9.8; // m/s²

  let gExact = 0;
  let gApprox = 0;
  let errorPct = 0;

  if (mode === 'altitude') {
    // Exact: g0 * (R / (R + h))^2
    gExact = g0 * Math.pow(R / (R + distanceKm), 2);
    // Linear approx: g0 * (1 - 2h/R)
    gApprox = Math.max(0, g0 * (1 - (2 * distanceKm) / R));
    errorPct = Math.abs((gApprox - gExact) / gExact) * 100;
  } else {
    // Depth: g0 * (1 - d/R)
    gExact = g0 * Math.max(0, 1 - distanceKm / R);
    gApprox = gExact; // Exact inside uniform sphere
    errorPct = 0;
  }

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-sky-500/30 space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Gravity Variation &amp; Approximation Error Lab
          </span>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => { setMode('altitude'); setDistanceKm(1000); }}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              mode === 'altitude' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Altitude h &gt; 0
          </button>
          <button
            onClick={() => { setMode('depth'); setDistanceKm(2000); }}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-colors ${
              mode === 'depth' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            Depth d &gt; 0
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="space-y-1 pt-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">
            {mode === 'altitude' ? 'Altitude above Earth (h):' : 'Depth below Earth surface (d):'}
          </span>
          <span className="text-sky-300 font-bold">{distanceKm} km ({(distanceKm / R).toFixed(2)} R)</span>
        </div>
        <input
          type="range"
          min="50"
          max={mode === 'altitude' ? 12800 : 6400}
          step="50"
          value={distanceKm}
          onChange={(e) => setDistanceKm(Number(e.target.value))}
          className="w-full accent-sky-500 h-1.5 bg-[#1E2536] rounded cursor-pointer"
        />
      </div>

      {/* Real-time Computed Values */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Exact Gravity g</span>
          <span className="text-sm font-mono font-bold text-sky-400">
            {gExact.toFixed(2)} m/s²
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Linear Approx g</span>
          <span className="text-sm font-mono font-bold text-amber-400">
            {gApprox.toFixed(2)} m/s²
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Approximation Error</span>
          <span className={`text-sm font-mono font-bold ${errorPct < 5 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {errorPct.toFixed(1)}% {errorPct < 5 ? '(Valid)' : '(Invalid!)'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 7. Interactive Satellite Orbital Calculator ──────────────────────────── */

export function InteractiveSatelliteOrbitalSimulator() {
  const [altKm, setAltKm] = useState<number>(400); // default ISS altitude 400 km

  const R = 6400; // km
  const GM = 3.986e5; // km³/s²
  const rKm = R + altKm;

  // v_o = sqrt(GM / r) in km/s
  const vOrbital = Math.sqrt(GM / rKm);

  // Period T = 2 * pi * sqrt(r^3 / GM) in seconds
  const tSec = 2 * Math.PI * Math.sqrt(Math.pow(rKm, 3) / GM);
  const tHours = tSec / 3600;
  const tMins = (tSec % 3600) / 60;

  let orbitTier = 'Low Earth Orbit (LEO)';
  let tierColor = '#38BDF8';
  if (altKm >= 35700 && altKm <= 35900) {
    orbitTier = 'Geostationary Orbit (GEO) — 24h Synchronous';
    tierColor = '#F59E0B';
  } else if (altKm > 2000 && altKm < 35700) {
    orbitTier = 'Medium Earth Orbit (MEO) — GPS Tier';
    tierColor = '#34D399';
  } else if (altKm >= 35900) {
    orbitTier = 'High Earth Orbit (HEO)';
    tierColor = '#A78BFA';
  }

  return (
    <div className="p-3 sm:p-4 rounded-xl bg-[#0B0D14] border border-emerald-500/30 space-y-3 font-heading">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Satellite Orbital Speed &amp; Period Calculator
          </span>
        </div>
        <button
          onClick={() => setAltKm(35786)}
          className="px-2 py-0.5 rounded text-[10px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
        >
          Preset: GEO (35,786 km)
        </button>
      </div>

      <div className="space-y-1 pt-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">Satellite Altitude (h):</span>
          <span className="text-emerald-300 font-bold">{altKm.toLocaleString()} km (r = {rKm.toLocaleString()} km)</span>
        </div>
        <input
          type="range"
          min="200"
          max="36000"
          step="200"
          value={altKm}
          onChange={(e) => setAltKm(Number(e.target.value))}
          className="w-full accent-emerald-500 h-1.5 bg-[#1E2536] rounded cursor-pointer"
        />
      </div>

      {/* Solution Results */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Orbital Speed v_o</span>
          <span className="text-sm font-mono font-bold text-emerald-400">{vOrbital.toFixed(2)} km/s</span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Period T</span>
          <span className="text-xs font-mono font-bold text-amber-400">
            {Math.floor(tHours)}h {Math.round(tMins)}m
          </span>
        </div>

        <div className="p-2 rounded-lg bg-[#121622] border border-white/[0.08] text-center">
          <span className="text-[10px] font-mono text-slate-400 block uppercase">Orbit Tier</span>
          <span className="text-[11px] font-mono font-bold truncate block" style={{ color: tierColor }}>
            {orbitTier}
          </span>
        </div>
      </div>
    </div>
  );
}
