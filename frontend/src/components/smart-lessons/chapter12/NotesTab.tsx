import { useState } from 'react';
import {
  BookOpen,
  Atom,
  Gauge,
  Zap,
  Activity,
  Layers,
  Flame,
  Compass,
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
      const saved = localStorage.getItem('chapter12_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter12_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 12: Kinetic Theory</strong> (covering molecular nature, gas laws, equipartition, specific heats, and mean free path) are currently being prepared and will be uploaded soon.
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
              <span>Chapter 12 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Kinetic Theory: Master Revision Notes &amp; Formula Blueprint
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Concise, high-yield examination notes covering molecular dimensions and number density, behaviour of gases (<InlineMath math="P V = n R T" />), kinetic theory derivation of pressure (<InlineMath math="P = \frac{1}{3}\rho c_{\text{rms}}^2" />), the three characteristic molecular speeds (<InlineMath math="c_{\text{mp}} < \langle c \rangle < c_{\text{rms}}" />), the law of equipartition of energy, specific &amp; molar heat capacities (<InlineMath math="C_p - C_v = R" />), gas mixtures, and mean free path with the relative motion factor <InlineMath math="\sqrt{2}" />.
            </p>
          </div>

          {/* Topic 1: Molecular Nature of Matter */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Atom className="w-4 h-4 text-amber-400" />
                <span>1. Molecular Nature of Matter</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="d_{\text{sep}} = n^{-1/3} \approx 3.3\text{ nm}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Atomic Orders of Magnitude</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Molecular diameter <InlineMath math="d \sim 10^{-10}\text{ m} = 0.1\text{ nm}" /> (Avogadro <InlineMath math="N_A = 6.022 \times 10^{23}\text{ mol}^{-1}" />). Mass <InlineMath math="m \sim 10^{-26}\text{ kg}" />. Number density at STP: <InlineMath math="n_0 \approx 2.69 \times 10^{25}\text{ m}^{-3}" /> (Loschmidt&apos;s number).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Lennard-Jones Potential</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="U(r) = 4\epsilon [(\sigma/r)^{12} - (\sigma/r)^6]" />. Long-range attraction via London dispersion (<InlineMath math="-r^{-6}" />); steep short-range Pauli repulsion (<InlineMath math="+r^{-12}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Three States of Matter</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Solids: <InlineMath math="|PE| \gg KE" />. Liquids: <InlineMath math="|PE| \approx KE" />. Gases: <InlineMath math="KE \gg |PE|" /> (molecules occupy &lt; 0.1% of volume; ~99.9% is empty space).
                </p>
              </div>
            </div>
          </div>

          {/* Topic 2: Behaviour of Gases */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                <span>2. Behaviour of Gases &amp; Gas Laws</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="P V = n R T = N k_B T" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">The Empirical Gas Laws</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Boyle: <InlineMath math="P \propto 1/V" /> (T const). Charles: <InlineMath math="V \propto T" /> (P const). Gay-Lussac: <InlineMath math="P \propto T" /> (V const). Avogadro: equal <InlineMath math="(P,V,T) \implies" /> equal <InlineMath math="N" />. Dalton: <InlineMath math="P_{\text{tot}} = \sum P_i" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Equation of State &amp; Density</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="P = n k_B T" /> where <InlineMath math="k_B = R/N_A = 1.38 \times 10^{-23}\text{ J/K}" />. Density form: <InlineMath math="P = \frac{\rho R T}{M}" /> (low pressure, high temperature limit).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Real Gas Deviations</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Compressibility factor <InlineMath math="Z = \frac{PV}{nRT}" /> (<InlineMath math="Z=1" /> ideal). Van der Waals: <InlineMath math="(P + an^2/V^2)(V - nb) = nRT" />. Real gases approach ideal behavior at low <InlineMath math="P" />, high <InlineMath math="T" />.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 3: Kinetic Theory of an Ideal Gas */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>3. Kinetic Theory of an Ideal Gas (Pressure &amp; Temperature)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="P = \frac{1}{3}\rho c_{\text{rms}}^2 = \frac{2}{3} \frac{E_{\text{trans}}}{V}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Momentum Transfer</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Elastic wall collision delivers impulse <InlineMath math="\Delta p = 2 m v_x" />. Round-trip time <InlineMath math="\Delta t = 2L/v_x" /> gives average wall force <InlineMath math="F = m v_x^2 / L" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Spatial Isotropy (Factor 1/3)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Random 3D motion implies <InlineMath math="\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle = \frac{1}{3}\langle c^2 \rangle" />, yielding <InlineMath math="P = \frac{1}{3} n m c_{\text{rms}}^2" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Kinetic Interpretation of T</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\langle K_{\text{trans}} \rangle = \frac{1}{2}m c_{\text{rms}}^2 = \frac{3}{2}k_B T" />. Average translational KE per molecule depends <strong>only on absolute temperature T</strong>, independent of gas molar mass!
                </p>
              </div>
            </div>
          </div>

          {/* Topic 4: Molecular Speeds & Maxwell Distribution */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-400" />
                <span>4. Molecular Speeds &amp; Maxwell-Boltzmann Distribution</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="c_{\text{mp}} < \langle c \rangle < c_{\text{rms}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Three Characteristic Speeds</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="c_{\text{mp}} = \sqrt{\frac{2RT}{M}}" />, <InlineMath math="\langle c \rangle = \sqrt{\frac{8RT}{\pi M}}" />, <InlineMath math="c_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3P}{\rho}}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Universal Speed Ratio</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="c_{\text{mp}} : \langle c \rangle : c_{\text{rms}} = \sqrt{2} : \sqrt{8/\pi} : \sqrt{3} \approx 1 : 1.128 : 1.225" />. As <InlineMath math="T \uparrow" />, curve flattens and peak shifts right.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Atmospheric Retention Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  A planet retains a gas long-term only if <InlineMath math="v_{\text{esc}} \ge 6 \, c_{\text{rms}}" />. Because <InlineMath math="c_{\text{rms}} \propto 1/\sqrt{M}" />, light gases (<InlineMath math="\text{H}_2, \text{He}" />) escape Earth; Moon (<InlineMath math="v_e = 2.38\text{ km/s}" />) lost all air.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 5: Law of Equipartition of Energy */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>5. Law of Equipartition of Energy</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="U = \frac{f}{2} n R T" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Equipartition Theorem</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In thermal equilibrium, total energy is shared equally across all quadratic degrees of freedom, with <InlineMath math="\frac{1}{2} k_B T" /> per molecule (<InlineMath math="\frac{1}{2} R T" /> per mole) per degree <InlineMath math="f" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Degrees of Freedom (f)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Monatomic: <InlineMath math="f = 3" /> (trans). Rigid Diatomic: <InlineMath math="f = 5" /> (3 trans + 2 rot). Vibrating Diatomic: <InlineMath math="f = 7" /> (vibrations add 2 quadratic terms: KE + PE!). Polyatomic non-linear: <InlineMath math="f = 6" /> (rigid).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Quantum Freezing</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  When <InlineMath math="k_B T \ll \Delta E_{\text{mode}}" />, rotational/vibrational modes freeze out! Example: <InlineMath math="\text{H}_2" /> behaves monatomic (<InlineMath math="f = 3" />) below ~60 K, rigid (<InlineMath math="f=5" />) at 300 K, vibrating (<InlineMath math="f=7" />) above ~2000 K.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 6: Specific Heat Capacity */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-cyan-400" />
                <span>6. Specific Heat Capacity (Gases, Mixtures &amp; Solids)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="C_p - C_v = R, \quad \gamma = \frac{f+2}{f}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Molar &amp; Mayer&apos;s Relation</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="C_v = \frac{f}{2}R" />, <InlineMath math="C_p = \left(\frac{f}{2} + 1\right)R" />, <InlineMath math="\gamma = 1 + \frac{2}{f}" />. Ratios: Monatomic <InlineMath math="5/3 \approx 1.67" />, Rigid Diatomic <InlineMath math="7/5 = 1.40" />, Polyatomic <InlineMath math="4/3 \approx 1.33" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Gas Mixture Formula (IISER Trap)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="C_{v,\text{mix}} = \frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}" />, <InlineMath math="C_{p,\text{mix}} = C_{v,\text{mix}} + R" />. <strong>NEVER</strong> average <InlineMath math="\gamma" /> directly! Always compute <InlineMath math="\gamma_{\text{mix}} = C_{p,\text{mix}} / C_{v,\text{mix}}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Dulong-Petit Law (Solids)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Each atom in a 3D crystal oscillates along 3 orthogonal axes (<InlineMath math="3 \times 2 = 6" /> quadratic modes): <InlineMath math="U = 3 N_A k_B T = 3RT \implies C_{\text{solid}} = 3R \approx 24.9\text{ J/(mol}\cdot\text{K)}" /> at high <InlineMath math="T" />.
                </p>
              </div>
            </div>
          </div>

          {/* Topic 7: Mean Free Path */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>7. Mean Free Path &amp; Molecular Collisions</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\lambda = \frac{1}{\sqrt{2}\pi d^2 n} = \frac{k_B T}{\sqrt{2}\pi d^2 P}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Relative Speed Factor (√2)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Collision cross-section <InlineMath math="\sigma = \pi d^2" />. Because target molecules also move, <InlineMath math="\langle v_{\text{rel}} \rangle = \sqrt{2}\langle c \rangle" />, introducing the exact <InlineMath math="\sqrt{2}" /> in the denominator. Collision frequency <InlineMath math="\nu = \langle c \rangle / \lambda" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Rigid Tank vs Constant P</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At constant <InlineMath math="P" />, heating increases <InlineMath math="\lambda \propto T" />. In a <strong>closed rigid tank</strong> (<InlineMath math="V = \text{const}" />), <InlineMath math="n = N/V" /> is fixed, so <InlineMath math="\lambda" /> does NOT change with <InlineMath math="T" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Viscosity Pressure Independence</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Gas viscosity <InlineMath math="\eta \approx \frac{1}{3}\rho \langle c \rangle \lambda" /> is independent of pressure at moderate <InlineMath math="P" /> because <InlineMath math="\rho \propto P" /> and <InlineMath math="\lambda \propto 1/P" /> cancel exactly.
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Reference Matrix */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>Quick Reference Cheat-Sheet: Degrees of Freedom &amp; Molar Heat Capacities</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Gas Type (Examples)</th>
                    <th className="py-2 px-3">f (300 K)</th>
                    <th className="py-2 px-3">U / nRT</th>
                    <th className="py-2 px-3">Cv / R</th>
                    <th className="py-2 px-3">Cp / R</th>
                    <th className="py-2 pl-3">γ = Cp / Cv</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Monatomic (He, Ne, Ar)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">3</td>
                    <td className="py-2 px-3 font-mono">3/2</td>
                    <td className="py-2 px-3 font-mono">3/2</td>
                    <td className="py-2 px-3 font-mono">5/2</td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">5/3 ≈ 1.67</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Diatomic Rigid (H₂, N₂, O₂)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">5</td>
                    <td className="py-2 px-3 font-mono">5/2</td>
                    <td className="py-2 px-3 font-mono">5/2</td>
                    <td className="py-2 px-3 font-mono">7/2</td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">7/5 = 1.40</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Diatomic + Vibrating (High T)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">7</td>
                    <td className="py-2 px-3 font-mono">7/2</td>
                    <td className="py-2 px-3 font-mono">7/2</td>
                    <td className="py-2 px-3 font-mono">9/2</td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">9/7 ≈ 1.29</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Non-linear Polyatomic (CH₄, H₂O)</td>
                    <td className="py-2 px-3 font-mono text-amber-300">6</td>
                    <td className="py-2 px-3 font-mono">3</td>
                    <td className="py-2 px-3 font-mono">3</td>
                    <td className="py-2 px-3 font-mono">4</td>
                    <td className="py-2 pl-3 font-mono text-cyan-300">4/3 ≈ 1.33</td>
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
