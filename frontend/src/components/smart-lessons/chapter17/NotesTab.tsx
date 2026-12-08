import { useState } from 'react';
import {
  BookOpen,
  Zap,
  Activity,
  Gauge,
  Wind,
  TrendingUp,
  Layers,
  Thermometer,
  Flame,
  BatteryCharging,
  GitBranch,
  Shuffle,
  Scale,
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
      const saved = localStorage.getItem('chapter17_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter17_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 17: Current Electricity</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 17 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Current Electricity: Master Revision Notes &amp; Formula Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              High-yield IISER IAT revision across all 12 topics: electric current &amp; scalar/vector current density (<InlineMath math="\vec{J} = \sigma\vec{E}" />), microscopic drift velocity (<InlineMath math="I = n e A v_d" />), Ohm&apos;s law &amp; non-ohmic limits, wire stretching (<InlineMath math="R \propto L^2" />), temperature variation of resistivity, Joule power &amp; bulb ratings, cells (<InlineMath math="V = \mathcal{E} \mp Ir" />) &amp; maximum power theorem, series/parallel cell mixes, Kirchhoff&apos;s laws, and Wheatstone/Meter bridge circuits.
            </p>
          </div>

          {/* 1. Electric Current */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>1. Electric Current &amp; Current Density</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="I = \frac{dq}{dt}, \quad \vec{J} = \frac{dI}{dA_\perp}\hat{n}, \quad I = \iint \vec{J}\cdot d\vec{A}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Scalar Current vs Vector J</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Electric current <InlineMath math="I" /> has direction along a wire but is a <strong>SCALAR</strong> (obeys algebraic addition at nodes, NOT parallelogram law!). Current density <InlineMath math="\vec{J}" /> is a <strong>VECTOR</strong> [A/m²]; current is the flux of <InlineMath math="\vec{J}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Area Integration &amp; Rotating Charge</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Total charge flowing: <InlineMath math="q = \int I(t)\,dt" /> (area under <InlineMath math="I" />–<InlineMath math="t" /> curve). Charge <InlineMath math="q" /> revolving in frequency <InlineMath math="f" />: equivalent circular current <InlineMath math="I = qf = \frac{qv}{2\pi r} = \frac{q\omega}{2\pi}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Steady Current Continuity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In steady state along a wire of <strong>non-uniform cross-section</strong>: current <InlineMath math="I" /> is strictly constant everywhere! Thus <InlineMath math="J = \frac{I}{A} \propto \frac{1}{A}" />, electric field <InlineMath math="E = \frac{J}{\sigma} \propto \frac{1}{A}" />, and drift speed <InlineMath math="v_d \propto \frac{1}{A}" /> increase at narrow necks!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Electric Currents in Conductors */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>2. Electric Currents in Conductors (Speed Hierarchy)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="v_d \sim 10^{-4}\text{ m/s} \ll v_{\text{th}} \sim 10^5\text{ m/s} \ll v_{\text{EM}} \sim 3\times 10^8\text{ m/s}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Zero-Field Thermal Equilibrium</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Free conduction electrons (<InlineMath math="n \sim 10^{28}\text{ m}^{-3}" />) zip randomly at Fermi/thermal speeds <InlineMath math="v_{\text{th}} \sim 10^5\text{–}10^6\text{ m/s}" />, colliding with lattice ions; random vector sum <InlineMath math="\sum \vec{u}_i = 0 \implies I = 0" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Why Lights Turn On Instantly</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  An individual electron takes hours to drift 1 meter (<InlineMath math="v_d \sim 0.1\text{ mm/s}" />), yet bulbs light instantly because the <strong>electric field / EM wave</strong> propagates along the circuit at near-light speed (<InlineMath math="\sim 10^8\text{ m/s}" />), nudging electrons everywhere simultaneously!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Charge Carrier Diversity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Metals: electrons (<InlineMath math="e^-" />). Electrolytes: both <InlineMath math="+" /> and <InlineMath math="-" /> ions (<InlineMath math="I_{\text{tot}} = I_+ + I_-" /> moving opposite). Semiconductors: electrons + holes. Conductors remain electrically neutral overall while carrying steady current!
                </p>
              </div>
            </div>
          </div>

          {/* 3. Ohm's Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-emerald-400" />
                <span>3. Ohm&apos;s Law &amp; Wire-Stretching Geometry</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{J} = \sigma\vec{E}, \quad V = IR, \quad R = \rho\frac{L}{A}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Macroscopic vs Microscopic Form</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="V = IR" /> (macroscopic; <InlineMath math="R = \frac{1}{G}" /> in <InlineMath math="\Omega" />) holds ONLY if <InlineMath math="T" /> is constant. Microscopic point law: <InlineMath math="\vec{J} = \sigma\vec{E} = \frac{\vec{E}}{\rho}" /> (resistivity <InlineMath math="\rho" /> is intrinsic to material &amp; <InlineMath math="T" />, NOT wire shape).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Wire Stretching Trap (Volume Fixed!)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Stretching a wire keeps volume <InlineMath math="V = AL" /> constant! Thus <InlineMath math="R = \rho\frac{L^2}{V} = \rho\frac{V}{A^2}" />:<br />
                  • Stretched <InlineMath math="n" /> times in length (<InlineMath math="L' = nL" />): <InlineMath math="R' = n^2 R" />.<br />
                  • Radius compressed to <InlineMath math="r/n" />: <InlineMath math="R' = n^4 R" />.<br />
                  • Small % stretch (<InlineMath math="x \ll 10\%" />): <InlineMath math="\frac{\Delta R}{R} \approx 2\frac{\Delta L}{L}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Cuboid Faces Resistance</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For a rectangular block (<InlineMath math="a \times b \times c" />): <InlineMath math="R_{\max}" /> is across the longest dimension (<InlineMath math="\rho a/(bc)" />); <InlineMath math="R_{\min}" /> is across the shortest thickness (<InlineMath math="\rho c/(ab)" />).
                </p>
              </div>
            </div>
          </div>

          {/* 4. Drift of Electrons & Origin of Resistivity */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Wind className="w-4 h-4 text-amber-400" />
                <span>4. Drift Velocity, Mobility &amp; Origin of Resistivity</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{v}_d = -\frac{e\tau}{m}\vec{E}, \quad I = n e A v_d, \quad \rho = \frac{m}{n e^2 \tau}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Relaxation Time (τ) Derivation</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Average time between lattice collisions is relaxation time <InlineMath math="\tau \sim 10^{-14}\text{ s}" />. Constant acceleration <InlineMath math="-e\vec{E}/m" /> produces steady net drift <InlineMath math="\vec{v}_d = -\frac{e\vec{E}}{m}\tau" /> (opposite to <InlineMath math="\vec{E}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Mobility &amp; Microscopic Resistivity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Mobility <InlineMath math="\mu = \frac{|v_d|}{E} = \frac{e\tau}{m}" /> [<InlineMath math="\text{m}^2/(\text{V}\cdot\text{s})" />]. Combining <InlineMath math="J = n e v_d" /> gives <InlineMath math="\sigma = \frac{n e^2 \tau}{m} = n e \mu" /> and <InlineMath math="\rho = \frac{m}{n e^2 \tau}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Series Conduction Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For two wires of same metal in series carrying steady <InlineMath math="I" />: if <InlineMath math="A_1 \ne A_2" />, <InlineMath math="v_d \propto 1/A" />. If same dimensions of Cu (<InlineMath math="n_1" />) vs Al (<InlineMath math="n_2" />), drift speeds satisfy <InlineMath math="n_1 v_{d1} = n_2 v_{d2}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 5. Limitations of Ohm's Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>5. Limitations of Ohm&apos;s Law (Non-Ohmic Devices)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="R_{\text{static}} = \frac{V}{I}, \quad r_{\text{dyn}} = \frac{dV}{dI}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Non-Linearity &amp; Self-Heating</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Even metallic filament bulbs fail Ohm&apos;s law at high currents because <InlineMath math="T \uparrow" /> raises <InlineMath math="\rho" />: <InlineMath math="V" /> rises faster than <InlineMath math="I" /> (<InlineMath math="I" />–<InlineMath math="V" /> curve bends toward V-axis).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Asymmetric Polarity (p-n Diode)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In a p-n junction diode, <InlineMath math="I" /> depends on voltage sign: forward bias (<InlineMath math="V &gt; 0.7\text{ V}" />) gives mA current exponentially; reverse bias gives <InlineMath math="\sim \mu\text{A}" /> until avalanche breakdown.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Non-Unique V-I (GaAs Trap)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In <strong>Gallium Arsenide (GaAs)</strong> &amp; tunnel diodes, more than one <InlineMath math="V" /> gives the same <InlineMath math="I" />, creating a <strong>negative differential resistance</strong> region (<InlineMath math="\frac{dV}{dI} &lt; 0" />) used in high-frequency oscillators!
                </p>
              </div>
            </div>
          </div>

          {/* 6. Resistivity of Various Materials */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>6. Resistivity Spectrum &amp; Resistor Engineering</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\rho_{\text{metal}} \sim 10^{-8}, \quad \rho_{\text{semi}} \sim 10^{-4}\text{–}10^3, \quad \rho_{\text{ins}} &gt; 10^{10}\;\Omega\cdot\text{m}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Conductors, Alloys &amp; Insulators</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Best conductors: Ag (<InlineMath math="1.6\times 10^{-8}" />), Cu (<InlineMath math="1.7\times 10^{-8}" />), Al. Alloys (Nichrome, Manganin, Constantan) have <InlineMath math="\rho \sim 10^{-6}\;\Omega\cdot\text{m}" />. Glass/Rubber exceed <InlineMath math="10^{12}\;\Omega\cdot\text{m}" /> (20+ orders of magnitude span!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Wire-Wound vs Carbon Resistors</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Precision lab resistors use <strong>Manganin / Constantan</strong> coils because their resistivity is nearly temperature-independent (<InlineMath math="\alpha \approx 0" />). Heating coils use <strong>Nichrome</strong> (high <InlineMath math="\rho" /> + high melting point + resists oxidation).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Color Code Memory (BB ROY)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  B(0) B(1) R(2) O(3) Y(4) G(5) B(6) V(7) G(8) W(9) = <InlineMath math="(AB \times 10^C) \pm \text{Tol}" />. Gold (<InlineMath math="\pm 5\%" />), Silver (<InlineMath math="\pm 10\%" />), No band (<InlineMath math="\pm 20\%" />).
                </p>
              </div>
            </div>
          </div>

          {/* 7. Temperature Dependence of Resistivity */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-amber-400" />
                <span>7. Temperature Dependence of Resistivity</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\rho_T = \rho_0[1 + \alpha(T - T_0)], \quad \rho_{\text{semi}} \propto e^{E_g/(2k_B T)}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Metals: Positive α (τ Drops)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Carrier density <InlineMath math="n" /> stays fixed while thermal lattice vibrations increase scattering rate (<InlineMath math="\tau \downarrow \implies \rho \uparrow" />). For metals <InlineMath math="\alpha &gt; 0" /> (<InlineMath math="\approx 0.004\text{ K}^{-1}" /> for Cu). Platinum resistance thermometer: <InlineMath math="T = \frac{R_T - R_0}{R_{100} - R_0}\times 100^\circ\text{C}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Semiconductors: Negative α (n Jumps!)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In Si/Ge/C, <InlineMath math="\tau" /> drops slightly as <InlineMath math="T \uparrow" />, BUT carrier density <InlineMath math="n \propto e^{-E_g / (2k_B T)}" /> explodes exponentially! Net result: <InlineMath math="\rho" /> drops sharply with <InlineMath math="T" /> (<InlineMath math="\alpha &lt; 0" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Zero-Temperature Coefficient Trick</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  To make a resistor unchanged by temperature using series combination <InlineMath math="R_1 + R_2" /> (metal + carbon): require <InlineMath math="\Delta R_1 + \Delta R_2 = 0 \implies R_{10}\alpha_1 + R_{20}\alpha_2 = 0" /> (so <InlineMath math="\frac{R_1}{R_2} = -\frac{\alpha_2}{\alpha_1}" />)!
                </p>
              </div>
            </div>
          </div>

          {/* 8. Electrical Energy & Power */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-emerald-400" />
                <span>8. Electrical Energy, Joule Power &amp; Bulb Ratings</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="P = VI = I^2 R = \frac{V^2}{R}, \quad 1\text{ kWh} = 3.6 \times 10^6\text{ J}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Bulb Resistance &amp; Fusing Limit</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Bulb rated <InlineMath math="(P_r, V_r)" /> has filament resistance <InlineMath math="R = \frac{V_r^2}{P_r}" /> and max safe current <InlineMath math="I_{\max} = \frac{P_r}{V_r}" />. A 100 W bulb has <strong>lower resistance</strong> than a 25 W bulb!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Series vs Parallel Brightness Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • <strong>In Series (<InlineMath math="I" /> same):</strong> <InlineMath math="P = I^2 R \propto R \propto \frac{1}{P_{\text{rated}}}" /> — the <strong>25 W bulb glows BRIGHTER</strong> (and fuses first if overloaded!).<br />
                  • <strong>In Parallel (<InlineMath math="V" /> same):</strong> <InlineMath math="P = \frac{V^2}{R} \propto P_{\text{rated}}" /> — the 100 W bulb glows brighter!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">High-Voltage Transmission Rule</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Delivering power <InlineMath math="P" /> over line resistance <InlineMath math="R_c" /> at voltage <InlineMath math="V" /> loses <InlineMath math="P_{\text{loss}} = I^2 R_c = \frac{P^2 R_c}{V^2} \propto \frac{1}{V^2}" />. Raising grid voltage <InlineMath math="10\times" /> cuts <InlineMath math="I^2 R" /> loss by <InlineMath math="100\times" />!
                </p>
              </div>
            </div>
          </div>

          {/* 9. Cells, EMF & Internal Resistance */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <BatteryCharging className="w-4 h-4 text-purple-400" />
                <span>9. Cells, EMF, Internal Resistance &amp; Max Power Theorem</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="V = \mathcal{E} - Ir, \quad I = \frac{\mathcal{E}}{R+r}, \quad P_{\max} = \frac{\mathcal{E}^2}{4r}\;(R=r)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">3 Regimes of Terminal Voltage (V)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) <strong>Open circuit (<InlineMath math="I=0" />):</strong> <InlineMath math="V = \mathcal{E}" />.<br />
                  2) <strong>Discharging (<InlineMath math="I" /> leaves <InlineMath math="+" />):</strong> <InlineMath math="V = \mathcal{E} - Ir &lt; \mathcal{E}" />.<br />
                  3) <strong>Charging (<InlineMath math="I" /> enters <InlineMath math="+" />):</strong> <InlineMath math="V = \mathcal{E} + Ir &gt; \mathcal{E}" />! Short circuit (<InlineMath math="R=0" />): <InlineMath math="I_{\max} = \frac{\mathcal{E}}{r}, V = 0" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Max Power Transfer &amp; 50% Efficiency</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Power delivered to external load <InlineMath math="R" /> peaks when <strong><InlineMath math="R = r" /></strong> (<InlineMath math="P_{\max} = \frac{\mathcal{E}^2}{4r}" />). <strong>Trap:</strong> At maximum power transfer, efficiency <InlineMath math="\eta = \frac{R}{R+r} = 50\%" /> only! Equal load power occurs at two loads satisfying <InlineMath math="r = \sqrt{R_1 R_2}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">V-I Graph Readout Trick</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Plotting <InlineMath math="V = \mathcal{E} - r I" /> is a straight line: <strong>y-intercept</strong> = EMF <InlineMath math="\mathcal{E}" />, <strong>x-intercept</strong> = short-circuit current <InlineMath math="\mathcal{E}/r" />, and <strong>magnitude of slope</strong> = internal resistance <InlineMath math="r" />!
                </p>
              </div>
            </div>
          </div>

          {/* 10. Cells & Resistors in Series and Parallel */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-cyan-400" />
                <span>10. Resistors &amp; Cells in Series, Parallel &amp; Mixed Arrays</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\mathcal{E}_{\text{eq}} = \frac{\sum (\mathcal{E}_i / r_i)}{\sum (1/r_i)}, \quad \frac{1}{r_{\text{eq}}} = \sum \frac{1}{r_i}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Series Cells &amp; Reversal Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Internal resistances always add: <InlineMath math="r_{\text{eq}} = r_1 + r_2" />. Aiding polarity adds EMFs; if <InlineMath math="k" /> out of <InlineMath math="N" /> identical series cells are accidentally reversed, net EMF drops to <strong><InlineMath math="(N - 2k)\mathcal{E}" /></strong> (subtracting <InlineMath math="2k" />, not <InlineMath math="k" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Parallel Unequal Cells Formula</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\mathcal{E}_{\text{eq}} = \frac{\mathcal{E}_1 r_2 \pm \mathcal{E}_2 r_1}{r_1 + r_2}" /> and <InlineMath math="r_{\text{eq}} = \frac{r_1 r_2}{r_1 + r_2}" /> (note minus sign if polarities oppose!). Note that even with zero load current, unequal parallel cells circulate internal current <InlineMath math="\frac{\mathcal{E}_1 - \mathcal{E}_2}{r_1 + r_2}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Mixed Grouping (m rows × n cells)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="I = \frac{n\mathcal{E}}{R + \frac{nr}{m}}" />. Maximum current into fixed load <InlineMath math="R" /> occurs when external resistance equals total internal array resistance: <InlineMath math="R = \frac{nr}{m}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 11. Kirchhoff's Rules */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Shuffle className="w-4 h-4 text-amber-400" />
                <span>11. Kirchhoff&apos;s Rules (KCL &amp; KVL)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\sum I_{\text{in}} = \sum I_{\text{out}}, \quad \sum_{\text{loop}} \Delta V = 0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Junction Rule (KCL)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Algebraic sum of currents at any junction is zero (<InlineMath math="\sum I = 0" />). Direct statement of <strong>Conservation of Electric Charge</strong> (no charge accumulation at steady-state nodes).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Loop Rule (KVL)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Algebraic sum of potential changes around any closed loop is zero (<InlineMath math="\sum \Delta V = 0" />). Direct consequence of <strong>Conservation of Energy</strong> (<InlineMath math="\oint \vec{E}\cdot d\vec{l} = 0" />). Fails in time-varying magnetic flux loops!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Traversal Sign Rules</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • Moving <strong>with current</strong> through <InlineMath math="R" />: <InlineMath math="\Delta V = -IR" />; against: <InlineMath math="+IR" />.<br />
                  • Moving from <InlineMath math="- \to +" /> across battery: <InlineMath math="+\mathcal{E}" />; <InlineMath math="+ \to -" />: <InlineMath math="-\mathcal{E}" />.<br />
                  • Nodal Analysis shortcut: choose 1 ground (<InlineMath math="0\text{ V}" />) and solve <InlineMath math="\sum \frac{V_A - V_i}{R_i} = 0" />!
                </p>
              </div>
            </div>
          </div>

          {/* 12. Wheatstone Bridge */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Scale className="w-4 h-4 text-emerald-400" />
                <span>12. Wheatstone Bridge &amp; Meter Bridge</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{R_1}{R_2} = \frac{R_3}{R_4} \implies I_g = 0, \quad R_{\text{meter}} = S\frac{l}{100 - l}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Null Balance &amp; Swap Invariance</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  When <InlineMath math="R_1 R_4 = R_2 R_3" />, middle nodes sit at equal potential (<InlineMath math="V_B = V_D \implies I_g = 0" />). <strong>Key property:</strong> Swapping the battery and galvanometer does NOT disturb balance! Highest sensitivity occurs when all 4 arms are comparable (<InlineMath math="R_1 \approx R_2 \approx R_3 \approx R_4" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Meter Bridge Precision &amp; Shift</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1 m uniform wire (<InlineMath math="R \propto l" />): at null point <InlineMath math="l" /> cm, <InlineMath math="\frac{X}{S} = \frac{l}{100 - l}" />. Percentage error in <InlineMath math="X" /> is minimum near the midpoint <strong><InlineMath math="l = 50\text{ cm}" /></strong>! Heating <InlineMath math="X" /> (<InlineMath math="X \uparrow" />) pushes null length <InlineMath math="l" /> higher.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Unbalanced Current Direction</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  If unbalanced (<InlineMath math="R_1 R_4 \ne R_2 R_3" />), compute <InlineMath math="V_B, V_D" /> treating open middle branch first: current in galvanometer flows from higher potential node to lower potential node!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Cheat-Sheet */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT High-Yield Traps: Resistors, Bulbs &amp; Cells</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Trap Scenario</th>
                    <th className="py-2 px-3">Common Wrong Intuition</th>
                    <th className="py-2 pl-3">Exact Physics Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Wire stretched to double length (<InlineMath math="2L" />)</td>
                    <td className="py-2 px-3 text-rose-300"><InlineMath math="R' = 2R" /></td>
                    <td className="py-2 pl-3 text-emerald-300 font-mono"><InlineMath math="R' = 4R" /> (Area halves simultaneously!)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">25 W vs 100 W bulbs connected in SERIES</td>
                    <td className="py-2 px-3 text-rose-300">100 W glows brighter</td>
                    <td className="py-2 pl-3 text-emerald-300 font-mono">25 W glows 4× brighter (<InlineMath math="R_{25} = 4R_{100}" />)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Max power transfer (<InlineMath math="R = r" />) efficiency</td>
                    <td className="py-2 px-3 text-rose-300">100% efficiency</td>
                    <td className="py-2 pl-3 text-amber-300 font-mono">50% efficiency (half dissipated inside cell <InlineMath math="r" />)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">1 cell reversed out of N series cells</td>
                    <td className="py-2 px-3 text-rose-300">Net EMF = <InlineMath math="(N - 1)\mathcal{E}" /></td>
                    <td className="py-2 pl-3 text-emerald-300 font-mono">Net EMF = <InlineMath math="(N - 2)\mathcal{E}" /> (cancels 1 good cell too)</td>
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
