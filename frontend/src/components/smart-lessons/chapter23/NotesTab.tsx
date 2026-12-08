import { useState } from 'react';
import {
  BookOpen,
  Sun,
  Compass,
  Sparkles,
  Focus,
  Triangle,
  Eye,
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
      const saved = localStorage.getItem('chapter23_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter23_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 23: Ray Optics &amp; Optical Instruments</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 23 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Ray Optics &amp; Optical Instruments: Master Revision Notes
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              Complete IISER IAT revision across spherical mirror reflection (<InlineMath math="\frac{1}{v}+\frac{1}{u}=\frac{1}{f}" />), Snell&apos;s refraction &amp; apparent depth, Total Internal Reflection (<InlineMath math="\sin i_c = n_r/n_d" />), spherical surface refraction, Lens Maker&apos;s formula &amp; silvered lenses, prism deviation (<InlineMath math="\delta_m" />) &amp; dispersion, and microscopes / telescopes.
            </p>
          </div>

          {/* 1. Reflection by Spherical Mirrors */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-400" />
                <span>1. Reflection of Light by Spherical Mirrors</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="f = \frac{R}{2}, \quad \frac{1}{v} + \frac{1}{u} = \frac{1}{f}, \quad m = -\frac{v}{u} = \frac{f}{f-u}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">New Cartesian Sign Convention</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Measure all distances from pole <InlineMath math="P" />: along incident light is <strong>positive</strong>; opposite to incident light is <strong>negative</strong>. Concave mirror: <InlineMath math="f &lt; 0" /> (real/virtual images); Convex mirror: <InlineMath math="f &gt; 0" /> (always diminished, upright, virtual for real objects!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Image Velocity &amp; Axial Mag Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Differentiating mirror law along the axis gives <strong><InlineMath math="v_{\text{img}} = -m^2 v_{\text{obj}}" /></strong> (relative to mirror! Image ALWAYS moves opposite to object!). Small axial rod magnification is <InlineMath math="m_{\text{long}} = -m^2" />. Mirror <InlineMath math="f = R/2" /> is <strong>unaffected by liquid immersion</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Plane Mirror Rotation &amp; Multi-Images</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Rotating a plane mirror by <InlineMath math="\theta" /> rotates the reflected ray by <strong><InlineMath math="2\theta" /></strong>. Minimum mirror height to see full person <InlineMath math="H" /> is <InlineMath math="H/2" />. Inclined mirrors at angle <InlineMath math="\theta" /> give <InlineMath math="\frac{360^\circ}{\theta} - 1" /> images (if integer/symmetric).
                </p>
              </div>
            </div>
          </div>

          {/* 2. Refraction */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>2. Refraction, Apparent Depth &amp; Normal Shift</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="n_1\sin i = n_2\sin r, \quad n = \frac{c}{v} = \frac{\lambda_0}{\lambda_{\text{med}}}, \quad d_{\text{app}} = \frac{d_{\text{real}}}{n_{\text{rel}}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Frequency Invariance Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Across ANY refractive boundary, <strong>frequency <InlineMath math="f" /> (and color) remains invariant</strong>! Speed slows to <InlineMath math="v = c/n" /> and wavelength shrinks to <InlineMath math="\lambda = \lambda_0 / n" />. Cauchy dispersion: <InlineMath math="n = A + B/\lambda^2" /> (<InlineMath math="n_{\text{violet}} &gt; n_{\text{red}}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Apparent Depth &amp; Normal Slab Shift</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Normal viewing from <InlineMath math="n_{\text{obs}}" /> into <InlineMath math="n_{\text{obj}}" />: <InlineMath math="d_{\text{app}} = d\left(\frac{n_{\text{obs}}}{n_{\text{obj}}}\right)" /> (multiple stacked layers add: <InlineMath math="\sum \frac{d_i}{n_i}" />). Glass slab (thickness <InlineMath math="t" />) in air shifts image closer along light by <InlineMath math="\Delta x = t\left(1 - \frac{1}{n}\right)" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Lateral Shift Through Glass Slab</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Parallel-sided slab gives zero angular deviation (<InlineMath math="e = i" />) and sideways shift <InlineMath math="d_{\text{lat}} = \frac{t\sin(i - r)}{\cos r} \approx t i\left(1 - \frac{1}{n}\right)" /> for small angles.
                </p>
              </div>
            </div>
          </div>

          {/* 3. Total Internal Reflection */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>3. Total Internal Reflection (TIR)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\sin i_c = \frac{n_{\text{rarer}}}{n_{\text{denser}}} = \frac{1}{n}, \quad R_{\text{cone}} = \frac{h}{\sqrt{n^2 - 1}}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Two Mandatory TIR Conditions</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  1) Light must travel from <strong>denser to rarer</strong> medium (<InlineMath math="n_1 &gt; n_2" />).<br />
                  2) Angle of incidence in denser medium must exceed critical angle: <strong><InlineMath math="i &gt; i_c" /></strong>! At <InlineMath math="i = i_c" />, refracted ray grazes surface (<InlineMath math="r = 90^\circ" />). Reflection is 100% lossless!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Circle of Illuminance (Fish-Eye View)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  A point source at depth <InlineMath math="h" /> under liquid (<InlineMath math="n" />) escapes ONLY through a circular surface disk of radius <InlineMath math="R = h\tan i_c = \frac{h}{\sqrt{n^2 - 1}}" /> and area <InlineMath math="\frac{\pi h^2}{n^2 - 1}" />! Outside <InlineMath math="R" />, surface acts as a perfect mirror!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Applications &amp; Color Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Optical fibers (<InlineMath math="n_{\text{core}} &gt; n_{\text{clad}}" />), 45°–45°–90° Porro prisms, diamond sparkle (<InlineMath math="n \approx 2.42 \implies i_c \approx 24.4^\circ" />), mirages. Since <InlineMath math="n_{\text{violet}} &gt; n_{\text{red}}" />, <strong>red light has the largest <InlineMath math="i_c" /></strong> (escapes first, while violet undergoes TIR first)!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Spherical Surfaces and Lenses */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Focus className="w-4 h-4 text-amber-400" />
                <span>4. Spherical Surfaces, Lenses, Immersion &amp; Silvering</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}, \quad \frac{1}{f} = \left(\frac{n_g}{n_m}-1\right)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Thin Lens &amp; Liquid Immersion Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Lens law: <InlineMath math="\frac{1}{v} - \frac{1}{u} = \frac{1}{f}" />, <InlineMath math="m = \frac{v}{u}" />. <strong>Liquid immersion:</strong> For glass lens (<InlineMath math="n_g = 1.5" />) in water (<InlineMath math="n_w = 4/3" />), <InlineMath math="f_w = 4 f_{\text{air}}" /> (focal length quadruples!). If <InlineMath math="n_{\text{liquid}} &gt; n_{\text{lens}}" />, convex lens turns <strong>DIVERGING</strong>! If <InlineMath math="n_m = n_g" />, lens becomes invisible (<InlineMath math="f = \infty" />)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Cutting, Contact &amp; Silvering Rules</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • Cut biconvex lens vertically into 2 plano-convex halves: each has <strong><InlineMath math="f' = 2f" /></strong>; cut horizontally along axis: <InlineMath math="f' = f" /> (half brightness!).<br />
                  • Coaxial contact: <InlineMath math="P_{\text{eq}} = P_1 + P_2" />; separated by <InlineMath math="d" />: <InlineMath math="P = P_1 + P_2 - d P_1 P_2" />.<br />
                  • Silvered back surface: <InlineMath math="P_{\text{eq}} = 2P_{\text{lens}} + P_{\text{mirror}}" /> (<InlineMath math="f_{\text{eq}} = -1/P_{\text{eq}}" />)!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Bessel Displacement Method</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For real image on fixed screen distance <InlineMath math="D &gt; 4f" />, two lens positions separated by <InlineMath math="d" /> give sharp images of heights <InlineMath math="h_1, h_2" />: <InlineMath math="f = \frac{D^2 - d^2}{4D}" /> and true object height <InlineMath math="h_0 = \sqrt{h_1 h_2}" />!
                </p>
              </div>
            </div>
          </div>

          {/* 5. Refraction Through a Prism */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Triangle className="w-4 h-4 text-purple-400" />
                <span>5. Refraction &amp; Dispersion Through a Prism</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="A = r_1 + r_2, \quad \delta = i + e - A, \quad n = \frac{\sin[(A+\delta_m)/2]}{\sin(A/2)}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Minimum Deviation Condition</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <InlineMath math="\delta" /> hits unique minimum <InlineMath math="\delta_m" /> ONLY in symmetric passage: <strong><InlineMath math="i = e" /></strong> and <InlineMath math="r_1 = r_2 = \frac{A}{2}" /> (ray travels parallel to symmetric base!). Small-angle thin prism (<InlineMath math="A \le 10^\circ" />): <InlineMath math="\delta \approx (n - 1)A" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">No-Emergence Trap (<InlineMath math="A &gt; 2i_c" />)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For ANY prism with apex angle <strong><InlineMath math="A &gt; 2i_c" /></strong>, NO ray can emerge from the second face regardless of incidence angle (TIR always occurs!). If <InlineMath math="A &gt; i_c" />, grazing incidence (<InlineMath math="i = 90^\circ" />) is required to avoid TIR at face 2!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Dispersion &amp; Achromatic Combos</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Dispersive power <InlineMath math="\omega = \frac{n_v - n_r}{n_y - 1} = \frac{\theta}{\delta_y}" />.<br />
                  • <strong>Deviation without dispersion (achromat):</strong> <InlineMath math="\theta_1 + \theta_2 = 0 \implies \omega_1\delta_1 + \omega_2\delta_2 = 0" />.<br />
                  • <strong>Dispersion without deviation:</strong> <InlineMath math="(n_1-1)A_1 + (n_2-1)A_2 = 0" />! Achromatic lens doublet: <InlineMath math="\frac{\omega_1}{f_1} + \frac{\omega_2}{f_2} = 0" />.
                </p>
              </div>
            </div>
          </div>

          {/* 6. Optical Instruments */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Eye className="w-4 h-4 text-cyan-400" />
                <span>6. Optical Instruments (Magnifier, Microscope, Telescope)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="m_{\text{simple}} = 1 + \frac{D}{f}, \quad m_{\text{comp}} \approx \frac{L}{f_o}\frac{D}{f_e}, \quad m_{\text{tele}} = -\frac{f_o}{f_e}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Simple Magnifier (Eye Near Point D = 25 cm)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Image at near point (<InlineMath math="v = -D" />): max angular magnification <InlineMath math="m = 1 + \frac{D}{f}" />. Relaxed eye (image at <InlineMath math="\infty" />): <InlineMath math="m = \frac{D}{f}" />. Short <InlineMath math="f" /> boosts power (if lens–eye gap <InlineMath math="a" />, subtract <InlineMath math="a" /> from <InlineMath math="D" />!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Compound Microscope (Short f_o, Short f_e)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Both <InlineMath math="f_o" /> and <InlineMath math="f_e" /> are <strong>small</strong> (<InlineMath math="f_o &lt; f_e" />). Relaxed (<InlineMath math="\infty" />): <InlineMath math="m = \frac{v_o}{u_o}\frac{D}{f_e} \approx -\frac{L}{f_o}\frac{D}{f_e}" />; Near point (<InlineMath math="D" />): <InlineMath math="m = -\frac{v_o}{u_o}\left(1 + \frac{D}{f_e}\right)" />. Final image is <strong>virtual &amp; inverted</strong>!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Astronomical &amp; Cassegrain Telescopes</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Objective has <strong>LARGE <InlineMath math="f_o" /> and LARGE aperture</strong> (light gathering + resolving power!). Normal adjustment (<InlineMath math="\infty" />): <InlineMath math="|m| = \frac{f_o}{f_e}" />, length <InlineMath math="L = f_o + f_e" />; Near point (<InlineMath math="D" />): <InlineMath math="|m| = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)" />. <strong>Reflecting Cassegrain</strong> eliminates chromatic aberration and sagging!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Cheat-Sheet */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: Mirrors vs Lenses vs Optical Instruments</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">System / Property</th>
                    <th className="py-2 px-3">Spherical Mirror</th>
                    <th className="py-2 pl-3">Thin Lens</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Governing Formula &amp; Magnification</td>
                    <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{1}{v}+\frac{1}{u}=\frac{1}{f},\;\; m=-\frac{v}{u}" /></td>
                    <td className="py-2 pl-3 font-mono text-cyan-300"><InlineMath math="\frac{1}{v}-\frac{1}{u}=\frac{1}{f},\;\; m=+\frac{v}{u}" /></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Immerse in Water / Liquid (n_m)</td>
                    <td className="py-2 px-3 text-emerald-300">f = R/2 UNCHANGED!</td>
                    <td className="py-2 pl-3 text-amber-300">f changes (flips sign if n_m &gt; n_g!)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Chromatic &amp; Spherical Aberration</td>
                    <td className="py-2 px-3 text-emerald-300">Zero chromatic (parabolic cures spherical)</td>
                    <td className="py-2 pl-3 text-rose-300">Suffers both (f_red &gt; f_violet!)</td>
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
