import { useState } from 'react';
import {
  BookOpen,
  Waves,
  Compass,
  Layers,
  Sparkles,
  Sun,
  Shield,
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
      const saved = localStorage.getItem('chapter24_notes_mode');
      return saved === 'handwritten' ? 'handwritten' : 'summary';
    } catch {
      return 'summary';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter24_notes_mode', mode);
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
              Page-by-page handwritten revision sheets for <strong>Chapter 24: Wave Optics</strong> are currently being digitized and will appear here soon.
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
              <span>Chapter 24 High-Yield Master Synthesis</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Wave Optics: Master Revision Notes &amp; Interference/Diffraction Vault
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              High-yield IISER IAT revision across Huygens wavefronts, wave-theory proofs of reflection, Snell&apos;s law &amp; Doppler redshift, coherent vs incoherent intensity addition, Young&apos;s Double-Slit Experiment (<InlineMath math="\beta = \lambda D / d" /> &amp; mica slab shifts), single-slit diffraction &amp; resolving power, and polarisation (Malus&apos;s &amp; Brewster&apos;s laws).
            </p>
          </div>

          {/* 1. Huygens Principle */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Waves className="w-4 h-4 text-amber-400" />
                <span>1. Huygens Principle &amp; Wavefront Geometry</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\text{Rays} \perp \text{Wavefront}, \quad I_{\text{point}} \propto \frac{1}{r^2},\; I_{\text{line}} \propto \frac{1}{r}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Wavefront Locus &amp; Types</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Locus of all points oscillating in <strong>constant phase</strong>:<br />
                  • Point source: <strong>Spherical</strong> (<InlineMath math="A \propto 1/r" />).<br />
                  • Linear slit source: <strong>Cylindrical</strong> (<InlineMath math="A \propto 1/\sqrt{r}" />).<br />
                  • Distant source (<InlineMath math="r \to \infty" />): <strong>Plane</strong> (<InlineMath math="A = \text{const}" />).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Secondary Wavelet Envelope</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Every point on a primary wavefront emits secondary spherical wavelets at medium speed <InlineMath math="v" />. The forward tangent surface enveloping these wavelets defines the new wavefront at <InlineMath math="t + \Delta t" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Why No Backward Wavelet?</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Kirchhoff obliquity factor <InlineMath math="\frac{1 + \cos\theta}{2}" /> drops strictly to <strong>0</strong> in the backward direction (<InlineMath math="\theta = 180^\circ" />) — explaining why light propagates forward only!
                </p>
              </div>
            </div>
          </div>

          {/* 2. Refraction & Reflection Using Huygens Principle */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>2. Reflection, Refraction &amp; Light Doppler Effect via Huygens</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\frac{\sin i}{\sin r} = \frac{v_1}{v_2} = \frac{n_2}{n_1}, \quad \frac{\Delta\nu}{\nu} = -\frac{v_{\text{radial}}}{c}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Wave Theory Overthrows Newton Corpuscles</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Huygens proof of Snell&apos;s law predicts <strong>light slows down in denser media (<InlineMath math="v_2 = \frac{v_1}{n_{21}} &lt; v_1" />)</strong> — directly contradicting Newton&apos;s corpuscular prediction (later verified by Foucault&apos;s speed experiment!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Refracting Plane Wavefronts &amp; Prisms</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In refraction, frequency <InlineMath math="f" /> is constant while <InlineMath math="\lambda_2 = \lambda_1 / n_{21}" /> shrinks. A convex lens converts a plane wavefront into a converging spherical wavefront because the thicker glass center slows the central rays!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Optical Doppler Effect (Astrophysics)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For <InlineMath math="v_r \ll c" /> (depends only on relative radial speed <InlineMath math="v_r" />): receding galaxy gives <strong>Redshift</strong> (<InlineMath math="\frac{\Delta\lambda}{\lambda} = +\frac{v_r}{c}" />), approaching gives <strong>Blueshift</strong> (<InlineMath math="\Delta\lambda &lt; 0" />). Notice symmetry unlike sound Doppler!
                </p>
              </div>
            </div>
          </div>

          {/* 3. Coherent & Incoherent Addition */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>3. Coherent vs Incoherent Addition of Waves</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="I_{\text{coh}} = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\phi, \quad I_{\text{incoh}} = I_1 + I_2" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Coherence Criteria</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two waves are <strong>coherent</strong> if they have identical frequency and a <strong>time-invariant constant phase difference <InlineMath math="\phi" /></strong> (achieved by wavefront or amplitude division from a single source — NEVER two independent bulbs!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Equal Intensity Case (<InlineMath math="I_1 = I_2 = I_0" />)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  <strong><InlineMath math="I(\phi) = 4 I_0 \cos^2(\phi/2)" /></strong>!<br />
                  • Bright peak: <InlineMath math="I_{\max} = 4 I_0" /> (4× single beam!).<br />
                  • Dark trough: <InlineMath math="I_{\min} = 0" />.<br />
                  • Average across screen: <InlineMath math="\langle I \rangle = 2 I_0 = I_{\text{incoh}}" /> — energy is <strong>conserved</strong> (merely redistributed from minima to maxima!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-bold block font-heading">Intensity Ratio Shortcut</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Since <InlineMath math="I \propto A^2 \propto \text{slit width } w" />: <InlineMath math="\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1}+\sqrt{I_2}}{\sqrt{I_1}-\sqrt{I_2}}\right)^2 = \left(\frac{r+1}{r-1}\right)^2" /> where <InlineMath math="r = \sqrt{I_1/I_2} = A_1/A_2" />!
                </p>
              </div>
            </div>
          </div>

          {/* 4. Interference & Young's Double-Slit Experiment */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>4. Interference of Light &amp; Young&apos;s Double-Slit Experiment (YDSE)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\beta = \frac{\lambda D}{d}, \quad \Delta x = \frac{y d}{D}, \quad \Delta y_{\text{slab}} = \frac{(\mu - 1)t D}{d}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Fringe Positions &amp; Equal Width</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  For <InlineMath math="d \ll D" />: Bright fringes at <InlineMath math="y_n = \frac{n\lambda D}{d}" /> (<InlineMath math="n=0,1,2\dots" />); Dark at <InlineMath math="y_n = \frac{(2n-1)\lambda D}{2d}" />. All interference fringes have <strong>identical width <InlineMath math="\beta = \frac{\lambda D}{d}" /></strong> and equal <InlineMath math="I_{\max}" />! Angular fringe width <InlineMath math="\theta = \frac{\lambda}{d}" /> is independent of <InlineMath math="D" />.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Thin Slab &amp; Medium Immersion Traps</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  • Placing glass plate (<InlineMath math="\mu, t" />) in front of one slit shifts the ENTIRE fringe pattern toward that slit by <InlineMath math="\Delta y = (\mu - 1)t\frac{D}{d} = \frac{(\mu - 1)t}{\lambda}\beta" /> without altering <InlineMath math="\beta" />!<br />
                  • Immersing entire YDSE in liquid (<InlineMath math="\mu" />): <InlineMath math="\lambda \to \lambda/\mu \implies \beta' = \beta/\mu" /> (fringes shrink!).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
                <span className="text-amber-400 font-bold block font-heading">Two-Wavelength Coincidence &amp; White Light</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  White light gives a <strong>pure white central maximum</strong> (<InlineMath math="\Delta x = 0" /> for all <InlineMath math="\lambda" />) bordered closely by violet-inside, red-outside tinted fringes, merging quickly into uniform white illumination! Coincidence: <InlineMath math="n_1\lambda_1 = n_2\lambda_2" />.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Diffraction */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
                <Sun className="w-4 h-4 text-purple-400" />
                <span>5. Diffraction (Single Slit) &amp; Resolving Power</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="\text{Minima: } a\sin\theta = n\lambda, \quad W_{\text{central}} = \frac{2\lambda D}{a}, \quad Z_F = \frac{a^2}{\lambda}" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Reversed Condition Trap!</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  In Fraunhofer single-slit (<InlineMath math="a" />), <strong>MINIMA</strong> occur at <InlineMath math="a\sin\theta = n\lambda" /> (<InlineMath math="n = 1,2,3\dots" />) and secondary maxima near <InlineMath math="(2n+1)\frac{\lambda}{2}" /> (rapidly decaying <InlineMath math="1 : \frac{4}{9\pi^2} : \frac{4}{25\pi^2}" />!). Central max (<InlineMath math="\frac{2\lambda D}{a}" />) is <strong>twice as wide</strong> as every secondary lobe!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Fresnel Distance &amp; Ray Optics Limit</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Ray optics applies while beam width <InlineMath math="a" /> stays larger than diffraction spreading (<InlineMath math="z\frac{\lambda}{a} &lt; a" />), defining Fresnel distance <InlineMath math="Z_F = \frac{a^2}{\lambda}" />. Notice larger aperture <InlineMath math="a" /> gives a <em>tighter</em> beam!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
                <span className="text-purple-400 font-bold block font-heading">Rayleigh Resolving Power</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Airy disk limit <InlineMath math="\theta_{\min} = \frac{1.22\lambda}{D}" />:<br />
                  • <strong>Telescope RP:</strong> <InlineMath math="\frac{1}{\Delta\theta} = \frac{D}{1.22\lambda}" /> (larger aperture <InlineMath math="D" /> wins!).<br />
                  • <strong>Microscope RP:</strong> <InlineMath math="\frac{1}{d_{\min}} = \frac{2\mu\sin\beta}{1.22\lambda}" /> (boosted by oil immersion <InlineMath math="\mu" /> &amp; short UV/blue <InlineMath math="\lambda" />!).
                </p>
              </div>
            </div>
          </div>

          {/* 6. Polarisation */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
              <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>6. Polarisation (Transverse Proof, Malus &amp; Brewster Laws)</span>
              </h3>
              <span className="text-[11px] font-mono text-white/50">
                <InlineMath math="I = I_0\cos^2\theta, \quad \tan i_B = n, \quad i_B + r = 90^\circ" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Polaroid Chains &amp; 50% First-Filter Rule</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Unpolarized light (<InlineMath math="I_{\text{un}}" />) passing through the FIRST polarizer drops to <strong>exact half <InlineMath math="I_1 = \frac{1}{2}I_{\text{un}}" /></strong> (independent of pass-axis orientation!). Each subsequent analyzer obeys <strong>Malus&apos;s Law</strong>: <InlineMath math="I = I_1\cos^2\theta" />!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Middle Polarizer Revival Trap</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  Two crossed polarizers (<InlineMath math="90^\circ" />) block all light (<InlineMath math="I=0" />). Inserting a third polarizer between them at <InlineMath math="45^\circ" /> lets <InlineMath math="I_3 = \left(\frac{I_0}{2}\right)\cos^2 45^\circ \cos^2 45^\circ = \frac{I_0}{8}" /> pass through!
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
                <span className="text-cyan-400 font-bold block font-heading">Brewster&apos;s Law (Reflection Polarisation)</span>
                <p className="text-white/70 text-[11.5px] leading-relaxed">
                  At Brewster angle <InlineMath math="\tan i_B = n" />, reflected and refracted rays are <strong>strictly perpendicular (<InlineMath math="i_B + r = 90^\circ" />)</strong>! The reflected ray is <strong>100% linearly polarized</strong> perpendicular to the plane of incidence (used in polaroid sunglasses vs glare); refracted ray is partially polarized!
                </p>
              </div>
            </div>
          </div>

          {/* IISER IAT Cheat-Sheet */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3 font-heading">
            <div className="flex items-center gap-2 text-rose-400 text-sm font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>IISER IAT Quick Cheat-Sheet: YDSE Interference vs Single-Slit Diffraction</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/60 font-mono text-[11px]">
                    <th className="py-2 pr-3">Feature</th>
                    <th className="py-2 px-3">YDSE Interference (Two Narrow Slits)</th>
                    <th className="py-2 pl-3">Single-Slit Diffraction (Width a)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-2 pr-3 font-medium">Dark / Minima Path Diff</td>
                    <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\Delta x = (2n-1)\frac{\lambda}{2}" /></td>
                    <td className="py-2 pl-3 font-mono text-purple-300"><InlineMath math="a\sin\theta = n\lambda" /> (n = 1, 2, 3…)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Fringe Width</td>
                    <td className="py-2 px-3 font-mono text-emerald-300">All equal: <InlineMath math="\beta = \frac{\lambda D}{d}" /></td>
                    <td className="py-2 pl-3 font-mono text-amber-300">Central max = <InlineMath math="\frac{2\lambda D}{a}" /> (2× side lobes)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium">Peak Intensity Profile</td>
                    <td className="py-2 px-3">All bright maxima equal (<InlineMath math="4I_0" />)</td>
                    <td className="py-2 pl-3">Decays steeply (<InlineMath math="1 \to 4.5\% \to 1.6\%" />)</td>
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
