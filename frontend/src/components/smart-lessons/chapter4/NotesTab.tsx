import { useState } from 'react';
import { BookOpen, FileText, PenTool } from 'lucide-react';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH4_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 43-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter4_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter4_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16 font-heading">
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
            <span>Handwritten Notes (52 Pages)</span>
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
          initialData={PHYSICS_CH4_REVISION_NOTES}
          chapterId="physics-ch4"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
          {/* Header Banner */}
          <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase">
              <BookOpen className="w-4 h-4" />
              <span>Chapter 04 High-Yield Revision Vault</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Laws of Motion: Core Conceptual Summary
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              Concise, academically verified revision notes summarizing the core laws, formulas, free-body diagram rules, and high-frequency IISER IAT mechanics concepts.
            </p>
          </div>

          {/* Note Section 1: Inertia & First Law */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                1. Inertia & Newton's First Law (Law of Inertia)
              </h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>
                • <strong>Nature of Inertia:</strong> Passive refusal of physical mass to change its state of rest or uniform motion. Measured quantitatively by <strong>inertial mass m (kg)</strong>. Inertia is <em>NOT a force</em>.
              </p>
              <p>
                • <strong>Galileo's Breakthrough:</strong> An object in motion on a smooth, frictionless plane does not require an ongoing force; it continues moving forever in a straight line with constant speed.
              </p>
              <p>
                • <strong>Newton's First Law:</strong> In an inertial frame, <span className="font-mono text-amber-300">ΣF = 0 ⟺ a = 0 ⟺ v = constant</span>. Zero net force means zero acceleration, not necessarily zero velocity!
              </p>
              <p>
                • <strong>Inertial Frames:</strong> Reference frames at rest or moving with constant velocity where Newton's laws hold without pseudo-forces.
              </p>
            </div>
          </div>

          {/* Note Section 2: Second Law, Momentum & Impulse */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                2. Newton's Second Law, Momentum & Impulse
              </h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>
                • <strong>Linear Momentum:</strong> <span className="font-mono text-cyan-300">p = m · v</span>. True vector pointing strictly along the instantaneous velocity vector. SI unit: kg·m/s (or N·s).
              </p>
              <p>
                • <strong>Universal Law:</strong> <span className="font-mono text-amber-300">F_net = dp/dt</span>. For constant mass: <span className="font-mono text-emerald-300">F_net = m · a</span>.
              </p>
              <p>
                • <strong>Cartesian Independence:</strong> <span className="font-mono">ΣF_x = m a_x</span> and <span className="font-mono">ΣF_y = m a_y</span> operate completely decoupled.
              </p>
              <p>
                • <strong>Impulse-Momentum Theorem:</strong> <span className="font-mono text-cyan-300">J = ∫ F dt = F_avg · Δt = Δp</span>. On an F-t curve, the signed area under the graph equals the impulse delivered.
              </p>
              <p>
                • <strong>Impact Mitigation:</strong> Extending contact duration Δt decreases peak destructive impact force proportionately.
              </p>
            </div>
          </div>

          {/* Note Section 3: Third Law & Momentum Conservation */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                3. Newton's Third Law & Conservation of Linear Momentum
              </h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>
                • <strong>Action-Reaction Pairs:</strong> <span className="font-mono text-purple-300">F_AB = -F_BA</span>. Forces always occur in pairs, are equal in magnitude, opposite in direction, along the same line of action, and act on <strong>DIFFERENT bodies</strong>.
              </p>
              <p>
                • <strong>Why They Never Cancel:</strong> Because action and reaction act on separate bodies, they NEVER cancel each other on a single body's free-body diagram!
              </p>
              <p>
                • <strong>Conservation Principle:</strong> If the net external force on a system is zero (<span className="font-mono text-amber-300">ΣF_ext = 0</span>), the total linear momentum is strictly conserved (<span className="font-mono text-emerald-300">P_initial = P_final</span>).
              </p>
              <p>
                • <strong>Recoil Dynamics:</strong> From rest: <span className="font-mono">v_recoil = -(m_bullet / M_rifle) · v_bullet</span>. Momentum is split equally in magnitude; lighter body carries the vast majority of kinetic energy!
              </p>
              <p>
                • <strong>Collisions:</strong> Momentum is always conserved; kinetic energy is conserved strictly if <span className="font-mono text-emerald-400">e = 1</span> (elastic).
              </p>
            </div>
          </div>

          {/* Note Section 4: Particle Equilibrium & Lami's Theorem */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                4. Particle Equilibrium & Lami's Theorem
              </h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>
                • <strong>Equilibrium Condition:</strong> <span className="font-mono text-amber-300">ΣF = 0 ⟺ a = 0</span> (Zero acceleration in an inertial frame).
              </p>
              <p>
                • <strong>2D Balance:</strong> Both <span className="font-mono">ΣF_x = 0</span> and <span className="font-mono">ΣF_y = 0</span> must be satisfied simultaneously.
              </p>
              <p>
                • <strong>Lami's Theorem:</strong> For exactly 3 coplanar non-parallel concurrent forces in equilibrium:
                <span className="font-mono text-cyan-300 block pt-1">F1 / sin α = F2 / sin β = F3 / sin γ</span>
              </p>
            </div>
          </div>

          {/* Note Section 5: Common Forces, Friction & Incline Dynamics */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                5. Common Forces, Friction & Incline Mechanics
              </h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>
                • <strong>Normal Reaction:</strong> Contact constraint perpendicular to surface; derived from force balance, not fixed to mg.
              </p>
              <p>
                • <strong>Static Friction:</strong> Self-adjusting force: <span className="font-mono text-amber-300">0 ≤ f_s ≤ f_(s,max) = μ_s N</span>. Only equals μ_s N at impending slip!
              </p>
              <p>
                • <strong>Kinetic Friction:</strong> Opposes relative sliding: <span className="font-mono text-cyan-300">f_k = μ_k N</span> (where μ_k ≤ μ_s).
              </p>
              <p>
                • <strong>Angle of Repose:</strong> <span className="font-mono text-emerald-400">tan θ_r = μ_s</span>. Maximum ramp angle where a resting block remains motionless without sliding.
              </p>
              <p>
                • <strong>Ideal Tension:</strong> Uniform throughout a continuous massless string passing over ideal frictionless pulleys.
              </p>
            </div>
          </div>

          {/* Note Section 6: Circular Dynamics & Banked Road Turning */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <h3 className="text-base sm:text-lg font-bold text-white">
                6. Circular Motion Dynamics & Highway Banking
              </h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-white/80 leading-relaxed">
              <p>
                • <strong>Radial Requirement:</strong> <span className="font-mono text-amber-300">ΣF_radial = m · v² / r</span> (Net inward physical force; never draw an extra centripetal arrow!).
              </p>
              <p>
                • <strong>Level Road Turning:</strong> Static friction provides the centripetal acceleration: <span className="font-mono text-cyan-300">v_max = √(μ_s · r · g)</span> (Mass cancels out!).
              </p>
              <p>
                • <strong>Frictionless Banked Road:</strong> Horizontal normal component N sin θ provides 100% of centripetal force:
                <span className="font-mono text-emerald-400 block pt-1">tan θ = v² / (r · g) ⟹ v_opt = √(r · g · tan θ)</span>
              </p>
              <p>
                • <strong>Vertical Circle:</strong> <span className="font-mono">T_bottom = m(v²/r) + mg</span>, <span className="font-mono">T_top = m(v²/r) - mg</span>, and minimum critical speed at apex is <span className="font-mono text-amber-300">v_min = √(gr)</span>.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
