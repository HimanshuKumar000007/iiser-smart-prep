import { useState } from 'react';
import { BookOpen, Activity, Sliders, TrendingUp, Layers, Box, Anchor, PenTool, FileText } from 'lucide-react';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH8_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 30-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter8_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter8_notes_mode', mode);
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
            <span>Handwritten Notes (30 Pages)</span>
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
          initialData={PHYSICS_CH8_REVISION_NOTES}
          chapterId="physics-ch8"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200 font-heading">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Chapter 08 High-Yield Synthesis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mechanical Properties of Solids: Master Revision Notes
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          High-yield examination takeaways, stress and strain classifications, Hooke's law limits, complete stress-strain curve landmarks, Young's, bulk, and shear moduli, Poisson's ratio, stored elastic strain energy, and structural engineering design rules.
        </p>
      </div>

      {/* Note Card 1: Stress & Strain */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>1. Stress &amp; Strain Foundations</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">σ = F/A, ε = ΔL/L</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Tensile / Compressive</span>
            <p className="text-white/70 text-[11.5px]">
              Normal stress <span className="font-mono text-amber-300">σ = F_⊥ / A</span>. Produces longitudinal strain <span className="font-mono text-amber-300">ε = ΔL / L₀</span>. Tensile elongates; compressive shortens.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block font-heading">Shear / Tangential</span>
            <p className="text-white/70 text-[11.5px]">
              Tangential stress <span className="font-mono text-cyan-300">τ = F_∥ / A</span>. Produces angular shear strain <span className="font-mono text-cyan-300">γ = tan φ ≈ x / h</span> (in radians). Changes shape at constant volume.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block font-heading">Volumetric (Hydrostatic)</span>
            <p className="text-white/70 text-[11.5px]">
              Uniform pressure stress <span className="font-mono text-emerald-300">ΔP</span>. Produces volumetric strain <span className="font-mono text-emerald-300">ε_v = ΔV / V₀</span> (negative under uniform compression).
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 2: Hooke's Law & Wire Stiffness */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>2. Hooke's Law &amp; Axial Wire Stiffness</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">k = YA / L</span>
        </div>
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5 text-xs text-white/80 font-sans">
          <div>• <strong>Hooke's Law Statement:</strong> Within the proportional limit, stress is directly proportional to strain: <span className="font-mono text-cyan-300">σ = Y ε</span>.</div>
          <div>• <strong>Spring Equivalent:</strong> Force required to stretch a wire is <span className="font-mono text-amber-300">F = k ΔL</span>, where axial stiffness is <span className="font-mono text-emerald-300">k = YA / L</span>. Longer wires are softer; thicker wires are stiffer.</div>
          <div>• <strong>Proportional vs Elastic Limit:</strong> At the proportional limit, Hooke's law ends. Up to the elastic limit, deformation is still 100% reversible (zero permanent set).</div>
        </div>
      </div>

      {/* Note Card 3: Stress-Strain Curve Landmarks */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>3. Stress–Strain Curve Milestones</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">Ductile vs Brittle vs Elastomer</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-emerald-300 block font-heading">Characteristic Landmarks:</strong>
            <ul className="space-y-1 text-white/70 text-[11.5px]">
              <li>• <strong>Point P (Proportional Limit):</strong> Linear slope <span className="font-mono text-cyan-300">dσ/dε = Y</span>.</li>
              <li>• <strong>Point E / Y (Elastic Limit / Yield Point):</strong> Upper limit of reversible elastic recovery. Beyond this, permanent plastic strain remains upon unloading.</li>
              <li>• <strong>Point U (Ultimate Tensile Strength):</strong> Maximum nominal engineering stress the material can sustain before localized necking begins.</li>
              <li>• <strong>Point F (Fracture / Rupture):</strong> Physical separation of the test specimen.</li>
            </ul>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-cyan-300 block font-heading">Material Classifications:</strong>
            <ul className="space-y-1 text-white/70 text-[11.5px]">
              <li>• <strong>Ductile Metals (Mild Steel, Copper):</strong> Large plastic deformation region between yield and fracture (can be drawn into thin wires).</li>
              <li>• <strong>Brittle Materials (Glass, Cast Iron):</strong> Fracture occurs immediately after the elastic limit with negligible plastic elongation.</li>
              <li>• <strong>Elastomers (Rubber, Vulcanized Latex):</strong> Huge reversible elastic strains (~500%), nonlinear S-shaped curve, no defined Hooke's law region.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Note Card 4: Young's Modulus & Elastic Strain Energy */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-violet-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            <span>4. Young's Modulus &amp; Elastic Strain Energy</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">U = ½ F ΔL, u = ½ σ ε</span>
        </div>
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5 text-xs text-white/80 font-sans">
          <div>• <strong>Elongation of Circular Wire:</strong> <span className="font-mono text-cyan-300">ΔL = FL / (AY) = 4FL / (π d² Y)</span>. Proportional to length L and inverse square of diameter d².</div>
          <div>• <strong>Total Strain Energy:</strong> <span className="font-mono text-emerald-300">U = ½ F ΔL = F² L / (2 A Y) = ½ (YA/L)(ΔL)²</span>. Factor of ½ arises because force increases linearly from 0 to F.</div>
          <div>• <strong>Strain Energy Density (per unit volume):</strong> <span className="font-mono text-amber-300">u = U / V = ½ σ ε = σ² / (2Y) = ½ Y ε²</span>. Equal to area under the stress-strain curve. Units: <span className="font-mono">J/m³ = Pa</span>.</div>
        </div>
      </div>

      {/* Note Card 5: Bulk, Shear & Poisson's Ratio */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-rose-400 flex items-center gap-2">
            <Box className="w-4 h-4 text-rose-400" />
            <span>5. Bulk Modulus, Shear Modulus &amp; Poisson's Ratio</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">Y, K, G, ν Relations</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-rose-300 block font-heading">Moduli Definitions:</strong>
            <p className="text-white/70 text-[11.5px]">
              • <strong>Bulk Modulus:</strong> <span className="font-mono text-rose-300">K = -V (dP/dV)</span>. Reciprocal is compressibility <span className="font-mono text-rose-300">β = 1/K</span>.
              <br />
              • <strong>Shear Modulus:</strong> <span className="font-mono text-rose-300">G = τ / γ = F_∥ h / (A x)</span>. Modulus of rigidity.
              <br />
              • <strong>Poisson's Ratio:</strong> <span className="font-mono text-rose-300">ν = -ε_lat / ε_long</span>. Theoretical limits: <span className="font-mono">-1 ≤ ν ≤ 0.5</span>.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-cyan-300 block font-heading">Isotropic Interrelationships:</strong>
            <p className="text-white/70 text-[11.5px]">
              For homogeneous, isotropic elastic media:
              <br />
              <span className="font-mono text-cyan-300 font-bold">• Y = 2G (1 + ν)</span>
              <br />
              <span className="font-mono text-cyan-300 font-bold">• Y = 3K (1 - 2ν)</span>
              <br />
              <span className="font-mono text-cyan-300 font-bold">• Y = 9KG / (3K + G)</span>
              <br />
              <span className="font-mono text-cyan-300 font-bold">• ν = (3K - 2G) / (6K + 2G)</span>
            </p>
          </div>
        </div>
      </div>

      {/* Note Card 6: Engineering Applications */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Anchor className="w-4 h-4 text-amber-400" />
            <span>6. Real-World Engineering Applications</span>
          </h3>
          <span className="text-[11px] font-mono text-white/40">Cables, Girders &amp; Mountains</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-amber-300 block font-heading">Crane Cable Design</strong>
            <p className="text-white/70 text-[11px]">
              Minimum cross-section <span className="font-mono text-amber-300">A_min = F / σ_allowable</span>. Working stress incorporates mandatory Factor of Safety (~3 to 5). Multi-strand braid gives flexibility.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-cyan-300 block font-heading">Beam Bending &amp; I-Beams</strong>
            <p className="text-white/70 text-[11px]">
              Sag <span className="font-mono text-cyan-300">δ = W L³ / (4 Y b d³)</span>. Inverse to depth cubed (<span className="font-mono">d³</span>). I-girders concentrate steel in top/bottom flanges where tension and compression peak.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
            <strong className="text-emerald-300 block font-heading">Mountain Height Limits</strong>
            <p className="text-white/70 text-[11px]">
              Maximum mountain height <span className="font-mono text-emerald-300">h_max = σ_shear / (ρ g) ≈ 10 km</span> on Earth. Hydrostatic base pressure cannot exceed rock shear yield strength (~3 × 10⁸ Pa).
            </p>
          </div>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
