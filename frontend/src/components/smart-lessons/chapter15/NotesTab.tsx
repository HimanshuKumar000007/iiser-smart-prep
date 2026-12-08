import { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Shield,
  Magnet,
  Network,
  Zap,
  GitBranch,
  Wind,
  Sliders,
  Compass,
  Layers,
  Target,
  Radio,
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
      const saved = localStorage.getItem('chapter15_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter15_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 15: Electric Charges and Fields</strong> (covering Coulomb&apos;s law, electric field lines, dipoles, flux, continuous distributions, and Gauss&apos;s law) are currently being prepared and will be uploaded soon.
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
              <span>Chapter 15 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Electric Charges and Fields: Master Revision Notes &amp; Formula Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Comprehensive IISER IAT / NCERT Class 12 revision guide spanning electric charge properties (<InlineMath math="q = \pm ne" />), conductors &amp; insulators, Coulomb&apos;s vector law, superposition &amp; Earnshaw equilibrium, electric fields &amp; field lines, electric flux &amp; solid angle symmetry, dipoles &amp; external torque/SHM, continuous distributions (<InlineMath math="\lambda, \sigma, \rho" />), and Gauss&apos;s law with all standard geometries and cavity traps.
            </p>
          </div>

          {/* 1. Electric Charge & Basic Properties */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>1. Electric Charge &amp; Basic Properties</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="q = \pm n e, \quad e = 1.602 \times 10^{-19}\text{ C}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Quantization &amp; Quarks</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Free isolable charge comes strictly in integer multiples <InlineMath math="q = \pm ne" /> (Millikan oil-drop experiment). Fractional quark charges (<InlineMath math="\pm\frac{1}{3}e, \pm\frac{2}{3}e" />) exist inside hadrons but cannot be isolated free (quark confinement).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Conservation &amp; Additivity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Charge is a scalar (adds algebraically: <InlineMath math="q_{\text{tot}} = \sum q_i" />). Total algebraic charge of an isolated system is strictly conserved even in nuclear decay (<InlineMath math="n \to p + e^- + \bar{\nu}_e" />) and pair annihilation (<InlineMath math="e^- + e^+ \to 2\gamma" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Relativistic Invariance &amp; Mass</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Unlike relativistic mass (<InlineMath math="m = \gamma m_0" />), charge is <strong>Lorentz invariant</strong> (independent of speed). Charge can never exist without mass, though rest mass can have zero net charge. Negatively charging adds mass (<InlineMath math="\Delta m = n m_e" />).
                </p>
              </div>
            </div>
          </div>

          {/* 2. Conductors & Insulators */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>2. Conductors, Insulators &amp; Charging Mechanics</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{E}_{\text{inside}} = 0, \quad \sigma \propto \frac{1}{R}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Electrostatic Shielding</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Conductors possess mobile electrons (<InlineMath math="\sim 10^{28}\text{ m}^{-3}" />); in equilibrium, excess charge resides purely on the outer surface, bulk <InlineMath math="\vec{E}_{\text{in}} = 0" />, and surface field is strictly normal (<InlineMath math="\vec{E} = \frac{\sigma}{\varepsilon_0}\hat{n}" />). Charge density sharpens at small radii (<InlineMath math="\sigma \propto 1/R" /> — corona discharge).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Conduction Sharing Formula</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Touching two conductors transfers charge until potentials equalize (<InlineMath math="V_1 = V_2" />). Identical spheres split charge equally (<InlineMath math="\frac{q_1+q_2}{2}" />). Unequal isolated spheres share proportional to radius: <InlineMath math="q_1' = \frac{R_1}{R_1+R_2}Q_{\text{tot}}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Charging by Induction (No Contact)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  A charged rod induces opposite bound/free charge on a grounded sphere without losing any of its own charge! For a dielectric of constant <InlineMath math="K" />: induced surface charge <InlineMath math="q_{\text{ind}} = -q\left(1 - \frac{1}{K}\right)" /> (<InlineMath math="K = \infty \implies q_{\text{ind}} = -q" /> for conductor).
                </p>
              </div>
            </div>
          </div>

          {/* 3. Coulomb's Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Magnet className="w-4 h-4 text-emerald-400" />
                <span>3. Coulomb&apos;s Law (Vector Form &amp; Dielectric Media)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{F}_{21} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2}\hat{r}_{12}, \quad k \approx 9\times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Inverse-Square Central Force</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Valid for <strong>point charges at rest</strong>. Central &amp; conservative force obeying Newton&apos;s 3rd Law (<InlineMath math="\vec{F}_{12} = -\vec{F}_{21}" />). Ratio <InlineMath math="\frac{F_e}{F_g} \approx 2.27\times 10^{39}" /> for two protons, and <InlineMath math="\approx 4.17\times 10^{42}" /> for two electrons!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Dielectric Medium Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Immersed completely in dielectric constant <InlineMath math="\varepsilon_r = K" />: net force drops to <InlineMath math="F_{\text{net}} = \frac{F_{\text{vac}}}{K}" /> because polarized medium dipoles oppose the field. <strong>Trap:</strong> Insertion of a slab of thickness <InlineMath math="t" /> creates effective air separation <InlineMath math="r_{\text{eff}} = r - t + t\sqrt{K}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Constant &amp; Dimension Check</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\varepsilon_0 = 8.854 \times 10^{-12}\text{ C}^2/(\text{N}\cdot\text{m}^2)" /> with <InlineMath math="[\varepsilon_0] = [M^{-1} L^{-3} T^4 A^2]" />. For finite charged conducting spheres at small spacing, induction pulls opposite charges closer (<InlineMath math="F_{\text{actual}} &gt; F_{\text{point}}" />) or pushes like charges apart (<InlineMath math="F_{\text{actual}} &lt; F_{\text{point}}" />).
                </p>
              </div>
            </div>
          </div>

          {/* 4. Forces Between Multiple Charges */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Network className="w-4 h-4 text-amber-400" />
                <span>4. Forces Between Multiple Charges (Superposition)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{F}_{\text{net}} = \sum_{i=1}^n \vec{F}_i" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Linear Superposition Principle</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  The direct Coulomb force between any two point charges is completely <strong>unaffected</strong> by the presence of third charges. Net force is the vector sum <InlineMath math="\sum \vec{F}_{0i}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Three-Charge Null Point Shortcut</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two like charges <InlineMath math="q_1, q_2" /> separated by <InlineMath math="d" />: equilibrium lies between them at <InlineMath math="x = \frac{d}{1 + \sqrt{q_2/q_1}}" /> from <InlineMath math="q_1" />. Opposite signs: lies <strong>outside</strong>, closer to smaller <InlineMath math="|q|" />, at <InlineMath math="x = \frac{d}{\sqrt{|q_2/q_1|}-1}" />! For all 3 free in equilibrium: <InlineMath math="q_3 = -\frac{q_1 q_2}{(\sqrt{q_1}+\sqrt{q_2})^2}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Regular Polygon &amp; Earnshaw</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Center of symmetric regular N-gon of identical charges has <InlineMath math="\vec{F} = 0" />; removing 1 charge leaves force equal &amp; opposite to that single charge. <strong>Earnshaw&apos;s Theorem:</strong> No static configuration of charges can ever be in <strong>stable 3D equilibrium</strong> under purely electrostatic forces!
                </p>
              </div>
            </div>
          </div>

          {/* 5. Electric Field */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <span>5. Electric Field &amp; Motion of Charged Particles</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{E} = \lim_{q_0\to 0}\frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\hat{r}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Source Field Independence</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Limit <InlineMath math="q_0 \to 0" /> prevents the test charge from disturbing source charge distributions (especially on conductors!). <InlineMath math="\vec{E}" /> is an intrinsic property of space &amp; source charges, measured in <InlineMath math="\text{N/C} = \text{V/m}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Projectile Deflection in Uniform E</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Charge entering <InlineMath math="\perp" /> uniform <InlineMath math="\vec{E}" /> over plate length <InlineMath math="L" /> undergoes parabolic deflection <InlineMath math="y = \frac{qEL^2}{2mv_0^2}" /> and exit angle <InlineMath math="\tan\theta = \frac{qEL}{mv_0^2}" />. Equal entry speed <InlineMath math="\implies y \propto \frac{q}{m}" />; equal KE <InlineMath math="\implies y \propto q" />; equal momentum <InlineMath math="\implies y \propto qm" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Time-Period Shifts (Pendulum in E)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Charged pendulum in uniform field: replace <InlineMath math="g" /> with <InlineMath math="\vec{g}_{\text{eff}} = \vec{g} - \frac{q\vec{E}}{m}" /> (vector sum with upward pseudo-field sign, i.e., downward <InlineMath math="E" /> adds <InlineMath math="+qE/m" />). So <InlineMath math="T = 2\pi\sqrt{L/|\vec{g}_{\text{eff}}|}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 6. Electric Field Lines */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-cyan-400" />
                <span>6. Electric Field Lines (Geometric Rules)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="N \propto |Q|, \quad |\vec{E}| \propto \frac{\Delta N}{\Delta A_\perp}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Origin, Termination &amp; No Loops</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Lines originate on <InlineMath math="+Q" /> and terminate on <InlineMath math="-Q" /> (or <InlineMath math="\infty" />). Because electrostatic field is conservative (<InlineMath math="\oint \vec{E}\cdot d\vec{l} = 0" />), electrostatic field lines <strong>NEVER form closed loops</strong>! (Induced EMF fields can!)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Intersection &amp; Continuity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two lines can <strong>never cross</strong> (would imply two field directions at one point). Charge-free space has smooth unbroken curves. Density of lines crossing unit perpendicular area measures <InlineMath math="|\vec{E}|" /> (parallel equidistant lines = uniform <InlineMath math="\vec{E}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Conductors &amp; Line of Force Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Field lines ALWAYS strike &amp; leave a conductor at <strong>90°</strong> and do not enter its interior. <strong>Trap:</strong> A free moving charge does NOT follow a curved field line unless the line is straight and the particle starts from rest!
                </p>
              </div>
            </div>
          </div>

          {/* 7. Electric Flux */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Wind className="w-4 h-4 text-amber-400" />
                <span>7. Electric Flux &amp; Symmetry Shortcuts</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\Phi_E = \iint \vec{E}\cdot d\vec{A} = E A \cos\theta" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Area Vector Convention</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Area vector <InlineMath math="d\vec{A}" /> is strictly <strong>outward normal</strong> for closed surfaces. <InlineMath math="\theta" /> is the angle between <InlineMath math="\vec{E}" /> and <InlineMath math="\hat{n}" /> (NOT the angle with the plane surface!). Scalar SI unit: <InlineMath math="\text{N}\cdot\text{m}^2/\text{C} = \text{V}\cdot\text{m}" />. Outward flux is positive; inward flux is negative.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Cone &amp; Disk Solid-Angle Trick</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For a point charge <InlineMath math="q" /> at distance <InlineMath math="d" /> on the axis of a circular disk of radius <InlineMath math="R" /> (half-angle <InlineMath math="\theta" />): <InlineMath math="\Phi_{\text{disk}} = \frac{q}{2\varepsilon_0}(1 - \cos\theta) = \frac{q}{2\varepsilon_0}\left(1 - \frac{d}{\sqrt{d^2+R^2}}\right)" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Cube Corner &amp; Face Symmetry</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) <InlineMath math="q" /> at center of cube: <InlineMath math="\Phi_{\text{face}} = \frac{q}{6\varepsilon_0}" />.<br />
                  2) <InlineMath math="q" /> at center of one face: <InlineMath math="\Phi_{\text{cube}} = \frac{q}{2\varepsilon_0}" />.<br />
                  3) <InlineMath math="q" /> at a corner vertex: total <InlineMath math="\Phi_{\text{cube}} = \frac{q}{8\varepsilon_0}" />; 3 touching faces get <strong>0 flux</strong>, and the 3 opposite faces get <InlineMath math="\frac{q}{24\varepsilon_0}" /> each!
                </p>
              </div>
            </div>
          </div>

          {/* 8. Electric Dipole */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-400" />
                <span>8. Electric Dipole &amp; Field Profiles</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{p} = q(2\vec{a})\;\;(-q \to +q), \quad E_{\text{ax}} = 2E_{\text{eq}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Axial Line Field (End-On)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Exact: <InlineMath math="E_{\text{ax}} = \frac{1}{4\pi\varepsilon_0}\frac{2pr}{(r^2 - a^2)^2}" />. Far field (<InlineMath math="r \gg a" />): <InlineMath math="\vec{E}_{\text{ax}} = \frac{2k\vec{p}}{r^3}" /> (strictly <strong>parallel</strong> to <InlineMath math="\vec{p}" />). Unit: <InlineMath math="\text{C}\cdot\text{m}" /> (1 Debye <InlineMath math="\approx 3.336\times 10^{-30}\text{ C}\cdot\text{m}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Equatorial Line Field (Broadside)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Exact: <InlineMath math="E_{\text{eq}} = \frac{kp}{(r^2 + a^2)^{3/2}}" />. Far field (<InlineMath math="r \gg a" />): <InlineMath math="\vec{E}_{\text{eq}} = -\frac{k\vec{p}}{r^3}" /> (strictly <strong>antiparallel</strong> to <InlineMath math="\vec{p}" />!). At identical distance <InlineMath math="r" />, <InlineMath math="E_{\text{ax}} = 2E_{\text{eq}}" /> and dipole fields decay faster as <InlineMath math="1/r^3" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Arbitrary Polar Point (r, θ)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Magnitude: <InlineMath math="E(r,\theta) = \frac{kp}{r^3}\sqrt{1 + 3\cos^2\theta}" />. Radial &amp; tangential components give inclination <InlineMath math="\tan\alpha = \frac{1}{2}\tan\theta" /> relative to <InlineMath math="\hat{r}" />, making total angle <InlineMath math="\theta + \alpha" /> with <InlineMath math="\vec{p}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 9. Dipole in a Uniform External Field */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-purple-400" />
                <span>9. Dipole in an External Electric Field</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{\tau} = \vec{p}\times\vec{E}, \quad U = -\vec{p}\cdot\vec{E}, \quad T = 2\pi\sqrt{\frac{I}{pE}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Uniform Field: Torque, Zero Force</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In uniform <InlineMath math="\vec{E}" />, <InlineMath math="\vec{F}_{\text{net}} = q\vec{E} - q\vec{E} = \vec{0}" /> (zero translation!), while torque <InlineMath math="\tau = pE\sin\theta" /> tends to align <InlineMath math="\vec{p} \parallel \vec{E}" /> (<InlineMath math="\tau_{\max} = pE" /> at <InlineMath math="\theta = 90^\circ" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Equilibria &amp; Rotational SHM</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="U(\theta) = -pE\cos\theta" /> (work to rotate from <InlineMath math="\theta_1 \to \theta_2" />: <InlineMath math="W = pE(\cos\theta_1 - \cos\theta_2)" />). <InlineMath math="\theta = 0" />: stable (<InlineMath math="U_{\min} = -pE" />). <InlineMath math="\theta = \pi" />: unstable (<InlineMath math="U_{\max} = +pE" />). Small oscillations around <InlineMath math="\theta = 0" /> have period <InlineMath math="T = 2\pi\sqrt{I/(pE)}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Non-Uniform Field Pull Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  When <InlineMath math="\vec{E}" /> is non-uniform, net force is non-zero: <InlineMath math="\vec{F} = (\vec{p}\cdot\nabla)\vec{E}" /> (<InlineMath math="F_x = p\frac{dE}{dx}" /> when aligned). For a short dipole interacting with a point charge <InlineMath math="Q" /> (or second dipole): force scales as <InlineMath math="1/r^3" /> (dipole–charge) or <InlineMath math="1/r^4" /> (dipole–dipole)!
                </p>
              </div>
            </div>
          </div>

          {/* 10. Continuous Charge Distribution */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>10. Continuous Charge Distributions (λ, σ, ρ)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="d\vec{E} = \frac{k\,dq}{r^2}\hat{r}, \quad x_{\max,\text{ring}} = \pm\frac{R}{\sqrt{2}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Linear, Surface &amp; Volume Densities</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Linear: <InlineMath math="\lambda = \frac{dq}{dL}" /> [C/m]. Surface: <InlineMath math="\sigma = \frac{dq}{dA}" /> [C/m²]. Volume: <InlineMath math="\rho = \frac{dq}{dV}" /> [C/m³]. Circular arc of radius <InlineMath math="R" /> subtending angle <InlineMath math="\alpha" />: center field <InlineMath math="E = \frac{2k\lambda\sin(\alpha/2)}{R}" /> (semicircle <InlineMath math="\alpha = \pi \implies \frac{2k\lambda}{R}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Charged Ring on Axis</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="E_x = \frac{k Q x}{(x^2 + R^2)^{3/2}}" />. Zero at center (<InlineMath math="x=0" />), peaks at <InlineMath math="x = \pm \frac{R}{\sqrt{2}}" /> with <InlineMath math="E_{\max} = \frac{2kQ}{3\sqrt{3}R^2}" />! For small displacement <InlineMath math="x \ll R" /> of an opposite charge <InlineMath math="-q" />, <InlineMath math="F \approx -\frac{kQq}{R^3}x" /> executes SHM (<InlineMath math="\omega = \sqrt{\frac{kQq}{mR^3}}" />)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Uniformly Charged Circular Disk</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="E_{\text{disk}} = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{x^2 + R^2}}\right)" />. Notice two limits: as <InlineMath math="R \to \infty" /> (or <InlineMath math="x \ll R" />), recovers infinite plane sheet <InlineMath math="\frac{\sigma}{2\varepsilon_0}" />; as <InlineMath math="x \gg R" />, reduces to point charge <InlineMath math="\frac{k(\sigma\pi R^2)}{x^2}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 11. Gauss's Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>11. Gauss&apos;s Law &amp; Critical Inside/Outside Trap</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\Phi_{\text{closed}} = \oiint_S \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Fundamental Inverse-Square Law</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Total electric flux through ANY closed surface (irrespective of shape or size) equals <InlineMath math="Q_{\text{enclosed}} / \varepsilon_0" />. Differential form: <InlineMath math="\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0}" />. Holds strictly because Coulomb&apos;s field varies as <InlineMath math="1/r^2" /> in 3D!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Flux vs Local E Trap (IISER Favorite)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong><InlineMath math="\Phi" /></strong> depends <strong>ONLY on <InlineMath math="Q_{\text{enclosed}}" /></strong> (outside charges contribute zero net flux!). However, the vector <strong><InlineMath math="\vec{E}" /></strong> on the Gaussian surface is generated by <strong>ALL charges (both inside &amp; outside)</strong>. Note: <InlineMath math="\Phi = 0 \not\Rightarrow \vec{E} = 0" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Choosing Symmetry Surfaces</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Gauss&apos;s law is ALWAYS true, but useful for computing <InlineMath math="\vec{E}" /> only when symmetry makes <InlineMath math="|\vec{E}|" /> constant &amp; parallel/perpendicular to <InlineMath math="d\vec{A}" /> (Spherical, Cylindrical, Planar symmetries). Never place discrete charges right on the surface boundary!
                </p>
              </div>
            </div>
          </div>

          {/* 12. Applications of Gauss's Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-400" />
                <span>12. Applications of Gauss&apos;s Law (Wire, Sheet, Spheres &amp; Cavity)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="E_{\text{wire}} = \frac{\lambda}{2\pi\varepsilon_0 r}, \quad E_{\text{sheet}} = \frac{\sigma}{2\varepsilon_0}, \quad E_{\text{solid,in}} = \frac{\rho r}{3\varepsilon_0}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Line Charge &amp; Plane Sheets</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Infinite wire (<InlineMath math="\lambda" />): <InlineMath math="E = \frac{\lambda}{2\pi\varepsilon_0 r} \propto \frac{1}{r}" />. Infinite non-conducting sheet (<InlineMath math="\sigma" />): <InlineMath math="E = \frac{\sigma}{2\varepsilon_0}" /> (uniform, distance-independent!). Thick conducting surface: <InlineMath math="E = \frac{\sigma}{\varepsilon_0}" /> with outward electrostatic pressure <InlineMath math="P_e = \frac{\sigma^2}{2\varepsilon_0} = \frac{1}{2}\varepsilon_0 E^2" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Spherical Shell &amp; Solid Insulating Sphere</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Hollow shell (<InlineMath math="Q, R" />): <InlineMath math="E = 0" /> (<InlineMath math="r &lt; R" />); <InlineMath math="E = \frac{kQ}{r^2}" /> (<InlineMath math="r \ge R" />). Uniform solid sphere (<InlineMath math="\rho, R" />): inside (<InlineMath math="r &lt; R" />) <InlineMath math="E = \frac{kQr}{R^3} = \frac{\rho r}{3\varepsilon_0} \propto r" />; outside (<InlineMath math="r \ge R" />) <InlineMath math="E = \frac{kQ}{r^2}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Off-Center Spherical Cavity Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Carving a spherical cavity with center displaced by <InlineMath math="\vec{d}" /> from center of a uniform sphere (<InlineMath math="\rho" />) via superposition (<InlineMath math="+\rho" /> minus <InlineMath math="-\rho" />) yields a <strong>strictly UNIFORM field inside the entire cavity</strong>: <InlineMath math="\vec{E}_{\text{cavity}} = \frac{\rho \vec{d}}{3\varepsilon_0}" /> (independent of cavity radius &amp; internal point!).
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Spatial Decay Comparison Matrix */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Master Reference: Electric Field Formulae &amp; Spatial Decay Laws</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Charge Geometry</th>
                    <th className="py-2 px-3">Field Inside / Near</th>
                    <th className="py-2 px-3">Field Outside / Far</th>
                    <th className="py-2 pl-3">Distance Scaling</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Point Charge (<InlineMath math="Q" />)</td>
                    <td className="py-2 px-3 font-mono text-white/40">Singular at r=0</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{Q}{4\pi\varepsilon_0 r^2}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">r⁻²</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Electric Dipole (<InlineMath math="p" />)</td>
                    <td className="py-2 px-3 font-mono text-white/60">Axial vs Eq exact</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{p\sqrt{1+3\cos^2\theta}}{4\pi\varepsilon_0 r^3}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">r⁻³</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Infinite Wire (<InlineMath math="\lambda" />)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{\lambda}{2\pi\varepsilon_0 r}" /></td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{\lambda}{2\pi\varepsilon_0 r}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">r⁻¹</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Infinite Plane Sheet (<InlineMath math="\sigma" />)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{\sigma}{2\varepsilon_0}" /> (Conducting: <InlineMath math="\frac{\sigma}{\varepsilon_0}" />)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{\sigma}{2\varepsilon_0}" /></td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">r⁰ (Uniform)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Spherical Shell (<InlineMath math="Q, R" />)</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">0 (r &lt; R)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{Q}{4\pi\varepsilon_0 r^2}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">0 inside; r⁻² outside</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Uniform Solid Sphere (<InlineMath math="Q, R" />)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{Qr}{4\pi\varepsilon_0 R^3} = \frac{\rho r}{3\varepsilon_0}" /></td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{Q}{4\pi\varepsilon_0 r^2}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">r¹ inside; r⁻² outside</td>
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
