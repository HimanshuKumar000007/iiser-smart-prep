import { useState } from 'react';
import {
  BookOpen,
  Repeat,
  Waves,
  Compass,
  Gauge,
  Scale,
  Zap,
  Anchor,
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
      const saved = localStorage.getItem('chapter13_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter13_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 13: Oscillations</strong> (covering periodic motion, SHM, reference circle, kinematics, Hooke&apos;s force law, energy, and simple pendulum) are currently being prepared and will be uploaded soon.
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
              <span>Chapter 13 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Oscillations: Master Revision Notes &amp; Formula Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete examination notes spanning periodic and oscillatory motions, SHM differential equation (<InlineMath math="\ddot{x} + \omega^2 x = 0" />), uniform circular motion phasor projections, velocity-acceleration phase quadrature, spring force law (<InlineMath math="F = -kx" />), mechanical energy conservation at frequency <InlineMath math="2\omega" />, and simple pendulum dynamics with effective gravity <InlineMath math="g_{\text{eff}}" />.
            </p>
          </div>

          {/* Topic 1: Periodic and Oscillatory Motions */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Repeat className="w-4 h-4 text-amber-400" />
                <span>1. Periodic and Oscillatory Motions</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="T = \frac{1}{f}, \quad \omega = 2\pi f = \frac{2\pi}{T}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Periodic vs Oscillatory</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Periodic:</strong> Repeats after fixed interval <InlineMath math="T" /> (<InlineMath math="f(t+T) = f(t)" />). <strong>Oscillatory:</strong> Back-and-forth motion about a stable mean equilibrium. Every oscillatory motion is periodic (if undamped), but planetary orbit is periodic without oscillation.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Cycle Distance &amp; Displacement</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In one full time period <InlineMath math="T" />, net displacement is <InlineMath math="0" />, average velocity <InlineMath math="\langle \vec{v} \rangle = 0" />, while total path distance is <InlineMath math="4A" /> (average speed <InlineMath math="= 4A/T" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Fourier Theorem</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Any arbitrary periodic function of period <InlineMath math="T" /> can be decomposed as a linear superposition of fundamental sine &amp; cosine harmonics of angular frequencies <InlineMath math="n\omega" /> (<InlineMath math="n = 1, 2, 3\dots" />).
                </p>
              </div>
            </div>
          </div>

          {/* Topic 2: Simple Harmonic Motion (SHM) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Waves className="w-4 h-4 text-cyan-400" />
                <span>2. Simple Harmonic Motion (SHM)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{d^2 x}{dt^2} + \omega^2 x = 0 \implies x(t) = A\cos(\omega t + \phi)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Defining Differential Law</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  SHM requires linear restoring acceleration strictly directed toward the mean position: <InlineMath math="a = -\omega^2 x" />. Time period <InlineMath math="T = \frac{2\pi}{\omega}" /> is independent of amplitude <InlineMath math="A" /> (isochronism).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Initial Conditions (A and φ)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Given <InlineMath math="(x_0, v_0)" /> at <InlineMath math="t=0" />: amplitude is <InlineMath math="A = \sqrt{x_0^2 + (v_0/\omega)^2}" />, and initial phase satisfies <InlineMath math="\tan\phi = -\frac{v_0}{\omega x_0}" /> (with cosine form).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">SHM Recognition Traps</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="a\sin\omega t + b\cos\omega t" /> IS SHM (<InlineMath math="A = \sqrt{a^2+b^2}" />). <InlineMath math="\sin^2\omega t = \frac{1}{2}(1 - \cos 2\omega t)" /> is SHM about <InlineMath math="y = \frac{1}{2}" /> with angular frequency <InlineMath math="2\omega" />! <InlineMath math="\sin\omega t + \cos 2\omega t" /> is periodic (<InlineMath math="T = 2\pi/\omega" />) but NOT SHM.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 3: SHM and Uniform Circular Motion */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>3. SHM &amp; Uniform Circular Motion (Reference Circle)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="x = A\cos\theta, \quad v_x = -A\omega\sin\theta, \quad a_x = -\omega^2 A\cos\theta" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Diameter Projection</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  SHM is the projection of UCM (radius <InlineMath math="A" />, angular speed <InlineMath math="\omega" />) onto any diameter. X-axis projection gives <InlineMath math="A\cos(\omega t + \phi)" />; Y-axis gives <InlineMath math="A\sin(\omega t + \phi)" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Phasor Time-Interval Trick</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Time <InlineMath math="\Delta t = \frac{\Delta\theta}{2\pi} T" />. From mean (<InlineMath math="0" />) to <InlineMath math="A/2" /> sweeps <InlineMath math="\pi/6 \implies \Delta t = T/12" />. From <InlineMath math="A/2" /> to extreme (<InlineMath math="A" />) sweeps <InlineMath math="\pi/3 \implies \Delta t = T/6" /> (twice as long!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Superposition of Orthogonal SHMs</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Equal <InlineMath math="\omega" /> along x and y: <InlineMath math="\Delta\phi = 0,\pi \implies" /> straight line; <InlineMath math="\Delta\phi = \pi/2" /> with <InlineMath math="A_x = A_y \implies" /> circle (UCM); unequal amplitudes <InlineMath math="\implies" /> ellipse.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 4: Velocity and Acceleration in SHM */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-amber-400" />
                <span>4. Velocity and Acceleration in SHM</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="v = \pm\omega\sqrt{A^2 - x^2}, \quad a = -\omega^2 x" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Turning Extremes vs Mean</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At mean (<InlineMath math="x=0" />): <InlineMath math="|v| = v_{\max} = \omega A" /> and <InlineMath math="a = 0" />. At extremes (<InlineMath math="x = \pm A" />): <InlineMath math="v = 0" /> momentarily, while <InlineMath math="|a| = a_{\max} = \omega^2 A" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Phase Quadrature Relations</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Velocity leads displacement by <InlineMath math="\pi/2" /> (<InlineMath math="90^\circ" />). Acceleration leads velocity by <InlineMath math="\pi/2" /> and is completely out of phase (<InlineMath math="\pi = 180^\circ" />) with displacement <InlineMath math="x" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Phase-Space &amp; Two-Point Formula</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\left(\frac{x}{A}\right)^2 + \left(\frac{v}{\omega A}\right)^2 = 1" /> is an ellipse! Given speeds <InlineMath math="v_1, v_2" /> at <InlineMath math="x_1, x_2" />: <InlineMath math="\omega = \sqrt{\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}" />.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 5: Force Law for SHM */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Scale className="w-4 h-4 text-purple-400" />
                <span>5. Force Law for Simple Harmonic Motion (Hooke&apos;s Law)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="F = -kx, \quad \omega = \sqrt{\frac{k}{m}}, \quad T = 2\pi\sqrt{\frac{m}{k}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Horizontal &amp; Vertical Springs</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In a vertical spring, gravity only shifts the equilibrium downward by <InlineMath math="y_0 = mg/k" /> — the oscillation period <InlineMath math="T = 2\pi\sqrt{m/k}" /> is <strong>strictly independent of g</strong> (same on Moon or in an accelerating lift!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Spring Combinations &amp; Cutting</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Parallel: <InlineMath math="k_{\text{eff}} = k_1 + k_2" />. Series: <InlineMath math="\frac{1}{k_{\text{eff}}} = \frac{1}{k_1} + \frac{1}{k_2}" />. Cutting a uniform spring of length <InlineMath math="L" /> and stiffness <InlineMath math="k" /> into <InlineMath math="n" /> equal pieces makes each stiffer: <InlineMath math="k' = n k" /> (<InlineMath math="kL = \text{const}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Reduced Mass &amp; Spring Mass</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two masses <InlineMath math="m_1, m_2" /> on one spring: <InlineMath math="T = 2\pi\sqrt{\mu/k}" /> with <InlineMath math="\mu = \frac{m_1 m_2}{m_1 + m_2}" />. Heavy spring of mass <InlineMath math="m_s" /> adds <InlineMath math="m_s/3" /> to effective mass: <InlineMath math="m_{\text{eff}} = m + \frac{m_s}{3}" />.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 6: Energy in Simple Harmonic Motion */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>6. Energy in Simple Harmonic Motion</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="K = \frac{1}{2}k(A^2-x^2), \quad U = \frac{1}{2}kx^2, \quad E = \frac{1}{2}kA^2" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Energy Partition &amp; Crossover</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Total mechanical energy <InlineMath math="E = \frac{1}{2}m\omega^2 A^2" /> is conserved (parabolic <InlineMath math="U(x)" /> and inverted parabolic <InlineMath math="K(x)" />). <InlineMath math="K = U = E/2" /> occurs at <InlineMath math="x = \pm \frac{A}{\sqrt{2}} \approx \pm 0.707 A" /> (NOT <InlineMath math="A/2" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">The 2ω Frequency Rule</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Since <InlineMath math="\sin^2(\omega t) = \frac{1 - \cos(2\omega t)}{2}" />, both <InlineMath math="K(t)" /> and <InlineMath math="U(t)" /> oscillate at <strong>twice the SHM frequency</strong> (<InlineMath math="f_{\text{energy}} = 2f" />, period <InlineMath math="T/2" />), while <InlineMath math="K - U" /> oscillates at <InlineMath math="2f" /> and <InlineMath math="K + U = E" /> is constant!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Time vs Space Averages</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Over one full cycle in <strong>time</strong>: <InlineMath math="\langle K \rangle_t = \langle U \rangle_t = \frac{E}{2} = \frac{1}{4}kA^2" />. Over <strong>position</strong> <InlineMath math="[-A, A]" />: <InlineMath math="\langle U \rangle_x = \frac{E}{3}" /> and <InlineMath math="\langle K \rangle_x = \frac{2E}{3}" />!
                </p>
              </div>
            </div>
          </div>

          {/* Topic 7: The Simple Pendulum */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Anchor className="w-4 h-4 text-amber-400" />
                <span>7. The Simple Pendulum &amp; Special Cases</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="T = 2\pi\sqrt{\frac{L}{g_{\text{eff}}}}, \quad \text{Seconds Pendulum: } T = 2\text{ s } (L \approx 1\text{ m})" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Small-Angle SHM Condition</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Restoring torque <InlineMath math="\tau = -mgL\sin\theta \approx -mgL\theta" /> gives angular SHM for <InlineMath math="\theta \lesssim 10^\circ" /> (<InlineMath math="\omega = \sqrt{g/L}" />). Period is independent of bob mass <InlineMath math="m" />. Maximum string tension at bottom: <InlineMath math="T_{\max} = mg(1 + \theta_0^2)" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Effective Gravity Frames</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Lift up/down: <InlineMath math="g_{\text{eff}} = g \pm a" /> (free fall <InlineMath math="g_{\text{eff}} = 0 \implies T = \infty" />). Horizontal cart: <InlineMath math="g_{\text{eff}} = \sqrt{g^2 + a^2}" />. Immersed in fluid (<InlineMath math="\rho_f" />): <InlineMath math="g_{\text{eff}} = g\left(1 - \frac{\rho_f}{\rho_s}\right)" />. Electric field: <InlineMath math="\vec{g}_{\text{eff}} = \vec{g} + \frac{q\vec{E}}{m}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Infinite L &amp; Clock Drift</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If <InlineMath math="L" /> is comparable to Earth&apos;s radius <InlineMath math="R_e" />: <InlineMath math="T = 2\pi\sqrt{\frac{1}{g(1/L + 1/R_e)}}" />. As <InlineMath math="L \to \infty" />, <InlineMath math="T \to 2\pi\sqrt{R_e/g} \approx 84.6\text{ min}" />! Thermal rod expansion: fractional clock loss <InlineMath math="\frac{\Delta T}{T} = \frac{1}{2}\alpha\Delta\theta" />.
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT High-Yield Comparison & Traps */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT High-Yield Traps: Simple Pendulum vs Spring-Mass</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Scenario Change</th>
                    <th className="py-2 px-3">Spring-Mass System (<InlineMath math="2\pi\sqrt{m/k}" />)</th>
                    <th className="py-2 pl-3">Simple Pendulum (<InlineMath math="2\pi\sqrt{L/g_{\text{eff}}}" />)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Taken to the Moon (<InlineMath math="g \to g/6" />)</td>
                    <td className="py-2 px-3 text-emerald-300">T unchanged</td>
                    <td className="py-2 pl-3 text-amber-300">Increases by factor √6</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Inside orbiting satellite (<InlineMath math="g_{\text{eff}} = 0" />)</td>
                    <td className="py-2 px-3 text-emerald-300">Oscillates normally (T unchanged)</td>
                    <td className="py-2 pl-3 text-rose-300">Does NOT oscillate (T → ∞)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Doubling bob / block mass (<InlineMath math="m \to 2m" />)</td>
                    <td className="py-2 px-3 text-amber-300">Increases by √2</td>
                    <td className="py-2 pl-3 text-emerald-300">T unchanged</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Hollow sphere filled with water slowly leaking</td>
                    <td className="py-2 px-3 font-mono text-white/60">N/A (T decreases as m drops)</td>
                    <td className="py-2 pl-3 text-cyan-300">COM lowers first (T ↑), then returns to center (T ↓ back to T₀)</td>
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
