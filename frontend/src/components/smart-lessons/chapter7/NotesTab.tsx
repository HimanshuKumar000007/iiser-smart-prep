import { useState } from 'react';
import { BookOpen, Zap, CheckCircle2, AlertTriangle, Sparkles, Scale, Globe, Compass, Disc, PenTool, FileText } from 'lucide-react';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH7_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 60-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter7_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter7_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16">
      {/* Primary Mode Navigation Bar: Handwritten Notes vs Text Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#090D22] border border-white/10 shadow-lg">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => handleModeChange('handwritten')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'handwritten'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Handwritten Notes (60 Pages)</span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/20 text-black font-extrabold">
              CLOUD
            </span>
          </button>

          <button
            onClick={() => handleModeChange('summary')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'summary'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md font-extrabold'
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
          initialData={PHYSICS_CH7_REVISION_NOTES}
          chapterId="physics-ch7"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Chapter 07 High-Yield Synthesis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Gravitation: Master Revision Notes
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Essential conceptual summaries, Kepler's laws, Newton's inverse-square dynamics, altitude and depth gravity models, gravitational potential energy, escape velocity, and satellite energy triad principles optimized for rapid IISER IAT revision.
        </p>
      </div>

      {/* Note Card 1: Kepler's Laws */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>1. Kepler's Three Laws of Planetary Motion</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">T² ∝ a³</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Johannes Kepler formulated three empirical laws governing orbital planetary mechanics in a central gravitational field:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block">1st Law: Law of Orbits</span>
            <p className="text-white/70 text-[11px]">
              Every planet revolves in an elliptical orbit with the Sun located at one of the two foci (not at the geometric center).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block">2nd Law: Law of Areas</span>
            <p className="text-white/70 text-[11px]">
              The radius vector sweeps out equal areas in equal times: <span className="font-mono text-cyan-300">dA/dt = L/(2m) = const</span>. Arises from zero gravitational torque (<span className="font-mono">τ = 0</span>).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block">3rd Law: Law of Periods</span>
            <p className="text-white/70 text-[11px]">
              Square of period is proportional to cube of semi-major axis: <span className="font-mono text-emerald-300">T² = (4π²/GM) a³</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 2: Universal Gravitation & Cavendish G */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Scale className="w-4 h-4 text-cyan-400" />
            <span>2. Universal Gravitation &amp; The Gravitational Constant (G)</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">F = G m₁m₂ / r²</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Newton's Law states that every particle attracts every other particle with a central force proportional to the product of their masses and inversely proportional to the square of their separation.
        </p>
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 text-xs text-white/80">
          <div>• <strong>Scalar magnitude:</strong> <span className="font-mono text-amber-300">F = G m₁ m₂ / r²</span>. Obey's Newton's Third Law: <span className="font-mono text-amber-300">F₁₂ = -F₂₁</span>.</div>
          <div>• <strong>Universal Constant G:</strong> <span className="font-mono text-cyan-300">G = 6.674 × 10⁻¹¹ N·m²/kg²</span>. Dimensions: <span className="font-mono text-cyan-300">[M⁻¹ L³ T⁻²]</span>. Independent of medium, temperature, and mass.</div>
          <div>• <strong>Shell Theorem:</strong> Spherically symmetric shells attract exterior bodies as if all mass were concentrated at the center. Inside a uniform hollow shell, net gravitational force is identically zero (<span className="font-mono">F_inside = 0</span>).</div>
        </div>
      </div>

      {/* Note Card 3: Acceleration Due to Gravity & Variations */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>3. Surface Gravity &amp; Variations with Altitude &amp; Depth</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">g = GM / R²</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/10 space-y-1">
            <span className="text-white/60 font-bold block">Surface Gravity</span>
            <p className="text-white/70 text-[11px]">
              <span className="font-mono text-amber-300">g₀ = GM/R² ≈ 9.81 m/s²</span>. Independent of falling object's mass m.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
            <span className="text-rose-400 font-bold block">Altitude h</span>
            <p className="text-white/70 text-[11px]">
              Exact: <span className="font-mono text-rose-300">g(h) = g₀ [R/(R+h)]²</span>.
              <br />
              Approximation (h &lt;&lt; R): <span className="font-mono text-rose-300">g(h) ≈ g₀(1 - 2h/R)</span>.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-indigo-500/20 space-y-1">
            <span className="text-indigo-400 font-bold block">Depth d (Uniform Sphere)</span>
            <p className="text-white/70 text-[11px]">
              <span className="font-mono text-indigo-300">g(d) = g₀ (1 - d/R)</span>.
              <br />
              At center (d = R): <span className="font-mono text-emerald-300">g = 0</span>.
            </p>
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-amber-500/[0.04] border border-amber-500/20 text-[11px] text-amber-200/90 font-mono">
          ⚠️ IISER Trap: At height h = d/2 (for small distances), the percentage decrease in g at altitude h equals the percentage decrease at depth d = 2h!
        </div>
      </div>

      {/* Note Card 4: Potential Energy & Escape Speed */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>4. Gravitational Potential Energy &amp; Escape Speed</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">v_esc = √(2GM/R)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/10 space-y-1.5">
            <span className="text-amber-400 font-bold block">Potential Energy U(r)</span>
            <p className="text-white/70 text-[11px]">
              Defined with <span className="font-mono text-amber-300">U(∞) = 0</span>:
              <br />
              <span className="font-mono text-amber-300 text-sm block my-1">U(r) = -GMm / r</span>
              Negative sign signifies an attractive bound system. Work required to elevate mass to height h:
              <span className="font-mono text-cyan-300 block mt-1">W = GMmh / [R(R+h)] = mgh / (1 + h/R)</span>
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/10 space-y-1.5">
            <span className="text-emerald-400 font-bold block">Escape Speed v_esc</span>
            <p className="text-white/70 text-[11px]">
              Minimum launch speed from surface to reach r = ∞ with v ≥ 0:
              <span className="font-mono text-emerald-300 text-sm block my-1">v_esc = √(2GM/R) = √(2g₀R)</span>
              Earth value: <span className="font-mono text-amber-300">v_esc ≈ 11.2 km/s</span>.
              Independent of launch angle θ and projectile mass m.
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 5: Satellites & Energy Triad */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-violet-400 flex items-center gap-2">
            <Disc className="w-4 h-4 text-violet-400" />
            <span>5. Satellite Orbital Kinematics &amp; The Mechanical Energy Triad</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">K = -E, U = 2E</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          For a satellite in a circular orbit of radius <span className="font-mono text-amber-300">r = R + h</span>:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 text-center space-y-1">
            <span className="text-emerald-400 font-bold block text-sm">Orbital Speed</span>
            <span className="text-white font-bold block">v_o = √(GM/r)</span>
            <span className="text-white/40 text-[10px]">~7.9 km/s near surface</span>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 text-center space-y-1">
            <span className="text-cyan-400 font-bold block text-sm">Orbital Period</span>
            <span className="text-white font-bold block">T = 2π√(r³/GM)</span>
            <span className="text-white/40 text-[10px]">~84 min near surface</span>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 text-center space-y-1">
            <span className="text-rose-400 font-bold block text-sm">Geostationary (GEO)</span>
            <span className="text-white font-bold block">T = 23h 56m</span>
            <span className="text-white/40 text-[10px]">r ≈ 42,164 km, h ≈ 35,786 km</span>
          </div>
        </div>

        {/* Master Energy Triad */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-violet-500/10 via-amber-500/5 to-cyan-500/10 border border-violet-500/30 space-y-2">
          <span className="text-xs font-bold text-violet-300 uppercase tracking-wider block font-heading">
            ★ The Universal Circular Orbit Energy Triad:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-center">
            <div className="p-2 rounded bg-black/40 border border-emerald-500/30">
              <span className="text-emerald-400 block font-bold">Kinetic Energy</span>
              <span className="text-white">K = +GMm / (2r)</span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-rose-500/30">
              <span className="text-rose-400 block font-bold">Potential Energy</span>
              <span className="text-white">U = -GMm / r</span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-amber-500/30">
              <span className="text-amber-400 block font-bold">Total Energy</span>
              <span className="text-white">E = -GMm / (2r)</span>
            </div>
          </div>
          <div className="text-center font-mono text-xs text-amber-300 font-bold pt-1">
            Triad Identities: K = -E &nbsp;|&nbsp; U = 2E &nbsp;|&nbsp; U = -2K &nbsp;|&nbsp; Binding Energy E_b = -E = +K
          </div>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
