import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Zap,
  ArrowRight,
  TrendingUp,
  Compass,
  Gauge,
  Flame,
  PenTool,
  FileText
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH2_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 19-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter2_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const [activeSection, setActiveSection] = useState<'all' | 'velocity' | 'acceleration' | 'kinematics'>('all');

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter2_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16">
      {/* Primary Mode Navigation Bar: Handwritten Notes vs Text Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#090D22] border border-white/10 shadow-lg">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => handleModeChange('handwritten')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'handwritten'
                ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Handwritten Notes (19 Pages)</span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/20 text-black font-extrabold">
              CLOUD
            </span>
          </button>

          <button
            onClick={() => handleModeChange('summary')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'summary'
                ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>High-Yield Text Summary</span>
          </button>
        </div>
      </div>

      {/* ── Mode 1: Premium Handwritten Notes Reader (DEFAULT) ─────────── */}
      {activeNotesMode === 'handwritten' && (
        <RevisionNotesReader
          initialData={PHYSICS_CH2_REVISION_NOTES}
          chapterId="physics-ch2"
        />
      )}

      {/* ── Mode 2: High-Yield Text Summary ─────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Header Banner */}
          <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F142E] via-[#0A0E22] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="space-y-2.5 sm:space-y-3 relative z-10">
              <div className="flex items-center gap-2">
                <span className="p-1.5 sm:p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="text-[11px] sm:text-xs font-bold font-mono tracking-wider uppercase text-cyan-400">
                  High-Yield Revision Notes
                </span>
              </div>

              <h1 className="text-xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
                Motion in a Straight Line — Quick Revision Notes
              </h1>
              <p className="text-xs sm:text-[14.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
                Condensed principles, critical distinctions, calculus identities, and exam traps compiled for rapid pre-exam recall.
              </p>
            </div>
          </div>

          {/* Navigation Filter Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1">
            {(
              [
                { id: 'all', label: 'All Modules' },
                { id: 'velocity', label: 'Module 1: Velocity & Speed' },
                { id: 'acceleration', label: 'Module 2: Acceleration' },
                { id: 'kinematics', label: 'Module 3: Kinematic Equations' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-cyan-500 text-black shadow-md'
                    : 'bg-[#0B1028] text-white/70 hover:text-white border border-white/5 hover:border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Module 1 Notes */}
          {(activeSection === 'all' || activeSection === 'velocity') && (
            <section className="p-6 rounded-3xl bg-[#080D20] border border-cyan-500/20 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 font-mono font-bold text-xs flex items-center justify-center border border-cyan-500/30">
                  01
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-heading">
                    Module 1: Instantaneous Velocity and Speed
                  </h2>
                  <span className="text-xs text-white/50">Core concepts, vector-scalar contrast, and tangent slopes</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2">
                  <strong className="text-cyan-300 font-heading block">1. Distance vs Displacement</strong>
                  <p className="text-white/80">
                    • <strong>Distance (Path Length):</strong> Total length of path taken. Strictly scalar and <span dangerouslySetInnerHTML={{ __html: renderMath('d \\ge 0') }} />. Never decreases with time.
                  </p>
                  <p className="text-white/80">
                    • <strong>Displacement (<span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x = x_2 - x_1') }} />):</strong> Vector straight-line segment from initial to final position. Signed in 1D (+ or -).
                  </p>
                  <p className="text-emerald-300 font-mono text-[12px]">
                    Invariant relation: <span dangerouslySetInnerHTML={{ __html: renderMath('|\\Delta x| \\le d') }} /> (equality holds ONLY for unidirectional linear motion).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2">
                  <strong className="text-cyan-300 font-heading block">2. Average vs Instantaneous Velocity</strong>
                  <p className="text-white/80">
                    • <strong>Average Velocity:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t}') }} /> (secant line slope on x-t graph).
                  </p>
                  <p className="text-white/80">
                    • <strong>Instantaneous Velocity:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}') }} /> (tangent slope on x-t graph).
                  </p>
                  <p className="text-white/80">
                    • <strong>Instantaneous Speed:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('|v(t)| = \\left|\\frac{dx}{dt}\\right|') }} /> (magnitude of instantaneous velocity).
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-xs text-white/80 space-y-1">
                  <strong className="text-cyan-300 font-heading block">IAT High-Yield Note: Average Speed vs Average Velocity</strong>
                  <p>
                    Average speed is <span dangerouslySetInnerHTML={{ __html: renderMath('\\frac{d_{\\text{total}}}{\\Delta t}') }} />, whereas average velocity is <span dangerouslySetInnerHTML={{ __html: renderMath('\\frac{\\Delta x}{\\Delta t}') }} />. If a particle travels from A to B at speed <span dangerouslySetInnerHTML={{ __html: renderMath('v_1') }} /> and returns from B to A at speed <span dangerouslySetInnerHTML={{ __html: renderMath('v_2') }} />, total displacement is zero (<span dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg}} = 0') }} />), but average speed is the harmonic mean: <span dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg,speed}} = \\frac{2 v_1 v_2}{v_1 + v_2}') }} />.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Module 2 Notes */}
          {(activeSection === 'all' || activeSection === 'acceleration') && (
            <section className="p-6 rounded-3xl bg-[#080D20] border border-violet-500/20 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-violet-500/20 text-violet-300 font-mono font-bold text-xs flex items-center justify-center border border-violet-500/30">
                  02
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-heading">
                    Module 2: Acceleration
                  </h2>
                  <span className="text-xs text-white/50">Rates of change, sign conventions, and graph calculus</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2">
                  <strong className="text-violet-300 font-heading block">1. Differential Definitions</strong>
                  <p className="text-white/80">
                    • <strong>Instantaneous Acceleration:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}') }} />.
                  </p>
                  <p className="text-white/80">
                    • <strong>Chain Rule Formulation:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('a = v \\frac{dv}{dx}') }} /> (critical when velocity is given as a function of position <span dangerouslySetInnerHTML={{ __html: renderMath('v(x)') }} />).
                  </p>
                  <p className="text-violet-300 font-mono text-[12px]">
                    SI Unit: <span dangerouslySetInnerHTML={{ __html: renderMath('\\text{m/s}^2 = \\text{m}\\cdot\\text{s}^{-2}') }} />; Dimensions: <span dangerouslySetInnerHTML={{ __html: renderMath('[M^0 L^1 T^{-2}]') }} />.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2">
                  <strong className="text-violet-300 font-heading block">2. Speeding Up vs Slowing Down Rule</strong>
                  <p className="text-white/80">
                    • <strong>Speeding Up:</strong> Velocity and acceleration share the <strong>same sign</strong> (<span dangerouslySetInnerHTML={{ __html: renderMath('v \\cdot a > 0') }} />).
                  </p>
                  <p className="text-white/80">
                    • <strong>Slowing Down (Deceleration):</strong> Velocity and acceleration have <strong>opposite signs</strong> (<span dangerouslySetInnerHTML={{ __html: renderMath('v \\cdot a < 0') }} />).
                  </p>
                  <p className="text-rose-300 text-[12px]">
                    Critical: Negative acceleration is NOT necessarily deceleration! A body with <span dangerouslySetInnerHTML={{ __html: renderMath('v = -10\\text{ m/s}') }} /> and <span dangerouslySetInnerHTML={{ __html: renderMath('a = -2\\text{ m/s}^2') }} /> is speeding up leftward!
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2 text-[13px]">
                <strong className="text-violet-300 font-heading block">3. Velocity-Time Graph Calculus</strong>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-white/80">
                  <div className="p-3 rounded-xl bg-[#080D20] border border-white/5">
                    <span className="text-violet-400 font-semibold block mb-1">Slope of v-t Curve:</span>
                    Equals instantaneous acceleration: <span dangerouslySetInnerHTML={{ __html: renderMath('\\text{Slope} = \\frac{dv}{dt} = a(t)') }} />.
                  </div>
                  <div className="p-3 rounded-xl bg-[#080D20] border border-white/5">
                    <span className="text-violet-400 font-semibold block mb-1">Area Under v-t Curve:</span>
                    • Signed Area (<span dangerouslySetInnerHTML={{ __html: renderMath('A_+ - A_-') }} />) = Net Displacement <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta x') }} />.
                    <br />
                    • Total Area (<span dangerouslySetInnerHTML={{ __html: renderMath('|A_+| + |A_-|') }} />) = Total Distance <span dangerouslySetInnerHTML={{ __html: renderMath('d') }} />.
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Module 3 Notes */}
          {(activeSection === 'all' || activeSection === 'kinematics') && (
            <section className="p-6 rounded-3xl bg-[#080D20] border border-amber-500/20 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 font-mono font-bold text-xs flex items-center justify-center border border-amber-500/30">
                  03
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white font-heading">
                    Module 3: Kinematic Equations for Uniformly Accelerated Motion
                  </h2>
                  <span className="text-xs text-white/50">Formulas, free-fall rules, stopping mechanics, and nth-second</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-3">
                <strong className="text-amber-300 font-heading block">The 5 Core Kinematic Equations (Constant a Only)</strong>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
                  <div className="p-3 rounded-xl bg-[#080D20] border border-amber-500/20">
                    <span className="text-white/50 block mb-1">1. Velocity-Time</span>
                    <span className="text-amber-200 font-mono font-bold text-sm" dangerouslySetInnerHTML={{ __html: renderMath('v = u + at') }} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#080D20] border border-amber-500/20">
                    <span className="text-white/50 block mb-1">2. Position-Time</span>
                    <span className="text-amber-200 font-mono font-bold text-sm" dangerouslySetInnerHTML={{ __html: renderMath('s = ut + \\frac{1}{2}at^2') }} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#080D20] border border-amber-500/20">
                    <span className="text-white/50 block mb-1">3. Velocity-Displacement</span>
                    <span className="text-amber-200 font-mono font-bold text-sm" dangerouslySetInnerHTML={{ __html: renderMath('v^2 = u^2 + 2as') }} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#080D20] border border-amber-500/20">
                    <span className="text-white/50 block mb-1">4. Average Velocity</span>
                    <span className="text-amber-200 font-mono font-bold text-sm" dangerouslySetInnerHTML={{ __html: renderMath('s = \\left(\\frac{u+v}{2}\\right)t') }} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#080D20] border border-amber-500/20 sm:col-span-2">
                    <span className="text-white/50 block mb-1">5. Displacement in nth Second</span>
                    <span className="text-amber-200 font-mono font-bold text-sm" dangerouslySetInnerHTML={{ __html: renderMath('s_n = u + \\frac{a}{2}(2n - 1)') }} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
                <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2">
                  <strong className="text-amber-300 font-heading block">Vertical Free Fall (<span dangerouslySetInnerHTML={{ __html: renderMath('a = -g') }} />)</strong>
                  <p className="text-white/80">
                    • <strong>Max Height:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('H_{\\text{max}} = \\frac{u^2}{2g}') }} />.
                  </p>
                  <p className="text-white/80">
                    • <strong>Time of Ascent / Descent:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('t_a = t_d = \\frac{u}{g}') }} />.
                  </p>
                  <p className="text-white/80">
                    • <strong>Total Flight Time:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('T = \\frac{2u}{g}') }} />.
                  </p>
                  <p className="text-emerald-300 text-[12px]">
                    At top of trajectory: <span dangerouslySetInnerHTML={{ __html: renderMath('v = 0') }} />, but acceleration is non-zero: <span dangerouslySetInnerHTML={{ __html: renderMath('a = -g = -9.8\\text{ m/s}^2') }} /> downwards.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#050814] border border-white/5 space-y-2">
                  <strong className="text-amber-300 font-heading block">Stopping Distance Mechanics</strong>
                  <p className="text-white/80">
                    • <strong>Stopping Time:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('t_{\\text{stop}} = \\frac{u}{a} \\implies t \\propto u') }} />.
                  </p>
                  <p className="text-white/80">
                    • <strong>Stopping Distance:</strong> <span dangerouslySetInnerHTML={{ __html: renderMath('d_{\\text{stop}} = \\frac{u^2}{2a} \\implies d \\propto u^2') }} />.
                  </p>
                  <p className="text-rose-300 text-[12px]">
                    Critical IAT Trap: If vehicle speed increases by a factor of 3, stopping distance increases by a factor of <span dangerouslySetInnerHTML={{ __html: renderMath('3^2 = 9') }} />, NOT 3!
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
