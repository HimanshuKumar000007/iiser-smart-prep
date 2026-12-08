import { useState } from 'react';
import {
  BookOpen,
  Magnet,
  Wind,
  Zap,
  Shield,
  ArrowLeftRight,
  Cpu,
  RotateCw,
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
      const saved = localStorage.getItem('chapter20_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter20_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 20: Electromagnetic Induction</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 20 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Electromagnetic Induction: Master Revision Notes &amp; Formula Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete IISER IAT synthesis spanning Faraday &amp; Henry&apos;s experiments, magnetic flux (<InlineMath math="\Phi_B = \vec{B}\cdot\vec{A}" />), Faraday&apos;s law &amp; induced charge (<InlineMath math="q = \frac{N\Delta\Phi_B}{R}" />), Lenz&apos;s law &amp; energy conservation, motional EMF (<InlineMath math="BLv" /> &amp; rotating rod <InlineMath math="\frac{1}{2}B\omega L^2" />), induced non-conservative electric fields, self &amp; mutual inductance (<InlineMath math="U = \frac{1}{2}LI^2" />), and AC generators.
            </p>
          </div>

          {/* 1. Experiments of Faraday & Henry */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Magnet className="w-4 h-4 text-amber-400" />
                <span>1. The Experiments of Faraday and Henry</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\text{Relative Motion / Changing } I \implies \frac{d\Phi_B}{dt} \ne 0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Exp 1: Bar Magnet + Coil</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Galvanometer deflects ONLY during <strong>relative motion</strong> between magnet and coil; faster speed produces larger deflection, and reversing pole or velocity flips deflection direction. Zero velocity = zero deflection!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Exp 2: Moving Current Coil</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Replacing the permanent magnet with a battery-powered coil induces an identical transient current during relative motion — proving changing magnetic field, not bar magnet materiality, drives induction.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Exp 3: Stationary Coils (Tap-Key Pulse)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  With both coils <strong>stationary</strong>, pressing or releasing the switch key in Coil 2 induces momentary current spikes in Coil 1 ONLY while current builds or collapses (<InlineMath math="\frac{dI}{dt} \ne 0" />)! Steady DC induces nothing.
                </p>
              </div>
            </div>
          </div>

          {/* 2. Magnetic Flux */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Wind className="w-4 h-4 text-cyan-400" />
                <span>2. Magnetic Flux &amp; Three Ways to Change It</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\Phi_B = \iint \vec{B}\cdot d\vec{A} = B A \cos\theta, \quad 1\text{ Wb} = 1\text{ T}\cdot\text{m}^2 = 10^8\text{ Mx}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Scalar Flux &amp; Angle Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Magnetic flux <InlineMath math="\Phi_B" /> is a <strong>scalar</strong> [Weber, Wb; <InlineMath math="[\Phi_B] = M L^2 T^{-2} A^{-1}" />]. <InlineMath math="\theta" /> is the angle between <InlineMath math="\vec{B}" /> and the <strong>area normal <InlineMath math="\hat{n}" /></strong> (if field makes angle <InlineMath math="\alpha" /> with coil plane, <InlineMath math="\Phi_B = BA\sin\alpha" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Three Mechanisms to Induce EMF</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For <InlineMath math="N" /> turns, flux linkage <InlineMath math="\Psi = N B A \cos\theta" /> can vary by:<br />
                  1) Changing magnitude <InlineMath math="B(t)" />;<br />
                  2) Changing active loop area <InlineMath math="A(t)" />;<br />
                  3) Rotating orientation angle <InlineMath math="\theta(t) = \omega t" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Closed vs Open Surface Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Over a <strong>closed</strong> surface, <InlineMath math="\oiint \vec{B}\cdot d\vec{A} = 0" /> always. Induction uses an <strong>open</strong> surface spanning a conducting loop, where <InlineMath math="\Phi_B" /> can be strongly non-zero and time-varying.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Faraday's Law of Induction */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>3. Faraday&apos;s Law of Induction &amp; Induced Charge Rule</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\mathcal{E} = -N\frac{d\Phi_B}{dt}, \quad I = \frac{|\mathcal{E}|}{R}, \quad \Delta q = \frac{N|\Delta\Phi_B|}{R}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Time-Independent Charge Shortcut!</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Total induced charge flowing around a closed circuit of resistance <InlineMath math="R" /> is <InlineMath math="\Delta q = \int \frac{|\mathcal{E}|}{R}dt = \frac{N|\Phi_f - \Phi_i|}{R}" /> — <strong>completely independent of how fast or slow</strong> the flux changes!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Open Circuit vs Closed Loop</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  An induced EMF <InlineMath math="\mathcal{E}" /> develops whenever <InlineMath math="d\Phi_B/dt \ne 0" /> even if the loop is open (<InlineMath math="R = \infty \implies I = 0, q = 0" />), whereas induced current <InlineMath math="I = \mathcal{E}/R" /> and heat dissipation require a closed conducting path!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Non-Conservative Induced E-Field</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Time-varying <InlineMath math="\vec{B}(t)" /> inside cylinder radius <InlineMath math="R" /> creates circular electric field lines: <InlineMath math="\oint \vec{E}_{\text{ind}}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}" />! Inside (<InlineMath math="r &lt; R" />): <InlineMath math="E = \frac{r}{2}\left|\frac{dB}{dt}\right| \propto r" />; outside (<InlineMath math="r &gt; R" />): <InlineMath math="E = \frac{R^2}{2r}\left|\frac{dB}{dt}\right| \propto \frac{1}{r}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Lenz's Law & Conservation of Energy */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>4. Lenz&apos;s Law, Conservation of Energy &amp; Eddy Currents</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\text{Polarity opposes }\Delta\Phi_B \implies P_{\text{mech}} = F_{\text{ext}} v = \frac{B^2 L^2 v^2}{R} = P_{\text{Joule}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Opposes the CHANGE (Not Flux Itself)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If inward flux <strong>increases</strong>, induced current creates an outward <InlineMath math="B_{\text{ind}}" /> (CCW). If inward flux <strong>decreases</strong>, induced current creates an inward <InlineMath math="B_{\text{ind}}" /> (CW) to sustain it! Free-falling magnet through a closed copper ring falls with <InlineMath math="a &lt; g" /> (both approaching AND leaving!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Energy Conservation Proof</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Lenz&apos;s law is strictly equivalent to <strong>Energy Conservation</strong>: mechanical pushing force against magnetic braking (<InlineMath math="F = \frac{B^2 L^2 v}{R}" />) supplies the exact electrical Joule power <InlineMath math="I^2 R" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Eddy Currents &amp; Damping Applications</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Swirling bulk currents induced in solid metal plates moving in <InlineMath math="\vec{B}" /> cause magnetic braking, dead-beat galvanometer damping, induction furnaces, and EM speedometers. Slotting plates or <strong>laminating transformer cores</strong> breaks eddy paths and cuts <InlineMath math="I^2R" /> loss!
                </p>
              </div>
            </div>
          </div>

          {/* 5. Motional Electromotive Force */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-purple-400" />
                <span>5. Motional Electromotive Force (Translating &amp; Rotating Conductors)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\mathcal{E} = \int (\vec{v}\times\vec{B})\cdot d\vec{l}, \quad \mathcal{E}_{\text{rod}} = B L v, \quad \mathcal{E}_{\text{rot}} = \frac{1}{2}B\omega L^2" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Lorentz Origin &amp; Polarity Rule</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Magnetic Lorentz force pushes positive mobile charges along <InlineMath math="\vec{v}\times\vec{B}" /> until electrostatic field balances it (<InlineMath math="qE = qvB" />). Hence the end pointed to by <strong><InlineMath math="\vec{v}\times\vec{B}" /></strong> becomes the higher-potential (<InlineMath math="+" />) terminal! Use effective chord <InlineMath math="L_{\text{eff}}" /> for bent wires!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Rotating Rod / Spoked Wheel</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Rod of length <InlineMath math="L" /> rotating at <InlineMath math="\omega" /> perpendicular to <InlineMath math="\vec{B}" />: <InlineMath math="\mathcal{E} = \int_0^L B(\omega r)\,dr = \frac{1}{2}B\omega L^2 = B\pi f L^2" />! Multiple metallic spokes between hub and rim act as parallel cells — EMF stays <InlineMath math="\frac{1}{2}B\omega L^2" /> (<strong>independent of number of spokes</strong>!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Sliding Rail Terminal Velocity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Rail of mass <InlineMath math="m" /> sliding frictionlessly under constant force <InlineMath math="F" /> or vertical gravity (<InlineMath math="mg" />) reaches terminal speed <InlineMath math="v_T = \frac{F R}{B^2 L^2}" /> (and <InlineMath math="v_T = \frac{mgR}{B^2 L^2}" /> vertically)! Moving a closed loop entirely inside uniform <InlineMath math="\vec{B}" /> induces <strong>zero net EMF</strong>!
                </p>
              </div>
            </div>
          </div>

          {/* 6. Inductance */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>6. Self &amp; Mutual Inductance, LR Transients &amp; Magnetic Energy</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\mathcal{E} = -L\frac{dI}{dt}, \quad L_{\text{sol}} = \mu_0 n^2 A l, \quad U = \frac{1}{2}LI^2, \quad u_B = \frac{B^2}{2\mu_0}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Self Inductance (Electrical Inertia)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\Phi = LI" /> [Henry, H]; back EMF <InlineMath math="\mathcal{E} = -L\frac{dI}{dt}" /> opposes any change in current. Long solenoid: <InlineMath math="L = \mu_0 \mu_r n^2 A l = \frac{\mu_0 \mu_r N^2 A}{l}" />. In an LR circuit (<InlineMath math="\tau = L/R" />): at <InlineMath math="t = 0^+" /> inductor acts as <strong>open circuit</strong>; at <InlineMath math="t \to \infty" /> acts as <strong>zero-resistance short</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Mutual Inductance &amp; Coupling (k)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\Phi_2 = M I_1 \implies \mathcal{E}_2 = -M\frac{dI_1}{dt}" /> with reciprocity <InlineMath math="M_{12} = M_{21} = M" />. Concentric coaxial solenoids (<InlineMath math="r_1 &lt; r_2" />): <InlineMath math="M = \mu_0 n_1 n_2 (\pi r_1^2) l" /> (uses the <strong>smaller inner area <InlineMath math="\pi r_1^2" /></strong>!). General bound: <InlineMath math="M = k\sqrt{L_1 L_2}" /> (<InlineMath math="0 \le k \le 1" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Coupled Coils &amp; Magnetic Energy Density</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Series coupled coils: <InlineMath math="L_{\text{eq}} = L_1 + L_2 \pm 2M" /> (<InlineMath math="+" /> aiding flux, <InlineMath math="-" /> opposing flux). Work building <InlineMath math="I" /> stores <InlineMath math="U_B = \frac{1}{2}LI^2" /> inside the field with energy density <InlineMath math="u_B = \frac{B^2}{2\mu_0}" /> [J/m³].
                </p>
              </div>
            </div>
          </div>

          {/* 7. AC Generator */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-emerald-400" />
                <span>7. AC Generator (Dynamo Principles)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\mathcal{E}(t) = N B A \omega \sin(\omega t), \quad \mathcal{E}_0 = N B A (2\pi f)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Flux vs EMF Phase Quadrature</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Rotating at <InlineMath math="\theta = \omega t" /> gives <InlineMath math="\Phi_B(t) = NBA\cos(\omega t)" /> and <InlineMath math="\mathcal{E}(t) = NBA\omega\sin(\omega t)" />. Thus <strong><InlineMath math="|\mathcal{E}|" /> is MAXIMUM when flux <InlineMath math="\Phi_B = 0" /></strong> (coil plane parallel to <InlineMath math="\vec{B}" />), and zero when flux is max!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Slip Rings vs Split-Ring Commutator</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two full continuous brass <strong>slip rings</strong> output sinusoidal AC (50 Hz in India, 60 Hz in US). Replacing slip rings with a single <strong>split-ring commutator</strong> rectifies external output into unidirectional pulsating DC!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Mechanical Torque Load</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Drawing load current <InlineMath math="I" /> generates opposing magnetic torque <InlineMath math="\tau = NIAB\sin\omega t" />: driving power <InlineMath math="\tau\omega = \mathcal{E}I" /> directly converts mechanical shaft work into electrical power!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Cheat-Sheet */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: Key Induction Formulas &amp; Time-Independence Traps</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Physical Quantity</th>
                    <th className="py-2 px-3">Formula</th>
                    <th className="py-2 pl-3">Dependence on Δt / Speed / R</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Induced EMF (<InlineMath math="\mathcal{E}" />)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="-N\frac{d\Phi_B}{dt}" /></td>
                    <td className="py-2 pl-3">Proportional to speed; <strong>independent of loop R</strong></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Total Induced Charge (<InlineMath math="\Delta q" />)</td>
                    <td className="py-2 px-3 font-mono text-emerald-300"><InlineMath math="\frac{N|\Delta\Phi_B|}{R}" /></td>
                    <td className="py-2 pl-3"><strong>Independent of time Δt</strong> or speed; proportional to 1/R</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Joule Heat Generated (<InlineMath math="\Delta H" />)</td>
                    <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\int \frac{\mathcal{E}^2}{R}\,dt" /></td>
                    <td className="py-2 pl-3">Depends on BOTH speed (linear in <InlineMath math="v" /> for constant move) and 1/R</td>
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
