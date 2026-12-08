import { useState } from 'react';
import {
  BookOpen,
  Zap,
  Target,
  Compass,
  Layers,
  Grid,
  Battery,
  Globe,
  Shield,
  Sliders,
  Cpu,
  Box,
  GitBranch,
  Flame,
  AlertTriangle,
  PenTool,
  FileText,
  Clock,
  ArrowRight
} from 'lucide-react';
import { InlineMath } from './MathView';

export function NotesTab() {
  // Mode switcher: defaults to 'summary' until Handwritten Notes are uploaded ('Coming Soon')
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter16_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter16_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16 font-heading">
      {/* Primary Mode Navigation Bar: High-Yield Summary vs Handwritten Notes (Coming Soon) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#090D22] border border-white/10 shadow-lg font-heading">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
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

          <button
            onClick={() => handleModeChange('handwritten')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'handwritten'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Handwritten Notes</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-extrabold uppercase ${
                activeNotesMode === 'handwritten'
                  ? 'bg-black/20 text-black'
                  : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
              }`}
            >
              COMING SOON
            </span>
          </button>
        </div>
      </div>

      {/* ── Mode 1: Handwritten Notes (Coming Soon) ───────────────────────── */}
      {activeNotesMode === 'handwritten' && (
        <div className="p-8 sm:p-12 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center space-y-5 animate-in fade-in duration-200">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Clock className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest bg-amber-500/15 text-amber-400 border border-amber-500/30">
              Coming Soon
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Handwritten Revision Notes — Coming Soon
            </h3>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed font-sans">
              Page-by-page handwritten revision sheets for <strong>Chapter 16: Electrostatic Potential &amp; Capacitance</strong> are currently being digitized and will appear here soon.
            </p>
          </div>
          <div>
            <button
              onClick={() => handleModeChange('summary')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs sm:text-sm font-extrabold shadow-lg shadow-amber-500/20 hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
            >
              <span>Read High-Yield Summary Notes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ── Mode 2: High-Yield Text Summary ───────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in duration-200">
          {/* Header Banner */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Chapter 16 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Electrostatic Potential and Capacitance: Master Revision Notes
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete revision blueprint spanning scalar potential (<InlineMath math="\vec{E} = -\nabla V" />), point charge &amp; dipole potentials, equipotential geometry, electrostatic interaction &amp; self-energy, conductor shielding &amp; earthing, dielectrics &amp; polarization (<InlineMath math="\vec{P} = \varepsilon_0 \chi_e \vec{E}" />), parallel plate capacitors, battery connected vs disconnected traps, series/parallel networks, and electrostatic energy density.
            </p>
          </div>

          {/* 1. Electrostatic Potential */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>1. Electrostatic Potential &amp; Field Relation</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\Delta V = -\int_A^B \vec{E}\cdot d\vec{l}, \quad \vec{E} = -\nabla V" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Work Done &amp; Path Independence</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  External work moving <InlineMath math="q" /> quasi-statically (<InlineMath math="\Delta K = 0" />): <InlineMath math="W_{\text{ext}} = q(V_B - V_A)" /> and <InlineMath math="W_{\text{field}} = -W_{\text{ext}} = -\Delta U" />. Scalar SI unit: <InlineMath math="1\text{ V} = 1\text{ J/C}" />. Strictly path-independent in electrostatics.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Negative Potential Gradient</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\vec{E} = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)" />. Moving in the direction of <InlineMath math="\vec{E}" /> ALWAYS lowers potential <InlineMath math="V" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Reference Gauge Freedom</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Absolute <InlineMath math="V" /> depends on zero-reference choice (<InlineMath math="V(\infty)=0" /> standard), while <InlineMath math="\Delta V" /> and <InlineMath math="\vec{E}" /> are completely invariant under any constant shift <InlineMath math="V \to V + C_0" />. Note: <InlineMath math="V=0 \not\Rightarrow E=0" /> and <InlineMath math="E=0 \not\Rightarrow V=0" />!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Potential Due to a Point Charge */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>2. Potential Due to a Point Charge</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="V(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">1/r Scaling &amp; Polarity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="V \propto 1/r" /> decays slower than <InlineMath math="E \propto 1/r^2" />. Positive <InlineMath math="Q" /> creates positive potential hill; negative <InlineMath math="Q" /> creates a potential well (<InlineMath math="V &lt; 0" />). Include explicit sign of <InlineMath math="Q" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Electron-Volt Unit</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Energy acquired by charge <InlineMath math="e" /> accelerated through <InlineMath math="1\text{ V}" />: <InlineMath math="1\text{ eV} = 1.602 \times 10^{-19}\text{ J}" />. Speed gained from rest: <InlineMath math="v = \sqrt{\frac{2q\Delta V}{m}}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Zero-Potential Points (Two Charges)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two like charges NEVER have a finite <InlineMath math="V=0" /> point! Two opposite charges <InlineMath math="+q_1, -q_2" /> have TWO <InlineMath math="V=0" /> points on their line (closer to smaller <InlineMath math="|q|" />), forming an Apollonius <InlineMath math="V=0" /> sphere in 3D.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Potential Due to an Electric Dipole */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>3. Potential Due to an Electric Dipole</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="V(r,\theta) = \frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2} = \frac{k(\vec{p}\cdot\hat{r})}{r^2}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Axial &amp; Far-Field Decay</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Exact axial: <InlineMath math="V_{\text{ax}} = \frac{kp}{r^2 - a^2}" />. For <InlineMath math="r \gg a" />, dipole potential decays as <InlineMath math="1/r^2" /> (faster than <InlineMath math="1/r" /> of a monopole). Max on <InlineMath math="+p" /> axis (<InlineMath math="\theta=0" />); negative on <InlineMath math="-p" /> axis (<InlineMath math="\theta=\pi" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Equatorial Plane Zero-Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Along the equatorial perpendicular bisector (<InlineMath math="\theta = 90^\circ" />): <InlineMath math="V_{\text{eq}} = 0" /> everywhere, yet <InlineMath math="\vec{E}_{\text{eq}} = -\frac{k\vec{p}}{r^3} \ne 0" />! Moving any test charge along the equatorial plane requires <strong>zero work</strong>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Recovering General Field</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Taking polar derivatives <InlineMath math="E_r = -\frac{\partial V}{\partial r} = \frac{2kp\cos\theta}{r^3}" /> and <InlineMath math="E_\theta = -\frac{1}{r}\frac{\partial V}{\partial\theta} = \frac{kp\sin\theta}{r^3}" /> immediately yields <InlineMath math="E = \frac{kp}{r^3}\sqrt{1+3\cos^2\theta}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Potential Due to a System of Charges & Shells */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>4. System of Charges, Charged Rings &amp; Spherical Shells</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="V_{\text{net}} = \sum \frac{kq_i}{r_i}, \quad V_{\text{solid,center}} = \frac{3}{2}\frac{kQ}{R}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Scalar Superposition &amp; Ring</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  No vector components needed — add signed scalars directly! Charged ring of radius <InlineMath math="R" />: on axis at <InlineMath math="x" />, <InlineMath math="V(x) = \frac{kQ}{\sqrt{R^2 + x^2}}" /> (maximum at center <InlineMath math="V_0 = \frac{kQ}{R}" />, even for non-uniform <InlineMath math="\lambda" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Shell vs Solid Sphere Potential</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Spherical Shell:</strong> Constant inside: <InlineMath math="V_{\text{in}} = \frac{kQ}{R}" /> (<InlineMath math="r \le R" />); Outside: <InlineMath math="\frac{kQ}{r}" />. <strong>Uniform Solid Sphere:</strong> <InlineMath math="V(r) = \frac{kQ}{2R^3}(3R^2 - r^2)" /> inside (<InlineMath math="V_{\text{center}} = 1.5 V_{\text{surf}}" />)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Concentric Shells Formula</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For concentric shells (<InlineMath math="r_1 &lt; r_2" /> carrying <InlineMath math="q_1, q_2" />): <InlineMath math="V_{\text{inner}} = \frac{kq_1}{r_1} + \frac{kq_2}{r_2}" /> and <InlineMath math="V_{\text{outer}} = \frac{k(q_1+q_2)}{r_2}" />. Connecting them by a wire forces <InlineMath math="V_{\text{inner}} = V_{\text{outer}} \implies q_1 = 0" /> (all charge flows to outer shell!).
                </p>
              </div>
            </div>
          </div>

          {/* 5. Equipotential Surfaces */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Grid className="w-4 h-4 text-purple-400" />
                <span>5. Equipotential Surfaces</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="W_{A\to B} = 0, \quad \vec{E} \perp \text{surface}, \quad \Delta r \propto \frac{1}{E}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Zero Tangent Field &amp; Work</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Because <InlineMath math="dV = -\vec{E}\cdot d\vec{l} = 0" /> for any step along the surface, electric field lines ALWAYS intersect equipotential surfaces at <strong>90°</strong>. Moving any charge between two points on the same equipotential does <strong>zero work</strong>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Spacing Rule (Field Strength)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For equal step <InlineMath math="\Delta V" />, spacing <InlineMath math="\Delta r = \frac{\Delta V}{E}" />. Equipotentials crowd closely in strong-field regions and spread apart in weak fields (for point charge <InlineMath math="\Delta r \propto r^2" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Canonical Shapes &amp; Non-Intersection</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Point charge: concentric spheres. Infinite line: coaxial cylinders. Uniform field: equidistant parallel planes. Two distinct equipotentials can <strong>never intersect</strong> (single potential value at every point).
                </p>
              </div>
            </div>
          </div>

          {/* 6. Potential Energy of a System of Charges */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Battery className="w-4 h-4 text-cyan-400" />
                <span>6. Potential Energy of a System of Charges &amp; Self-Energy</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="U = \frac{1}{2}\sum_{i\ne j}\frac{k q_i q_j}{r_{ij}}, \quad U_{\text{shell}} = \frac{kQ^2}{2R}, \quad U_{\text{solid}} = \frac{3kQ^2}{5R}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Distinct Pairs Counting Rule</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Assemble <InlineMath math="N" /> charges from <InlineMath math="\infty" />: sum over all <InlineMath math="\frac{N(N-1)}{2}" /> unique pairs (<InlineMath math="i &lt; j" />). Cube of 8 identical charges <InlineMath math="q" /> of side <InlineMath math="a" /> has 12 edges, 12 face diagonals (<InlineMath math="a\sqrt{2}" />), and 4 body diagonals (<InlineMath math="a\sqrt{3}" />)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Self-Energy of Charged Spheres</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Hollow Shell:</strong> <InlineMath math="U_{\text{self}} = \frac{Q^2}{8\pi\varepsilon_0 R}" />. <strong>Uniform Solid Sphere:</strong> <InlineMath math="U_{\text{self}} = \frac{3Q^2}{20\pi\varepsilon_0 R}" /> (factor 3/5 vs 1/2!). Energy needed to expand a shell from <InlineMath math="R_1 \to R_2" />: <InlineMath math="W = \frac{kQ^2}{2}\left(\frac{1}{R_1}-\frac{1}{R_2}\right)" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Droplet Coalescence Law</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  When <InlineMath math="N" /> identical charged droplets (radius <InlineMath math="r" />, potential <InlineMath math="V_0" />, energy <InlineMath math="U_0" />) merge into 1 big drop (<InlineMath math="R = N^{1/3}r" />): potential scales as <InlineMath math="N^{2/3}V_0" />, capacitance as <InlineMath math="N^{1/3}C_0" />, self-energy as <InlineMath math="N^{5/3}U_0" />!
                </p>
              </div>
            </div>
          </div>

          {/* 7. Potential Energy in an External Field */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-400" />
                <span>7. Potential Energy in an External Field</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="U_{\text{sys}} = q_1 V(\vec{r}_1) + q_2 V(\vec{r}_2) + \frac{k q_1 q_2}{r_{12}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Two Charges + External Field</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Total work assembling <InlineMath math="q_1, q_2" /> inside pre-existing external potential <InlineMath math="V(\vec{r})" /> includes BOTH the external interactions <InlineMath math="q_1 V(\vec{r}_1) + q_2 V(\vec{r}_2)" /> AND their mutual Coulomb term <InlineMath math="\frac{k q_1 q_2}{r_{12}}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Dipole Potential Energy</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Excluding constant internal self-energy of the dipole: <InlineMath math="U(\theta) = -\vec{p}\cdot\vec{E} = -pE\cos\theta" /> (setting <InlineMath math="U(90^\circ) = 0" />). Rotating from stable (<InlineMath math="0^\circ" />) to perpendicular (<InlineMath math="90^\circ" />) costs <InlineMath math="pE" />; to unstable (<InlineMath math="180^\circ" />) costs <InlineMath math="2pE" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Kinetic Energy Conservation</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  When free charges or dipoles accelerate in static external fields: <InlineMath math="K_i + U_i = K_f + U_f" />. External work <InlineMath math="W_{\text{ext}}" /> changes mechanical energy strictly without path dependence.
                </p>
              </div>
            </div>
          </div>

          {/* 8. Electrostatics of Conductors */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>8. Electrostatics of Conductors &amp; Grounding</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{E}_{\text{in}} = 0, \quad V_{\text{conductor}} = \text{const}, \quad \vec{E}_{\text{surf}} = \frac{\sigma}{\varepsilon_0}\hat{n}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Equipotential Volume &amp; Surface</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In equilibrium, net bulk <InlineMath math="\vec{E} = 0" />, net interior volume charge <InlineMath math="\rho = 0" />, and the entire conductor (bulk + surface) shares a single constant potential <InlineMath math="V" />. Surface field just outside is <InlineMath math="\frac{\sigma}{\varepsilon_0}\hat{n}" /> (NOT <InlineMath math="\frac{\sigma}{2\varepsilon_0}" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Cavity Shielding (One-Way Screen)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Empty cavity inside a conductor ALWAYS has <InlineMath math="\vec{E} = 0" /> regardless of external charges (Faraday cage!). A charge <InlineMath math="+q" /> placed inside a cavity induces <InlineMath math="-q" /> on the cavity inner wall and <InlineMath math="+q" /> uniformly on the outer surface (independent of <InlineMath math="q" />&apos;s off-center shift!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Earthing Rule (V = 0, Not q = 0!)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Grounding enforces <strong><InlineMath math="V = 0" /></strong>, NOT <InlineMath math="q = 0" />! If a point charge <InlineMath math="Q" /> sits at distance <InlineMath math="r" /> outside a grounded sphere of radius <InlineMath math="R" />, induced charge on the sphere is <InlineMath math="q_{\text{earth}} = -Q\frac{R}{r}" /> so self + external potentials cancel!
                </p>
              </div>
            </div>
          </div>

          {/* 9. Dielectrics and Polarisation */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-purple-400" />
                <span>9. Dielectrics &amp; Electric Polarisation</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{P} = \varepsilon_0 \chi_e \vec{E}, \quad K = 1 + \chi_e, \quad E_{\text{net}} = \frac{E_0}{K}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Polar vs Non-Polar Molecules</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Non-polar</strong> (<InlineMath math="\text{H}_2, \text{CO}_2, \text{CH}_4" />): symmetric charge centers, zero permanent <InlineMath math="\vec{p}" />; induced dipole scales with <InlineMath math="\vec{E}" />. <strong>Polar</strong> (<InlineMath math="\text{H}_2\text{O}, \text{HCl}" />): permanent <InlineMath math="\vec{p}" />, random zero net alignment at zero field; aligns in <InlineMath math="\vec{E}" /> (competes with <InlineMath math="k_B T" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Bound Charges &amp; Net Field</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Polarisation vector <InlineMath math="\vec{P}" /> = dipole moment per unit volume [C/m²]. Surface bound charge <InlineMath math="\sigma_b = \vec{P}\cdot\hat{n} = \sigma_f\left(1 - \frac{1}{K}\right)" /> creates an opposing field <InlineMath math="E_p" /> reducing internal field to <InlineMath math="E = \frac{E_0}{K}" /> (<InlineMath math="K \ge 1" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Dielectric Breakdown</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Electric displacement <InlineMath math="\vec{D} = \varepsilon_0\vec{E} + \vec{P} = \varepsilon_0 K \vec{E}" /> depends only on free charges! Above <strong>dielectric strength</strong> (<InlineMath math="E_{\max} \approx 3\times 10^6\text{ V/m}" /> for dry air), molecules ionize and insulate turns conductive.
                </p>
              </div>
            </div>
          </div>

          {/* 10. Capacitors and Capacitance */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>10. Capacitors, Geometries &amp; Charge Sharing</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="C = \frac{Q}{V}, \quad C_{\text{iso,sphere}} = 4\pi\varepsilon_0 R" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Geometry-Only Property</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Capacitance <InlineMath math="C" /> depends purely on conductor geometry and dielectric <InlineMath math="K" /> — NEVER on <InlineMath math="Q" /> or <InlineMath math="V" />! Unit: <InlineMath math="1\text{ F} = 1\text{ C/V}" />. Isolated sphere of radius <InlineMath math="R" />: <InlineMath math="C = 4\pi\varepsilon_0 R" /> (Earth <InlineMath math="R = 6400\text{ km} \implies C \approx 711\ \mu\text{F}" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Spherical &amp; Cylindrical Capacitors</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Concentric spheres (<InlineMath math="a &lt; b" />): <InlineMath math="C = \frac{4\pi\varepsilon_0 K a b}{b - a}" /> (if outer earthed, or inner charged). Coaxial cylinder (length <InlineMath math="L" />): <InlineMath math="C = \frac{2\pi\varepsilon_0 K L}{\ln(b/a)}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Common Potential &amp; Energy Loss</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Connecting <InlineMath math="(C_1, V_1)" /> and <InlineMath math="(C_2, V_2)" />: common voltage <InlineMath math="V_c = \frac{C_1 V_1 \pm C_2 V_2}{C_1 + C_2}" /> (<InlineMath math="-" /> if opposite polarity!). Heat dissipated in connecting wires: <InlineMath math="\Delta H = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 \mp V_2)^2" />!
                </p>
              </div>
            </div>
          </div>

          {/* 11. The Parallel Plate Capacitor */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Box className="w-4 h-4 text-amber-400" />
                <span>11. The Parallel Plate Capacitor</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="C_0 = \frac{\varepsilon_0 A}{d}, \quad F_{\text{plate}} = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2}QE" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Uniform Internal Field</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Facing plates carry <InlineMath math="+\sigma" /> and <InlineMath math="-\sigma" />: fields cancel outside (<InlineMath math="E_{\text{out}} = 0" />) and reinforce inside (<InlineMath math="E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}" />, <InlineMath math="V = Ed" />), giving <InlineMath math="C_0 = \frac{\varepsilon_0 A}{d}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Mutual Plate Force Trap (1/2 Factor)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  One plate sits ONLY in the field of the other (<InlineMath math="E_1 = \frac{\sigma}{2\varepsilon_0} = \frac{E}{2}" />): attractive force <InlineMath math="F = Q\left(\frac{E}{2}\right) = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2}\varepsilon_0 A E^2" />. For constant <InlineMath math="Q" />, force is <strong>independent of separation d</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Multi-Plate Asymmetric Stacks</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="n" /> identical parallel plates with adjacent pairs forming alternating connections yield <InlineMath math="(n - 1)" /> capacitors in parallel: <InlineMath math="C_{\text{eq}} = (n - 1)\frac{\varepsilon_0 A}{d}" />. On any isolated plate stack, outer surfaces share <InlineMath math="\frac{\sum Q_i}{2}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 12. Effect of Dielectric on Capacitance */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>12. Effect of Dielectric on Capacitance</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="C = \frac{\varepsilon_0 A}{d - t\left(1 - \frac{1}{K}\right)}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Partial Slab &amp; Metal Slab</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Slab thickness <InlineMath math="t &lt; d" /> reduces effective air gap to <InlineMath math="d - t + \frac{t}{K}" />. For a conducting metal foil (<InlineMath math="K = \infty" />): <InlineMath math="C = \frac{\varepsilon_0 A}{d - t}" /> (independent of where the slab sits between the plates!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Series vs Parallel Slab Splits</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Gap split (thicknesses <InlineMath math="d_1, d_2" />):</strong> Series: <InlineMath math="C = \frac{\varepsilon_0 A}{d_1/K_1 + d_2/K_2}" />. <strong>Area split (<InlineMath math="A_1, A_2" />):</strong> Parallel: <InlineMath math="C = \frac{\varepsilon_0}{d}(K_1 A_1 + K_2 A_2)" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Mechanical Pull Into Capacitor</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Fringing fields always suck a dielectric slab INWARD: at constant <InlineMath math="Q" />, <InlineMath math="F = -\frac{dU}{dx} = +\frac{Q^2}{2C^2}\frac{dC}{dx}" />; at constant <InlineMath math="V" />, <InlineMath math="F = +\frac{1}{2}V^2\frac{dC}{dx} = \frac{\varepsilon_0 b(K-1)V^2}{2d}" /> (constant pull!).
                </p>
              </div>
            </div>
          </div>

          {/* 13. Combination of Capacitors */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-purple-400" />
                <span>13. Combination of Capacitors</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{1}{C_s} = \sum \frac{1}{C_i}, \quad C_p = \sum C_i" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Series (Same Q, Voltage Divider)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Uncharged series capacitors carry identical <InlineMath math="Q" />, while voltage divides inversely: <InlineMath math="V_1 = \frac{C_2}{C_1 + C_2}V" />. Equivalent <InlineMath math="C_s &lt; C_{\min}" />. Notice opposite to resistor rules!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Parallel (Same V, Charge Divider)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Every branch sees identical <InlineMath math="V" />: charge divides directly as <InlineMath math="Q_i = C_i V" />, and <InlineMath math="C_p = \sum C_i &gt; C_{\max}" />. Ratio of series to parallel for <InlineMath math="n" /> identical capacitors is <InlineMath math="C_p / C_s = n^2" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Wheatstone &amp; Symmetry Bridges</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If <InlineMath math="\frac{C_1}{C_2} = \frac{C_3}{C_4}" />, bridge middle branch carries <InlineMath math="Q=0" /> and can be removed! Infinite ladders solve by self-similarity (<InlineMath math="C_{\text{eq}} = C_1 + \frac{C_2 C_{\text{eq}}}{C_2 + C_{\text{eq}}}" />).
                </p>
              </div>
            </div>
          </div>

          {/* 14. Energy Stored in a Capacitor */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-cyan-400" />
                <span>14. Energy Stored in a Capacitor &amp; Battery Work</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="U = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}QV, \quad u_E = \frac{1}{2}\varepsilon_0 K E^2" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Where Energy Lives (Volume Density)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Energy resides in the <strong>electric field inside the gap</strong> with volume energy density <InlineMath math="u_E = \frac{1}{2}\varepsilon_0 K E^2" /> [J/m³]. Doubling <InlineMath math="E" /> quadruples stored energy!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">The 50% Battery Charging Loss Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Charging an initially empty capacitor to <InlineMath math="V" />: battery delivers <InlineMath math="W_{\text{bat}} = QV = CV^2" />, while capacitor stores ONLY <InlineMath math="U = \frac{1}{2}CV^2" /> — exactly <strong>50% is dissipated as Joule heat &amp; EM radiation</strong>, independent of circuit resistance <InlineMath math="R" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Energy Balance With Battery</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Whenever capacitor charge changes by <InlineMath math="\Delta Q" /> at fixed battery voltage <InlineMath math="V" />, heat dissipated in any reconfiguration is strictly: <InlineMath math="\Delta H = W_{\text{bat}} - (U_f - U_i) = V\Delta Q - \Delta U" />.
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT High-Yield Comparison Table */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT #1 Capacitor Trap: Inserting Dielectric Slab (K) — Battery Connected vs Disconnected</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Physical Quantity</th>
                    <th className="py-2 px-3">Battery Disconnected (Q = const)</th>
                    <th className="py-2 pl-3">Battery Connected (V = const)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Capacitance (C)</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">Increases by K (C = KC₀)</td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">Increases by K (C = KC₀)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Plate Charge (Q)</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">Remains constant (Q = Q₀)</td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">Increases by K (Q = KQ₀)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Potential Difference (V)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">Decreases by K (V = V₀ / K)</td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">Remains constant (V = V₀)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Electric Field (E = V/d)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">Decreases by K (E = E₀ / K)</td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">Remains constant (E = E₀)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Stored Energy (U)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">Decreases by K (U = U₀ / K)</td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">Increases by K (U = KU₀)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
