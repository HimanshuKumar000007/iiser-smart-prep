import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Undo2,
  Lock,
  Layers,
  Sparkles,
  Zap,
  TrendingUp
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ReversibleIrreversibleLab } from './ReversibleIrreversibleLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ReversibleIrreversibleDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const renderMath = (latex: string, isBlock = true) => {
    try {
      return katex.renderToString(latex, {
        displayMode: isBlock,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<code class="font-mono text-amber-300">{"${latex}"}</code>`;
    }
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL MOTIVATION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Motivation: The Thermodynamics of No Return
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Can the Universe Rewind Its Movie Reel?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In microscopic classical mechanics, Newton's laws are completely time-symmetric. If you invert time (<span className="font-mono text-amber-300">t \to -t</span>), the equations of motion of two colliding billiard balls remain strictly identical.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Yet in macroscopic physics, spontaneity is entirely asymmetric: an egg drops and shatters, perfume diffuses through a room, an iron nail rusts, and hot tea cools. We never see shattered porcelain spontaneously leap off the floor and reassemble into an intact cup.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          This brings us to one of the most critical dichotomies in science: <strong>Reversible</strong> vs <strong>Irreversible</strong> transformations.
        </p>
      </section>

      {/* ── SECTION 02: REVERSIBLE VS IRREVERSIBLE ──────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Formal Definitions & Essential Criteria
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Two Golden Conditions for True Reversibility
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          {/* Reversible */}
          <div className="p-5 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400 font-mono text-sm flex items-center gap-2">
                <Undo2 className="w-4 h-4" /> Reversible Process (Ideal Idealization)
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono"><InlineMath math="\Delta S_{\text{univ}} = 0" /></span>
            </div>
            <p className="text-white/80 leading-relaxed">
              A process that can be retraced in reverse direction such that <strong>both the system and its entire surroundings</strong> return precisely to their initial states without leaving a single trace of change anywhere in the universe. Net entropy change of the universe is zero: <InlineMath math="\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} = 0" />.
            </p>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 text-white/70">
              <span className="text-emerald-300 font-bold block">Mandatory Criteria:</span>
              <p>1. <strong>Quasi-Static:</strong> Traversed through a continuous sequence of infinitesimal equilibrium states.</p>
              <p>2. <strong>Zero Dissipation:</strong> Absolute absence of friction, viscosity, electrical resistance, and turbulence.</p>
              <p>3. <strong>Infinitesimal Driving Forces:</strong> Thermal transfer only across infinitesimal temperature differences (<span className="font-mono text-emerald-300"><InlineMath math="\Delta T \to 0" /></span>).</p>
            </div>
          </div>

          {/* Irreversible */}
          <div className="p-5 rounded-xl bg-[#090D22] border border-rose-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-400 font-mono text-sm flex items-center gap-2">
                <Lock className="w-4 h-4" /> Irreversible Process (All Real World Nature)
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-mono"><InlineMath math="\Delta S_{\text{univ}} > 0" /></span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Any process whose backward retracing leaves permanent altered footprints in the universe. In every real process, the total entropy of the universe strictly increases: <InlineMath math="\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0" />.
            </p>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1.5 text-white/70">
              <span className="text-rose-300 font-bold block">Prime Sources of Irreversibility:</span>
              <p>1. <strong>Mechanical Dissipation:</strong> Friction converting organized kinetic work into randomized thermal agitation.</p>
              <p>2. <strong>Finite-Gradient Transport:</strong> Spontaneous heat conduction across a finite <InlineMath math="\Delta T" />.</p>
              <p>3. <strong>Unrestrained Expansion:</strong> Gas expanding into a vacuum against zero resisting pressure.</p>
              <p>4. <strong>Spontaneous Mixing:</strong> Inter-diffusion of two distinct gases or liquids.</p>
            </div>
          </div>
        </div>

        {/* Quasi-static vs Reversible Distinction */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-200 font-sans space-y-2">
          <span className="font-bold text-amber-300 block font-mono text-sm">
            Critical IISER Distinction: Quasi-Static ≠ Reversible!
          </span>
          <p className="text-white/80 leading-relaxed">
            A process can be infinitely slow (quasi-static) and yet remain <strong>totally irreversible</strong>. For instance, dragging a block across a sandpaper floor at an infinitesimal velocity of 1 millimeter per century is quasi-static, but all work done against friction is irreversibly degraded into thermal energy. Reversibility demands <em>both</em> quasi-static execution <strong>AND</strong> the complete absence of dissipative forces.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: FREE EXPANSION ───────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Ultimate Benchmark: Free Expansion into a Vacuum
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Gay-Lussac / Joule Expansion: Zero Work, Zero Heat, Pure Chaos
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a rigid, thermally insulated vessel split into two chambers by a thin membrane. Chamber 1 holds an ideal gas at <span className="font-mono text-amber-300">(P_i, V_i, T_i)</span>, while Chamber 2 is completely evacuated (<InlineMath math="P_{\text{ext}} = 0" />). The membrane suddenly punctures, and the gas surges into the vacuum until filling the total volume <span className="font-mono text-cyan-300">V_f</span>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-sans">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-amber-400 font-bold block">1. Heat Exchange (Q):</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q = 0') }} />
            <p className="text-white/70">The chamber walls are rigidly adiabatic.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold block">2. Work Done (W):</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = \\int P_{\\text{ext}} \\, dV = 0') }} />
            <p className="text-white/70">Expands against vacuum; zero resisting force!</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1">
            <span className="text-emerald-400 font-bold block">3. Internal Energy & Temp:</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = Q - W = 0 \\implies T_f = T_i') }} />
            <p className="text-white/70">Temperature of an ideal gas does NOT change!</p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#090D22] border border-purple-500/30 font-sans space-y-3 text-xs">
          <span className="font-bold text-purple-400 font-mono text-sm block">Entropy Generation & Lost Work</span>
          <p className="text-white/80 leading-relaxed">
            Even though <InlineMath math="\Delta T = 0" /> and <InlineMath math="Q = 0" />, free expansion is <strong>maximally irreversible</strong>! To calculate its entropy change, we construct an imaginary reversible isothermal path between the identical initial and final states:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-purple-300 font-bold">Entropy of Gas & Universe:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{gas}} = n R \\ln\\left(\\frac{V_f}{V_i}\\right) > 0') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{surr}} = 0 \\implies \\Delta S_{\\text{univ}} = n R \\ln\\left(\\frac{V_f}{V_i}\\right) > 0') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-amber-300 font-bold">Lost Work (Gouy-Stodola Theorem):</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{lost}} = T_0 \\Delta S_{\\text{univ}} = n R T \\ln\\left(\\frac{V_f}{V_i}\\right)') }} />
              <p className="text-white/70">The exact maximum mechanical work that <em>could have been extracted</em> had the gas expanded reversibly against a piston!</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: PRINCIPLE OF INCREASE OF ENTROPY ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • The Principle of Increase of Entropy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2 flex-wrap">
          Entropy Always Ascends: <InlineMath math="\Delta S_{\text{universe}} \ge 0" />
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The Second Law of Thermodynamics reaches its deepest, most universal mathematical embodiment through the concept of <strong>entropy (<span className="font-mono text-purple-300">S</span>)</strong>, introduced by Rudolf Clausius:
        </p>

        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono font-bold text-amber-400">Clausius Definition of Thermodynamic Entropy:</span>
            <span className="text-xs font-mono text-white/50">Reversible Transfer</span>
          </div>
          <div dangerouslySetInnerHTML={{ __html: renderMath('dS = \\frac{\\delta Q_{\\text{rev}}}{T}') }} />
          <p className="text-white/80 leading-relaxed">
            For any spontaneous process occurring anywhere in nature, when we account for both the participating system and the surrounding environment:
          </p>
          <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-center font-mono text-base sm:text-lg text-purple-300">
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{universe}} = \\Delta S_{\\text{system}} + \\Delta S_{\\text{surroundings}} \\ge 0') }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/70">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              <span className="text-emerald-400 font-bold font-mono">Reversible: <InlineMath math="\Delta S_{\text{univ}} = 0" /></span>
              <p className="mt-1">Entropy is purely exchanged without net cosmic creation.</p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              <span className="text-rose-400 font-bold font-mono">Irreversible: <InlineMath math="\Delta S_{\text{univ}} > 0" /></span>
              <p className="mt-1">New irreversible entropy is permanently generated, degrading energy quality.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Reversible Expansion vs Vacuum Dissipation Simulator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Compare reversible work extraction with irreversible free expansion and finite-<InlineMath math="\Delta T" /> heat conduction. Observe the live entropy generation and lost work:
        </p>

        <ReversibleIrreversibleLab />
      </section>

      {/* ── SECTION 06: SOLVED IISER IAT EXAMPLES ────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Fully Solved IISER IAT Benchmark Problems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Entropy Generation in Irreversible Processes
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Entropy Generation in Finite-ΔT Conduction</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Classic</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Heat of magnitude <span className="font-mono text-amber-300">Q = 1200 J</span> is conducted directly through a copper rod from a thermal reservoir at <span className="font-mono text-amber-300">T_H = 600 K</span> to a sink at <span className="font-mono text-cyan-300">T_C = 300 K</span>. Assuming the rod operates in a steady state, find: (a) change in entropy of reservoir <span className="font-mono text-amber-300">H</span>, (b) change in entropy of sink <span className="font-mono text-cyan-300">C</span>, (c) change in entropy of the copper rod, (d) net entropy change of the universe, and (e) lost work if ambient temperature is <span className="font-mono text-purple-300">T_0 = 300 K</span>.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Hot Reservoir (Loses heat Q):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_H = -\\frac{Q}{T_H} = -\\frac{1200\\text{ J}}{600\\text{ K}} = -2.0\\text{ J/K}') }} />
            <p>2. <strong>Cold Sink (Gains heat Q):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_C = +\\frac{Q}{T_C} = +\\frac{1200\\text{ J}}{300\\text{ K}} = +4.0\\text{ J/K}') }} />
            <p>3. <strong>Connecting Copper Rod:</strong> In steady state, temperature at each cross-section is invariant, so its thermodynamic state does not change: <span className="font-mono text-purple-300"><InlineMath math="\Delta S_{\text{rod}} = 0" /></span>.</p>
            <p>4. <strong>Net Universe Entropy Change:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{univ}} = \\Delta S_H + \\Delta S_C + \\Delta S_{\\text{rod}} = -2.0 + 4.0 + 0 = +2.0\\text{ J/K} > 0') }} />
            <p>5. <strong>Lost Work:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{lost}} = T_0 \\Delta S_{\\text{univ}} = 300\\text{ K} \\times 2.0\\text{ J/K} = 600\\text{ J}') }} />
            <span className="text-emerald-400 font-bold block">Final Result: <InlineMath math="\Delta S_H = -2.0\text{ J/K}; \quad \Delta S_C = +4.0\text{ J/K}; \quad \Delta S_{\text{univ}} = +2.0\text{ J/K}; \quad W_{\text{lost}} = 600\text{ J}" /></span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Irreversible Free Expansion Entropy</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Ideal Gas State Function</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Two moles of helium gas undergo a free expansion into vacuum, tripling its volume (<span className="font-mono text-cyan-300">V_f = 3 V_i</span>). Calculate the change in entropy of the gas, surroundings, and the universe. Take <span className="font-mono text-white/70"><InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" /></span> and <span className="font-mono text-white/70"><InlineMath math="\ln(3) = 1.0986" /></span>.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Entropy is a State Function:</strong> Although the actual path has <span className="font-mono text-amber-300">Q = 0</span>, entropy change between the same end states <span className="font-mono text-cyan-300">(T_i, V_i)</span> and <span className="font-mono text-cyan-300">(T_i, 3V_i)</span> is evaluated via a reversible isothermal path:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{gas}} = n R \\ln\\left(\\frac{V_f}{V_i}\\right) = 2 \\times 8.314 \\times \\ln(3) = 16.628 \\times 1.0986 = 18.27\\text{ J/K}') }} />
            <p>2. <strong>Surroundings:</strong> The container is completely insulated, exchanging zero heat and performing zero work on the outside: <span className="font-mono text-cyan-300"><InlineMath math="\Delta S_{\text{surr}} = 0" /></span>.</p>
            <p>3. <strong>Universe:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{univ}} = \\Delta S_{\\text{gas}} + \\Delta S_{\\text{surr}} = +18.27\\text{ J/K}') }} />
            <span className="text-emerald-400 font-bold block">Final Result: <InlineMath math="\Delta S_{\text{gas}} = +18.27\text{ J/K}; \quad \Delta S_{\text{surr}} = 0; \quad \Delta S_{\text{univ}} = +18.27\text{ J/K}" /></span>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • IISER Trap Alerts & Conceptual Pitfalls
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Deep Pitfalls in Entropy and Reversibility
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: "Entropy can never decrease"
            </span>
            <p className="text-white/70 leading-relaxed">
              Catastrophic error! A <strong>system's</strong> entropy can easily decrease (for example, water freezing into crystal ice at <span className="font-mono text-cyan-300">0°C</span> has <InlineMath math="\Delta S_{\text{sys}} < 0" />). The Second Law dictates that the <em>total entropy of the universe</em> (<InlineMath math="\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} \ge 0" />) can never decrease. The heat dumped into the surroundings increases surrounding entropy by an even larger amount!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: "In free expansion, Q = 0 so \Delta S = 0"
            </span>
            <p className="text-white/70 leading-relaxed">
              Confusing <InlineMath math="\Delta S = \int \frac{\delta Q_{\text{rev}}}{T}" /> with adiabaticity. The formula applies strictly along a <strong>reversible</strong> path! Free expansion is non-equilibrium and irreversible; its molecules disperse randomly across a larger spatial phase volume, creating positive entropy <InlineMath math="\Delta S = nR\ln(V_f/V_i) > 0" /> without any heat input!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 08 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            Reversible processes are idealizations requiring quasi-static progression and zero dissipation, maintaining <InlineMath math="\Delta S_{\text{universe}} = 0" />. All real spontaneous processes are irreversible, creating positive entropy in the cosmos (<InlineMath math="\Delta S_{\text{universe}} > 0" />). In free expansion into a vacuum, <InlineMath math="Q = 0, W = 0, \Delta U = 0" />, yet entropy increases by <InlineMath math="\Delta S_{\text{univ}} = nR\ln(V_f/V_i) > 0" />, representing the permanent forfeiture of extractable work <InlineMath math="W_{\text{lost}} = T_0 \Delta S_{\text{univ}}" />.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10"
            >
              ← Previous: Second Law of Thermodynamics & Heat Engines
            </button>
          )}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onToggleComplete && (
              <button
                onClick={onToggleComplete}
                className={`px-5 py-3 rounded-xl font-sans text-xs font-bold transition flex items-center justify-center gap-2 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            )}
            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-sans text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                Next: Carnot Engine & Maximum Efficiency
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
