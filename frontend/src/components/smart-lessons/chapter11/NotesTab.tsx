import {
  BookOpen,
  Flame,
  Gauge,
  Zap,
  Layers,
  Activity,
  RotateCw,
  Undo2,
  Crown,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { InlineMath } from './MathView';

export function NotesTab() {
  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<code class="font-mono text-amber-300">{"${latex}"}</code>`;
    }
  };

  return (
    <div data-smartprep-rev="true" data-rev-flat-cards="true" className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 font-heading min-w-0">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Chapter 11 High-Yield Master Synthesis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Thermodynamics: Master Revision Notes & Formula Blueprint
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
          Complete high-yield revision covering thermal equilibrium, Zeroth Law, heat and work path integrals, First Law energy balances (<span dangerouslySetInnerHTML={{ __html: renderMath('Q = \\Delta U + W') }} />), degrees of freedom, Mayer's relation (<span dangerouslySetInnerHTML={{ __html: renderMath('C_p - C_v = R') }} />), intensive vs extensive state variables, the 4 fundamental thermodynamic processes on P–V diagrams, Second Law formulations (Kelvin-Planck & Clausius), irreversibility and entropy increase (<span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{univ}} \\ge 0') }} />), and the Carnot efficiency ceiling (<span dangerouslySetInnerHTML={{ __html: renderMath('\\eta = 1 - T_C/T_H') }} />).
        </p>
      </div>

      {/* Module 1: Thermal Equilibrium & Zeroth Law */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>1. Thermal Equilibrium & The Zeroth Law</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('T_A = T_B = T_C') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Thermal Equilibrium</span>
            <p className="text-white/70 text-[11.5px]">
              Two bodies in thermal contact reach equilibrium when all macroscopic heat exchange ceases and their empirical temperatures equalize.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Zeroth Law Axiom</span>
            <p className="text-white/70 text-[11.5px]">
              If A and B are each in thermal equilibrium with C, then A and B are in equilibrium with each other. Establishes temperature as a transitive scalar state variable.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Calorimetric Equilibrium</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('T_{\\text{eq}} = \\frac{\\sum m_i c_i T_i}{\\sum m_i c_i}') }} />
          </div>
        </div>
      </div>

      {/* Module 2: Heat, Internal Energy & Work */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-cyan-400" />
            <span>2. Heat, Internal Energy & Thermodynamic Work</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('W = \\int P \\, dV, \\quad U = \\frac{f}{2} n R T') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block font-heading">State vs Path Functions</span>
            <p className="text-white/70 text-[11.5px]">
              Internal energy <code className="text-amber-300">U</code> is a strict state function (<span dangerouslySetInnerHTML={{ __html: renderMath('\\oint dU = 0') }} />). Heat <code className="text-cyan-300">Q</code> and work <code className="text-purple-300">W</code> are path functions; they represent energy across boundaries.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block font-heading">Sign Convention</span>
            <p className="text-white/70 text-[11.5px]">
              <span className="text-emerald-400 font-bold">W &gt; 0</span> when gas expands (work done <em>by</em> system). <span className="text-rose-400 font-bold">W &lt; 0</span> when gas is compressed. <span className="text-emerald-400 font-bold">Q &gt; 0</span> when heat enters system.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block font-heading">P–V Work Integral</span>
            <p className="text-white/70 text-[11.5px]">
              Mechanical work is the signed geometric area under the curve on a P–V diagram: <span dangerouslySetInnerHTML={{ __html: renderMath('W = \\int_{V_i}^{V_f} P \\, dV') }} />.
            </p>
          </div>
        </div>
      </div>

      {/* Module 3: First Law of Thermodynamics */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-purple-400 flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>3. First Law of Thermodynamics</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('Q = \\Delta U + W') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
            <span className="text-purple-400 font-bold block font-heading">Isochoric (dV = 0)</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('W = 0, \\quad Q = \\Delta U = n C_v \\Delta T') }} />
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
            <span className="text-purple-400 font-bold block font-heading">Isobaric (dP = 0)</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('Q = n C_p \\Delta T = \\Delta U + P \\Delta V') }} />
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
            <span className="text-purple-400 font-bold block font-heading">Isothermal (dT = 0)</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = 0 \\implies Q = W = n R T \\ln\\left(\\frac{V_f}{V_i}\\right)') }} />
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-purple-500/20 space-y-1">
            <span className="text-purple-400 font-bold block font-heading">Adiabatic (Q = 0)</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('W = -\\Delta U = \\frac{P_i V_i - P_f V_f}{\\gamma - 1}') }} />
          </div>
        </div>
      </div>

      {/* Module 4: Specific Heat Capacities */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>4. Specific Heat Capacities & Mayer's Relation</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('C_p - C_v = R, \\quad \\gamma = C_p / C_v') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Mayer's Derivation</span>
            <p className="text-white/70 text-[11.5px]">
              At constant pressure, gas must expand against surroundings, doing work <span dangerouslySetInnerHTML={{ __html: renderMath('P dV = n R dT') }} />. Thus extra heat is needed: <span dangerouslySetInnerHTML={{ __html: renderMath('C_p = C_v + R') }} />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Equipartition Values</span>
            <p className="text-white/70 text-[11.5px]">
              Monoatomic: <span dangerouslySetInnerHTML={{ __html: renderMath('C_v = \\frac{3}{2}R, \\gamma = \\frac{5}{3} \\approx 1.67') }} />. Diatomic: <span dangerouslySetInnerHTML={{ __html: renderMath('C_v = \\frac{5}{2}R, \\gamma = \\frac{7}{5} = 1.40') }} />. Polyatomic non-linear: <span dangerouslySetInnerHTML={{ __html: renderMath('C_v = 3R, \\gamma = \\frac{4}{3} \\approx 1.33') }} />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Gas Mixtures</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('C_{v,\\text{mix}} = \\frac{\\sum n_i C_{vi}}{\\sum n_i}, \\quad \\gamma_{\\text{mix}} = \\frac{C_{p,\\text{mix}}}{C_{v,\\text{mix}}}') }} />
          </div>
        </div>
      </div>

      {/* Module 5: State Variables & Equation of State */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-cyan-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>5. State Variables & Equation of State</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = n R T') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block font-heading">Intensive vs Extensive</span>
            <p className="text-white/70 text-[11.5px]">
              Intensive (<InlineMath math="P, T, \rho, c" />): independent of system size. Extensive (<InlineMath math="V, n, m, U, S" />): scale proportionally with mass. Ratio of any two extensive properties is intensive!
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block font-heading">van der Waals Corrections</span>
            <p className="text-white/70 text-[11.5px]">
              Parameter <code className="text-purple-300">a</code> corrects for intermolecular attractive cohesion forces (<span dangerouslySetInnerHTML={{ __html: renderMath('a n^2/V^2') }} />). Parameter <code className="text-purple-300">b</code> corrects for finite excluded molecular volume (<span dangerouslySetInnerHTML={{ __html: renderMath('nb') }} />).
            </p>
          </div>
        </div>
      </div>

      {/* Module 6: Thermodynamic Processes & P–V Diagrams */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-emerald-400 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>6. Thermodynamic Processes & P–V Diagrams</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('P V^\\gamma = \\text{const}, \\quad W_{\\text{cycle}} = \\oint P \\, dV') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block font-heading">Adiabatic vs Isothermal Slope</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('\\left(\\frac{dP}{dV}\\right)_{\\text{ad}} = \\gamma \\left(\\frac{dP}{dV}\\right)_{\\text{iso}}') }} />
            <p className="text-white/60 text-[10.5px]">Adiabats are always strictly <InlineMath math="\gamma" /> times steeper than isotherms.</p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block font-heading">Polytropic Master Index</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('P V^x = C \\implies C = C_v + \\frac{R}{1 - x}') }} />
            <p className="text-white/60 text-[10.5px]">Unifies all processes: isobaric (x=0), isothermal (x=1), adiabatic (x=γ), isochoric (x=∞).</p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block font-heading">Cyclic Net Work</span>
            <p className="text-white/70 text-[11.5px]">
              Clockwise cycle = positive work output (Heat Engine). Counter-clockwise cycle = negative work (Refrigerator / Heat Pump).
            </p>
          </div>
        </div>
      </div>

      {/* Module 7: Second Law & Heat Engines */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <RotateCw className="w-4 h-4 text-amber-400" />
            <span>7. Second Law of Thermodynamics & Heat Engines</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('\\eta = 1 - \\frac{Q_C}{Q_H}, \\quad \\beta = \\frac{Q_C}{W}') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Kelvin-Planck Law</span>
            <p className="text-white/70 text-[11.5px]">
              Impossible to convert 100% of absorbed heat into work in a cycle without discarding waste heat into a cold sink. (PMM2 is impossible).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Clausius Law</span>
            <p className="text-white/70 text-[11.5px]">
              Impossible for heat to flow spontaneously from cold to hot without external work input.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">COP Relationship</span>
            <p className="text-white/70 text-[11.5px]" dangerouslySetInnerHTML={{ __html: renderMath('\\alpha_{\\text{HP}} = \\beta_{\\text{Ref}} + 1') }} />
            <p className="text-white/60 text-[10.5px]">A heat pump always delivers 1 unit more heat than it extracts cold.</p>
          </div>
        </div>
      </div>

      {/* Module 8: Reversible & Irreversible Processes */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-rose-400 flex items-center gap-2">
            <Undo2 className="w-4 h-4 text-rose-400" />
            <span>8. Reversible vs Irreversible & Entropy Principle</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S_{\\text{univ}} \\ge 0, \\quad W_{\\text{lost}} = T_0 \\Delta S_{\\text{univ}}') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
            <span className="text-rose-400 font-bold block font-heading">Reversibility Criteria</span>
            <p className="text-white/70 text-[11.5px]">
              Requires quasi-static execution PLUS zero friction, zero turbulence, and zero finite-<span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T') }} /> heat conduction.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
            <span className="text-rose-400 font-bold block font-heading">Free Expansion Traps</span>
            <p className="text-white/70 text-[11.5px]">
              <span dangerouslySetInnerHTML={{ __html: renderMath('Q = 0, W = 0, \\Delta U = 0, \\Delta T = 0') }} /> for an ideal gas, but entropy generation is positive: <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta S = n R \\ln(V_f/V_i) > 0') }} />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-rose-500/20 space-y-1">
            <span className="text-rose-400 font-bold block font-heading">Gouy-Stodola Theorem</span>
            <p className="text-white/70 text-[11.5px]">
              Irreversibility destroys available work: <span dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{lost}} = T_0 \\Delta S_{\\text{univ}}') }} />.
            </p>
          </div>
        </div>
      </div>

      {/* Module 9: Carnot Engine & Maximum Efficiency */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-400" />
            <span>9. Carnot Engine & Universal Maximum Efficiency</span>
          </h3>
          <span className="text-[11px] font-mono text-white/50" dangerouslySetInnerHTML={{ __html: renderMath('\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}') }} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">The 4 Carnot Stages</span>
            <p className="text-white/70 text-[11.5px]">
              1. Isothermal Expansion (<span dangerouslySetInnerHTML={{ __html: renderMath('T_H') }} />), 2. Adiabatic Expansion, 3. Isothermal Compression (<span dangerouslySetInnerHTML={{ __html: renderMath('T_C') }} />), 4. Adiabatic Compression.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Carnot Corollaries</span>
            <p className="text-white/70 text-[11.5px]">
              No engine can exceed Carnot efficiency between the same temperatures. All reversible engines have identical efficiency regardless of working fluid!
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Sensitivity Rule</span>
            <p className="text-white/70 text-[11.5px]">
              Lowering <span dangerouslySetInnerHTML={{ __html: renderMath('T_C') }} /> by <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T') }} /> always increases efficiency more than raising <span dangerouslySetInnerHTML={{ __html: renderMath('T_H') }} /> by the same <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T') }} />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
