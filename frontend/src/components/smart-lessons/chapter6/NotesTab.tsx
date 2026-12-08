import { useState } from 'react';
import { BookOpen, Zap, AlertTriangle, Sparkles, Scale, RefreshCw, Compass, Anchor, Layers, Activity, PenTool, FileText } from 'lucide-react';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH6_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 91-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter6_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter6_notes_mode', mode);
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
            <span>Handwritten Notes (91 Pages)</span>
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
          initialData={PHYSICS_CH6_REVISION_NOTES}
          chapterId="physics-ch6"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Chapter 06 High-Yield Synthesis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          System of Particles and Rotational Motion: Master Revision Notes
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Essential formulas, principles of mechanics, vector cross products, axis theorems, rotational dynamics, and angular momentum conservation for rapid IISER IAT revision.
        </p>
      </div>

      {/* Note Card 1: Centre of Mass */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>1. Centre of Mass (COM): Definition &amp; Symmetry</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">r_cm = (Σ m_i r_i) / M</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          The centre of mass is a unique point where the entire mass of a system may be considered concentrated for translational dynamics. For two particles on a line: <span className="font-mono text-amber-300">x_cm = (m₁ x₁ + m₂ x₂) / (m₁ + m₂)</span>. The COM lies closer to the heavier mass.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-cyan-300 font-bold block">Cartesian Decomposition</span>
            <p className="text-white/70 text-[11px]">
              x_cm = (Σ m_i x_i)/M, y_cm = (Σ m_i y_i)/M, z_cm = (Σ m_i z_i)/M.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-purple-300 font-bold block">Continuous Distributions</span>
            <p className="text-white/70 text-[11px]">
              r_cm = (1/M) ∫ r dm. For uniform rod of length L, x_cm = L/2.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-300 font-bold block">Symmetry &amp; Position</span>
            <p className="text-white/70 text-[11px]">
              COM can lie completely outside material (e.g. center of a hollow ring or tyre).
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 2: Centre of Mass Motion & Force Law */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>2. Motion of Centre of Mass: F_ext = M a_cm</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">P = M v_cm</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Differentiating position yields velocity <span className="font-mono text-cyan-300">v_cm = (1/M) Σ m_i v_i</span> and acceleration <span className="font-mono text-cyan-300">a_cm = (1/M) Σ m_i a_i</span>. By Newton's third law, internal interaction forces cancel pairwise: <span className="font-mono text-amber-300">Σ F_internal = 0</span>.
        </p>
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-2 text-xs">
          <div className="font-bold text-amber-300 font-mono">
            Newton's Second Law for a System: F_ext = M a_cm = dP/dt
          </div>
          <p className="text-white/70 leading-relaxed text-[11.5px]">
            • <strong>Internal Explosions:</strong> If a projectile splits mid-air under internal forces, its centre of mass continues along the exact original parabolic trajectory as long as gravity is the only external force.<br />
            • <strong>Zero External Force:</strong> When F_ext = 0, a_cm = 0 ⟹ v_cm = constant (Conservation of Linear Momentum).
          </p>
        </div>
      </div>

      {/* Note Card 3: Vector Cross Product */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>3. Vector Cross Product: Properties &amp; Determinants</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">A × B = (AB sin θ) n</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 font-mono">
            <span className="text-purple-300 font-bold block">Key Identities:</span>
            <p className="text-white/70 text-[11px] font-heading">
              • Anti-commutative: A × B = -(B × A)<br />
              • Parallel vectors (θ = 0, 180°): A × B = 0<br />
              • Unit vectors: î × ĵ = k, ĵ × k = î, k × î = ĵ
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 font-mono">
            <span className="text-amber-300 font-bold block">Cartesian Determinant:</span>
            <p className="text-white/70 text-[11px] font-heading">
              A × B = (A_y B_z - A_z B_y)î - (A_x B_z - A_z B_x)ĵ + (A_x B_y - A_y B_x)k.<br />
              Geometric area of parallelogram = |A × B|.
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 4: Angular Velocity & Linear Velocity */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-emerald-400" />
            <span>4. Kinematic Relations: v = ω × r</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">a = a_t + a_r</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          For a rigid body rotating about a fixed axis, all particles share the exact same angular velocity <span className="font-mono text-emerald-300">ω = dθ/dt</span>. However, linear speed varies with distance from the axis: <span className="font-mono text-cyan-300">v = ω r_perp</span>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-cyan-300 font-bold block">Tangential Acceleration (a_t)</span>
            <p className="text-white/70 text-[11px]">
              a_t = α r_perp = (dω/dt) r_perp. Dictates rate of change of linear speed.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-rose-300 font-bold block">Centripetal Acceleration (a_r)</span>
            <p className="text-white/70 text-[11px]">
              a_r = ω² r_perp = v²/r_perp. Points radially inward toward rotation axis.
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 5: Torque & Static Equilibrium */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Scale className="w-4 h-4 text-amber-400" />
            <span>5. Torque &amp; Rigid-Body Equilibrium</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">τ = r × F</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Torque (moment of force) measures turning ability: <span className="font-mono text-amber-300">τ = r F sin θ = F · r_perp</span>. Complete static equilibrium of a rigid body requires two conditions simultaneously:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-emerald-300 font-bold block">Translational Equilibrium</span>
            <p className="text-white/70 text-[11px]">
              Σ F_ext = 0 (no linear acceleration).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-cyan-300 font-bold block">Rotational Equilibrium</span>
            <p className="text-white/70 text-[11px]">
              Σ τ_ext = 0 (no angular acceleration about ANY point).
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs text-white/70">
          <strong>Couples:</strong> Two equal, opposite parallel forces separated by arm d produce pure torque τ = F · d without net force. The torque of a couple is identical about every origin!
        </div>
      </div>

      {/* Note Card 6: Moment of Inertia & Axis Theorems */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>6. Moment of Inertia &amp; Fundamental Theorems</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">I = Σ m_i r_i² = M k²</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-heading">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1.5">
            <span className="text-amber-300 font-bold font-mono block">Parallel-Axis Theorem</span>
            <div className="text-center font-mono py-1 text-white font-bold">I = I_cm + M d²</div>
            <p className="text-white/70 text-[11px]">
              Applies to 2D and 3D bodies. One axis MUST pass strictly through the centre of mass.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1.5">
            <span className="text-cyan-300 font-bold font-mono block">Perpendicular-Axis Theorem</span>
            <div className="text-center font-mono py-1 text-white font-bold">I_z = I_x + I_y</div>
            <p className="text-white/70 text-[11px]">
              Strictly restricted to flat 2D planar laminas in xy-plane. Never apply to 3D solid objects.
            </p>
          </div>
        </div>

        {/* Standard Inertia Reference Table */}
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs">
          <span className="text-white/60 font-mono font-bold block uppercase text-[10px]">Standard Idealized Geometries:</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-[11px]">
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-amber-300 block font-bold">Ring (Central Axis)</span>
              <span className="text-white/80">MR²</span>
            </div>
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-cyan-300 block font-bold">Disc (Central Axis)</span>
              <span className="text-white/80">½ MR²</span>
            </div>
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-purple-300 block font-bold">Solid Sphere (Dia)</span>
              <span className="text-white/80">⅖ MR²</span>
            </div>
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-emerald-300 block font-bold">Rod (Center ⟂)</span>
              <span className="text-white/80">¹/₁₂ ML²</span>
            </div>
          </div>
        </div>
      </div>

      {/* Note Card 7: Rotational Dynamics & Angular Momentum */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-rose-400 flex items-center gap-2">
            <Zap className="w-4 h-4 text-rose-400" />
            <span>7. Rotational Dynamics &amp; Angular Momentum Conservation</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">τ_axis = I α, L = I ω</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          For fixed-axis rotation with constant I: <span className="font-mono text-rose-300">τ_net = I α</span>. Rotational kinetic energy is <span className="font-mono text-cyan-300">K_rot = ½ I ω² = L² / (2I)</span>.
        </p>
        <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-2 text-xs">
          <span className="text-amber-300 font-bold font-mono block">Law of Conservation of Angular Momentum</span>
          <p className="text-white/70 text-[11.5px] leading-relaxed">
            If net external torque about a fixed axis is zero (τ_ext = 0), then <span className="font-mono text-emerald-300">L_axis = I ω = Constant ⟹ I₁ ω₁ = I₂ ω₂</span>.<br />
            <strong>Energy Trap:</strong> While angular momentum is conserved during internal mass redistribution (e.g. skater pulling in arms, reducing I), <em>kinetic energy is NOT constant</em> (K_rot ∝ 1/I increases due to muscle work!).
          </p>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
