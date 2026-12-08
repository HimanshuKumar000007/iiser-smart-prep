import { useState } from 'react';
import {
  BookOpen,
  Magnet,
  Orbit,
  Compass,
  CircleDot,
  RefreshCw,
  Layers,
  ArrowLeftRight,
  RotateCw,
  Gauge,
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
      const saved = localStorage.getItem('chapter18_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter18_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 18: Moving Charges and Magnetism</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 18 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Moving Charges and Magnetism: Master Revision Notes
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete IISER IAT revision across Lorentz magnetic force (<InlineMath math="\vec{F} = q(\vec{v}\times\vec{B})" />), circular &amp; helical cyclotron kinematics, Biot-Savart law (straight wires, arcs, loops), axial loop &amp; Helmholtz coils, Ampere&apos;s circuital law, ideal/finite solenoids &amp; toroids, parallel current forces, magnetic dipoles &amp; gyromagnetic ratio, and moving coil galvanometer conversions.
            </p>
          </div>

          {/* 1. Magnetic Force */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Magnet className="w-4 h-4 text-amber-400" />
                <span>1. Magnetic Force (Charges &amp; Current-Carrying Wires)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{F} = q(\vec{E} + \vec{v}\times\vec{B}), \quad \vec{F}_{\text{wire}} = I(\vec{L}_{\text{eff}} \times \vec{B})" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Zero Magnetic Work Theorem</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Since <InlineMath math="\vec{F}_B \perp \vec{v}" /> identically (<InlineMath math="\vec{F}_B \cdot \vec{v} = 0" />), magnetic force NEVER changes speed or kinetic energy (<InlineMath math="W_B = 0" />) of a free charge! It alters ONLY direction. Unit: <InlineMath math="1\text{ T} = 1\text{ Wb/m}^2 = 10^4\text{ Gauss}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Velocity Selector (Crossed E &amp; B)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  With <InlineMath math="\vec{E} \perp \vec{B} \perp \vec{v}" />, electric &amp; magnetic forces cancel for all charges moving at exact speed <strong><InlineMath math="v = \frac{E}{B}" /></strong> (strictly independent of <InlineMath math="q" /> and <InlineMath math="m" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Arbitrary Curved Wire &amp; Closed Loop</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In <strong>uniform <InlineMath math="\vec{B}" /></strong>, force on any curved wire equals <InlineMath math="I(\vec{L}_{\text{eff}} \times \vec{B})" /> where <InlineMath math="\vec{L}_{\text{eff}}" /> is the straight chord joining endpoints! Consequently, net force on ANY closed current loop in uniform <InlineMath math="\vec{B}" /> is <strong>identically zero</strong> (<InlineMath math="\oint d\vec{l} = 0" />)!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Motion in a Magnetic Field */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Orbit className="w-4 h-4 text-cyan-400" />
                <span>2. Motion in a Magnetic Field (Circular &amp; Helical)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="r = \frac{mv_\perp}{|q|B}, \quad T = \frac{2\pi m}{|q|B}, \quad p = v_\parallel T" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Circular Orbit &amp; Cyclotron Law</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At <InlineMath math="\theta = 90^\circ" />: <InlineMath math="r = \frac{mv}{|q|B} = \frac{\sqrt{2mK}}{|q|B} = \frac{\sqrt{2mV}}{B\sqrt{|q|}}" />. Crucial property: angular frequency <InlineMath math="\omega_c = \frac{|q|B}{m}" /> and period <InlineMath math="T = \frac{2\pi m}{|q|B}" /> are <strong>independent of velocity v and radius r</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Helical Trajectory &amp; Pitch</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  When <InlineMath math="0 &lt; \theta &lt; 90^\circ" />: <InlineMath math="v_\perp = v\sin\theta" /> drives circle of radius <InlineMath math="r = \frac{mv\sin\theta}{|q|B}" />, while unforced <InlineMath math="v_\parallel = v\cos\theta" /> advances a uniform helix of pitch <InlineMath math="p = \frac{2\pi m v\cos\theta}{|q|B}" />. Small angle <InlineMath math="\theta \implies" /> focusing at <InlineMath math="x = \frac{2\pi m v}{|q|B}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Finite Width B-Region Deflection</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Entering magnetic strip of width <InlineMath math="d" /> perpendicularly: if <InlineMath math="d &lt; r" />, particle exits with deflection angle <InlineMath math="\sin\theta = \frac{d}{r}" />. If <InlineMath math="d \ge r" />, particle executes a full 180° semicircle (<InlineMath math="t = T/2" />) and emerges backward!
                </p>
              </div>
            </div>
          </div>

          {/* 3. Biot-Savart Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>3. Biot-Savart Law (Current Elements, Wires &amp; Arcs)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="d\vec{B} = \frac{\mu_0}{4\pi}\frac{I(d\vec{l}\times\hat{r})}{r^2}, \quad \frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Finite &amp; Infinite Straight Wires</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Point at perpendicular distance <InlineMath math="d" /> subtending angles <InlineMath math="\theta_1, \theta_2" /> on opposite sides of normal: <InlineMath math="B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)" />. Infinite wire (<InlineMath math="90^\circ, 90^\circ" />): <InlineMath math="\frac{\mu_0 I}{2\pi d}" />. Semi-infinite (<InlineMath math="90^\circ, 0^\circ" />): <InlineMath math="\frac{\mu_0 I}{4\pi d}" />! On wire axis (<InlineMath math="\sin\theta = 0" />): <InlineMath math="B = 0" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Circular Arc &amp; Moving Point Charge</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Arc of angle <InlineMath math="\alpha" /> (radians) and radius <InlineMath math="R" />: <InlineMath math="B_{\text{center}} = \frac{\mu_0 I \alpha}{4\pi R}" /> (full loop <InlineMath math="\frac{\mu_0 I}{2R}" />, semicircle <InlineMath math="\frac{\mu_0 I}{4R}" />). Moving charge <InlineMath math="q" /> at <InlineMath math="\vec{v}" />: <InlineMath math="\vec{B} = \frac{\mu_0}{4\pi}\frac{q(\vec{v}\times\hat{r})}{r^2}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Hollow Polygon &amp; Split Loop Zero-Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If current enters and leaves a uniform circular ring (or regular polygon) at ANY two points, the fields produced by the two asymmetric arcs at the center <strong>CANCEL EXACTLY</strong> (<InlineMath math="B_{\text{center}} = 0" /> because <InlineMath math="I_1 \theta_1 = I_2 \theta_2" /> as <InlineMath math="R_{\text{arc}} \propto \theta" />)!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Circular Current Loop Axis */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <CircleDot className="w-4 h-4 text-amber-400" />
                <span>4. Magnetic Field on the Axis of a Circular Current Loop</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="B(x) = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Center, Inflection &amp; Far Limit</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Maximum at <InlineMath math="x=0" />: <InlineMath math="B_0 = \frac{\mu_0 N I}{2R}" />. At <InlineMath math="x = R" />, <InlineMath math="B = \frac{B_0}{2\sqrt{2}}" />. Far away (<InlineMath math="x \gg R" />): <InlineMath math="B \approx \frac{\mu_0}{4\pi}\frac{2m}{x^3}" /> where <InlineMath math="m = N I \pi R^2" /> (exact magnetic dipole limit!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Helmholtz Coils (Uniform Field)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Inflection point (<InlineMath math="\frac{d^2 B}{dx^2} = 0" />) occurs at <InlineMath math="x = \pm \frac{R}{2}" />! Placing two identical coils carrying equal co-directional currents at separation <strong><InlineMath math="d = R" /></strong> yields near-uniform <InlineMath math="B = \frac{8}{5\sqrt{5}}\frac{\mu_0 N I}{R}" /> at the midpoint!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Maxwell-Light Identity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Electric permittivity <InlineMath math="\varepsilon_0" /> and magnetic permeability <InlineMath math="\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}" /> are locked to the vacuum speed of light: <InlineMath math="c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} \approx 3\times 10^8\text{ m/s}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 5. Ampere's Circuital Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-purple-400" />
                <span>5. Ampere&apos;s Circuital Law &amp; Thick Cylinder Symmetries</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enclosed}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Magnetostatics Symmetry Law</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Line integral around any closed Amperian loop depends ONLY on net signed <InlineMath math="I_{\text{enc}}" /> (by right-hand grip rule), though <InlineMath math="\vec{B}" /> on the loop reflects ALL currents! Valid for steady currents (<InlineMath math="dE/dt = 0" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Solid vs Hollow Cylinder Profiles</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Hollow tube (<InlineMath math="R" />):</strong> <InlineMath math="B_{\text{in}} = 0" />; <InlineMath math="B_{\text{out}} = \frac{\mu_0 I}{2\pi r}" />. <strong>Uniform Solid cylinder (<InlineMath math="R" />):</strong> inside (<InlineMath math="r &lt; R" />) <InlineMath math="B = \frac{\mu_0 I r}{2\pi R^2} = \frac{1}{2}\mu_0 J r \propto r" /> (peaks right on the surface <InlineMath math="r=R" />!); outside <InlineMath math="\propto 1/r" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Off-Center Cylindrical Cavity &amp; Sheet</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Cavity displaced by <InlineMath math="\vec{d}" /> inside uniform cylinder (<InlineMath math="\vec{J}" />): superposition gives <strong>uniform cavity field <InlineMath math="\vec{B}_{\text{cav}} = \frac{\mu_0}{2}(\vec{J}\times\vec{d})" /></strong>! Infinite flat current sheet (linear density <InlineMath math="K" /> [A/m]): <InlineMath math="B = \frac{1}{2}\mu_0 K" /> (uniform!).
                </p>
              </div>
            </div>
          </div>

          {/* 6. The Solenoid & Toroid */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>6. The Solenoid &amp; Toroid</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="B_{\text{solenoid}} = \mu_0 n I, \quad B_{\text{end}} = \frac{1}{2}\mu_0 n I, \quad B_{\text{toroid}} = \frac{\mu_0 N I}{2\pi r}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Ideal vs Finite Solenoid</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  With <InlineMath math="n = N/L" /> turns/meter, long solenoid (<InlineMath math="L \gg R" />) gives uniform axial field <InlineMath math="\mu_0 n I" /> inside and <InlineMath math="\approx 0" /> outside — dropping to exactly <strong>half (<InlineMath math="\frac{1}{2}\mu_0 n I" />)</strong> at the open ends! Finite formula: <InlineMath math="B = \frac{\mu_0 n I}{2}(\cos\theta_1 - \cos\theta_2)" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">The Toroid</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Endless circular coil of <InlineMath math="N" /> turns: <InlineMath math="B = 0" /> both in the empty central hole (<InlineMath math="r &lt; r_{\text{in}}" />) and outside the outer shell (<InlineMath math="r &gt; r_{\text{out}}" />)! Inside core: <InlineMath math="B = \frac{\mu_0 N I}{2\pi r}" /> (slightly stronger along inner wall).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Radius Independence Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For a long solenoid, <InlineMath math="B = \mu_0 n I" /> is <strong>completely independent of coil cross-sectional radius R and radial position inside the core</strong>! Inserting ferromagnetic core multiplies <InlineMath math="B" /> by <InlineMath math="\mu_r" />.
                </p>
              </div>
            </div>
          </div>

          {/* 7. Force Between Two Parallel Currents */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-amber-400" />
                <span>7. Force Between Parallel Currents &amp; The Ampere</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Attraction vs Repulsion Rule</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Parallel currents attract</strong>; <strong>antiparallel currents repel</strong>! (Opposite to electrostatic like-charge rule!). Mutual forces per unit length are strictly equal &amp; opposite even if <InlineMath math="I_1 \ne I_2" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Definition of the Ampere</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Classic definition: <InlineMath math="1\text{ A}" /> produces an attractive force of exactly <InlineMath math="2 \times 10^{-7}\text{ N/m}" /> between two infinite parallel wires <InlineMath math="1\text{ m}" /> apart in vacuum. Wire + loop equilibrium shifts to net force toward nearer parallel side!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Neutral Wire vs Free Electron Beam Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two neutral wires carrying parallel currents <strong>attract</strong> (zero electrostatic repulsion). Two parallel beams of <strong>free electrons</strong> moving in vacuum have electrostatic repulsion <InlineMath math="F_E" /> stronger than magnetic attraction <InlineMath math="F_B" /> (<InlineMath math="F_B / F_E = v^2 / c^2 &lt; 1" />), so they <strong>REPEL</strong>!
                </p>
              </div>
            </div>
          </div>

          {/* 8. Torque on Current Loop, Magnetic Dipole */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-emerald-400" />
                <span>8. Torque on Current Loop, Magnetic Dipole &amp; Bohr Magneton</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{m} = N I \vec{A}, \quad \vec{\tau} = \vec{m}\times\vec{B}, \quad U = -\vec{m}\cdot\vec{B}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Angle Convention Trap (θ vs α)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In <InlineMath math="\tau = N I A B \sin\theta" />, <InlineMath math="\theta" /> is the angle between <InlineMath math="\vec{B}" /> and the <strong>area normal <InlineMath math="\vec{A}" /></strong>! If <InlineMath math="\alpha" /> is the angle with the <em>plane of the coil</em>, <InlineMath math="\tau = N I A B \cos\alpha" />! Valid for ANY planar loop shape (circle maximizes <InlineMath math="A" /> for fixed wire perimeter <InlineMath math="L" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Revolving Electron &amp; Gyromagnetic Ratio</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Revolving charge <InlineMath math="q" /> (<InlineMath math="r, v" />): <InlineMath math="m_{\text{mag}} = \frac{1}{2}qvr" /> and <InlineMath math="\frac{\vec{m}}{\vec{L}} = \frac{q}{2m_{\text{mass}}}" /> (gyromagnetic ratio, independent of <InlineMath math="r" /> and <InlineMath math="v" />!). First Bohr orbit yields 1 Bohr magneton <InlineMath math="\mu_B = \frac{eh}{4\pi m_e} \approx 9.27\times 10^{-24}\text{ J/T}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">General Rigid Rotating Body Identity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For ANY rigid body with proportional charge/mass (<InlineMath math="\rho_q/\rho_m = q/M" /> — disk, sphere, ring) spinning about an axis, magnetic moment &amp; angular momentum ALWAYS satisfy <InlineMath math="\vec{m} = \frac{q}{2M}\vec{L}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 9. Moving Coil Galvanometer */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-purple-400" />
                <span>9. Moving Coil Galvanometer, Ammeter &amp; Voltmeter</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="NIAB = k\theta, \quad S = \frac{I_g G}{I - I_g}, \quad R_s = \frac{V}{I_g} - G" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Radial Magnetic Field Advantage</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Concave pole shoes + soft-iron cylinder keep <InlineMath math="\vec{B}" /> permanently in the coil plane (<InlineMath math="\sin\theta = 1" /> everywhere), yielding linear deflection <InlineMath math="I = \left(\frac{k}{NAB}\right)\theta" /> and boosting <InlineMath math="B" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Current vs Voltage Sensitivity Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="I_s = \frac{\theta}{I} = \frac{NAB}{k}" />; <InlineMath math="V_s = \frac{\theta}{V} = \frac{NAB}{kR}" />. <strong>Exam Trap:</strong> Doubling turns <InlineMath math="N \to 2N" /> doubles <InlineMath math="I_s" />, BUT if wire resistivity/cross-section stays fixed, coil resistance <InlineMath math="R" /> also doubles, leaving voltage sensitivity <strong><InlineMath math="V_s" /> UNCHANGED</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Meter Conversions (Ideal Limits)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • <strong>Ammeter (in series):</strong> Small parallel shunt <InlineMath math="S = \frac{I_g G}{I - I_g}" />. Ideal ammeter has <InlineMath math="R_A = 0" />.<br />
                  • <strong>Voltmeter (in parallel):</strong> High series multiplier <InlineMath math="R_s = \frac{V}{I_g} - G" />. Ideal voltmeter has <InlineMath math="R_V = \infty" />!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Reference Matrix */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: Magnetic Field Decay Laws (B vs r)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Current Geometry</th>
                    <th className="py-2 px-3">Field Formula</th>
                    <th className="py-2 pl-3">Radial Scaling &amp; Special Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Infinite Straight Wire</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="B = \frac{\mu_0 I}{2\pi r}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">1/r everywhere outside</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Solid Thick Wire (r &lt; R)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="B = \frac{\mu_0 I r}{2\pi R^2}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">Linear ∝ r (Hollow inside: 0)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Ideal Solenoid (Interior)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="B = \mu_0 n I" /></td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">Uniform (r⁰), half at ends</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Circular Loop Far Axis (x ≫ R)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="B = \frac{\mu_0 m}{2\pi x^3}" /></td>
                    <td className="py-2 pl-3 font-mono text-purple-300">1/x³ (Dipole limit)</td>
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
