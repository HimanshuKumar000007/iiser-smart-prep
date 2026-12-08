import { useState } from 'react';
import {
  BookOpen,
  Waves,
  Compass,
  Zap,
  BatteryCharging,
  Activity,
  Gauge,
  Cpu,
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
      const saved = localStorage.getItem('chapter21_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter21_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 21: Alternating Current</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 21 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Alternating Current: Master Revision Notes &amp; Phasor Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete revision blueprint across all 7 AC modules: pure resistor &amp; RMS averages (<InlineMath math="I_{\text{rms}} = I_m/\sqrt{2}" />), phasor vector representation, pure inductor (<InlineMath math="X_L = \omega L" />) &amp; capacitor (<InlineMath math="X_C = 1/\omega C" />), series LCR impedance (<InlineMath math="Z" />), resonance &amp; quality factor (<InlineMath math="Q" />), real power &amp; power factor (<InlineMath math="\cos\phi = R/Z" />), wattless current, and step-up/step-down transformers.
            </p>
          </div>

          {/* 1. AC Voltage Applied to a Resistor & RMS/Avg Rules */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Waves className="w-4 h-4 text-amber-400" />
                <span>1. AC Voltage Applied to a Resistor &amp; RMS / Half-Cycle Values</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="I_{\text{rms}} = \frac{I_m}{\sqrt{2}} \approx 0.707\,I_m, \quad I_{\text{avg,half}} = \frac{2I_m}{\pi} \approx 0.637\,I_m" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Zero Phase Shift in Pure R</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For <InlineMath math="v = V_m\sin\omega t" />, current <InlineMath math="i = \frac{V_m}{R}\sin\omega t = I_m\sin\omega t" /> reaches peaks and zeros <strong>simultaneously</strong> with voltage (<InlineMath math="\phi = 0" />). Instantaneous power <InlineMath math="p(t) = I_m^2 R\sin^2\omega t" /> pulsates at <InlineMath math="2\omega" /> with average <InlineMath math="P = I_{\text{rms}}^2 R" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Mains &amp; Meter Readings Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  AC ammeters/voltmeters read <strong>RMS</strong> values! Standard Indian household <InlineMath math="220\text{ V}" /> AC means <InlineMath math="V_{\text{rms}} = 220\text{ V}" />, so peak voltage is <InlineMath math="V_m = 220\sqrt{2} \approx 311\text{ V}" /> (peak-to-peak <InlineMath math="622\text{ V}" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Superposition RMS Shortcut</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For mixed DC + AC harmonic <InlineMath math="i(t) = I_0 + I_1\sin\omega t + I_2\cos 2\omega t" />, different frequencies are orthogonal: total <InlineMath math="I_{\text{rms}} = \sqrt{I_0^2 + \frac{I_1^2}{2} + \frac{I_2^2}{2}}" />! Same-frequency combo uses vector addition first!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Phasors */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>2. Representation of AC by Rotating Vectors (Phasors)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="v(t) = V_m \sin(\omega t + \phi) = \text{vertical projection of }\vec{V}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Phasor Algebra Mechanics</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Phasors rotate counterclockwise at angular frequency <InlineMath math="\omega" /> with fixed length equal to peak amplitude (<InlineMath math="V_m, I_m" />) or RMS (<InlineMath math="V, I" />). Their vertical projection equals the instantaneous value <InlineMath math="v(t)" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Vector Addition Replacing KVL Traps</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In series AC, instantaneous voltages sum algebraically (<InlineMath math="v = v_R + v_L + v_C" />), BUT RMS/peak voltages must be added <strong>vectorially as phasors</strong>: <InlineMath math="V_{\text{rms}} = \sqrt{V_R^2 + (V_L - V_C)^2}" /> — NEVER <InlineMath math="V_R + V_L + V_C" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">CCW Lead Convention</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Counterclockwise ahead = <strong>phase lead</strong> (<InlineMath math="+\phi" />). In series circuits, take common <InlineMath math="\vec{I}" /> as horizontal reference; in parallel branches, take common <InlineMath math="\vec{V}" /> as reference!
                </p>
              </div>
            </div>
          </div>

          {/* 3. AC Voltage Applied to an Inductor */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>3. AC Voltage Applied to a Pure Inductor</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="X_L = \omega L = 2\pi f L, \quad v_L \text{ leads } i \text{ by }\frac{\pi}{2}, \quad P_{\text{avg}} = 0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Current Lags by 90° (π/2)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  From KVL <InlineMath math="V_m\sin\omega t - L\frac{di}{dt} = 0" />, integrating gives <InlineMath math="i = \frac{V_m}{\omega L}\sin(\omega t - \pi/2)" />: voltage across an inductor <strong>LEADS current by 90°</strong> (CIVIL mnemonic: <em>L</em> lags in current).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Inductive Reactance (XL) &amp; DC Limit</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="X_L = 2\pi f L" /> [<InlineMath math="\Omega" />] scales <strong>linearly with frequency <InlineMath math="f" /></strong>. At DC (<InlineMath math="f = 0" />), <InlineMath math="X_L = 0" /> (easy DC short); at ultra-high <InlineMath math="f" />, blocks high-frequency AC!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Zero Net Power (Magnetic Bounce)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Instantaneous power <InlineMath math="p(t) = -\frac{V_m I_m}{2}\sin(2\omega t)" /> alternates evenly: inductor absorbs magnetic energy <InlineMath math="\frac{1}{2}LI^2" /> for two quarter-cycles and returns 100% back to the source for the next two — zero heating!
                </p>
              </div>
            </div>
          </div>

          {/* 4. AC Voltage Applied to a Capacitor */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <BatteryCharging className="w-4 h-4 text-purple-400" />
                <span>4. AC Voltage Applied to a Pure Capacitor</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}, \quad i \text{ leads } v_C \text{ by }\frac{\pi}{2}, \quad P_{\text{avg}} = 0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Current Leads by 90° (π/2)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="q = C V_m\sin\omega t \implies i = \frac{dq}{dt} = (\omega C V_m)\sin(\omega t + \pi/2)" />: capacitor current <strong>LEADS voltage by 90°</strong> (CIVIL: in <em>C</em>, <em>I</em> leads <em>V</em>).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Capacitive Reactance (XC) &amp; DC Block</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="X_C = \frac{1}{2\pi f C}" /> [<InlineMath math="\Omega" />] is <strong>inversely proportional to <InlineMath math="f" /></strong>. For DC (<InlineMath math="f=0" />), <InlineMath math="X_C = \infty" /> (blocks DC completely); at high frequencies, capacitor acts nearly as a short!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Zero Dissipation (Electric Bounce)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="p(t) = +\frac{V_m I_m}{2}\sin(2\omega t)" /> integrates to <InlineMath math="P_{\text{avg}} = 0" /> over a complete cycle: capacitor exchanges electrostatic field energy <InlineMath math="\frac{1}{2}CV^2" /> symmetrically with the AC source without thermal loss.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Series LCR Circuit & Resonance */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-400" />
                <span>5. Series LCR Circuit, Impedance &amp; Resonance</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="Z = \sqrt{R^2 + (X_L - X_C)^2}, \quad \omega_r = \frac{1}{\sqrt{LC}}, \quad Q = \frac{1}{R}\sqrt{\frac{L}{C}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Impedance Triangle &amp; Phase (φ)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="I_m = \frac{V_m}{Z}" />, phase lag of current <InlineMath math="\tan\phi = \frac{X_L - X_C}{R} = \frac{V_L - V_C}{V_R}" />.<br />
                  • <InlineMath math="X_L &gt; X_C" /> (inductive, high <InlineMath math="f" />): <InlineMath math="V" /> leads <InlineMath math="I" />.<br />
                  • <InlineMath math="X_C &gt; X_L" /> (capacitive, low <InlineMath math="f" />): <InlineMath math="I" /> leads <InlineMath math="V" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Series Resonance (<InlineMath math="X_L = X_C" />)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At <InlineMath math="f_r = \frac{1}{2\pi\sqrt{LC}}" />: 1) <InlineMath math="Z_{\min} = R" /> (purely resistive, <InlineMath math="\phi = 0" />); 2) <InlineMath math="I_{\max} = \frac{V}{R}" />; 3) <strong><InlineMath math="V_L = V_C" /> cancel out (<InlineMath math="180^\circ" /> opposed)</strong> so <InlineMath math="V_R = V_{\text{source}}" /> — individual <InlineMath math="V_L" /> and <InlineMath math="V_C" /> CAN exceed <InlineMath math="V_{\text{source}}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Quality Factor (Q) &amp; Bandwidth</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Half-power bandwidth (<InlineMath math="I = I_{\max}/\sqrt{2}" />): <InlineMath math="\Delta\omega = \frac{R}{L}" /> (<InlineMath math="\omega_r = \sqrt{\omega_1 \omega_2}" />). Sharpness <InlineMath math="Q = \frac{\omega_r}{\Delta\omega} = \frac{\omega_r L}{R} = \frac{1}{\omega_r C R} = \frac{1}{R}\sqrt{\frac{L}{C}}" />! Voltage magnification: <InlineMath math="V_L = V_C = Q V_{\text{source}}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 6. Power in AC Circuit */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                <span>6. Power in AC Circuits, Power Factor &amp; Choke Coil</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="P = V_{\text{rms}} I_{\text{rms}} \cos\phi = I_{\text{rms}}^2 R, \quad \cos\phi = \frac{R}{Z}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">True Power vs Apparent Power</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Apparent power <InlineMath math="S = V_{\text{rms}} I_{\text{rms}}" /> [VA]; real dissipated power <InlineMath math="P = V_{\text{rms}} I_{\text{rms}} \cos\phi" /> [W] occurs <strong>ONLY in resistance <InlineMath math="R" /></strong>. Low power factor forces higher line current <InlineMath math="I_{\text{rms}}" />, worsening <InlineMath math="I^2 R_{\text{line}}" /> transmission loss!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Wattless Current Component</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Decompose <InlineMath math="\vec{I}_{\text{rms}}" /> into active component <InlineMath math="I_{\text{rms}}\cos\phi" /> (in phase with <InlineMath math="\vec{V}" />) and <strong>wattless component <InlineMath math="I_{\text{rms}}\sin\phi" /></strong> (<InlineMath math="\pm 90^\circ" /> to <InlineMath math="\vec{V}" />, consuming <strong>zero average power</strong>!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Choke Coil vs Rheostat</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  A <strong>choke coil</strong> (high-<InlineMath math="L" />, negligible-<InlineMath math="r" /> inductor) limits AC current efficiently via inductive reactance <InlineMath math="X_L" /> (<InlineMath math="\cos\phi \approx 0" />) with almost zero <InlineMath math="I^2r" /> wasted heat — unlike a series resistor!
                </p>
              </div>
            </div>
          </div>

          {/* 7. Transformers */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>7. Transformers &amp; Core Energy Losses</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}\;(\text{ideal}), \quad \eta = \frac{V_s I_s}{V_p I_p}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Step-Up, Step-Down &amp; DC Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Works strictly on <strong>mutual induction</strong> (AC only — steady DC gives zero <InlineMath math="d\Phi/dt" /> and can burn primary winding!).<br />
                  • <strong>Step-Up (<InlineMath math="N_s &gt; N_p" />):</strong> raises voltage, lowers current (<InlineMath math="I_s &lt; I_p" />).<br />
                  • <strong>Step-Down (<InlineMath math="N_s &lt; N_p" />):</strong> lowers voltage, raises current!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Impedance Reflection Formula</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Connecting load <InlineMath math="R_L" /> across secondary makes primary see effective input resistance <InlineMath math="R_{\text{in}} = \left(\frac{N_p}{N_s}\right)^2 R_L" />! And output frequency <InlineMath math="f_s = f_p" /> is strictly <strong>unchanged</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Four Losses &amp; Remedies</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) <strong>Flux leakage:</strong> wind coaxial coils on closed core.<br />
                  2) <strong>Copper loss (<InlineMath math="I^2R" />):</strong> thicker Cu wires on high-current side.<br />
                  3) <strong>Eddy currents:</strong> <strong>laminated</strong> insulated silicon-steel sheets.<br />
                  4) <strong>Hysteresis loss:</strong> <strong>soft iron</strong> core (narrow loop)!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Cheat-Sheet */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: AC Elements &amp; Phase Relations</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Circuit Element</th>
                    <th className="py-2 px-3">Opposition (Ω)</th>
                    <th className="py-2 px-3">Phase Relation</th>
                    <th className="py-2 px-3">DC Limit (f = 0)</th>
                    <th className="py-2 pl-3">Power Factor (cos φ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Pure Resistor (R)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">R (const vs f)</td>
                    <td className="py-2 px-3">In phase (φ = 0°)</td>
                    <td className="py-2 px-3">Passes (R)</td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">1 (Max dissipation)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Pure Inductor (L)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="X_L = 2\pi f L" /> (∝ f)</td>
                    <td className="py-2 px-3 text-cyan-300">V leads I by 90°</td>
                    <td className="py-2 px-3">Short (X_L = 0)</td>
                    <td className="py-2 pl-3 font-mono text-rose-300">0 (Wattless)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Pure Capacitor (C)</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="X_C = \frac{1}{2\pi f C}" /> (∝ 1/f)</td>
                    <td className="py-2 px-3 text-purple-300">I leads V by 90°</td>
                    <td className="py-2 px-3">Open (X_C = ∞)</td>
                    <td className="py-2 pl-3 font-mono text-rose-300">0 (Wattless)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Series LCR at Resonance</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="Z_{\min} = R" /></td>
                    <td className="py-2 px-3 text-emerald-300">In phase (φ = 0°)</td>
                    <td className="py-2 px-3">Blocked by C</td>
                    <td className="py-2 pl-3 font-mono text-emerald-300">1 (V_L = V_C = Q·V)</td>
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
