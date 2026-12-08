import { useState } from 'react';
import {
  BookOpen,
  Waves,
  Activity,
  Gauge,
  Layers,
  CornerDownLeft,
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
      const saved = localStorage.getItem('chapter14_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter14_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 14: Waves</strong> (transverse &amp; longitudinal waves, progressive waves, wave speeds, superposition, reflection, standing waves, and beats) are currently being digitized and will appear here soon.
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
              <span>Chapter 14 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Waves: Master Revision Notes &amp; Formula Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete exam-focused synthesis across all 6 Waves modules: transverse vs longitudinal propagation, progressive harmonic wave relations (<InlineMath math="y = A\sin(kx \mp \omega t + \phi)" />), taut string &amp; Newton-Laplace acoustic speeds (<InlineMath math="v = \sqrt{T/\mu}" />, <InlineMath math="v = \sqrt{\gamma RT/M}" />), superposition, standing waves, organ pipe harmonics, rigid vs free boundary reflection phase flips, and beats (<InlineMath math="f_{\text{beat}} = |f_1 - f_2|" />).
            </p>
          </div>

          {/* Topic 1: Transverse and Longitudinal Waves */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Waves className="w-4 h-4 text-amber-400" />
                <span>1. Transverse &amp; Longitudinal Waves</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="v_{\text{wave}} = f\lambda, \quad \Delta P_0 = B k s_0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Mechanical Wave Prerequisites</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Waves transport <strong>energy and momentum</strong> without bulk transport of matter. Mechanical waves require both <strong>elasticity</strong> (restoring force) and <strong>inertia</strong> (mass density). Transverse mechanical waves propagate only in solids or under tension (shear rigidity <InlineMath math="G > 0" />), whereas longitudinal waves travel in solids, liquids, and gases (<InlineMath math="B > 0" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Particle vs Wave Direction</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Transverse:</strong> Particle oscillation <InlineMath math="\perp" /> wave velocity (crests &amp; troughs; can be polarized). <strong>Longitudinal:</strong> Particle oscillation <InlineMath math="\parallel" /> wave velocity (compressions &amp; rarefactions; cannot be polarized). Note: Surface water ripples are mixed elliptical trajectories!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Acoustic Pressure Quadrature Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If displacement is <InlineMath math="s = s_0\sin(kx - \omega t)" />, pressure excess is <InlineMath math="\Delta P = -B\frac{\partial s}{\partial x} = -\Delta P_0\cos(kx - \omega t)" /> (<InlineMath math="\Delta P_0 = B k s_0 = \rho v \omega s_0" />). Displacement nodes are <strong>pressure antinodes</strong> (<InlineMath math="\pi/2" /> phase lead)!
                </p>
              </div>
            </div>
          </div>

          {/* Topic 2: Displacement Relation in a Progressive Wave */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>2. Displacement Relation in a Progressive Wave</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="y(x,t) = A\sin(kx \mp \omega t + \phi)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">1D Wave PDE &amp; Propagation Sign</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Any twice-differentiable function <InlineMath math="y = f(ax \mp bt)" /> solves <InlineMath math="\frac{\partial^2 y}{\partial t^2} = v^2\frac{\partial^2 y}{\partial x^2}" /> with wave speed <InlineMath math="v = \frac{b}{a} = \frac{\omega}{k}" />. Opposite signs of <InlineMath math="x" /> and <InlineMath math="t" /> travel along <InlineMath math="+x" />; identical signs travel along <InlineMath math="-x" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Wave Slope vs Particle Velocity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Angular wavenumber <InlineMath math="k = \frac{2\pi}{\lambda}" />, angular frequency <InlineMath math="\omega = \frac{2\pi}{T}" />. Particle velocity obeys <InlineMath math="v_p = \frac{\partial y}{\partial t} = -v_{\text{wave}}\left(\frac{\partial y}{\partial x}\right)" /> (for a <InlineMath math="+x" /> wave) with <InlineMath math="v_{p,\max} = \omega A" /> and <InlineMath math="a_{p,\max} = \omega^2 A" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Phase &amp; Path Equivalence</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At fixed time, <InlineMath math="\Delta\phi = \frac{2\pi}{\lambda}\Delta x" />. At fixed position, <InlineMath math="\Delta\phi = \frac{2\pi}{T}\Delta t" />. General: <InlineMath math="\frac{\Delta\phi}{2\pi} = \frac{\Delta x}{\lambda} = \frac{\Delta t}{T}" />. Average wave power <InlineMath math="P_{\text{avg}} = \frac{1}{2}\mu\omega^2 A^2 v" />, Intensity <InlineMath math="I = \frac{1}{2}\rho\omega^2 A^2 v \propto A^2 f^2" />.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 3: The Speed of a Travelling Wave */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-emerald-400" />
                <span>3. The Speed of a Travelling Wave (Strings &amp; Sound)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="v_{\text{string}} = \sqrt{\frac{T}{\mu}}, \quad v_{\text{gas}} = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma R T}{M}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Transverse String &amp; Hanging Rope</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="v = \sqrt{\frac{F_T}{\mu}} = \sqrt{\frac{F_T}{\rho A}}" /> (independent of <InlineMath math="f" /> or <InlineMath math="A" />). For a uniform rope hanging vertically under gravity: at distance <InlineMath math="y" /> from free bottom, <InlineMath math="T = \mu g y \implies v(y) = \sqrt{gy}" />, uniform upward pulse acceleration <InlineMath math="a = \frac{g}{2}" />, climb time <InlineMath math="t = 2\sqrt{\frac{L}{g}}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Newton vs Laplace Sound Correction</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Solids (thin rod): <InlineMath math="\sqrt{Y/\rho}" /> (bulk solid <InlineMath math="\sqrt{(B + \frac{4}{3}\eta)/\rho}" />); Liquids: <InlineMath math="\sqrt{B/\rho}" />. Newton assumed isothermal compressions (<InlineMath math="B_T = P \implies 280\text{ m/s}" />, 16% low). Laplace proved sound is <strong>adiabatic</strong> (<InlineMath math="B_S = \gamma P \implies v \approx 331.3\text{ m/s}" /> at 0°C, <InlineMath math="\gamma = 1.4" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">P, T &amp; Humidity Traps</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) <strong>Pressure:</strong> At constant <InlineMath math="T" />, <InlineMath math="P/\rho = RT/M = \text{const}" />, so <InlineMath math="v" /> is <strong>independent of pressure</strong>!<br />
                  2) <strong>Temperature:</strong> <InlineMath math="v \propto \sqrt{T}" /> (<InlineMath math="\Delta v \approx 0.61\,\Delta T_{\text{°C}}" /> m/s near 0°C).<br />
                  3) <strong>Humidity:</strong> Moist air is less dense (<InlineMath math="M_{\text{H}_2\text{O}} = 18 &lt; M_{\text{air}} \approx 29" />), so sound travels <strong>faster</strong> in humid air!
                </p>
              </div>
            </div>
          </div>

          {/* Topic 4: Principle of Superposition & Standing Waves */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>4. Superposition, Interference &amp; Standing Waves</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="y = y_1 + y_2, \quad y_{\text{st}} = 2A\sin(kx)\cos(\omega t)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Coherent Interference</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Resultant amplitude: <InlineMath math="A_R = \sqrt{A_1^2 + A_2^2 + 2A_1 A_2\cos\Delta\phi}" />. Intensity: <InlineMath math="I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\Delta\phi" />. Max at <InlineMath math="\Delta\phi = 2n\pi" /> (<InlineMath math="\Delta x = n\lambda" />): <InlineMath math="I_{\max} = (\sqrt{I_1}+\sqrt{I_2})^2" />; Min at <InlineMath math="\Delta\phi = (2n+1)\pi" />: <InlineMath math="I_{\min} = (\sqrt{I_1}-\sqrt{I_2})^2" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Standing Waves Properties</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Opposite identical progressive waves form stationary nodes (<InlineMath math="A(x)=0" />) &amp; antinodes (<InlineMath math="2A" />). Consecutive node-to-node = <InlineMath math="\lambda/2" />; node-to-antinode = <InlineMath math="\lambda/4" />. Energy stays trapped inside loops (zero net power propagation). All particles inside one loop vibrate <strong>in phase</strong>; adjacent loops differ by <InlineMath math="\pi" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Strings &amp; Organ Pipes (Harmonics)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  String fixed at both ends &amp; <strong>Open Pipe:</strong> all harmonics <InlineMath math="f_n = \frac{nv}{2L}" /> (<InlineMath math="1:2:3\dots" />). <strong>Closed Pipe:</strong> only <strong>odd harmonics</strong> <InlineMath math="f_n = \frac{(2n-1)v}{4L}" /> (<InlineMath math="1:3:5\dots" />). End correction at open ends: <InlineMath math="e \approx 0.6r" /> (<InlineMath math="L_{\text{eff}} = L + e" /> or <InlineMath math="L + 2e" />).
                </p>
              </div>
            </div>
          </div>

          {/* Topic 5: Reflection of Waves */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <CornerDownLeft className="w-4 h-4 text-purple-400" />
                <span>5. Reflection &amp; Transmission of Waves</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="A_r = \frac{v_2 - v_1}{v_1 + v_2}A_i, \quad A_t = \frac{2v_2}{v_1 + v_2}A_i" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Rigid Boundary (Fixed End)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Since <InlineMath math="y(0,t) = 0" />, the reflected wave undergoes an instantaneous <strong>phase reversal of <InlineMath math="\pi" /> radians (180°)</strong>: a crest returns as a trough! Equation: if <InlineMath math="y_i = A\sin(kx-\omega t)" />, then <InlineMath math="y_r = -A\sin(kx+\omega t)" />. Always forms a displacement <strong>Node</strong>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Free Boundary (Open End / Ring)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Zero transverse force (<InlineMath math="\partial y/\partial x = 0" />): reflected wave has <strong>zero phase shift (<InlineMath math="\Delta\phi = 0" />)</strong>. A crest reflects as a crest! Equation: <InlineMath math="y_r = +A\sin(kx+\omega t)" />, creating a displacement <strong>Antinode</strong> of max amplitude <InlineMath math="2A" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Composite String Junction Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At a junction (<InlineMath math="\mu_1 \to \mu_2" />): <strong>frequency <InlineMath math="f" /> is unchanged</strong> across the boundary, while wavelength scales with speed (<InlineMath math="v_1/\lambda_1 = v_2/\lambda_2" />). Denser medium (<InlineMath math="\mu_2 &gt; \mu_1 \implies v_2 &lt; v_1" />): reflected wave flips sign (<InlineMath math="\Delta\phi = \pi" />). Transmitted wave NEVER flips phase!
                </p>
              </div>
            </div>
          </div>

          {/* Topic 6: Beats */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyan-400" />
                <span>6. Beats (Temporal Interference)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="f_{\text{beat}} = |f_1 - f_2|, \quad T_{\text{beat}} = \frac{1}{|f_1 - f_2|}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Modulated Wave Envelope</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two equal-amplitude waves (<InlineMath math="f_1 \approx f_2" />) sum to <InlineMath math="y = \left[2A\cos(\pi(f_1-f_2)t)\right]\sin\left(2\pi \frac{f_1+f_2}{2}t\right)" />. Intensity <InlineMath math="I \propto \cos^2(\pi\Delta f t)" /> peaks <strong>twice per cosine cycle</strong>, giving exact beat frequency <InlineMath math="f_{\text{beat}} = |f_1 - f_2|" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Audibility &amp; Maxima-Minima Timing</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Due to persistence of hearing (~0.1 s), human ears distinguish beats only when <InlineMath math="|f_1 - f_2| \lesssim 10\text{ Hz}" />. Time from one loud maximum to the immediately following silence minimum is <InlineMath math="\frac{1}{2} T_{\text{beat}} = \frac{1}{2|f_1 - f_2|}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Waxing vs Filing Tuning Fork Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Loading with wax:</strong> increases inertia <InlineMath math="\implies f \downarrow" />.<br />
                  <strong>Filing prongs:</strong> reduces mass <InlineMath math="\implies f \uparrow" />.<br />
                  Rule: If waxing unknown fork <InlineMath math="B" /> decreases beat rate, <InlineMath math="f_B" /> moved closer to <InlineMath math="f_A" />, meaning originally <InlineMath math="f_B = f_A + f_{\text{beat}}" />!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT High-Yield Reference Table */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: Boundary Reflections &amp; Normal Modes</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">System / Boundary</th>
                    <th className="py-2 px-3">Boundary Condition</th>
                    <th className="py-2 px-3">Harmonic Series</th>
                    <th className="py-2 pl-3">Fundamental Formula</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">String (Both ends fixed)</td>
                    <td className="py-2 px-3">Nodes at both ends; <InlineMath math="\Delta\phi = \pi" /> on reflection</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">All (1, 2, 3, 4…)</td>
                    <td className="py-2 pl-3 font-mono text-amber-300"><InlineMath math="f_1 = \frac{1}{2L}\sqrt{\frac{T}{\mu}}" /></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Open Organ Pipe (Open-Open)</td>
                    <td className="py-2 px-3">Disp. Antinodes (Pressure Nodes) at both ends</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">All (1, 2, 3, 4…)</td>
                    <td className="py-2 pl-3 font-mono text-amber-300"><InlineMath math="f_1 = \frac{v}{2(L+2e)}" /></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Closed Organ Pipe (Closed-Open)</td>
                    <td className="py-2 px-3">Node at closed, Antinode at open end</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">Odd only (1, 3, 5…)</td>
                    <td className="py-2 pl-3 font-mono text-amber-300"><InlineMath math="f_1 = \frac{v}{4(L+e)}" /></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Beats Phenomenon</td>
                    <td className="py-2 px-3">Equal amplitude, slight <InlineMath math="\Delta f" /></td>
                    <td className="py-2 px-3 font-mono text-purple-300">Temporal intensity cycles</td>
                    <td className="py-2 pl-3 font-mono text-amber-300"><InlineMath math="f_{\text{beat}} = |f_1 - f_2|" /></td>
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
