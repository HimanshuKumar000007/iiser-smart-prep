import { useState } from 'react';
import {
  BookOpen,
  Zap,
  Waves,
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
      const saved = localStorage.getItem('chapter22_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter22_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 22: Electromagnetic Waves</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 22 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Electromagnetic Waves: Master Revision Notes &amp; Spectrum Vault
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              High-yield IISER IAT synthesis spanning Maxwell&apos;s displacement current (<InlineMath math="I_d = \varepsilon_0 \frac{d\Phi_E}{dt}" />), Maxwell&apos;s four equations, transverse in-phase EM wave mechanics (<InlineMath math="E_0 = cB_0" />, <InlineMath math="c = 1/\sqrt{\mu_0\varepsilon_0}" />), energy equipartition (<InlineMath math="u_E = u_B" />), Poynting flux &amp; radiation pressure (<InlineMath math="I/c" /> vs <InlineMath math="2I/c" />), and all 7 bands of the Electromagnetic Spectrum.
            </p>
          </div>

          {/* 1. Displacement Current & Maxwell Equations */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>1. Displacement Current &amp; Ampere-Maxwell Law</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="I_d = \varepsilon_0 \frac{d\Phi_E}{dt}, \quad \oint \vec{B}\cdot d\vec{l} = \mu_0(I_c + I_d)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Fixing Ampere&apos;s Contradiction</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For a charging capacitor, a flat loop cuts conduction wire (<InlineMath math="I_{\text{enc}} = I_c" />), while a ballooning surface passing between the plates cuts zero wire (<InlineMath math="I_c = 0" />)! Maxwell added <InlineMath math="I_d = \varepsilon_0 \frac{d\Phi_E}{dt}" /> to restore Amperian loop consistency!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Exact Equality in Capacitor Gap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Between plates: <InlineMath math="\Phi_E = E A = \frac{q}{\varepsilon_0}" />, so <InlineMath math="I_d = \varepsilon_0 \frac{d}{dt}\left(\frac{q}{\varepsilon_0}\right) = \frac{dq}{dt} = I_c = C\frac{dV}{dt}" />! Thus <strong><InlineMath math="I_c + I_d" /> is continuous everywhere</strong>. Magnetic field inside circular plates (radius <InlineMath math="R" />) at <InlineMath math="r \le R" /> is <InlineMath math="B = \frac{\mu_0 I_d r}{2\pi R^2}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Maxwell&apos;s Four Equations</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) <InlineMath math="\oint \vec{E}\cdot d\vec{A} = Q/\varepsilon_0" /><br />
                  2) <InlineMath math="\oint \vec{B}\cdot d\vec{A} = 0" /><br />
                  3) <InlineMath math="\oint \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}" /><br />
                  4) <InlineMath math="\oint \vec{B}\cdot d\vec{l} = \mu_0 I_c + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}" /> — symmetric time-varying <InlineMath math="\vec{E} \leftrightarrow \vec{B}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Electromagnetic Waves */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Waves className="w-4 h-4 text-cyan-400" />
                <span>2. Electromagnetic Waves: Structure, Speed, Energy &amp; Pressure</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}, \quad \frac{E_0}{B_0} = c, \quad \hat{E}\times\hat{B} = \hat{v}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Source, Transverse &amp; In-Phase Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Generated by <strong>accelerated charges</strong> (steady/uniform charges do NOT radiate EM waves!). <InlineMath math="\vec{E}, \vec{B}, \vec{v}" /> are mutually perpendicular, and <strong><InlineMath math="\vec{E}" /> and <InlineMath math="\vec{B}" /> oscillate STRICTLY IN PHASE (<InlineMath math="\Delta\phi = 0" />)</strong> — reaching crests &amp; zeros together! Medium speed: <InlineMath math="v = \frac{c}{\sqrt{\mu_r \varepsilon_r}} = \frac{c}{n}" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Energy Equipartition &amp; Intensity</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Since <InlineMath math="E = cB" />, electric &amp; magnetic energy densities are <strong>identically equal (50%–50%)</strong>: <InlineMath math="u_E = \frac{1}{2}\varepsilon_0 E^2 = u_B = \frac{B^2}{2\mu_0}" />! Average total density <InlineMath math="u_{\text{avg}} = \frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}" />. Intensity <InlineMath math="I = u_{\text{avg}} c = \frac{1}{2}\varepsilon_0 c E_0^2 = \frac{E_{\text{rms}} B_{\text{rms}}}{\mu_0}" />; Poynting vector <InlineMath math="\vec{S} = \frac{\vec{E}\times\vec{B}}{\mu_0}" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Momentum &amp; Radiation Pressure</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Energy <InlineMath math="U" /> carries momentum <InlineMath math="p = \frac{U}{c}" /> (absorbed) or <InlineMath math="\frac{2U}{c}" /> (perfectly reflected)!<br />
                  • Radiation Pressure (Normal Incidence): <InlineMath math="P_{\text{abs}} = \frac{I}{c}" /> (absorber), <InlineMath math="P_{\text{ref}} = \frac{2I}{c}" /> (mirror)! Point source at distance <InlineMath math="r" />: <InlineMath math="I = \frac{P_{\text{src}}}{4\pi r^2} \implies E_0 \propto \frac{1}{r}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 3. Electromagnetic Spectrum */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-400" />
                <span>3. The Electromagnetic Spectrum (Classification &amp; Physics)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="c = f\lambda, \quad E_{\text{photon}} = hf = \frac{hc}{\lambda}\quad (\text{Radio }\to\text{ Gamma: }\lambda\downarrow,\; f,E\uparrow)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Long Wavelengths (Radio, Microwave, IR)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • <strong>Radio (&gt;0.1 m):</strong> LC oscillations in antennas (AM, FM, TV).<br />
                  • <strong>Microwaves (0.1 m–1 mm):</strong> Klystron/Magnetron/Gunn diodes; radar &amp; microwave ovens (2.45 GHz matches H₂O dipole rotation!).<br />
                  • <strong>Infrared (1 mm–700 nm):</strong> Hot bodies/vibrations; Greenhouse trapping by CO₂/H₂O!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Visible &amp; Ultraviolet Windows</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • <strong>Visible (700 nm red – 400 nm violet):</strong> Valence electron transitions; 4×10¹⁴ to 7.5×10¹⁴ Hz.<br />
                  • <strong>UV (400 nm–1 nm):</strong> Inner shell transitions, welding arcs, sun; absorbed by stratospheric <strong>Ozone (O₃)</strong>; used in LASIK &amp; water purifiers.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">High-Energy Photons (X-Rays &amp; Gamma)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • <strong>X-Rays (1 nm–10⁻³ nm):</strong> Fast electrons decelerating on heavy metal targets (Bremsstrahlung + K-shell jumps); medical radiography &amp; crystallography.<br />
                  • <strong>Gamma Rays (&lt;10⁻³ nm):</strong> <strong>Nuclear decay transitions</strong> (NOT electron shells!); highest frequency &amp; penetration, cancer radiotherapy.
                </p>
              </div>
            </div>
          </div>

          {/* Complete 7-Band EM Spectrum Reference Table */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Reference: Complete 7-Band EM Spectrum Table</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Band (R M I V U X G)</th>
                    <th className="py-2 px-3">Wavelength Range</th>
                    <th className="py-2 px-3">Primary Production Source</th>
                    <th className="py-2 pl-3">Detection / Key Application</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium text-amber-300">Radio Waves</td>
                    <td className="py-2 px-3 font-mono">&gt; 0.1 m</td>
                    <td className="py-2 px-3">Accelerated charges in LC circuits</td>
                    <td className="py-2 pl-3">Receiver aerials; AM/FM/cellular links</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-amber-300">Microwaves</td>
                    <td className="py-2 px-3 font-mono">0.1 m – 1 mm</td>
                    <td className="py-2 px-3">Klystron / Magnetron / Gunn valves</td>
                    <td className="py-2 pl-3">Point-contact diodes; Radar, speed guns, ovens</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-amber-300">Infrared (IR)</td>
                    <td className="py-2 px-3 font-mono">1 mm – 700 nm</td>
                    <td className="py-2 px-3">Molecular vibration / hot bodies</td>
                    <td className="py-2 pl-3">Thermopiles, bolometer; Greenhouse, night vision</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-emerald-300">Visible Light</td>
                    <td className="py-2 px-3 font-mono">700 nm – 400 nm</td>
                    <td className="py-2 px-3">Valence electron atomic jumps</td>
                    <td className="py-2 pl-3">Human eye, photocells, photographic film</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-cyan-300">Ultraviolet (UV)</td>
                    <td className="py-2 px-3 font-mono">400 nm – 1 nm</td>
                    <td className="py-2 px-3">Inner-shell electrons, arc lamps, Sun</td>
                    <td className="py-2 pl-3">Photocells; absorbed by O₃, LASIK, sterilization</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-purple-300">X-Rays</td>
                    <td className="py-2 px-3 font-mono">1 nm – 10⁻³ nm</td>
                    <td className="py-2 px-3">X-ray tubes (inner shell + Bremsstrahlung)</td>
                    <td className="py-2 pl-3">Geiger tube, ionization chamber; CT &amp; diffraction</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-rose-300">Gamma Rays</td>
                    <td className="py-2 px-3 font-mono">&lt; 10⁻³ nm</td>
                    <td className="py-2 px-3">Nuclear radioactive de-excitation</td>
                    <td className="py-2 pl-3">Geiger / scintillation counters; radiotherapy</td>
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
