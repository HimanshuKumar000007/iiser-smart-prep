import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { TemperatureDependenceLab } from './TemperatureDependenceLab';
import {
  Compass,
  ArrowRight,
  Activity,
  Layers,
  Sparkles,
  Zap,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Thermometer,
  Flame
} from 'lucide-react';

export const TemperatureDependenceDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 07 • Thermal Solid-State Transport
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 18 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Temperature Dependence of Resistivity & Superconductivity
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Thermal modulation of transport coefficients: temperature coefficient <InlineMath math="\alpha" />, contrasting metallic phonon scattering with semiconductor Arrhenius carrier activation, Matthiessen’s rule, and zero-resistance superconductivity.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Formula <InlineMath math="\rho(T) = \rho_0 [1 + \alpha(T - T_0)]" />
            </span>
            <span className="flex items-center gap-1.5">
              <Thermometer className="w-4 h-4 text-amber-400" />
              Positive vs Negative <InlineMath math="\alpha" />
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Superconducting Transition <InlineMath math="T_c" />
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — PHYSICAL INTUITION                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Two Microscopic Engines Governed by Temperature
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          From the Drude formula, resistivity is given by:
        </p>
        <BlockMath math="\rho = \frac{m_e}{n e^2 \tau}" />
        <p className="text-sm sm:text-base text-slate-300">
          Temperature acts upon this expression through two distinct, competing microscopic mechanisms:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              1. Lattice Phonon Scattering (\(\tau\))
            </span>
            <p>
              As temperature rises, crystal lattice ions vibrate with larger thermal amplitudes around their equilibrium sites. This effectively enlarges their scattering cross-section, increasing the collision rate and causing relaxation time <InlineMath math="\tau" /> to drop.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              2. Thermal Carrier Generation (\(n\))
            </span>
            <p>
              Thermal energy excites bound valence electrons across the forbidden bandgap into the conduction band, increasing the free charge carrier density <InlineMath math="n(T)" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — MATHEMATICAL FORMULATION                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Mathematical Formulation
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Linear Temperature Approximation & Definition of \(\alpha\)
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <p>
              Over moderate temperature ranges around a reference temperature <InlineMath math="T_0" /> (typically <InlineMath math="0^\circ\text{C}" /> or <InlineMath math="20^\circ\text{C}" />), resistivity can be approximated by a first-order Taylor expansion:
            </p>
            <BlockMath math="\rho(T) = \rho_0 \left[ 1 + \alpha (T - T_0) \right]" />
            <p>
              Assuming thermal expansion of length and cross-section is negligible (<InlineMath math="\sim 10^{-5}\text{ K}^{-1}" /> compared to electrical changes), resistance follows the exact same relation:
            </p>
            <BlockMath math="R(T) = R_0 \left[ 1 + \alpha (T - T_0) \right]" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Temperature Coefficient of Resistivity (\(\alpha\))
            </span>
            <p>
              The fractional increase in resistivity per unit rise in temperature:
            </p>
            <BlockMath math="\alpha = \frac{1}{\rho_0} \frac{d\rho}{dT} = \frac{1}{R_0} \frac{dR}{dT}" />
            <p className="text-xs text-slate-400">
              The SI unit of <InlineMath math="\alpha" /> is <strong className="text-white"><InlineMath math="\text{K}^{-1}" /></strong> (or <InlineMath math="^\circ\text{C}^{-1}" />).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — METALS VS SEMICONDUCTORS                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Microscopic Analysis by Material Class
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Metals and Semiconductors Behave in Exact Opposite Ways
        </h3>

        <div className="space-y-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-sm text-slate-300">
            <h4 className="font-bold text-amber-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Pure Metals: Positive <InlineMath math="\alpha > 0" />
            </h4>
            <p>
              In metals (Copper, Silver, Gold), every atom donates valence electrons into the conduction sea regardless of temperature. Thus, carrier density <InlineMath math="n" /> is completely constant and independent of <InlineMath math="T" /> (<InlineMath math="dn/dT = 0" />).
            </p>
            <p>
              As temperature rises, enhanced phonon scattering decreases <InlineMath math="\tau" /> (<InlineMath math="\tau \propto 1/T" />). Therefore:
            </p>
            <BlockMath math="\rho = \frac{m_e}{n e^2 \tau} \propto T \implies \frac{d\rho}{dT} > 0 \quad (\alpha > 0)" />
          </div>

          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-sm text-slate-300">
            <h4 className="font-bold text-cyan-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" /> Semiconductors & Insulators: Negative <InlineMath math="\alpha < 0" />
            </h4>
            <p>
              In intrinsic semiconductors (Silicon, Germanium), valence electrons are locked into covalent bonds at low temperatures. Thermal energy excites electron-hole pairs across the bandgap <InlineMath math="E_g" /> according to the Arrhenius relation:
            </p>
            <BlockMath math="n(T) \propto T^{3/2} \exp\left( -\frac{E_g}{2 k_B T} \right)" />
            <p>
              Although relaxation time <InlineMath math="\tau" /> still decreases slightly with temperature, the exponential increase in carrier density <InlineMath math="n(T)" /> completely overwhelms <InlineMath math="\tau" />!
            </p>
            <BlockMath math="\rho(T) = \frac{m_e}{n(T) e^2 \tau} \propto \exp\left( \frac{E_g}{2 k_B T} \right) \implies \frac{d\rho}{dT} < 0 \quad (\alpha < 0)" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — MATHEMATICAL DERIVATION: SERIES TEMPERATURE DESIGN    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Mathematical Derivation: Zero-Temperature-Drift Design
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Designing a Temperature-Invariant Composite Resistor
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Consider two resistors connected in series with baseline resistances <InlineMath math="R_1" /> and <InlineMath math="R_2" /> at reference temperature <InlineMath math="T_0" />, having temperature coefficients <InlineMath math="\alpha_1" /> and <InlineMath math="\alpha_2" /> respectively.
          </p>
          <BlockMath math="R_{\text{series}}(T) = R_1 \left[1 + \alpha_1 \Delta T\right] + R_2 \left[1 + \alpha_2 \Delta T\right]" />
          <BlockMath math="R_{\text{series}}(T) = (R_1 + R_2) + (R_1 \alpha_1 + R_2 \alpha_2) \Delta T" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Condition for temperature invariance (<InlineMath math="dR_{\text{series}}/dT = 0" />):
          </p>
          <BlockMath math="R_1 \alpha_1 + R_2 \alpha_2 = 0 \implies \frac{R_1}{R_2} = -\frac{\alpha_2}{\alpha_1}" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            Since baseline resistances <InlineMath math="R_1, R_2 > 0" />, this condition requires that one coefficient be positive (metal) and the other negative (carbon or semiconductor). This exact principle is used in precision aerospace electronics by pairing a metallic wire with a carbon resistor!
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE PHYSICS LABORATORY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Physics Laboratory
          </h2>
        </div>

        <TemperatureDependenceLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — SUPERCONDUCTIVITY & RESIDUAL RESISTIVITY               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Superconductivity & Matthiessen’s Rule
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-emerald-400">Superconductivity (<InlineMath math="T < T_c" />)</h4>
            <p>
              Discovered by Heike Kamerlingh Onnes in 1911 in liquid mercury at <InlineMath math="4.2\text{ K}" />. At a critical transition temperature <InlineMath math="T_c" />, electrical resistivity abruptly vanishes to <strong className="text-white">strictly zero (<InlineMath math="\rho < 10^{-26}\ \Omega\cdot\text{m}" />)</strong>. Electric currents in closed superconducting rings persist for years without observable decay.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-amber-400">Matthiessen’s Rule & Residual Resistivity</h4>
            <p>
              For normal non-superconducting metals near absolute zero (<InlineMath math="T \to 0\text{ K}" />), resistivity does not vanish completely. It levels off to a non-zero <strong className="text-white">residual resistivity <InlineMath math="\rho_{\text{res}}" /></strong> caused by structural dislocations and chemical impurities:
            </p>
            <BlockMath math="\rho_{\text{total}}(T) = \rho_{\text{phonon}}(T) + \rho_{\text{defect}}" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — COMMON MISCONCEPTIONS & TRAPS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Common Misconceptions & Examination Traps
          </h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Does the linear approximation \(R = R_0(1 + \alpha \Delta T)\) hold at cryogenic temperatures?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">No!</strong> The linear formula is strictly valid only for moderate temperatures above <InlineMath math="\sim 100\text{ K}" />. Near absolute zero, phonon-induced resistivity scales non-linearly as <InlineMath math="\rho \propto T^5" /> (Bloch-Grüneisen law) before flattening into residual impurity resistance.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;Is α defined relative to 0°C or T₁?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-amber-300">Pay close attention to problem definitions!</strong> If <InlineMath math="R_1" /> at <InlineMath math="T_1" /> and <InlineMath math="R_2" /> at <InlineMath math="T_2" /> are given, writing <InlineMath math="R_2 = R_1[1 + \alpha(T_2 - T_1)]" /> is an approximation that assumes <InlineMath math="\alpha" /> is defined at <InlineMath math="T_1" />. The exact definition uses <InlineMath math="R_1 = R_0(1 + \alpha T_1)" /> and <InlineMath math="R_2 = R_0(1 + \alpha T_2)" />, giving <InlineMath math="\frac{R_2}{R_1} = \frac{1 + \alpha T_2}{1 + \alpha T_1}" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 07 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Metals possess <InlineMath math="\alpha > 0" /> because carrier density <InlineMath math="n" /> is constant while phonon scattering reduces <InlineMath math="\tau" />.</li>
          <li>Semiconductors possess <InlineMath math="\alpha < 0" /> because exponential carrier excitation <InlineMath math="n(T)" /> dominates over <InlineMath math="\tau" />.</li>
          <li>Standard alloys (Manganin, Constantan) have <InlineMath math="\alpha \approx 0" /> due to dominant impurity scattering.</li>
          <li>Superconductors undergo an abrupt phase transition at <InlineMath math="T_c" /> to strictly zero electrical resistance.</li>
        </ul>
      </footer>
    </article>
  );
};
