import { useState } from 'react';
import {
  BookOpen,
  Flame,
  Zap,
  Activity,
  ShieldAlert,
  Cpu,
  Sparkles,
  Waves,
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
      const saved = localStorage.getItem('chapter25_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter25_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 25: Dual Nature of Radiation &amp; Matter</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 25 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Dual Nature of Radiation &amp; Matter: Master Revision Notes
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              High-yield quantum physics synthesis spanning electron emission &amp; work function (<InlineMath math="\phi_0" />), photoelectric effect experiments &amp; stopping potential (<InlineMath math="V_0" />), wave-theory contradictions, Einstein&apos;s photoelectric equation (<InlineMath math="h\nu = \phi_0 + K_{\max}" />), photon momentum &amp; flux, and de Broglie matter waves (<InlineMath math="\lambda = h/p" />).
            </p>
          </div>

          {/* 1. Electron Emission */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>1. Electron Emission &amp; Metal Work Function</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\phi_0 = h\nu_0 = \frac{hc}{\lambda_0}, \quad 1\text{ eV} = 1.602 \times 10^{-19}\text{ J}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Work Function Extremes</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Minimum energy required for a surface electron to escape metallic binding: <strong>Cesium (Cs)</strong> has lowest <InlineMath math="\phi_0 \approx 2.14\text{ eV}" /> (used in photocells); <strong>Platinum (Pt)</strong> has highest <InlineMath math="\phi_0 \approx 5.65\text{ eV}" />. Note <InlineMath math="\phi_0" /> is purely a material property (independent of intensity!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Four Emission Mechanisms</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) <strong>Thermionic:</strong> heating metal.<br />
                  2) <strong>Field:</strong> extreme <InlineMath math="\vec{E} \sim 10^8\text{ V/m}" /> pulling.<br />
                  3) <strong>Secondary:</strong> high-speed particle impact.<br />
                  4) <strong>Photoelectric:</strong> illumination above <InlineMath math="\nu_0" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Why Most Electrons Lose Energy</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Even at monochromatic frequency <InlineMath math="\nu" />, emitted photoelectrons emerge with kinetic energies from <InlineMath math="0 \to K_{\max}" /> because deeper electrons suffer inelastic collisions before reaching the surface!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Photoelectric Effect */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>2. Photoelectric Effect (Hertz, Hallwachs &amp; Lenard)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\nu \ge \nu_0 \iff \lambda \le \lambda_0, \quad \Delta t_{\text{emission}} &lt; 10^{-9}\text{ s}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Historical Discovery</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Hertz (1887)</strong> noticed high-voltage sparks jumped easier when UV hit the cathode. <strong>Hallwachs &amp; Lenard</strong> showed negatively charged Zn plate loses charge under UV (whereas positively charged plate retains charge — confirming negative <InlineMath math="e^-" /> ejection!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Spectral Metal Sensitivity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Alkali metals (Li, Na, K, Rb, Cs) respond to <strong>visible light</strong>, while Zn, Cd, Mg require <strong>UV radiation</strong>! Window must be <strong>quartz</strong> (glass absorbs UV!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Zero Time Lag</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Provided <InlineMath math="\nu &gt; \nu_0" />, photoemission begins <strong>instantaneously (&lt; 10⁻⁹ s)</strong> even for ultra-dim starlight! Below <InlineMath math="\nu_0" />, even blinding laser intensity produces zero electrons!
                </p>
              </div>
            </div>
          </div>

          {/* 3. Experimental Study of Photoelectric Effect */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>3. Experimental Study (Current, Intensity, Frequency &amp; Stopping Potential)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="I_{\text{sat}} \propto \text{Intensity (fixed }\nu\text{)}, \quad K_{\max} = e V_0 \text{ independent of Intensity}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Intensity Law &amp; Point-Source Scaling</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At fixed <InlineMath math="\nu &gt; \nu_0" />, saturation photocurrent <InlineMath math="I_{\text{sat}}" /> scales <strong>strictly linearly with light intensity</strong> (<InlineMath math="I_p \propto \text{Intensity} \propto \frac{1}{r^2}" /> for a point lamp!). Notice <strong><InlineMath math="V_0" /> does NOT depend on lamp distance <InlineMath math="r" /></strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Stopping Potential (Cut-off V₀)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Minimum negative anode retarding potential <InlineMath math="-V_0" /> reducing current to zero measures the fastest electron KE: <InlineMath math="K_{\max} = e V_0 = \frac{1}{2}m v_{\max}^2" />. Increasing <InlineMath math="\nu" /> increases <InlineMath math="V_0" />; increasing intensity keeps <InlineMath math="V_0" /> locked!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Equal Intensity at Higher ν Trap!</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If you keep power/intensity <InlineMath math="I" /> fixed and <strong>increase frequency <InlineMath math="\nu" /></strong>, each photon carries more <InlineMath math="h\nu" />, so photon arrival rate <InlineMath math="\frac{I A}{h\nu}" /> actually <strong>DROPS</strong> (<InlineMath math="I_{\text{sat}} \downarrow" /> if quantum efficiency is fixed)!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Photoelectric Effect & Wave Theory Failure */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-rose-400 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span>4. Why Classical Wave Theory Fails Completely</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\text{3 Fatal Contradictions: } K_{\max}(I), \;\; \text{No }\nu_0, \;\; \text{Time Delay}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
                <span className="text-rose-400 font-bold block font-heading">1. Amplitude–KE Mismatch</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Wave theory says larger <InlineMath math="E_0" /> (higher intensity) delivers larger oscillating force to every electron, predicting <InlineMath math="K_{\max}" /> grows with intensity. Reality: <InlineMath math="K_{\max}" /> is strictly independent of intensity!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
                <span className="text-rose-400 font-bold block font-heading">2. Existence of Cutoff Frequency (ν₀)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Wave theory claims ANY low frequency should eject electrons if intensity is cranked up high enough. Reality: below <InlineMath math="\nu_0" />, emission is <strong>strictly forbidden</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
                <span className="text-rose-400 font-bold block font-heading">3. Continuous Absorption Delay</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Sharing wave energy across ~10¹⁹ surface atoms would take <strong>hours</strong> for one atom to gather <InlineMath math="\phi_0 \sim 2\text{ eV}" /> at weak intensity — contradicting observed <InlineMath math="&lt; 10^{-9}\text{ s}" /> ejection!
                </p>
              </div>
            </div>
          </div>

          {/* 5. Einstein's Photoelectric Equation */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-amber-400" />
                <span>5. Einstein&apos;s Photoelectric Equation &amp; Universal Plot Slope</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="K_{\max} = h\nu - \phi_0, \quad V_0 = \left(\frac{h}{e}\right)\nu - \frac{\phi_0}{e}, \quad hc \approx 1240\text{ eV}\cdot\text{nm}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">1-to-1 Quantum Absorption</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  One electron absorbs one entire quantum <InlineMath math="h\nu" /> instantly: <InlineMath math="h\nu = \phi_0 + K_{\max} \implies e V_0 = \frac{hc}{\lambda} - \frac{hc}{\lambda_0}" />. Fast numerical shortcut: <strong><InlineMath math="E(\text{eV}) \approx \frac{1240}{\lambda(\text{nm})} = \frac{12400}{\lambda(\text{\AA})}" /></strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Universal Slope Trap (<InlineMath math="h/e" />)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Graphing <InlineMath math="V_0" /> vs <InlineMath math="\nu" /> for ANY two metals gives <strong>parallel straight lines</strong> of identical universal slope <InlineMath math="\frac{h}{e} \approx 4.14 \times 10^{-15}\text{ V}\cdot\text{s}" />! X-intercept = <InlineMath math="\nu_0" />; magnitude of Y-intercept = <InlineMath math="\phi_0 / e" />! (Millikan verified <InlineMath math="h" /> via this slope!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Doubling Frequency Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If incident frequency doubles (<InlineMath math="\nu \to 2\nu" />), stopping potential / <InlineMath math="K_{\max}" /> becomes <strong>MORE than double</strong>: <InlineMath math="K_{\max}' = 2h\nu - \phi_0 = 2(h\nu - \phi_0) + \phi_0 = 2K_{\max} + \phi_0 &gt; 2K_{\max}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 6. Particle Nature of Light: The Photon */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>6. Particle Nature of Light: Properties of the Photon</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="E = h\nu = pc, \quad p = \frac{h}{\lambda} = \frac{E}{c}, \quad m_0 = 0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Core Quantum Properties</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) Rest mass <InlineMath math="m_0 = 0" />; always travels at <InlineMath math="c" /> in vacuum.<br />
                  2) Electrically neutral (<strong>zero deflection</strong> in <InlineMath math="\vec{E}" /> and <InlineMath math="\vec{B}" />!).<br />
                  3) Photon–particle collisions conserve <InlineMath math="E" /> &amp; <InlineMath math="\vec{p}" />, <strong>NOT photon number</strong> (photons can be created or absorbed)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Photon Flux &amp; Number Counting</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Laser/lamp power <InlineMath math="P" /> [W] at wavelength <InlineMath math="\lambda" /> emits <InlineMath math="\frac{dN}{dt} = \frac{P}{E_{\text{photon}}} = \frac{P\lambda}{hc}" /> photons/sec! Note inside glass (<InlineMath math="n" />), <InlineMath math="v" /> and <InlineMath math="\lambda" /> drop by <InlineMath math="n" />, while frequency <InlineMath math="\nu" /> and <strong>photon energy <InlineMath math="h\nu" /> stay invariant</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Photon Radiation Force</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Force on absorbing target (reflectivity <InlineMath math="r = 0" />): <InlineMath math="F = \frac{P}{c}" />. On perfect mirror (<InlineMath math="r = 1" />): <InlineMath math="F = \frac{2P}{c}" />. Partial reflectivity <InlineMath math="R" /> at normal incidence: <InlineMath math="F = (1 + R)\frac{P}{c}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 7. Wave Nature of Matter */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Waves className="w-4 h-4 text-cyan-400" />
                <span>7. Wave Nature of Matter (de Broglie Hypothesis)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mK}}, \quad \lambda_e \approx \frac{12.27}{\sqrt{V}}\;\text{\AA}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Matter Waves vs EM Waves</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Applies to ALL moving particles (charged or neutral!) — independent of charge! Macroscopic baseballs have negligible <InlineMath math="\lambda \sim 10^{-34}\text{ m}" />. For same <InlineMath math="K" />, <InlineMath math="\lambda \propto \frac{1}{\sqrt{m}}" /> (lightest particle has longest <InlineMath math="\lambda" />); for same <InlineMath math="v" />, <InlineMath math="\lambda \propto \frac{1}{m}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Davisson-Germer &amp; Bohr Quantization</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Davisson–Germer</strong> diffracted 54 V electrons off a Ni crystal (<InlineMath math="\lambda \approx 1.67\;\text{\AA}" /> matching <InlineMath math="\frac{12.27}{\sqrt{54}}" />!). Electron standing waves on Bohr orbit require <InlineMath math="2\pi r = n\lambda = \frac{nh}{mv} \implies L = \frac{nh}{2\pi}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Thermal Neutrons &amp; Photon-Electron Match</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Thermal neutron (<InlineMath math="\langle K \rangle = \frac{3}{2}k_B T" />): <InlineMath math="\lambda = \frac{h}{\sqrt{3 m_n k_B T}}" />.<br />
                  <strong>Ratio Trap:</strong> If a photon and an electron share identical <InlineMath math="\lambda" />, they have <strong>identical momentum <InlineMath math="p = h/\lambda" /></strong>, while <InlineMath math="\frac{E_{\text{photon}}}{K_e} = \frac{2mc\lambda}{h} = \frac{2c}{v} \gg 1" />!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Cheat-Sheet */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: de Broglie Wavelength Shortcuts (Accelerated Through Potential V)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Particle</th>
                    <th className="py-2 px-3">Mass &amp; Charge</th>
                    <th className="py-2 px-3">Shortcut λ (Å)</th>
                    <th className="py-2 pl-3">Ratio at Same V (<InlineMath math="\propto 1/\sqrt{mq}" />)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Electron (<InlineMath math="e^-" />)</td>
                    <td className="py-2 px-3 font-mono"><InlineMath math="m_e,\; e" /></td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{12.27}{\sqrt{V}}\;\text{\AA}" /></td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">Longest (lightest!)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Proton (<InlineMath math="p" />)</td>
                    <td className="py-2 px-3 font-mono"><InlineMath math="m_p \approx 1836\,m_e,\; e" /></td>
                    <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\frac{0.286}{\sqrt{V}}\;\text{\AA}" /></td>
                    <td className="py-2 pl-3 font-mono"><InlineMath math="\lambda_p = \sqrt{8}\,\lambda_\alpha" /></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Deuteron (<InlineMath math="d" />)</td>
                    <td className="py-2 px-3 font-mono"><InlineMath math="2 m_p,\; e" /></td>
                    <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\frac{0.202}{\sqrt{V}}\;\text{\AA}" /></td>
                    <td className="py-2 pl-3 font-mono"><InlineMath math="\lambda_d = 2\,\lambda_\alpha" /></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Alpha Particle (<InlineMath math="\alpha" />)</td>
                    <td className="py-2 px-3 font-mono"><InlineMath math="4 m_p,\; 2e" /></td>
                    <td className="py-2 px-3 font-mono text-purple-300"><InlineMath math="\frac{0.101}{\sqrt{V}}\;\text{\AA}" /></td>
                    <td className="py-2 pl-3 font-mono text-rose-300">Shortest (heaviest + 2e)</td>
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
