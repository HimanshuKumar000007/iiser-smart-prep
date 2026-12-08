import { useState } from 'react';
import { BookOpen, Zap, CheckCircle2, AlertTriangle, Sparkles, Scale, RefreshCw, PenTool, FileText } from 'lucide-react';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH5_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 74-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter5_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter5_notes_mode', mode);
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
            <span>Handwritten Notes (74 Pages)</span>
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
          initialData={PHYSICS_CH5_REVISION_NOTES}
          chapterId="physics-ch5"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Chapter 05 High-Yield Synthesis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Work, Energy and Power: Master Revision Notes
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Essential conceptual summaries, mathematical definitions, energy conservation principles, spring dynamics, and collision laws optimized for rapid IISER IAT revision.
        </p>
      </div>

      {/* Note Card 1: Work Definition & Sign Conventions */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>1. Work: Scalar Product & Sign Rules</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">W = F · s</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Mechanical work represents the transfer of energy through a force acting over a displacement. For a constant force: <span className="font-mono text-amber-300">W = F s cos θ</span>. Work is a scalar quantity with SI unit Joule (<span className="font-mono">1 J = 1 N·m = 1 kg·m²/s²</span>) and dimensional formula <span className="font-mono text-cyan-300">[ML²T⁻²]</span>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block">Positive Work (W &gt; 0)</span>
            <p className="text-white/70 text-[11px]">
              0° ≤ θ &lt; 90° (force component aids displacement, speeding up the particle).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/10 space-y-1">
            <span className="text-white/60 font-bold block">Zero Work (W = 0)</span>
            <p className="text-white/70 text-[11px]">
              θ = 90° or s = 0 (e.g. normal force on stationary flat road, centripetal force).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
            <span className="text-rose-400 font-bold block">Negative Work (W &lt; 0)</span>
            <p className="text-white/70 text-[11px]">
              90° &lt; θ ≤ 180° (force opposes displacement, e.g. kinetic friction W = -f_k s).
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 2: Kinetic Energy & Work-Energy Theorem */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Scale className="w-4 h-4 text-cyan-400" />
            <span>2. Kinetic Energy & The Work–Energy Theorem</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">W_net = ΔK</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Kinetic energy <span className="font-mono text-cyan-300">K = ½mv² = p²/(2m)</span> is the energy of motion. Because v² ≥ 0, translational kinetic energy is strictly non-negative (<span className="font-mono">K ≥ 0</span>) in any inertial frame.
        </p>
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-2 text-xs">
          <div className="font-bold text-amber-300 font-mono">
            Work–Energy Theorem: W_net = K_f - K_i = ½m(v_f² - v_i²)
          </div>
          <p className="text-white/70 leading-relaxed text-[11.5px]">
            • <strong>Crucial Scope:</strong> W_net must be the work done by the vector sum of <em>ALL</em> forces (conservative + nonconservative + external).<br />
            • If W_net &gt; 0, speed increases; if W_net &lt; 0, speed decreases; if W_net = 0, initial and final speeds are equal.
          </p>
        </div>
      </div>

      {/* Note Card 3: Variable Force Integration & F–x Graphs */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>3. Work by Variable Forces & Graphical Integration</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">W = ∫ F_x dx</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          When force varies with position, the constant-force product fails. Work is calculated by dividing displacement into infinitesimal intervals:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 font-mono">
            <span className="text-purple-300 font-bold block">1D Definite Integral:</span>
            <div className="text-center py-1 text-white font-bold">W = ∫_xi^xf F_x(x) dx</div>
            <p className="text-white/50 text-[11px] font-heading">
              Equals the net signed area between the F(x) curve and the x-axis.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 font-mono">
            <span className="text-amber-300 font-bold block">F–x Area vs F–t Area:</span>
            <p className="text-white/70 text-[11px] font-heading">
              • Area under <strong>F vs x</strong> graph = <strong>Work W (Joules)</strong><br />
              • Area under <strong>F vs t</strong> graph = <strong>Impulse J (N·s)</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 4: Conservative Forces & Potential Energy */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>4. Conservative Forces & Potential Energy</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">F_x = -dU/dx</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          A force is <strong>conservative</strong> if the work it performs on a particle is independent of path and depends solely on initial and final positions (closed-loop work <span className="font-mono">∮ F · dr = 0</span>). Examples: gravity, electrostatic, ideal spring force.
        </p>
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 text-xs">
          <div className="font-mono text-emerald-300 font-bold">
            W_conservative = -ΔU = -(U_f - U_i) = U_i - U_f
          </div>
          <p className="text-white/70 text-[11.5px] leading-relaxed">
            In 1D, force is the negative derivative of potential energy: <span className="font-mono text-amber-300">F_x = -dU/dx</span>.<br />
            • Equilibrium occurs where <span className="font-mono">dU/dx = 0</span>.<br />
            • Stable equilibrium: <span className="font-mono">d²U/dx² &gt; 0</span> (local minimum).<br />
            • Unstable equilibrium: <span className="font-mono">d²U/dx² &lt; 0</span> (local maximum).
          </p>
        </div>
      </div>

      {/* Note Card 5: Mechanical Energy Conservation & Springs */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-rose-400 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-rose-400" />
            <span>5. Mechanical Energy Conservation & Spring Physics</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">K_i + U_i = K_f + U_f</span>
        </div>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          When only conservative forces do work, total mechanical energy is conserved: <span className="font-mono text-amber-300">E_mech = K + U = constant</span>. When nonconservative forces (like friction) are present: <span className="font-mono text-rose-300">W_nc = ΔE_mech</span>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 font-mono">
            <span className="text-cyan-300 font-bold block">Gravitational Free Fall:</span>
            <p className="text-white/70 text-[11px] font-heading">
              Dropping from height h: <span className="font-mono">mgh = ½mv² ⟹ v = √(2gh)</span>. Independent of ramp angle or curvature on frictionless inclines!
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1 font-mono">
            <span className="text-rose-300 font-bold block">Spring Elastic Potential:</span>
            <p className="text-white/70 text-[11px] font-heading">
              Hooke's force <span className="font-mono">F_s = -kx</span> stores <span className="font-mono">U_s = ½kx²</span>. Spring work is <span className="font-mono">W_s = ½k(x_i² - x_f²)</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 6: Power & Collisions */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-indigo-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-indigo-400" />
            <span>6. Power, Efficiency & 1D Collisions</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">P = F · v | e = (v2 - v1)/(u1 - u2)</span>
        </div>
        <div className="space-y-2 text-xs text-white/80">
          <p>
            • <strong>Instantaneous Power:</strong> <span className="font-mono text-amber-300">P = dW/dt = F · v = Fv cos θ</span> (in Watts, 1 kW = 1000 W).<br />
            • <strong>Efficiency:</strong> <span className="font-mono text-cyan-300">η = P_out / P_in = W_useful / W_total</span>.
          </p>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <span className="text-indigo-300 font-mono font-bold block">Collision Regimes (Restitution e):</span>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              • <strong>Perfectly Elastic (e = 1):</strong> Both momentum and kinetic energy are conserved.<br />
              • <strong>Inelastic (0 &lt; e &lt; 1):</strong> Momentum conserved; kinetic energy lost to heat and deformation.<br />
              • <strong>Completely Inelastic (e = 0):</strong> Bodies move with single common velocity <span className="font-mono">v = (m1 u1 + m2 u2)/(m1 + m2)</span> with maximum kinetic energy loss!
            </p>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
);
}
