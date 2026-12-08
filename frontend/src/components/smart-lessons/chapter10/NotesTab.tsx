import { useState } from 'react';
import { BookOpen, Flame, Gauge, Wind, Maximize2, Droplets, Layers, Sun, TrendingDown, PenTool, FileText } from 'lucide-react';
import { InlineMath } from './MathView';
import { RevisionNotesReader } from '../revision-notes/RevisionNotesReader';
import { PHYSICS_CH10_REVISION_NOTES } from '../revision-notes/types';

export function NotesTab() {
  // Mode switcher: 'handwritten' (Default: Cloudinary 78-page reader) vs 'summary' (High-yield text summary)
  const [activeNotesMode, setActiveNotesMode] = useState<'handwritten' | 'summary'>(() => {
    try {
      const saved = localStorage.getItem('chapter10_notes_mode');
      return saved === 'summary' ? 'summary' : 'handwritten';
    } catch {
      return 'handwritten';
    }
  });

  const handleModeChange = (mode: 'handwritten' | 'summary') => {
    setActiveNotesMode(mode);
    try {
      localStorage.setItem('chapter10_notes_mode', mode);
    } catch (e) {
      console.warn('Could not save notes mode:', e);
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-6 animate-in fade-in duration-300 pb-16 font-heading">
      {/* Primary Mode Navigation Bar: Handwritten Notes vs Text Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#090D22] border border-white/10 shadow-lg font-heading">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => handleModeChange('handwritten')}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              activeNotesMode === 'handwritten'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-black shadow-md font-extrabold'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Handwritten Notes (78 Pages)</span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 rounded text-[10px] font-mono bg-black/20 text-black font-extrabold">
              CLOUD
            </span>
          </button>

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
        </div>
      </div>

      {/* ── Mode 1: Premium Handwritten Notes Reader (DEFAULT) ─────────── */}
      {activeNotesMode === 'handwritten' && (
        <div className="w-full">
          <RevisionNotesReader
            initialData={PHYSICS_CH10_REVISION_NOTES}
            chapterId="physics-ch10"
          />
        </div>
      )}

      {/* ── Mode 2: High-Yield Text Summary ───────────────────────────────── */}
      {activeNotesMode === 'summary' && (
        <div className="w-full space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Chapter 10 High-Yield Synthesis</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Thermal Properties of Matter: Master Revision Notes
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
          Concise, high-yield summary spanning microscopic temperature definitions, thermometry scale equations, ideal gas state relationships, linear/superficial/cubical thermal expansion, constrained thermal stress, specific and molar heat capacities, Mayer&apos;s formula, Dulong-Petit lattice vibrations, calorimetry method of mixtures, 5-stage heating curves, latent heats, regelation, Fourier conduction, thermal resistance networks, Stefan-Boltzmann radiation, Wien&apos;s displacement, and Newton&apos;s law of cooling.
        </p>
      </div>

      {/* Module 1: Temperature and Heat */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>1. Temperature and Heat &amp; The Zeroth Law</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="\langle E_k \rangle = \frac{3}{2} k_B T, \quad T_{\text{eq}} = \frac{\sum m_i c_i T_i}{\sum m_i c_i}" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Microscopic Temperature</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              For a classical ideal gas, temperature measures average translational kinetic energy per particle: <InlineMath math="\langle E_k \rangle_{\text{trans}} = \frac{3}{2} k_B T" />. Universally, statistical mechanics defines temperature through entropy: <InlineMath math="T = \left(\frac{\partial U}{\partial S}\right)_{V,N} \iff \frac{1}{T} = \left(\frac{\partial S}{\partial U}\right)_{V,N}" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Heat vs Internal Energy</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Internal energy <InlineMath math="U" /> is state energy stored in microscopic kinetic and potential degrees of freedom. Heat <InlineMath math="Q" /> is energy <em>in transit</em> across a boundary driven strictly by a temperature gradient <InlineMath math="\Delta T" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">The Zeroth Law</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              If bodies A and B are each in thermal equilibrium with body C, then A and B are in thermal equilibrium with each other (<InlineMath math="T_A = T_C \wedge T_B = T_C \implies T_A = T_B" />). Provides the empirical foundation for temperature measurement.
            </p>
          </div>
        </div>
      </div>

      {/* Module 2: Measurement of Temperature */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-amber-400" />
            <span>2. Measurement of Temperature &amp; Thermometry</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="\frac{C}{100} = \frac{F - 32}{180} = \frac{K - 273.15}{100}" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Linear Scale Calibration</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              For any arbitrary linear thermometric scale X: <InlineMath math="\frac{X - \text{LFP}}{\text{UFP} - \text{LFP}} = \text{constant}" />. The Celsius and Fahrenheit scales read identical numerical values at <InlineMath math="-40^\circ\text{C} = -40^\circ\text{F}" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Triple Point &amp; Modern Kelvin</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              The triple point of water is unique at <InlineMath math="T_{\text{tr}} = 273.16\text{ K}" /> (0.01°C at 611.65 Pa). Since 2019 BIPM reform, the Kelvin is defined by fixing Boltzmann constant <InlineMath math="k_B = 1.380649 \times 10^{-23}\text{ J/K}" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Temperature Intervals</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              A temperature change of 1°C equals a change of 1 K (<InlineMath math="\Delta T_C = \Delta T_K" />). Never add 273.15 to a temperature difference! On the Fahrenheit scale: <InlineMath math="\Delta T_F = 1.8 \Delta T_C" />.
            </p>
          </div>
        </div>
      </div>

      {/* Module 3: Ideal Gas Equation */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Wind className="w-4 h-4 text-amber-400" />
            <span>3. Ideal-Gas Equation &amp; Absolute Temperature</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="PV = nRT = N k_B T, \quad \rho = \frac{PM}{RT}" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Gas Laws Synthesis</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Boyle (<InlineMath math="P_1 V_1 = P_2 V_2" />), Charles (<InlineMath math="\frac{V_1}{T_1} = \frac{V_2}{T_2} \implies T_2 = T_1 \frac{V_2}{V_1}" />), Gay-Lussac (<InlineMath math="\frac{P_1}{T_1} = \frac{P_2}{T_2} \implies P_2 = P_1 \frac{T_2}{T_1}" />). Combined: <InlineMath math="\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Absolute Zero (0 K)</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Linear extrapolation of isochoric P-T lines for dilute gases converges to zero pressure at <InlineMath math="-273.15^\circ\text{C}" />. Real gases liquefy before reaching absolute zero.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Gas Density &amp; Constants</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Gas density is <InlineMath math="\rho = \frac{PM}{RT}" /> where <InlineMath math="M" /> is molar mass. Universal gas constant <InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" />. For a monatomic ideal gas, <InlineMath math="U = \frac{3}{2} n R T" />.
            </p>
          </div>
        </div>
      </div>

      {/* Module 4: Thermal Expansion */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Maximize2 className="w-4 h-4 text-amber-400" />
            <span>4. Thermal Expansion &amp; Thermal Stress</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="\alpha = \frac{\beta}{2} = \frac{\gamma}{3}, \quad \sigma = Y \alpha \Delta T" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Lattice Asymmetry</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Expansion originates from the anharmonicity of the interatomic potential well. For isotropic solids: <InlineMath math="\beta \approx 2\alpha" /> and <InlineMath math="\gamma \approx 3\alpha" />. Cavities expand as if filled with material.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Constrained Thermal Stress</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              When rigid boundaries prevent thermal expansion: <InlineMath math="\sigma = Y \alpha \Delta T" />. Thermal stress is independent of original length! Resulting thrust force on supports: <InlineMath math="F = Y A \alpha \Delta T" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Water Anomaly at 4°C</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Between 0°C and 4°C, liquid water contracts upon heating (<InlineMath math="\gamma < 0" />). Maximum density occurs at 3.98°C (~4°C). Floating surface ice insulates deeper water, preserving aquatic life.
            </p>
          </div>
        </div>
      </div>

      {/* Module 5: Specific Heat Capacity */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>5. Specific Heat Capacity &amp; Molar Heat</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="Q = mc\Delta T, \quad C_p - C_v = R, \quad C_m \approx 3R" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Heat Capacity Types</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Heat capacity <InlineMath math="C = \frac{\Delta Q}{\Delta T}" /> (J/K). Specific heat <InlineMath math="c = \frac{C}{m}" /> (J/(kg·K)). Molar heat capacity <InlineMath math="C_m = \frac{C}{n} = M c" /> (J/(mol·K)).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Mayer&apos;s Relation &amp; γ</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              For ideal gases: <InlineMath math="C_p - C_v = R" /> and <InlineMath math="c_p - c_v = \frac{R}{M} = r" />. Adiabatic index is <InlineMath math="\gamma = \frac{C_p}{C_v} > 1" /> (monatomic: 5/3 ≈ 1.67, diatomic: 7/5 = 1.40).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Dulong-Petit &amp; Water</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              For elemental solids at high temperatures: <InlineMath math="C_m \approx 3R \approx 24.94\text{ J/(mol}\cdot\text{K)}" />. Water&apos;s large specific heat (<InlineMath math="c_w = 4184\text{ J/(kg}\cdot\text{K)}" />) creates high thermal inertia.
            </p>
          </div>
        </div>
      </div>

      {/* Module 6: Calorimetry */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Droplets className="w-4 h-4 text-amber-400" />
            <span>6. Calorimetry &amp; Method of Mixtures</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="\sum Q = 0, \quad W = \frac{m_{\text{cal}} c_{\text{cal}}}{c_w}" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Conservation Law</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              In an adiabatic isolated vessel: <InlineMath math="Q_{\text{lost}} = Q_{\text{gained}}" />. Sensible heat exchanged: <InlineMath math="Q = m c \Delta T" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Water Equivalent (W)</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              <InlineMath math="W = \frac{m_{\text{cal}} c_{\text{cal}}}{c_w}" />. The vessel thermal capacity acts like an additional water mass: <InlineMath math="m_{\text{eff}} = m_w + W" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Method of Mixtures</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              <InlineMath math="m_s c_s (T_s - T_f) = (m_w + W) c_w (T_f - T_w)" />. Solving for unknown specific heat <InlineMath math="c_s = \frac{(m_w + W) c_w (T_f - T_w)}{m_s (T_s - T_f)}" />.
            </p>
          </div>
        </div>
      </div>

      {/* Module 7: Change of State */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <span>7. Change of State &amp; Latent Heat</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="Q = mL, \quad L_f = 334\text{ kJ/kg}, \quad L_v = 2260\text{ kJ/kg}" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Isothermal Transition</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Phase transitions occur at constant temperature (<InlineMath math="\Delta T = 0" />) as latent heat rearranges molecular bonds (<InlineMath math="\Delta U_{\text{pot}} > 0" />). Heat absorbed: <InlineMath math="Q = m L" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Regelation &amp; Pressure</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Substances that expand on freezing (water) have melting points depressed by pressure (<InlineMath math="\frac{dT}{dP} < 0" />). Boiling point increases with pressure (cooker reaches ~120°C at 2 atm).
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Evaporation vs Boiling</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Evaporation is a spontaneous surface phenomenon at any temperature. Boiling is a bulk phenomenon occurring only when saturated vapor pressure matches external pressure (<InlineMath math="P_{\text{vap}} = P_{\text{ext}}" />).
            </p>
          </div>
        </div>
      </div>

      {/* Module 8: Heat Transfer */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" />
            <span>8. Heat Transfer (Conduction, Convection, Radiation)</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="H = \frac{kA\Delta T}{L}, \quad P_{\text{net}} = \epsilon\sigma A(T^4 - T_s^4), \quad \lambda_{\text{max}} T = b" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Thermal Resistance Analogy</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Conduction thermal resistance is <InlineMath math="R_{\text{th}} = \frac{L}{kA}" /> so heat current is <InlineMath math="H = \frac{\Delta T}{R_{\text{th}}}" />. Series composite walls add resistances: <InlineMath math="R_{\text{eq}} = R_1 + R_2" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Convection Buoyancy</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Driven by fluid thermal expansion and density reduction <InlineMath math="\Delta \rho = -\rho_0 \gamma \Delta T" /> under gravity. Natural convection ceases entirely in zero gravity!
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Stefan-Boltzmann &amp; Wien</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Net radiant power: <InlineMath math="P_{\text{net}} = \epsilon \sigma A(T^4 - T_s^4)" /> with <InlineMath math="\sigma = 5.67 \times 10^{-8}\text{ W/(m}^2\cdot\text{K}^4\text{)}" />. Wien&apos;s peak: <InlineMath math="\lambda_{\text{max}} T = 2.898 \times 10^{-3}\text{ m}\cdot\text{K}" />.
            </p>
          </div>
        </div>
      </div>

      {/* Module 9: Newton's Law of Cooling */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
          <h3 className="text-sm sm:text-base font-bold text-amber-400 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-amber-400" />
            <span>9. Newton&apos;s Law of Cooling</span>
          </h3>
          <div className="text-xs text-white/60 overflow-x-auto">
            <InlineMath math="\frac{dT}{dt} = -k(T - T_s), \quad T(t) = T_s + (T_0 - T_s)e^{-kt}" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sans">
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Linear Approximation of T⁴</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              Valid for small excess temperatures (<InlineMath math="T - T_s \ll T_s" />). Derived from first-order Taylor expansion: <InlineMath math="T^4 - T_s^4 \approx 4 T_s^3 (T - T_s)" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">Exact Exponential Decay</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              <InlineMath math="T(t) = T_s + (T_0 - T_s) e^{-kt}" />. Characteristic cooling time constant is <InlineMath math="\tau = 1/k" />, and cooling half-life is <InlineMath math="t_{1/2} = \frac{\ln 2}{k} \approx \frac{0.693}{k}" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block font-heading">NCERT Average Formula</span>
            <p className="text-white/70 text-[11.5px] leading-relaxed">
              <InlineMath math="\frac{T_1 - T_2}{\Delta t} = k \left[\frac{T_1 + T_2}{2} - T_s\right]" />. Practical algebraic form for calculation. Cooling constant unit is <InlineMath math="k = \frac{2}{55}\text{ min}^{-1}" /> (or s⁻¹).
            </p>
          </div>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
