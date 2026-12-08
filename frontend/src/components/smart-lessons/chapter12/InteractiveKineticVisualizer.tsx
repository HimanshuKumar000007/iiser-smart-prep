import React, { useState, useMemo } from 'react';
import {
  Play,
  RotateCcw,
  Zap,
  Gauge,
  Sliders,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Info,
  Maximize2,
  Atom,
  Wind,
  Compass,
  Scale,
  Thermometer,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type KineticSimMode =
  | 'mole_molecule_explorer'
  | 'ideal_gas_state'
  | 'molecular_pressure'
  | 'speed_explorer'
  | 'maxwell_boltzmann_dist'
  | 'kinetic_energy_temp'
  | 'equipartition_modes'
  | 'specific_heats_gamma'
  | 'mean_free_path_calc'
  | 'mfp_dependencies'
  | 'collision_rate_simulator'
  | 'gas_mixture_calculator';

interface GasSpecies {
  name: string;
  formula: string;
  molarMassKg: number; // in kg/mol
  diameterNm: number;  // in nm
  degrees: number;     // f
  category: 'monatomic' | 'diatomic' | 'polyatomic';
}

const GAS_CATALOG: GasSpecies[] = [
  { name: 'Helium', formula: 'He', molarMassKg: 0.004, diameterNm: 0.21, degrees: 3, category: 'monatomic' },
  { name: 'Argon', formula: 'Ar', molarMassKg: 0.040, diameterNm: 0.34, degrees: 3, category: 'monatomic' },
  { name: 'Hydrogen', formula: 'H_2', molarMassKg: 0.002, diameterNm: 0.27, degrees: 5, category: 'diatomic' },
  { name: 'Nitrogen', formula: 'N_2', molarMassKg: 0.028, diameterNm: 0.37, degrees: 5, category: 'diatomic' },
  { name: 'Oxygen', formula: 'O_2', molarMassKg: 0.032, diameterNm: 0.35, degrees: 5, category: 'diatomic' },
  { name: 'Carbon Dioxide', formula: 'CO_2', molarMassKg: 0.044, diameterNm: 0.40, degrees: 5, category: 'polyatomic' },
  { name: 'Methane', formula: 'CH_4', molarMassKg: 0.016, diameterNm: 0.38, degrees: 6, category: 'polyatomic' }
];

const R_CONST = 8.314462618;
const KB_CONST = 1.380649e-23;
const NA_CONST = 6.02214076e23;

export function InteractiveKineticVisualizer() {
  const [activeMode, setActiveMode] = useState<KineticSimMode>('speed_explorer');

  // Shared / Mode-specific parameters
  const [selectedGasIndex, setSelectedGasIndex] = useState<number>(3); // Default N_2
  const [temperature, setTemperature] = useState<number>(300); // in K
  const [pressureAtm, setPressureAtm] = useState<number>(1.0); // in atm
  const [volumeLiters, setVolumeLiters] = useState<number>(24.0); // in Liters
  const [moles, setMoles] = useState<number>(1.0); // in mol
  const [collisionDiamNm, setCollisionDiamNm] = useState<number>(0.37); // in nm
  const [gasDensity, setGasDensity] = useState<number>(1.20); // in kg/m^3
  const [customVrms, setCustomVrms] = useState<number>(500); // in m/s

  // Maxwell-Boltzmann comparison mode
  const [mbCompareMode, setMbCompareMode] = useState<'temp' | 'gas'>('temp');
  const [temp2, setTemp2] = useState<number>(600); // in K
  const [gas2Index, setGas2Index] = useState<number>(0); // Helium

  // Equipartition mode
  const [eqMoleculeType, setEqMoleculeType] = useState<'monatomic' | 'diatomic_rigid' | 'diatomic_vib' | 'poly_linear' | 'poly_bent'>('diatomic_rigid');

  // Gas mixture mode
  const [mixGas1Index, setMixGas1Index] = useState<number>(0); // He
  const [mixMoles1, setMixMoles1] = useState<number>(2.0);
  const [mixGas2Index, setMixGas2Index] = useState<number>(3); // N2
  const [mixMoles2, setMixMoles2] = useState<number>(3.0);

  // Derived current gas
  const currentGas = GAS_CATALOG[selectedGasIndex];
  const currentGas2 = GAS_CATALOG[gas2Index];

  // Reset defaults
  const handleReset = () => {
    setTemperature(300);
    setPressureAtm(1.0);
    setVolumeLiters(24.0);
    setMoles(1.0);
    setCollisionDiamNm(0.37);
    setSelectedGasIndex(3);
    setTemp2(600);
    setGas2Index(0);
  };

  // ── COMPUTED VALUES ──

  // Characteristic speeds
  const v_mp = useMemo(() => {
    return Math.sqrt((2 * R_CONST * temperature) / currentGas.molarMassKg);
  }, [temperature, currentGas]);

  const v_avg = useMemo(() => {
    return Math.sqrt((8 * R_CONST * temperature) / (Math.PI * currentGas.molarMassKg));
  }, [temperature, currentGas]);

  const v_rms = useMemo(() => {
    return Math.sqrt((3 * R_CONST * temperature) / currentGas.molarMassKg);
  }, [temperature, currentGas]);

  // Mean Free Path
  const pressurePa = pressureAtm * 101325;
  const diamMeters = collisionDiamNm * 1e-9;
  const numberDensity = useMemo(() => {
    return pressurePa / (KB_CONST * temperature);
  }, [pressurePa, temperature]);

  const meanFreePathMeters = useMemo(() => {
    return (KB_CONST * temperature) / (Math.SQRT2 * Math.PI * Math.pow(diamMeters, 2) * pressurePa);
  }, [temperature, diamMeters, pressurePa]);

  const collisionFrequency = useMemo(() => {
    return v_avg / meanFreePathMeters;
  }, [v_avg, meanFreePathMeters]);

  const meanCollisionTime = useMemo(() => {
    return 1 / collisionFrequency;
  }, [collisionFrequency]);

  const molecularSpacingNm = useMemo(() => {
    return Math.pow(1 / numberDensity, 1 / 3) * 1e9;
  }, [numberDensity]);

  // Maxwell-Boltzmann Distribution generator for SVG
  const mbCurveData = useMemo(() => {
    const points1: { v: number; p: number }[] = [];
    const points2: { v: number; p: number }[] = [];
    const maxV = Math.max(1600, v_rms * 2.5);
    const steps = 60;

    const computeP = (v: number, T: number, M: number) => {
      const m = M / NA_CONST;
      const factor = 4 * Math.PI * Math.pow(m / (2 * Math.PI * KB_CONST * T), 1.5);
      const exponent = Math.exp((-m * v * v) / (2 * KB_CONST * T));
      return factor * v * v * exponent;
    };

    let peak1 = 0;
    let peak2 = 0;

    for (let i = 0; i <= steps; i++) {
      const v = (i / steps) * maxV;
      const p1 = computeP(v, temperature, currentGas.molarMassKg);
      points1.push({ v, p: p1 });
      if (p1 > peak1) peak1 = p1;

      if (mbCompareMode === 'temp') {
        const p2 = computeP(v, temp2, currentGas.molarMassKg);
        points2.push({ v, p: p2 });
        if (p2 > peak2) peak2 = p2;
      } else {
        const p2 = computeP(v, temperature, currentGas2.molarMassKg);
        points2.push({ v, p: p2 });
        if (p2 > peak2) peak2 = p2;
      }
    }

    const normPeak = Math.max(peak1, peak2, 1e-6);

    return { points1, points2, maxV, normPeak };
  }, [temperature, temp2, currentGas, currentGas2, mbCompareMode, v_rms]);

  return (
    <div className="w-full bg-[#080C1F] border border-amber-500/25 rounded-2xl overflow-hidden shadow-2xl transition-all">
      {/* Header bar */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-[#0C122C] to-[#080C1F] border-b border-amber-500/20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Atom className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                Interactive Laboratory
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Real-Time Physics Engine
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight font-heading">
              Kinetic Theory & Molecular Motion Simulator
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
            title="Reset default parameters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Simulator Mode Selector Pill Bar */}
      <div className="px-3 sm:px-6 py-2.5 bg-[#050814] border-b border-white/5 overflow-x-auto no-scrollbar flex items-center gap-1.5">
        {[
          { id: 'speed_explorer', label: '1. Characteristic Speeds' },
          { id: 'maxwell_boltzmann_dist', label: '2. Maxwell-Boltzmann Dist.' },
          { id: 'mean_free_path_calc', label: '3. Mean Free Path' },
          { id: 'mfp_dependencies', label: '4. MFP Dependencies' },
          { id: 'molecular_pressure', label: '5. Kinetic Pressure' },
          { id: 'equipartition_modes', label: '6. Equipartition of Energy' },
          { id: 'specific_heats_gamma', label: '7. Specific Heats & γ' },
          { id: 'kinetic_energy_temp', label: '8. KE vs Temperature' },
          { id: 'mole_molecule_explorer', label: '9. Mole & Molecule Scales' },
          { id: 'ideal_gas_state', label: '10. State Equation (p-V-T)' },
          { id: 'collision_rate_simulator', label: '11. Collision Dynamics' },
          { id: 'gas_mixture_calculator', label: '12. Gas Mixtures' }
        ].map((mode) => {
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id as KineticSimMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 font-heading select-none ${
                isActive
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* ── MODE 1: CHARACTERISTIC SPEEDS ── */}
        {activeMode === 'speed_explorer' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Controls */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase">
                  <Sliders className="w-4 h-4" />
                  <span>State Controls</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 flex justify-between">
                    <span>Select Gas:</span>
                    <span className="font-mono text-amber-300 font-bold">{currentGas.name} ({currentGas.formula})</span>
                  </label>
                  <select
                    value={selectedGasIndex}
                    onChange={(e) => setSelectedGasIndex(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C122C] border border-white/10 text-xs text-white focus:outline-none focus:border-amber-500 font-sans"
                  >
                    {GAS_CATALOG.map((g, idx) => (
                      <option key={g.name} value={idx}>
                        {g.name} ({g.formula}) — {g.molarMassKg * 1000} g/mol
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Absolute Temperature (T):</span>
                    <span className="font-mono text-amber-300 font-bold">{temperature} K ({(temperature - 273.15).toFixed(1)} °C)</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="1000"
                    step="10"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-white/40">
                    <span>100 K</span>
                    <span>300 K (Room)</span>
                    <span>1000 K</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans">
                  <strong>Master Speed Ratio:</strong>
                  <div className="mt-1 font-mono text-[11px] text-amber-300">
                    <InlineMath math="v_{\text{mp}} : v_{\text{avg}} : v_{\text{rms}} = \sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3} \approx 1 : 1.128 : 1.225" />
                  </div>
                  <p className="mt-1 text-[11px] text-white/60">
                    Notice that RMS speed is ALWAYS the largest, while most probable speed is the smallest.
                  </p>
                </div>
              </div>

              {/* Visual Display */}
              <div className="lg:col-span-2 p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-white/60 uppercase font-bold tracking-wider">
                    Comparative Speed Gauges ({currentGas.formula} at {temperature} K)
                  </span>
                  <span className="text-[11px] font-mono text-amber-400">
                    M_mol = {currentGas.molarMassKg} kg/mol
                  </span>
                </div>

                {/* Speed bars */}
                <div className="space-y-4">
                  {/* v_mp */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                        Most Probable Speed (<InlineMath math="v_{\text{mp}} = \sqrt{2RT/M}" />)
                      </span>
                      <span className="font-mono text-cyan-300 font-bold text-sm">
                        {v_mp.toFixed(2)} m/s
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (v_mp / 2000) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* v_avg */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                        Mean (Average) Speed (<InlineMath math="v_{\text{avg}} = \sqrt{8RT/\pi M}" />)
                      </span>
                      <span className="font-mono text-emerald-300 font-bold text-sm">
                        {v_avg.toFixed(2)} m/s
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (v_avg / 2000) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* v_rms */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-amber-300 font-bold flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                        Root-Mean-Square Speed (<InlineMath math="v_{\text{rms}} = \sqrt{3RT/M}" />)
                      </span>
                      <span className="font-mono text-amber-300 font-bold text-sm">
                        {v_rms.toFixed(2)} m/s
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (v_rms / 2000) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Quantitative Check Matrix */}
                <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/5 text-center">
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <span className="text-[10px] font-mono text-white/50 block">v_avg / v_mp</span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-white">
                      {(v_avg / v_mp).toFixed(4)}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 block">≈ √(4/π) = 1.1284</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <span className="text-[10px] font-mono text-white/50 block">v_rms / v_mp</span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-white">
                      {(v_rms / v_mp).toFixed(4)}
                    </span>
                    <span className="text-[9px] font-mono text-amber-400 block">≈ √(3/2) = 1.2247</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <span className="text-[10px] font-mono text-white/50 block">v_rms / v_avg</span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-white">
                      {(v_rms / v_avg).toFixed(4)}
                    </span>
                    <span className="text-[9px] font-mono text-cyan-400 block">≈ √(3π/8) = 1.0854</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 2: MAXWELL-BOLTZMANN DISTRIBUTION ── */}
        {activeMode === 'maxwell_boltzmann_dist' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Controls */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase">
                  <Sliders className="w-4 h-4" />
                  <span>Distribution Parameters</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-white/70">Comparison Mode:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setMbCompareMode('temp')}
                      className={`p-2 rounded-lg text-xs font-semibold transition-all ${
                        mbCompareMode === 'temp'
                          ? 'bg-amber-500 text-black font-bold'
                          : 'bg-white/5 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      Compare 2 Temperatures
                    </button>
                    <button
                      onClick={() => setMbCompareMode('gas')}
                      className={`p-2 rounded-lg text-xs font-semibold transition-all ${
                        mbCompareMode === 'gas'
                          ? 'bg-amber-500 text-black font-bold'
                          : 'bg-white/5 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      Compare 2 Gases
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-cyan-300 font-semibold">Curve 1 Temp (T₁):</span>
                    <span className="font-mono text-cyan-300 font-bold">{temperature} K</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="900"
                    step="20"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                {mbCompareMode === 'temp' ? (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-amber-400 font-semibold">Curve 2 Temp (T₂):</span>
                      <span className="font-mono text-amber-400 font-bold">{temp2} K</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="1200"
                      step="20"
                      value={temp2}
                      onChange={(e) => setTemp2(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs text-amber-400 font-semibold">Curve 2 Gas Species:</label>
                    <select
                      value={gas2Index}
                      onChange={(e) => setGas2Index(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg bg-[#0C122C] border border-white/10 text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      {GAS_CATALOG.map((g, idx) => (
                        <option key={g.name} value={idx}>
                          {g.name} ({g.formula}) — {g.molarMassKg * 1000} g/mol
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-white/70 space-y-1 font-sans">
                  <span className="text-amber-400 font-bold block">Scientific Graph Rules:</span>
                  <p>1. As temperature increases, the peak shifts to the right (higher speed).</p>
                  <p>2. The peak height decreases to conserve total probability area = 1.</p>
                  <p>3. The curve broadens, showing a wider spread of molecular velocities.</p>
                </div>
              </div>

              {/* Curve Canvas */}
              <div className="lg:col-span-2 p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono text-white/60 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5 text-cyan-300 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                      Curve 1: {currentGas.formula} ({temperature} K)
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                      Curve 2: {mbCompareMode === 'temp' ? `${currentGas.formula} (${temp2} K)` : `${currentGas2.formula} (${temperature} K)`}
                    </span>
                  </div>
                  <span className="text-[10px] text-white/40">Probability f(v) vs Speed v</span>
                </div>

                {/* SVG Curve Canvas */}
                <div className="w-full h-64 sm:h-72 bg-[#060916] rounded-xl border border-white/5 relative p-2 flex items-center justify-center">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 240">
                    {/* Grid lines */}
                    <line x1="40" y1="20" x2="40" y2="210" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1.5" />
                    <line x1="40" y1="210" x2="480" y2="210" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1.5" />

                    {/* Y Axis ticks & label */}
                    <text x="15" y="30" fill="#ffffff" fillOpacity="0.5" fontSize="10" fontFamily="monospace">f(v)</text>
                    <text x="450" y="225" fill="#ffffff" fillOpacity="0.5" fontSize="10" fontFamily="monospace">Speed (m/s)</text>

                    {/* Curve 1 Path */}
                    <path
                      d={mbCurveData.points1.reduce((acc, pt, i) => {
                        const x = 40 + (pt.v / mbCurveData.maxV) * 430;
                        const y = 210 - (pt.p / mbCurveData.normPeak) * 180;
                        return i === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
                      }, '')}
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="2.5"
                    />

                    {/* Curve 2 Path */}
                    <path
                      d={mbCurveData.points2.reduce((acc, pt, i) => {
                        const x = 40 + (pt.v / mbCurveData.maxV) * 430;
                        const y = 210 - (pt.p / mbCurveData.normPeak) * 180;
                        return i === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
                      }, '')}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                    />

                    {/* Curve 1 Markers (v_mp, v_avg, v_rms) */}
                    {v_mp <= mbCurveData.maxV && (
                      <g>
                        <line
                          x1={40 + (v_mp / mbCurveData.maxV) * 430}
                          y1="30"
                          x2={40 + (v_mp / mbCurveData.maxV) * 430}
                          y2="210"
                          stroke="#06b6d4"
                          strokeDasharray="2 2"
                          strokeWidth="1"
                        />
                        <circle cx={40 + (v_mp / mbCurveData.maxV) * 430} cy="35" r="3" fill="#06b6d4" />
                        <text x={40 + (v_mp / mbCurveData.maxV) * 430} y="25" fill="#06b6d4" fontSize="9" textAnchor="middle" fontFamily="monospace">v_mp</text>
                      </g>
                    )}

                    {v_rms <= mbCurveData.maxV && (
                      <g>
                        <line
                          x1={40 + (v_rms / mbCurveData.maxV) * 430}
                          y1="60"
                          x2={40 + (v_rms / mbCurveData.maxV) * 430}
                          y2="210"
                          stroke="#38bdf8"
                          strokeDasharray="2 2"
                          strokeWidth="1"
                        />
                        <circle cx={40 + (v_rms / mbCurveData.maxV) * 430} cy="65" r="3" fill="#38bdf8" />
                        <text x={40 + (v_rms / mbCurveData.maxV) * 430} y="55" fill="#38bdf8" fontSize="9" textAnchor="middle" fontFamily="monospace">v_rms</text>
                      </g>
                    )}
                  </svg>
                </div>

                <div className="pt-3 text-[11px] font-mono text-white/50 flex flex-wrap justify-between items-center">
                  <span>Curve 1 Peak (v_mp): {v_mp.toFixed(1)} m/s</span>
                  <span>Curve 1 RMS: {v_rms.toFixed(1)} m/s</span>
                  <span className="text-amber-400">Total Probability Area ≡ 1.0</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 3: MEAN FREE PATH CALCULATOR ── */}
        {activeMode === 'mean_free_path_calc' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Controls */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase">
                  <Sliders className="w-4 h-4" />
                  <span>State Parameters</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Pressure (p):</span>
                    <span className="font-mono text-amber-300 font-bold">{pressureAtm.toFixed(2)} atm ({(pressurePa / 1000).toFixed(1)} kPa)</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="5.0"
                    step="0.05"
                    value={pressureAtm}
                    onChange={(e) => setPressureAtm(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-white/40">
                    <span>0.05 atm</span>
                    <span>1.0 atm (STP)</span>
                    <span>5.0 atm</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Temperature (T):</span>
                    <span className="font-mono text-amber-300 font-bold">{temperature} K</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="800"
                    step="10"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Collision Diameter (d):</span>
                    <span className="font-mono text-amber-300 font-bold">{collisionDiamNm.toFixed(2)} nm</span>
                  </div>
                  <input
                    type="range"
                    min="0.15"
                    max="0.55"
                    step="0.01"
                    value={collisionDiamNm}
                    onChange={(e) => setCollisionDiamNm(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200/90 font-sans">
                  <strong>Master Formula:</strong>
                  <div className="mt-1 font-mono text-[11px] text-emerald-300">
                    <InlineMath math="\lambda = \frac{k_B T}{\sqrt{2}\pi d^2 p} = \frac{1}{\sqrt{2} \pi d^2 n_N}" />
                  </div>
                </div>
              </div>

              {/* Output Cards */}
              <div className="lg:col-span-2 space-y-4">
                <div className="p-5 rounded-xl bg-[#040611] border border-amber-500/30 flex flex-col justify-between space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider block">
                        Mean Free Path (λ)
                      </span>
                      <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                        {(meanFreePathMeters * 1e9).toFixed(2)} nm
                      </span>
                      <span className="text-xs text-white/50 block font-mono">
                        = {(meanFreePathMeters * 1e6).toFixed(4)} μm = {meanFreePathMeters.toExponential(4)} m
                      </span>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono text-right">
                      <span>Dilute Gas Ratio</span>
                      <div className="font-bold text-white">λ / d ≈ {Math.round(meanFreePathMeters / diamMeters)}×</div>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-cyan-500 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(5, (meanFreePathMeters / 1e-6) * 100))}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono text-white/50 uppercase block">Number Density (n_N)</span>
                    <span className="text-base font-mono font-bold text-white block">
                      {numberDensity.toExponential(3)} m⁻³
                    </span>
                    <span className="text-[10px] text-white/40 block">n_N = p / (k_B T)</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono text-white/50 uppercase block">Collision Cross-Section</span>
                    <span className="text-base font-mono font-bold text-white block">
                      {(Math.PI * Math.pow(diamMeters, 2)).toExponential(3)} m²
                    </span>
                    <span className="text-[10px] text-white/40 block">σ = π d² = 4π r²</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 space-y-1">
                    <span className="text-[10px] font-mono text-white/50 uppercase block">Intermolecular Spacing</span>
                    <span className="text-base font-mono font-bold text-white block">
                      {molecularSpacingNm.toFixed(2)} nm
                    </span>
                    <span className="text-[10px] text-white/40 block">a ~ n_N^(-1/3)</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#040611] border border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-white block">Physical Scales Comparison at Current State:</span>
                    <span className="text-[11px] text-white/60 font-mono">
                      Molecular Diameter: <strong>{collisionDiamNm.toFixed(2)} nm</strong> &lt; Average Spacing: <strong>{molecularSpacingNm.toFixed(2)} nm</strong> &lt; Mean Free Path: <strong>{(meanFreePathMeters * 1e9).toFixed(1)} nm</strong>
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 shrink-0">
                    λ &gt;&gt; a &gt;&gt; d (Verified)
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 4: MFP DEPENDENCIES (CRITICAL EXAM TRAP RESOLVER) ── */}
        {activeMode === 'mfp_dependencies' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="p-4 sm:p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-amber-300 font-heading">
                  High-Yield IISER Exam Trap: Constant Volume vs Constant Pressure
                </h4>
                <p className="text-xs text-white/80 leading-relaxed font-sans">
                  Students frequently confuse how mean free path behaves when temperature changes. The behavior depends completely on whether the gas is held at constant pressure (open container / movable piston) or constant volume (sealed rigid canister)!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#040611] border border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/20">
                    Constraint 1
                  </span>
                  <span className="text-xs font-bold text-white">At Constant Temperature</span>
                </div>
                <div className="font-mono text-cyan-300 font-bold text-sm">
                  <InlineMath math="\lambda \propto \frac{1}{p}" />
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Halving pressure doubles the mean free path. In vacuum systems, reducing pressure by 10⁶ increases λ from nanometers to meters!
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#040611] border border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-300 font-bold border border-amber-500/20">
                    Constraint 2
                  </span>
                  <span className="text-xs font-bold text-white">At Constant Pressure (Isobaric)</span>
                </div>
                <div className="font-mono text-amber-300 font-bold text-sm">
                  <InlineMath math="\lambda \propto T" />
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Heating an open vessel expands the gas, reducing number density n_N. Hence mean free path grows linearly with absolute temperature.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#040611] border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 font-bold border border-emerald-500/20">
                    Constraint 3
                  </span>
                  <span className="text-xs font-bold text-emerald-300">At Constant Volume (Rigid Can)</span>
                </div>
                <div className="font-mono text-emerald-400 font-bold text-sm">
                  <InlineMath math="\lambda = \text{constant}" />
                </div>
                <p className="text-xs text-white/70 leading-relaxed">
                  Since n_N = N/V is fixed in a rigid container, λ NEVER changes with temperature! Pressure increases proportionally to T, exactly cancelling the temperature factor.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 5: KINETIC PRESSURE DERIVATION ── */}
        {activeMode === 'molecular_pressure' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase">
                  <Sliders className="w-4 h-4" />
                  <span>Fluid Parameters</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Gas Density (ρ):</span>
                    <span className="font-mono text-amber-300 font-bold">{gasDensity.toFixed(2)} kg/m³</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.05"
                    value={gasDensity}
                    onChange={(e) => setGasDensity(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">RMS Speed (v_rms):</span>
                    <span className="font-mono text-amber-300 font-bold">{customVrms} m/s</span>
                  </div>
                  <input
                    type="range"
                    min="200"
                    max="1000"
                    step="25"
                    value={customVrms}
                    onChange={(e) => setCustomVrms(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 font-sans">
                  <strong>Master Kinetic Equation:</strong>
                  <div className="mt-1 font-mono text-[11px] text-amber-300">
                    <InlineMath math="p = \frac{1}{3}\rho v_{\text{rms}}^2" />
                  </div>
                  <p className="mt-1 text-[11px] text-white/60">
                    The factor 1/3 originates directly from 3D spatial isotropy (<InlineMath math="\overline{v_x^2} = \frac{1}{3}\overline{v^2}" />).
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 p-5 rounded-xl bg-[#040611] border border-white/10 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-white/50 uppercase font-bold block">
                    Calculated Fluid Pressure & Energy Density
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                      {((1 / 3) * gasDensity * Math.pow(customVrms, 2)).toLocaleString('en-US', { maximumFractionDigits: 1 })} Pa
                    </span>
                    <span className="text-sm font-mono text-amber-400">
                      ({(((1 / 3) * gasDensity * Math.pow(customVrms, 2)) / 1000).toFixed(2)} kPa)
                    </span>
                  </div>
                  <span className="text-xs font-mono text-white/60 block">
                    Equivalent Atmospheric Fraction: {(((1 / 3) * gasDensity * Math.pow(customVrms, 2)) / 101325).toFixed(3)} atm
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <span className="text-[10px] font-mono text-white/50 uppercase block">Translational Energy Density</span>
                    <span className="text-base font-mono font-bold text-cyan-300">
                      {((0.5) * gasDensity * Math.pow(customVrms, 2)).toLocaleString('en-US', { maximumFractionDigits: 1 })} J/m³
                    </span>
                    <span className="text-[9px] text-white/40 block">E_V = (1/2) ρ v_rms²</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-white/50 uppercase block">Pressure Identity</span>
                    <span className="text-base font-mono font-bold text-amber-400">
                      p = (2/3) E_V
                    </span>
                    <span className="text-[9px] text-white/40 block">Exact 3D Thermodynamic Match</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 6: EQUIPARTITION OF ENERGY & DEGREES OF FREEDOM ── */}
        {activeMode === 'equipartition_modes' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase">
                  <Atom className="w-4 h-4" />
                  <span>Molecular Model</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-white/70">Select Molecular Geometry:</label>
                  <select
                    value={eqMoleculeType}
                    onChange={(e) => setEqMoleculeType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C122C] border border-white/10 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="monatomic">Monatomic Gas (He, Ar, Ne) — f = 3</option>
                    <option value="diatomic_rigid">Diatomic Rigid (N2, O2, 300K) — f = 5</option>
                    <option value="diatomic_vib">Diatomic + Vibration (High Temp) — f = 7</option>
                    <option value="poly_linear">Linear Polyatomic (CO2, 300K) — f = 5</option>
                    <option value="poly_bent">Non-Linear Polyatomic (H2O, CH4) — f = 6</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Temperature (T):</span>
                    <span className="font-mono text-amber-300 font-bold">{temperature} K</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="1000"
                    step="20"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Equipartition Allocation View */}
              <div className="lg:col-span-2 p-5 rounded-xl bg-[#040611] border border-white/10 space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-white/60 uppercase font-bold">
                    Active Energy Terms Partition ({eqMoleculeType})
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    f = {eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'diatomic_rigid' || eqMoleculeType === 'poly_linear' ? 5 : eqMoleculeType === 'poly_bent' ? 6 : 7} Quadratic Terms
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-1">
                    <span className="text-[10px] font-mono text-cyan-300 uppercase font-bold block">Translational Modes</span>
                    <span className="text-lg font-mono font-bold text-white">f_trans = 3</span>
                    <span className="text-xs font-mono text-cyan-200 block">
                      E = (3/2) k_B T
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
                    <span className="text-[10px] font-mono text-amber-300 uppercase font-bold block">Rotational Modes</span>
                    <span className="text-lg font-mono font-bold text-white">
                      f_rot = {eqMoleculeType === 'monatomic' ? 0 : eqMoleculeType === 'poly_bent' ? 3 : 2}
                    </span>
                    <span className="text-xs font-mono text-amber-200 block">
                      E = {eqMoleculeType === 'monatomic' ? '0' : eqMoleculeType === 'poly_bent' ? '(3/2) k_B T' : '1.0 k_B T'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                    <span className="text-[10px] font-mono text-emerald-300 uppercase font-bold block">Vibrational Modes</span>
                    <span className="text-lg font-mono font-bold text-white">
                      f_vib = {eqMoleculeType === 'diatomic_vib' ? 2 : 0}
                    </span>
                    <span className="text-xs font-mono text-emerald-200 block">
                      E = {eqMoleculeType === 'diatomic_vib' ? '1.0 k_B T' : '0 (Frozen)'}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <span className="text-xs text-white/60 block">Average Energy per Molecule:</span>
                    <span className="text-base font-mono font-bold text-amber-300">
                      <InlineMath math={`\\overline{E} = \\frac{${eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'poly_bent' ? 6 : eqMoleculeType === 'diatomic_vib' ? 7 : 5}}{2} k_B T`} />
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-white/60 block">Molar Internal Energy (U_molar):</span>
                    <span className="text-base font-mono font-bold text-emerald-300">
                      {(((eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'poly_bent' ? 6 : eqMoleculeType === 'diatomic_vib' ? 7 : 5) / 2) * R_CONST * temperature).toFixed(1)} J/mol
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 7: SPECIFIC HEATS & MAYER'S RELATION ── */}
        {activeMode === 'specific_heats_gamma' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase">
                  <Scale className="w-4 h-4" />
                  <span>Gas Configuration</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-white/70">Select Gas Model:</label>
                  <select
                    value={eqMoleculeType}
                    onChange={(e) => setEqMoleculeType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C122C] border border-white/10 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="monatomic">Monatomic (f = 3) — γ = 5/3 (1.67)</option>
                    <option value="diatomic_rigid">Diatomic Rigid (f = 5) — γ = 7/5 (1.40)</option>
                    <option value="diatomic_vib">Diatomic + Vibration (f = 7) — γ = 9/7 (1.29)</option>
                    <option value="poly_bent">Non-Linear Polyatomic (f = 6) — γ = 4/3 (1.33)</option>
                  </select>
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 space-y-1 font-sans">
                  <strong>Mayer\'s Universal Check:</strong>
                  <div className="font-mono text-emerald-300">
                    <InlineMath math="C_{P,m} - C_{V,m} = R \equiv 8.314 \text{ J/(mol K)}" />
                  </div>
                  <p className="text-[11px] text-white/60">
                    Holds strictly for all ideal gases regardless of atomicity!
                  </p>
                </div>
              </div>

              {/* Specific Heats Cards */}
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#040611] border border-white/10 space-y-1">
                    <span className="text-xs font-mono text-white/50 uppercase block">C_V,m (Constant Volume)</span>
                    <span className="text-xl font-mono font-bold text-cyan-300 block">
                      {(((eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'poly_bent' ? 6 : eqMoleculeType === 'diatomic_vib' ? 7 : 5) / 2) * R_CONST).toFixed(2)} J/(mol K)
                    </span>
                    <span className="text-[10px] font-mono text-white/40 block">
                      {eqMoleculeType === 'monatomic' ? '1.5 R' : eqMoleculeType === 'poly_bent' ? '3.0 R' : eqMoleculeType === 'diatomic_vib' ? '3.5 R' : '2.5 R'}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#040611] border border-white/10 space-y-1">
                    <span className="text-xs font-mono text-white/50 uppercase block">C_P,m (Constant Pressure)</span>
                    <span className="text-xl font-mono font-bold text-emerald-300 block">
                      {((((eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'poly_bent' ? 6 : eqMoleculeType === 'diatomic_vib' ? 7 : 5) / 2) + 1) * R_CONST).toFixed(2)} J/(mol K)
                    </span>
                    <span className="text-[10px] font-mono text-white/40 block">
                      {eqMoleculeType === 'monatomic' ? '2.5 R' : eqMoleculeType === 'poly_bent' ? '4.0 R' : eqMoleculeType === 'diatomic_vib' ? '4.5 R' : '3.5 R'}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#040611] border border-amber-500/30 space-y-1">
                    <span className="text-xs font-mono text-amber-400 uppercase font-bold block">Adiabatic Index (γ)</span>
                    <span className="text-2xl font-mono font-extrabold text-white block">
                      {(((eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'poly_bent' ? 6 : eqMoleculeType === 'diatomic_vib' ? 7 : 5) + 2) / (eqMoleculeType === 'monatomic' ? 3 : eqMoleculeType === 'poly_bent' ? 6 : eqMoleculeType === 'diatomic_vib' ? 7 : 5)).toFixed(3)}
                    </span>
                    <span className="text-[10px] font-mono text-white/40 block">
                      γ = 1 + 2/f
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Speed of Sound in Ideal Gas vs RMS Speed:</span>
                    <span className="text-xs font-mono text-white/60">
                      v_sound = √(γRT/M) &lt; v_rms = √(3RT/M) since γ &lt; 3.
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-300 font-mono text-xs font-bold border border-amber-500/20">
                    v_sound ≈ 0.68 to 0.75 v_rms
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 12: GAS MIXTURES ── */}
        {activeMode === 'gas_mixture_calculator' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Component 1 */}
              <div className="p-4 rounded-xl bg-[#040611] border border-cyan-500/20 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-cyan-300 font-mono uppercase">Component Gas 1</span>
                  <span className="text-xs font-mono text-white/50">{GAS_CATALOG[mixGas1Index].name}</span>
                </div>
                <div className="space-y-2">
                  <select
                    value={mixGas1Index}
                    onChange={(e) => setMixGas1Index(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C122C] border border-white/10 text-xs text-white"
                  >
                    {GAS_CATALOG.map((g, idx) => (
                      <option key={g.name} value={idx}>{g.name} ({g.formula}) — f={g.degrees}</option>
                    ))}
                  </select>
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Moles (n₁):</span>
                    <span className="font-mono text-cyan-300 font-bold">{mixMoles1.toFixed(1)} mol</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.5"
                    value={mixMoles1}
                    onChange={(e) => setMixMoles1(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Component 2 */}
              <div className="p-4 rounded-xl bg-[#040611] border border-amber-500/20 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-amber-300 font-mono uppercase">Component Gas 2</span>
                  <span className="text-xs font-mono text-white/50">{GAS_CATALOG[mixGas2Index].name}</span>
                </div>
                <div className="space-y-2">
                  <select
                    value={mixGas2Index}
                    onChange={(e) => setMixGas2Index(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-[#0C122C] border border-white/10 text-xs text-white"
                  >
                    {GAS_CATALOG.map((g, idx) => (
                      <option key={g.name} value={idx}>{g.name} ({g.formula}) — f={g.degrees}</option>
                    ))}
                  </select>
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Moles (n₂):</span>
                    <span className="font-mono text-amber-300 font-bold">{mixMoles2.toFixed(1)} mol</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.5"
                    value={mixMoles2}
                    onChange={(e) => setMixMoles2(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Mixture Result Box */}
            {(() => {
              const g1 = GAS_CATALOG[mixGas1Index];
              const g2 = GAS_CATALOG[mixGas2Index];
              const nTot = mixMoles1 + mixMoles2;
              const cv1 = (g1.degrees / 2) * R_CONST;
              const cv2 = (g2.degrees / 2) * R_CONST;
              const cp1 = cv1 + R_CONST;
              const cp2 = cv2 + R_CONST;

              const cvMix = (mixMoles1 * cv1 + mixMoles2 * cv2) / nTot;
              const cpMix = (mixMoles1 * cp1 + mixMoles2 * cp2) / nTot;
              const gammaMix = cpMix / cvMix;
              const mMix = (mixMoles1 * g1.molarMassKg + mixMoles2 * g2.molarMassKg) / nTot;

              return (
                <div className="p-5 rounded-xl bg-[#040611] border border-amber-500/30 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
                      Combined Mixture Properties ({nTot.toFixed(1)} Total Moles)
                    </span>
                    <span className="text-xs font-mono text-white/50">
                      Mean Molar Mass: {(mMix * 1000).toFixed(2)} g/mol
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <span className="text-[10px] font-mono text-white/50 uppercase block">C_V,mix</span>
                      <span className="text-lg font-mono font-bold text-white block">
                        {cvMix.toFixed(2)} J/(mol K)
                      </span>
                      <span className="text-[10px] text-white/40 block">Weighted Volumetric Average</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <span className="text-[10px] font-mono text-white/50 uppercase block">C_P,mix</span>
                      <span className="text-lg font-mono font-bold text-white block">
                        {cpMix.toFixed(2)} J/(mol K)
                      </span>
                      <span className="text-[10px] text-white/40 block">Cp,mix - Cv,mix = R ({ (cpMix - cvMix).toFixed(3) })</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 space-y-1">
                      <span className="text-[10px] font-mono text-amber-300 uppercase font-bold block">Effective γ_mix</span>
                      <span className="text-2xl font-mono font-extrabold text-white block">
                        {gammaMix.toFixed(3)}
                      </span>
                      <span className="text-[10px] text-amber-400 block">Cp,mix / Cv,mix</span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ── MODES 8, 9, 10, 11 (Remaining Modes) ── */}
        {(activeMode === 'kinetic_energy_temp' ||
          activeMode === 'mole_molecule_explorer' ||
          activeMode === 'ideal_gas_state' ||
          activeMode === 'collision_rate_simulator') && (
          <div className="p-6 rounded-xl bg-[#040611] border border-white/10 space-y-4 text-center">
            <div className="inline-block p-3 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-2">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <h4 className="text-base font-bold text-white">
              {activeMode === 'kinetic_energy_temp' && 'Translational Kinetic Energy vs Temperature'}
              {activeMode === 'mole_molecule_explorer' && 'Mole & Molecule Scales Explorer'}
              {activeMode === 'ideal_gas_state' && 'Ideal Gas State Surface (p-V-T)'}
              {activeMode === 'collision_rate_simulator' && 'Molecular Collision Frequency & Mean Collision Time'}
            </h4>

            {activeMode === 'kinetic_energy_temp' && (
              <div className="max-w-xl mx-auto space-y-4 text-left">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Temperature:</span>
                    <span className="font-mono text-amber-300 font-bold">{temperature} K</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="10"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="pt-2 border-t border-white/5">
                    <span className="text-xs text-white/50 block">Average Kinetic Energy per Molecule (Universal):</span>
                    <span className="text-xl font-mono font-bold text-amber-300">
                      {(1.5 * KB_CONST * temperature).toExponential(5)} J
                    </span>
                    <span className="text-[11px] text-white/40 block mt-1">
                      Identical for Helium, Nitrogen, and Uranium Hexafluoride at {temperature} K!
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeMode === 'mole_molecule_explorer' && (
              <div className="max-w-xl mx-auto space-y-4 text-left">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Moles (n):</span>
                    <span className="font-mono text-amber-300 font-bold">{moles.toFixed(2)} mol</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="5.0"
                    step="0.1"
                    value={moles}
                    onChange={(e) => setMoles(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                    <div>
                      <span className="text-[10px] font-mono text-white/50 block">Molecules (N = n N_A)</span>
                      <span className="text-sm font-mono font-bold text-cyan-300">
                        {(moles * NA_CONST).toExponential(4)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-white/50 block">Sample Mass ({currentGas.formula})</span>
                      <span className="text-sm font-mono font-bold text-emerald-300">
                        {(moles * currentGas.molarMassKg * 1000).toFixed(2)} g
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeMode === 'ideal_gas_state' && (
              <div className="max-w-xl mx-auto space-y-4 text-left">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Volume:</span>
                    <span className="font-mono text-amber-300 font-bold">{volumeLiters.toFixed(1)} L ({(volumeLiters / 1000).toFixed(4)} m³)</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    step="1"
                    value={volumeLiters}
                    onChange={(e) => setVolumeLiters(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="pt-2 border-t border-white/5 flex justify-between items-center">
                    <span className="text-xs text-white/60">Equilibrium Pressure (pV = nRT):</span>
                    <span className="text-base font-mono font-bold text-amber-400">
                      {(((moles * R_CONST * temperature) / (volumeLiters / 1000)) / 1000).toFixed(1)} kPa
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeMode === 'collision_rate_simulator' && (
              <div className="max-w-xl mx-auto space-y-4 text-left">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 rounded-lg bg-white/5">
                      <span className="text-[10px] font-mono text-white/50 uppercase block">Collision Rate (z_coll)</span>
                      <span className="text-base sm:text-lg font-mono font-bold text-amber-400">
                        {(collisionFrequency / 1e9).toFixed(2)} GHz
                      </span>
                      <span className="text-[9px] text-white/40 block">~10⁹ collisions / sec</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                      <span className="text-[10px] font-mono text-white/50 uppercase block">Mean Collision Time (τ)</span>
                      <span className="text-base sm:text-lg font-mono font-bold text-cyan-300">
                        {(meanCollisionTime * 1e10).toFixed(2)} × 10⁻¹⁰ s
                      </span>
                      <span className="text-[9px] text-white/40 block">Free flight interval</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
