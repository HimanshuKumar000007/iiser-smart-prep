import { useState } from 'react';
import { BookOpen, Activity, Gauge, Wind, Droplets, Layers, ShieldAlert, Sparkles, PenTool, FileText } from 'lucide-react';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH9_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 49-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter9_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter9_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16 font-heading">
      {/* Primary Mode Navigation Bar: Handwritten Notes vs Text Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#090D22] border border-white/10 shadow-lg font-heading">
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
            <span>Handwritten Notes (49 Pages)</span>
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
        <div className="w-full">
          <RevisionNotesReader
            initialData={PHYSICS_CH9_REVISION_NOTES}
            chapterId="physics-ch9"
          />
        </div>
      )}

      {/* ── Mode 2: High-Yield Text Summary ───────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in duration-200">
          {/* Header Banner */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Chapter 09 High-Yield Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Mechanical Properties of Fluids: Master Revision Notes
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              High-yield exam takeaways, hydrostatic laws, Pascal's principle, continuity equation, Bernoulli applications, Torricelli efflux, Venturi discharge, Newton's viscosity law, Stokes drag, terminal settling velocity, Reynolds transition criteria, Laplace excess pressures, and Jurin's capillary elevation laws.
            </p>
          </div>

          {/* Note Card 1: Pressure & Hydrostatics */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                <span>1. Pressure &amp; Fluid Statics</span>
              </h3>
              <span className="text-[11px] font-mono text-white/40">P = P₀ + ρgh, F₁/A₁ = F₂/A₂</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Scalar Pressure &amp; Isotropy</span>
                <p className="text-white/70 text-[11.5px]">
                  Pressure is a scalar quantity (<code className="text-cyan-300">P = dF_⊥ / dA</code>). At any interior point in a stationary fluid, pressure acts with equal magnitude in all spatial directions.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-sky-500/20 space-y-1">
                <span className="text-sky-400 font-bold block font-heading">Hydrostatic Variation</span>
                <p className="text-white/70 text-[11.5px]">
                  Gauge pressure increases linearly with vertical depth: <code className="text-sky-300">{"P_{\\text{gauge}} = \\rho g h"}</code>. Absolute pressure is <code className="text-sky-300">{"P = P_0 + \\rho g h"}</code>. Horizontally connected points at the same depth have identical pressure.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-blue-500/20 space-y-1">
                <span className="text-blue-400 font-bold block font-heading">Pascal's Principle</span>
                <p className="text-white/70 text-[11.5px]">
                  Pressure applied to an enclosed, incompressible fluid is transmitted undiminished to every point. In a hydraulic press, <code className="text-blue-300">F_2 = F_1 (A_2 / A_1)</code>, while work is conserved (<code className="text-blue-300">F_1 d_1 = F_2 d_2</code>).
                </p>
              </div>
            </div>
          </div>

          {/* Note Card 2: Streamline Flow & Continuity */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Wind className="w-4 h-4 text-cyan-400" />
                <span>2. Streamline Flow &amp; Continuity</span>
              </h3>
              <span className="text-[11px] font-mono text-white/40">A₁v₁ = A₂v₂ = Q (const)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Streamlines &amp; Trajectories</span>
                <p className="text-white/70 text-[11.5px]">
                  A streamline is a curve whose tangent at any point gives the fluid velocity vector. In steady flow, streamlines, pathlines, and streaklines coincide. Two streamlines can never cross.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-sky-500/20 space-y-1">
                <span className="text-sky-400 font-bold block font-heading">Equation of Continuity</span>
                <p className="text-white/70 text-[11.5px]">
                  Direct mathematical consequence of mass conservation. For incompressible fluid: <code className="text-cyan-300">A_1 v_1 = A_2 v_2</code>. Speed varies inversely as cross-sectional area (<code className="text-cyan-300">{"v \\propto 1/A \\propto 1/d^2"}</code>).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-blue-500/20 space-y-1">
                <span className="text-blue-400 font-bold block font-heading">Flow Rate Conversions</span>
                <p className="text-white/70 text-[11.5px]">
                  <code className="text-blue-300">{"1\\text{ m}^3/\\text{s} = 1000\\text{ L/s} = 10^6\\text{ cm}^3/\\text{s}"}</code>.
                  Mass discharge rate is <code className="text-blue-300">{"\\dot{m} = \\rho Q = \\rho A v"}</code> [kg/s].
                </p>
              </div>
            </div>
          </div>

          {/* Note Card 3: Bernoulli's Principle & Applications */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>3. Bernoulli's Principle &amp; Applications</span>
              </h3>
              <span className="text-[11px] font-mono text-white/40">P + ½ρv² + ρgy = const</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Work-Energy Balance (Streamlines)</span>
                <p className="text-white/70 text-[11.5px]">
                  Holds along a streamline for steady, incompressible, inviscid flow. At constant elevation, higher velocity corresponds to lower static pressure. Not a universal rule—pumps and work inputs can create simultaneously faster and higher-pressure streams.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-sky-500/20 space-y-1">
                <span className="text-sky-400 font-bold block font-heading">Torricelli's Efflux Law</span>
                <p className="text-white/70 text-[11.5px]">
                  Orifice at depth h: <code className="text-sky-300">{"v = \\sqrt{2gh}"}</code>. Range on ground: <code className="text-sky-300">{"R = 2\\sqrt{h(H-h)}"}</code>. Maximum range occurs at mid-depth (<code className="text-sky-300">h = H/2</code>) with <code className="text-sky-300">R_max = H</code>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-blue-500/20 space-y-1">
                <span className="text-blue-400 font-bold block font-heading">Venturimeter &amp; Dynamic Lift</span>
                <p className="text-white/70 text-[11.5px]">
                  Discharge equation: <code className="text-blue-300">{"Q = A_1 A_2 \\sqrt{\\frac{2(P_1-P_2)}{\\rho(A_1^2 - A_2^2)}}"}</code>. Aerofoil upward lift generated by higher top camber speed creating a top static suction depression.
                </p>
              </div>
            </div>
          </div>

          {/* Note Card 4: Viscosity, Stokes' Drag & Poiseuille */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>4. Viscosity &amp; Terminal Motion</span>
              </h3>
              <span className="text-[11px] font-mono text-white/40">F = -ηA(dv/dz), F_d = 6πηrv, Re = ρvD/η</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Newton's Viscosity Law</span>
                <p className="text-white/70 text-[11.5px]">
                  Internal fluid shear friction: <code className="text-cyan-300">{"F = \\eta A |dv/dz|"}</code>. SI unit: <code className="text-cyan-300">{"\\text{Pa}\\cdot\\text{s} = \\text{N}\\cdot\\text{s/m}^2 = 10\\text{ Poise}"}</code>. Liquid viscosity decreases with temperature (<code className="text-cyan-300">{"\\eta \\propto e^{E/kT}"}</code>); gas viscosity increases (<code className="text-cyan-300">{"\\eta \\propto \\sqrt{T}"}</code>).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-sky-500/20 space-y-1">
                <span className="text-sky-400 font-bold block font-heading">Stokes' Drag &amp; Terminal Speed</span>
                <p className="text-white/70 text-[11.5px]">
                  Viscous drag on sphere: <code className="text-sky-300">F = 6\pi\eta r v</code>. Steady terminal settling occurs when gravity equals buoyancy plus drag:
                  <code className="text-sky-300 block mt-1">{"v_t = \\frac{2 r^2 (\\rho - \\sigma) g}{9 \\eta}"}</code>
                  Speed scales quadratically with sphere radius (<code className="text-sky-300">{"v_t \\propto r^2"}</code>).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-blue-500/20 space-y-1">
                <span className="text-blue-400 font-bold block font-heading">Reynolds Transition</span>
                <p className="text-white/70 text-[11.5px]">
                  Ratio of inertial to viscous forces: <code className="text-blue-300">{"Re = \\frac{\\rho v d}{\\eta}"}</code>.
                  Pipes: <code className="text-blue-300">{"Re &lt; 2000"}</code> (laminar), <code className="text-blue-300">{"2000 - 3000"}</code> (unstable transition), <code className="text-blue-300">{"Re &gt; 3000"}</code> (fully turbulent).
                </p>
              </div>
            </div>
          </div>

          {/* Note Card 5: Surface Tension & Capillarity */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-cyan-400" />
                <span>5. Surface Tension &amp; Capillarity</span>
              </h3>
              <span className="text-[11px] font-mono text-white/40">ΔP = 2γ/r or 4γ/r, h = 2γ cosθ / (ρgr)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Surface Tension &amp; Energy</span>
                <p className="text-white/70 text-[11.5px]">
                  <code className="text-cyan-300">{"\\gamma = F/L = \\Delta U / \\Delta A"}</code> (<code className="text-cyan-300">{"\\text{N/m} = \\text{J/m}^2"}</code>).
                  For thin soap film (two surfaces): <code className="text-cyan-300">{"F = 2\\gamma L"}</code> and <code className="text-cyan-300">{"W = 2\\gamma \\Delta A"}</code>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-sky-500/20 space-y-1">
                <span className="text-sky-400 font-bold block font-heading">Laplace Excess Pressure</span>
                <p className="text-white/70 text-[11.5px]">
                  Liquid drop / cavity: <code className="text-sky-300">{"\\Delta P = 2\\gamma / r"}</code>.
                  Soap bubble in air: <code className="text-sky-300">{"\\Delta P = 4\\gamma / r"}</code>.
                  Smaller bubbles have higher internal pressure! Connected bubbles: smaller empties into larger.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-blue-500/20 space-y-1">
                <span className="text-blue-400 font-bold block font-heading">Jurin's Capillary Law</span>
                <p className="text-white/70 text-[11.5px]">
                  <code className="text-blue-300">{"h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}"}</code>.
                  Wetting (<code className="text-blue-300">{"\\theta &lt; 90^\\circ"}</code>) rises; non-wetting (<code className="text-blue-300">{"\\theta &gt; 90^\\circ"}</code>) depresses.
                  Truncated tube does not overflow (<code className="text-blue-300">{"h R = \\text{const}"}</code>).
                  Exactly 50% of surface tension work is stored as potential energy!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
