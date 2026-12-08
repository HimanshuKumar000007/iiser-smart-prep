import { useState } from 'react';
import {
  BookOpen,
  Magnet,
  Globe,
  Sliders,
  Layers,
  Activity,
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
      const saved = localStorage.getItem('chapter19_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter19_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 19: Magnetism and Matter</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 19 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Magnetism and Matter: Master Revision Notes &amp; Classification Guide
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete IISER IAT revision covering the bar magnet &amp; dipole analogy (<InlineMath math="B_{\text{ax}} = 2B_{\text{eq}}" />), Gauss&apos;s law for magnetism (<InlineMath math="\Phi_B = 0" />), magnetisation &amp; magnetic intensity (<InlineMath math="\vec{B} = \mu_0(\vec{H} + \vec{M})" />), susceptibility <InlineMath math="\chi = \mu_r - 1" />, diamagnetic/paramagnetic/ferromagnetic physics, Curie &amp; Curie-Weiss laws, Meissner effect, and hysteresis loops.
            </p>
          </div>

          {/* 1. The Bar Magnet & Dipole Fields */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Magnet className="w-4 h-4 text-amber-400" />
                <span>1. The Bar Magnet (Dipole Moment, Fields &amp; Solenoid Analogy)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{m} = q_m(2\vec{\ell})\;\;(S \to N), \quad B_{\text{ax}} = \frac{\mu_0}{4\pi}\frac{2m}{r^3}, \quad B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{m}{r^3}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Dipole Vector &amp; Cutting Rules</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Magnetic moment <InlineMath math="m = q_m(2\ell)" /> [<InlineMath math="\text{A}\cdot\text{m}^2 = \text{J/T}" />], pole strength <InlineMath math="q_m" /> [<InlineMath math="\text{A}\cdot\text{m}" />], magnetic length <InlineMath math="2\ell \approx 0.84 L_{\text{geom}}" />.<br />
                  • Cut <strong>transverse</strong> (<InlineMath math="n" /> pieces): <InlineMath math="q_m' = q_m,\; m' = m/n" />.<br />
                  • Cut <strong>longitudinally</strong> (<InlineMath math="n" /> strips): <InlineMath math="q_m' = q_m/n,\; m' = m/n" />!<br />
                  • Bent into semicircle of length <InlineMath math="L" />: <InlineMath math="m_{\text{new}} = \frac{2m}{\pi}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Torque, Potential &amp; Magnetometer SHM</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In uniform <InlineMath math="\vec{B}" />: net force <InlineMath math="= 0" />, torque <InlineMath math="\vec{\tau} = \vec{m}\times\vec{B}" />, energy <InlineMath math="U = -\vec{m}\cdot\vec{B}" />. Small oscillations about <InlineMath math="\theta=0" /> obey <InlineMath math="T = 2\pi\sqrt{\frac{I}{mB}}" /> (if cut transversely in half: <InlineMath math="I' = I/8, m' = m/2 \implies T' = T/2" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Electrostatic vs Magnetic Dictionary</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Map <InlineMath math="\frac{1}{\varepsilon_0} \leftrightarrow \mu_0" />, <InlineMath math="\vec{p} \leftrightarrow \vec{m}" />, <InlineMath math="\vec{E} \leftrightarrow \vec{B}" />! Exact far-field equivalence between a bar magnet and a current-carrying solenoid (<InlineMath math="m = N I A" />). General dipole field magnitude: <InlineMath math="B(r,\theta) = \frac{\mu_0 m}{4\pi r^3}\sqrt{1+3\cos^2\theta}" />.
                </p>
              </div>
            </div>
          </div>

          {/* 2. Magnetism and Gauss's Law */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>2. Magnetism and Gauss&apos;s Law (No Monopoles)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\Phi_B = \oiint_S \vec{B}\cdot d\vec{A} = 0, \quad \nabla \cdot \vec{B} = 0" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Zero Net Magnetic Flux</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Through ANY closed Gaussian surface (even enclosing only the North half of a bar magnet!), net outward magnetic flux is <strong>strictly zero</strong> — incoming flux equals outgoing flux identically.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Closed Continuous Field Loops</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Unlike electrostatic <InlineMath math="\vec{E}" /> lines, magnetic <InlineMath math="\vec{B}" /> lines <strong>NEVER start or terminate</strong> — they form unbroken closed loops: directed <InlineMath math="N \to S" /> outside the magnet and <strong><InlineMath math="S \to N" /> inside</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Non-Existence of Monopoles</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Splitting a magnet down to single atoms always yields paired N–S dipoles (due to atomic current loops / spin). Note: Magnetic force is <strong>non-conservative</strong> on moving charges in time-varying <InlineMath math="\vec{B}" /> or current loops, and open-surface <InlineMath math="\Phi_B = BA\cos\theta" /> can be non-zero!
                </p>
              </div>
            </div>
          </div>

          {/* 3. Magnetisation and Magnetic Intensity */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-400" />
                <span>3. Magnetisation (M) &amp; Magnetic Intensity (H)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\vec{B} = \mu_0(\vec{H} + \vec{M}), \quad \vec{M} = \chi \vec{H}, \quad \mu_r = 1 + \chi" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Magnetic Intensity (H) — Free Currents</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\vec{H}" /> (units: <strong>A/m</strong>) is driven strictly by external <strong>free conduction currents</strong> (<InlineMath math="\oint \vec{H}\cdot d\vec{l} = I_{\text{free}}" />). Inside a solenoid core, <InlineMath math="H = nI" /> is completely <strong>independent of the core material</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Magnetisation (M) — Material Response</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\vec{M} = \frac{\vec{m}_{\text{net}}}{\text{Volume}}" /> (also in <strong>A/m</strong>!) represents bound atomic dipole alignment per unit volume, giving extra internal field <InlineMath math="\mu_0 \vec{M}" /> so total field is <InlineMath math="\vec{B} = \mu_0(\vec{H} + \vec{M})" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Susceptibility (χ) &amp; Permeability (μ)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Dimensionless susceptibility <InlineMath math="\chi = \frac{M}{H}" /> relates linearly to relative permeability: <strong><InlineMath math="\mu_r = 1 + \chi" /></strong>, so <InlineMath math="B = \mu_0(1+\chi)H = \mu_0 \mu_r H = \mu H" />!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Magnetic Properties of Materials */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>4. Magnetic Properties of Materials (Dia, Para, Ferro &amp; Hysteresis)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\chi_{\text{para}} = \frac{C}{T}, \quad \chi_{\text{ferro}}(T &gt; T_c) = \frac{C}{T - T_c}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Diamagnetism &amp; Meissner Effect</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong>Universal</strong> property (paired electrons, Lenz&apos;s law shift on orbits): weakly repelled (<InlineMath math="\text{strong} \to \text{weak}" /> field), <InlineMath math="-1 \le \chi &lt; 0" />, <InlineMath math="0 \le \mu_r &lt; 1" />, <strong>independent of temperature</strong> (Bi, Cu, H₂O, Si). Superconductors exhibit perfect diamagnetism: <InlineMath math="\chi = -1, \mu_r = 0, B_{\text{in}} = 0" /> (Meissner effect)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Paramagnetism &amp; Curie&apos;s Law</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Unpaired atomic dipoles (Al, Na, O₂, CuCl₂) weakly pulled toward <strong>stronger</strong> field: <InlineMath math="\chi" /> is small positive (<InlineMath math="10^{-5}\text{ to }10^{-3}" />). Obeys <strong>Curie&apos;s Law</strong>: <InlineMath math="M = C\frac{B}{T} \implies \chi = \frac{C}{T}" /> (until saturation at ultra-high <InlineMath math="B/T" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Ferromagnetism, Curie Temp &amp; Hysteresis</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Exchange coupling aligns macroscopic <strong>domains</strong> (Fe, Co, Ni, Gd): huge <InlineMath math="\chi, \mu_r \gg 10^3" />. Above <strong>Curie temperature <InlineMath math="T_c" /></strong>, turns paramagnetic (<InlineMath math="\chi = \frac{C}{T-T_c}" />).<br />
                  • <strong>Soft Iron</strong> (narrow loop, high <InlineMath math="\mu_r" />, low coercivity &amp; low hysteresis loss) <InlineMath math="\to" /> electromagnets &amp; transformer cores.<br />
                  • <strong>Alnico / Steel</strong> (high retentivity + high coercivity) <InlineMath math="\to" /> permanent magnets!
                </p>
              </div>
            </div>
          </div>

          {/* Comprehensive Classification Table */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Master Classification Table: Diamagnetic vs Paramagnetic vs Ferromagnetic</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Property</th>
                    <th className="py-2 px-3">Diamagnetic</th>
                    <th className="py-2 px-3">Paramagnetic</th>
                    <th className="py-2 pl-3">Ferromagnetic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Susceptibility (χ)</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">-1 ≤ χ &lt; 0 (small neg.)</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">0 &lt; χ ≪ 1 (small pos.)</td>
                    <td className="py-2 pl-3 font-mono text-amber-300">χ ≫ 1 (huge pos., ~10³–10⁵)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Relative Permeability (μᵣ)</td>
                    <td className="py-2 px-3 font-mono text-cyan-300">0 ≤ μᵣ &lt; 1</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">μᵣ &gt; 1 (slightly)</td>
                    <td className="py-2 pl-3 font-mono text-amber-300">μᵣ ≫ 1</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Temperature Dependence</td>
                    <td className="py-2 px-3">Independent of T</td>
                    <td className="py-2 px-3 font-mono">χ ∝ 1/T (Curie Law)</td>
                    <td className="py-2 pl-3 font-mono">Becomes para above T_c (Curie-Weiss)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Non-Uniform Field Motion</td>
                    <td className="py-2 px-3">Stronger → Weaker field</td>
                    <td className="py-2 px-3">Weaker → Stronger (slow)</td>
                    <td className="py-2 pl-3">Weaker → Stronger (rapidly)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Free Suspension in Uniform B</td>
                    <td className="py-2 px-3">Rod aligns ⊥ to B</td>
                    <td className="py-2 px-3">Rod aligns ∥ to B</td>
                    <td className="py-2 pl-3">Rod aligns strongly ∥ to B</td>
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
