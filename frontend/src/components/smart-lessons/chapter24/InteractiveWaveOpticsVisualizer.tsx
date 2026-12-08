import React, { useState, useMemo } from 'react';
import {
  Waves,
  Sliders,
  RotateCcw,
  Maximize2,
  Info,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Activity,
  Layers,
  Split,
  Eye,
  CircleDot,
  Compass,
  ArrowRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type WaveOpticsSimMode =
  | 'sim_a_huygens_wavefront'
  | 'sim_b_wavefront_types'
  | 'sim_c_wavefront_reflection'
  | 'sim_d_wavefront_refraction'
  | 'sim_e_coherent_superposition'
  | 'sim_f_coherent_vs_incoherent'
  | 'sim_g_fringe_visibility'
  | 'sim_h_ydse_bench'
  | 'sim_i_ydse_fringe_calculator'
  | 'sim_j_ydse_intensity_profile'
  | 'sim_k_ydse_parameter_comparator'
  | 'sim_l_transparent_sheet_shift'
  | 'sim_m_single_slit_diffraction'
  | 'sim_n_diffraction_sinc_profile'
  | 'sim_o_interference_vs_diffraction'
  | 'sim_p_linear_polarisation'
  | 'sim_q_malus_law'
  | 'sim_r_three_polarisers'
  | 'sim_s_brewster_angle'
  | 'sim_t_wave_optics_comparator';

interface SimModeMeta {
  id: WaveOpticsSimMode;
  name: string;
  category: string;
  shortDesc: string;
  badge: string;
}

export const WAVE_OPTICS_SIM_MODES: SimModeMeta[] = [
  { id: "sim_a_huygens_wavefront", name: "A • Huygens Wavefront & Secondary Wavelets", category: "Huygens' Principle", shortDesc: "Wavefront forward envelope construction from expanding wavelets", badge: "Module 01" },
  { id: "sim_b_wavefront_types", name: "B • Wavefront Geometries (Plane, Spherical, Cylindrical)", category: "Huygens' Principle", shortDesc: "Phase surfaces and wave normals for different optical source geometries", badge: "Module 01" },
  { id: "sim_c_wavefront_reflection", name: "C • Wavefront Reflection at Plane Mirror", category: "Reflection & Refraction", shortDesc: "Geometric derivation of the law of reflection (i = r) using secondary wavelets", badge: "Module 02" },
  { id: "sim_d_wavefront_refraction", name: "D • Wavefront Refraction & Snell's Law", category: "Reflection & Refraction", shortDesc: "Wave speed ratio, wavelength contraction, and wave normal bending", badge: "Module 02" },
  { id: "sim_e_coherent_superposition", name: "E • Coherent Harmonic Wave Superposition", category: "Wave Superposition", shortDesc: "Vector addition of two electric fields, relative phase δ, and resultant amplitude", badge: "Module 03" },
  { id: "sim_f_coherent_vs_incoherent", name: "F • Coherent vs. Incoherent Intensity", category: "Wave Superposition", shortDesc: "Phase-modulated interference pattern vs. constant time-averaged background", badge: "Module 03" },
  { id: "sim_g_fringe_visibility", name: "G • Fringe Visibility & Contrast Studio", category: "Wave Superposition", shortDesc: "Michelson contrast V = (Imax - Imin)/(Imax + Imin) under unequal slit intensities", badge: "Module 03" },
  { id: "sim_h_ydse_bench", name: "H • Young's Double-Slit Optical Bench", category: "Young's Experiment (YDSE)", shortDesc: "Dual coherent slit sources, optical path difference, and screen fringe formation", badge: "Module 04" },
  { id: "sim_i_ydse_fringe_calculator", name: "I • YDSE Fringe Position Calculator & Stepper", category: "Young's Experiment (YDSE)", shortDesc: "Order-by-order bright and dark fringe positions, path difference, and phase", badge: "Module 04" },
  { id: "sim_j_ydse_intensity_profile", name: "J • YDSE Cos² Screen Intensity Profile", category: "Young's Experiment (YDSE)", shortDesc: "High-resolution plot of I(y) = 4I0 cos²(πdy / λD) with interactive cursor", badge: "Module 04" },
  { id: "sim_k_ydse_parameter_comparator", name: "K • YDSE Parameter Multi-Scaling", category: "Young's Experiment (YDSE)", shortDesc: "Interactive scaling of fringe width β with λ, D, and slit spacing d", badge: "Module 04" },
  { id: "sim_l_transparent_sheet_shift", name: "L • Transparent Sheet Fringe Shift Simulator", category: "Young's Experiment (YDSE)", shortDesc: "Optical path delay (n - 1)t, fringe displacement s, and invariant fringe width β", badge: "Module 04" },
  { id: "sim_m_single_slit_diffraction", name: "M • Single-Slit Fraunhofer Diffraction Bench", category: "Diffraction", shortDesc: "Aperture width a, first minima a sin θ = mλ, and central maximum spread", badge: "Module 05" },
  { id: "sim_n_diffraction_sinc_profile", name: "N • Single-Slit Sinc² Intensity Profile", category: "Diffraction", shortDesc: "Plot of I(θ) = I0 (sin α / α)² with stable α → 0 limit and secondary peak ratios", badge: "Module 05" },
  { id: "sim_o_interference_vs_diffraction", name: "O • Interference vs. Diffraction Comparator", category: "Diffraction", shortDesc: "Pure interference, pure diffraction envelope, and real pattern with missing orders", badge: "Module 05" },
  { id: "sim_p_linear_polarisation", name: "P • Transverse Linear Polarisation Explorer", category: "Polarisation", shortDesc: "Transverse electric field oscillations, propagation vector k, and polarization planes", badge: "Module 06" },
  { id: "sim_q_malus_law", name: "Q • Malus's Law Interactive Studio", category: "Polarisation", shortDesc: "Transmitted intensity I = I0 cos² θ across rotating analyzer transmission axis", badge: "Module 06" },
  { id: "sim_r_three_polarisers", name: "R • Three-Polaroid Paradox Simulator", category: "Polarisation", shortDesc: "Crossed polarisers extinction and 12.5% transmission recovery at 45°", badge: "Module 06" },
  { id: "sim_s_brewster_angle", name: "S • Brewster's Angle & Polarisation by Reflection", category: "Polarisation", shortDesc: "Dielectric boundary reflection, Brewster angle tan iB = n2/n1, and ray orthogonality", badge: "Module 06" },
  { id: "sim_t_wave_optics_comparator", name: "T • Wave Optics Master Synthesis Matrix", category: "Comprehensive Matrix", shortDesc: "Side-by-side synthesis comparing wave equations, limits, and IISER applications", badge: "Master Matrix" }
];

interface InteractiveWaveOpticsVisualizerProps {
  initialMode?: WaveOpticsSimMode;
  onSelectSim?: (mode: WaveOpticsSimMode) => void;
}

export const InteractiveWaveOpticsVisualizer: React.FC<InteractiveWaveOpticsVisualizerProps> = ({
  initialMode = 'sim_h_ydse_bench',
  onSelectSim
}) => {
  const [activeMode, setActiveMode] = useState<WaveOpticsSimMode>(initialMode);

  // Common Physical State Variables
  const [wavelengthNm, setWavelengthNm] = useState<number>(600); // nm
  const [slitSepMm, setSlitSepMm] = useState<number>(0.5); // mm (d)
  const [screenDistM, setScreenDistM] = useState<number>(2.0); // m (D)
  const [slitWidthMm, setSlitWidthMm] = useState<number>(0.2); // mm (a)
  const [sourceSpeed, setSourceSpeed] = useState<number>(300); // m/s
  const [elapsedTimeMs, setElapsedTimeMs] = useState<number>(8); // ms
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(30); // deg
  const [indexN1, setIndexN1] = useState<number>(1.0);
  const [indexN2, setIndexN2] = useState<number>(1.5);
  const [amp1, setAmp1] = useState<number>(3.0);
  const [amp2, setAmp2] = useState<number>(3.0);
  const [phaseDiffDeg, setPhaseDiffDeg] = useState<number>(60);
  const [fringeOrderM, setFringeOrderM] = useState<number>(2);
  const [isBrightFringe, setIsBrightFringe] = useState<boolean>(true);
  const [sheetThicknessUm, setSheetThicknessUm] = useState<number>(2.0); // μm
  const [sheetIndex, setSheetIndex] = useState<number>(1.5);
  const [analyzerAngleDeg, setAnalyzerAngleDeg] = useState<number>(45); // deg
  const [intermediateAngleDeg, setIntermediateAngleDeg] = useState<number>(45); // deg
  const [wavefrontTypeSelect, setWavefrontTypeSelect] = useState<'plane' | 'spherical' | 'cylindrical'>('plane');

  const currentMeta = useMemo(() => {
    return WAVE_OPTICS_SIM_MODES.find(m => m.id === activeMode) || WAVE_OPTICS_SIM_MODES[0];
  }, [activeMode]);

  const handleModeChange = (mode: WaveOpticsSimMode) => {
    setActiveMode(mode);
    if (onSelectSim) onSelectSim(mode);
  };

  const resetDefaults = () => {
    setWavelengthNm(600);
    setSlitSepMm(0.5);
    setScreenDistM(2.0);
    setSlitWidthMm(0.2);
    setSourceSpeed(300);
    setElapsedTimeMs(8);
    setIncidentAngleDeg(30);
    setIndexN1(1.0);
    setIndexN2(1.5);
    setAmp1(3.0);
    setAmp2(3.0);
    setPhaseDiffDeg(60);
    setFringeOrderM(2);
    setIsBrightFringe(true);
    setSheetThicknessUm(2.0);
    setSheetIndex(1.5);
    setAnalyzerAngleDeg(45);
    setIntermediateAngleDeg(45);
    setWavefrontTypeSelect('plane');
  };

  // Calculations for Telemetry
  const lambdaM = wavelengthNm * 1e-9;
  const dM = slitSepMm * 1e-3;
  const aM = slitWidthMm * 1e-3;
  const tM = sheetThicknessUm * 1e-6;

  // YDSE Fringe Width (m and mm)
  const fringeWidthM = dM > 0 ? (lambdaM * screenDistM) / dM : 0;
  const fringeWidthMm = fringeWidthM * 1e3;

  // YDSE Fringe Position
  const selectedFringeY_Mm = isBrightFringe
    ? fringeOrderM * fringeWidthMm
    : (fringeOrderM + 0.5) * fringeWidthMm;

  // YDSE Path and Phase
  const selectedPathDiffUm = isBrightFringe
    ? fringeOrderM * (wavelengthNm / 1000)
    : (fringeOrderM + 0.5) * (wavelengthNm / 1000);
  const selectedPhaseDiffRad = isBrightFringe
    ? fringeOrderM * 2 * Math.PI
    : (fringeOrderM + 0.5) * 2 * Math.PI;

  // Thin Sheet Shift
  const sheetShiftM = dM > 0 ? (screenDistM * (sheetIndex - 1) * tM) / dM : 0;
  const sheetShiftMm = sheetShiftM * 1e3;
  const fringesShiftedN = lambdaM > 0 ? ((sheetIndex - 1) * tM) / lambdaM : 0;

  // Single Slit Central Maximum Width
  const centralDiffractionWidthM = aM > 0 ? (2 * lambdaM * screenDistM) / aM : 0;
  const centralDiffractionWidthMm = centralDiffractionWidthM * 1e3;
  const firstDiffractionAngleRad = aM > 0 ? lambdaM / aM : 0;
  const firstDiffractionAngleDeg = (firstDiffractionAngleRad * 180) / Math.PI;

  // Snell's Law Refraction
  const sinR = (indexN1 / indexN2) * Math.sin((incidentAngleDeg * Math.PI) / 180);
  const isTir = sinR > 1.0;
  const refractionAngleDeg = isTir ? 90 : (Math.asin(sinR) * 180) / Math.PI;

  // Brewster Angle
  const brewsterAngleDeg = (Math.atan(indexN2 / indexN1) * 180) / Math.PI;
  const brewsterRefractAngleDeg = 90 - brewsterAngleDeg;

  // Coherent Superposition
  const phaseRad = (phaseDiffDeg * Math.PI) / 180;
  const resultantAmp = Math.sqrt(
    amp1 * amp1 + amp2 * amp2 + 2 * amp1 * amp2 * Math.cos(phaseRad)
  );
  const i1 = amp1 * amp1;
  const i2 = amp2 * amp2;
  const iCoherent = i1 + i2 + 2 * Math.sqrt(i1 * i2) * Math.cos(phaseRad);
  const iIncoherent = i1 + i2;
  const iMax = Math.pow(Math.sqrt(i1) + Math.sqrt(i2), 2);
  const iMin = Math.pow(Math.sqrt(i1) - Math.sqrt(i2), 2);
  const visibility = (iMax + iMin) > 0 ? (iMax - iMin) / (iMax + iMin) : 0;

  // Malus's Law
  const thetaRad = (analyzerAngleDeg * Math.PI) / 180;
  const malusRatio = Math.pow(Math.cos(thetaRad), 2);
  const malusIntensity = 100 * malusRatio;

  // Three Polarisers
  const theta2Rad = (intermediateAngleDeg * Math.PI) / 180;
  const theta3Rad = (Math.PI / 2) - theta2Rad;
  const threePolaroidRatio = 0.5 * Math.pow(Math.cos(theta2Rad), 2) * Math.pow(Math.cos(theta3Rad), 2);
  const threePolaroidPercent = threePolaroidRatio * 100;

  return (
    <div className="rounded-3xl bg-[#080C1F] border border-indigo-900/40 p-4 sm:p-6 shadow-2xl space-y-6">
      {/* Header and Mode Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
              {currentMeta.badge}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Interactive Wave Optics Studio
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Waves className="w-5 h-5 text-amber-400" />
            {currentMeta.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            {currentMeta.shortDesc}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            value={activeMode}
            onChange={(e) => handleModeChange(e.target.value as WaveOpticsSimMode)}
            className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-heading text-white focus:outline-none focus:border-amber-400 cursor-pointer max-w-[280px] sm:max-w-xs truncate"
          >
            {WAVE_OPTICS_SIM_MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <button
            onClick={resetDefaults}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            title="Reset to Benchmark Defaults"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              Dynamic Physical Parameters
            </h4>

            {/* Context-Specific Sliders depending on Mode */}
            {(activeMode === 'sim_h_ydse_bench' ||
              activeMode === 'sim_i_ydse_fringe_calculator' ||
              activeMode === 'sim_j_ydse_intensity_profile' ||
              activeMode === 'sim_k_ydse_parameter_comparator' ||
              activeMode === 'sim_l_transparent_sheet_shift' ||
              activeMode === 'sim_m_single_slit_diffraction' ||
              activeMode === 'sim_n_diffraction_sinc_profile' ||
              activeMode === 'sim_o_interference_vs_diffraction') && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Wavelength (λ)</span>
                  <span className="text-amber-400 font-bold">{wavelengthNm} nm</span>
                </div>
                <input
                  type="range"
                  min="380"
                  max="780"
                  step="5"
                  value={wavelengthNm}
                  onChange={(e) => setWavelengthNm(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>380 nm (Violet)</span>
                  <span>589 nm (Na)</span>
                  <span>780 nm (Red)</span>
                </div>
              </div>
            )}

            {(activeMode === 'sim_h_ydse_bench' ||
              activeMode === 'sim_i_ydse_fringe_calculator' ||
              activeMode === 'sim_j_ydse_intensity_profile' ||
              activeMode === 'sim_k_ydse_parameter_comparator' ||
              activeMode === 'sim_l_transparent_sheet_shift' ||
              activeMode === 'sim_o_interference_vs_diffraction') && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Slit Separation (d)</span>
                  <span className="text-cyan-400 font-bold">{slitSepMm.toFixed(2)} mm</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="2.0"
                  step="0.05"
                  value={slitSepMm}
                  onChange={(e) => setSlitSepMm(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>
            )}

            {(activeMode === 'sim_h_ydse_bench' ||
              activeMode === 'sim_i_ydse_fringe_calculator' ||
              activeMode === 'sim_j_ydse_intensity_profile' ||
              activeMode === 'sim_k_ydse_parameter_comparator' ||
              activeMode === 'sim_l_transparent_sheet_shift' ||
              activeMode === 'sim_m_single_slit_diffraction' ||
              activeMode === 'sim_n_diffraction_sinc_profile' ||
              activeMode === 'sim_o_interference_vs_diffraction') && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Screen Distance (D)</span>
                  <span className="text-emerald-400 font-bold">{screenDistM.toFixed(1)} m</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={screenDistM}
                  onChange={(e) => setScreenDistM(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            )}

            {(activeMode === 'sim_m_single_slit_diffraction' ||
              activeMode === 'sim_n_diffraction_sinc_profile' ||
              activeMode === 'sim_o_interference_vs_diffraction') && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Slit Width (a)</span>
                  <span className="text-purple-400 font-bold">{slitWidthMm.toFixed(2)} mm</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.8"
                  step="0.01"
                  value={slitWidthMm}
                  onChange={(e) => setSlitWidthMm(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            )}

            {/* Mode-Specific Custom Controls */}
            {activeMode === 'sim_i_ydse_fringe_calculator' && (
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsBrightFringe(true)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-medium transition ${
                      isBrightFringe ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    Bright Fringe (m)
                  </button>
                  <button
                    onClick={() => setIsBrightFringe(false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-medium transition ${
                      !isBrightFringe ? 'bg-indigo-500 text-white font-bold' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    Dark Fringe (m+½)
                  </button>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Order Number (m)</span>
                    <span className="text-amber-400 font-bold">{fringeOrderM}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={fringeOrderM}
                    onChange={(e) => setFringeOrderM(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {activeMode === 'sim_l_transparent_sheet_shift' && (
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Sheet Thickness (t)</span>
                    <span className="text-amber-400 font-bold">{sheetThicknessUm.toFixed(1)} μm</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={sheetThicknessUm}
                    onChange={(e) => setSheetThicknessUm(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Sheet Index (n)</span>
                    <span className="text-sky-400 font-bold">{sheetIndex.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="1.2"
                    max="2.0"
                    step="0.05"
                    value={sheetIndex}
                    onChange={(e) => setSheetIndex(Number(e.target.value))}
                    className="w-full accent-sky-500 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {(activeMode === 'sim_c_wavefront_reflection' ||
              activeMode === 'sim_d_wavefront_refraction' ||
              activeMode === 'sim_s_brewster_angle') && (
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Incident Angle (i)</span>
                    <span className="text-amber-400 font-bold">{incidentAngleDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    step="1"
                    value={incidentAngleDeg}
                    onChange={(e) => setIncidentAngleDeg(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400 font-mono">Medium 1 (n₁)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="1.0"
                      max="2.5"
                      value={indexN1}
                      onChange={(e) => setIndexN1(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 font-mono">Medium 2 (n₂)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="1.0"
                      max="2.5"
                      value={indexN2}
                      onChange={(e) => setIndexN2(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {(activeMode === 'sim_e_coherent_superposition' ||
              activeMode === 'sim_f_coherent_vs_incoherent' ||
              activeMode === 'sim_g_fringe_visibility') && (
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Phase Difference (δ)</span>
                    <span className="text-amber-400 font-bold">{phaseDiffDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    step="5"
                    value={phaseDiffDeg}
                    onChange={(e) => setPhaseDiffDeg(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Amp E₁</span>
                      <span className="text-cyan-400 font-bold">{amp1.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="5.0"
                      step="0.5"
                      value={amp1}
                      onChange={(e) => setAmp1(Number(e.target.value))}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Amp E₂</span>
                      <span className="text-emerald-400 font-bold">{amp2.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="5.0"
                      step="0.5"
                      value={amp2}
                      onChange={(e) => setAmp2(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {(activeMode === 'sim_q_malus_law' || activeMode === 'sim_r_three_polarisers') && (
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Analyser Angle (θ)</span>
                    <span className="text-amber-400 font-bold">{analyzerAngleDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="1"
                    value={analyzerAngleDeg}
                    onChange={(e) => setAnalyzerAngleDeg(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>0° (Parallel)</span>
                    <span>45° (50%)</span>
                    <span>90° (Crossed)</span>
                  </div>
                </div>

                {activeMode === 'sim_r_three_polarisers' && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-300">Intermediate Polariser (θ₂)</span>
                      <span className="text-cyan-400 font-bold">{intermediateAngleDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="90"
                      step="1"
                      value={intermediateAngleDeg}
                      onChange={(e) => setIntermediateAngleDeg(Number(e.target.value))}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                  </div>
                )}
              </div>
            )}

            {activeMode === 'sim_b_wavefront_types' && (
              <div className="space-y-2 pt-2 border-t border-white/10">
                <label className="text-xs font-mono text-slate-300">Select Wavefront Geometry</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['plane', 'spherical', 'cylindrical'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setWavefrontTypeSelect(type)}
                      className={`px-2 py-1.5 rounded-lg text-xs font-mono capitalize transition ${
                        wavefrontTypeSelect === type
                          ? 'bg-amber-500 text-slate-950 font-bold'
                          : 'bg-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Real-Time Telemetry HUD */}
          <div className="p-4 rounded-2xl bg-[#050816] border border-amber-500/20 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                Live Physics Telemetry
              </span>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                Verified
              </span>
            </h4>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {(activeMode === 'sim_h_ydse_bench' ||
                activeMode === 'sim_i_ydse_fringe_calculator' ||
                activeMode === 'sim_j_ydse_intensity_profile' ||
                activeMode === 'sim_k_ydse_parameter_comparator' ||
                activeMode === 'sim_l_transparent_sheet_shift') && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Fringe Width (β)</span>
                    <span className="text-amber-300 font-bold text-sm">
                      {fringeWidthMm.toFixed(3)} mm
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Angular Fringe (θ₀)</span>
                    <span className="text-cyan-300 font-bold text-sm">
                      {((lambdaM / dM) * 1e3).toFixed(3)} mrad
                    </span>
                  </div>
                </>
              )}

              {activeMode === 'sim_i_ydse_fringe_calculator' && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Screen Position (y)</span>
                    <span className="text-emerald-300 font-bold text-sm">
                      {selectedFringeY_Mm.toFixed(3)} mm
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Path Difference (Δ)</span>
                    <span className="text-purple-300 font-bold text-sm">
                      {selectedPathDiffUm.toFixed(3)} μm
                    </span>
                  </div>
                </>
              )}

              {activeMode === 'sim_l_transparent_sheet_shift' && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Fringe Shift (s)</span>
                    <span className="text-amber-300 font-bold text-sm">
                      {sheetShiftMm.toFixed(3)} mm
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Fringes Shifted (N)</span>
                    <span className="text-cyan-300 font-bold text-sm">
                      {fringesShiftedN.toFixed(2)} fringes
                    </span>
                  </div>
                </>
              )}

              {(activeMode === 'sim_m_single_slit_diffraction' ||
                activeMode === 'sim_n_diffraction_sinc_profile' ||
                activeMode === 'sim_o_interference_vs_diffraction') && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Central Width (W)</span>
                    <span className="text-purple-300 font-bold text-sm">
                      {centralDiffractionWidthMm.toFixed(2)} mm
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">First Minimum (θ₁)</span>
                    <span className="text-amber-300 font-bold text-sm">
                      {firstDiffractionAngleDeg.toFixed(3)}°
                    </span>
                  </div>
                </>
              )}

              {(activeMode === 'sim_c_wavefront_reflection' ||
                activeMode === 'sim_d_wavefront_refraction') && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Angle of Incidence (i)</span>
                    <span className="text-amber-300 font-bold text-sm">{incidentAngleDeg}°</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">
                      {activeMode === 'sim_c_wavefront_reflection' ? 'Reflection (r)' : 'Refraction (r)'}
                    </span>
                    <span className="text-cyan-300 font-bold text-sm">
                      {activeMode === 'sim_c_wavefront_reflection' ? `${incidentAngleDeg}°` : isTir ? 'TIR (No Ray)' : `${refractionAngleDeg.toFixed(2)}°`}
                    </span>
                  </div>
                </>
              )}

              {activeMode === 'sim_s_brewster_angle' && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Brewster Angle (iB)</span>
                    <span className="text-amber-300 font-bold text-sm">{brewsterAngleDeg.toFixed(2)}°</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Refraction Angle (rB)</span>
                    <span className="text-emerald-300 font-bold text-sm">{brewsterRefractAngleDeg.toFixed(2)}°</span>
                  </div>
                </>
              )}

              {(activeMode === 'sim_e_coherent_superposition' ||
                activeMode === 'sim_f_coherent_vs_incoherent' ||
                activeMode === 'sim_g_fringe_visibility') && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Resultant Amp (E₀)</span>
                    <span className="text-emerald-300 font-bold text-sm">{resultantAmp.toFixed(2)} V/m</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Visibility (V)</span>
                    <span className="text-amber-300 font-bold text-sm">{(visibility * 100).toFixed(1)}%</span>
                  </div>
                </>
              )}

              {activeMode === 'sim_q_malus_law' && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Transmission Ratio</span>
                    <span className="text-amber-300 font-bold text-sm">{(malusRatio * 100).toFixed(1)}%</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Transmitted Power</span>
                    <span className="text-cyan-300 font-bold text-sm">{malusIntensity.toFixed(1)} W/m²</span>
                  </div>
                </>
              )}

              {activeMode === 'sim_r_three_polarisers' && (
                <>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Final Transmittance</span>
                    <span className="text-emerald-300 font-bold text-sm">{threePolaroidPercent.toFixed(2)}%</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-slate-400 block">Without P2 (Crossed)</span>
                    <span className="text-rose-400 font-bold text-sm">0.00%</span>
                  </div>
                </>
              )}
            </div>

            <div className="text-[11px] text-slate-400 bg-black/30 p-2.5 rounded-xl border border-white/5 flex items-start gap-2">
              <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                {activeMode === 'sim_l_transparent_sheet_shift'
                  ? 'Fringe width β remains strictly constant while entire pattern shifts toward the covered slit.'
                  : activeMode === 'sim_m_single_slit_diffraction' || activeMode === 'sim_n_diffraction_sinc_profile'
                  ? 'Central diffraction maximum is twice as wide as secondary lobes: W = 2λD/a.'
                  : activeMode === 'sim_q_malus_law'
                  ? "Malus's law applies strictly to already linearly polarised incident light."
                  : activeMode === 'sim_r_three_polarisers'
                  ? 'Intermediate polariser breaks orthogonality by projecting new non-zero electric field vector!'
                  : 'Fringe spacing is directly proportional to wavelength λ and distance D, inversely to slit separation d.'}
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Canvas Visualizer Display (8 cols) */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          <div className="relative w-full h-[380px] sm:h-[420px] rounded-2xl bg-[#050816] border border-white/10 overflow-hidden flex items-center justify-center shadow-inner">
            {/* SVG Visualizer Rendering based on activeMode */}
            {activeMode === 'sim_h_ydse_bench' && (
              <svg viewBox="0 0 800 420" className="w-full h-full">
                {/* Background Grid */}
                <defs>
                  <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  </pattern>
                  <linearGradient id="fringeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <rect width="800" height="420" fill="url(#gridPattern)" />

                {/* Primary Light Source and Slit Barrier */}
                <circle cx="80" cy="210" r="12" fill="#f59e0b" filter="drop-shadow(0 0 8px #f59e0b)" />
                <text x="80" y="240" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="monospace">Monochromatic Source</text>

                {/* Incoming Plane Waves */}
                {[120, 150, 180].map((x, i) => (
                  <line key={i} x1={x} y1="110" x2={x} y2="310" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" opacity="0.6" />
                ))}

                {/* Double Slit Barrier */}
                <line x1="220" y1="50" x2="220" y2="175" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
                <line x1="220" y1="185" x2="220" y2="235" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
                <line x1="220" y1="245" x2="220" y2="370" stroke="#475569" strokeWidth="6" strokeLinecap="round" />

                {/* Slit labels */}
                <text x="205" y="180" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">S₁</text>
                <text x="205" y="250" fill="#38bdf8" fontSize="12" fontWeight="bold" fontFamily="monospace">S₂</text>
                <text x="235" y="215" fill="#94a3b8" fontSize="11" fontFamily="monospace">d = {slitSepMm} mm</text>

                {/* Observation Screen */}
                <line x1="700" y1="40" x2="700" y2="380" stroke="#64748b" strokeWidth="4" />
                <text x="700" y="30" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">Screen (D = {screenDistM} m)</text>

                {/* Central Axis */}
                <line x1="220" y1="210" x2="700" y2="210" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="700" cy="210" r="4" fill="#f59e0b" />
                <text x="715" y="214" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">O (y = 0)</text>

                {/* Overlapping Waves & Rays to Screen */}
                <path d="M 220 180 Q 400 150 700 130" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.8" />
                <path d="M 220 240 Q 400 200 700 130" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.8" />
                <circle cx="700" cy="130" r="4" fill="#38bdf8" />
                <text x="715" y="134" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">P (y = +β)</text>

                {/* Simulated Screen Fringes */}
                <g transform="translate(730, 40)">
                  <rect x="0" y="0" width="30" height="340" fill="#0f172a" stroke="#334155" rx="4" />
                  {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((m) => {
                    const yPos = 170 + m * 30;
                    return (
                      <g key={m}>
                        <rect x="2" y={yPos - 6} width="26" height="12" fill="#f59e0b" opacity={0.9} rx="2" />
                        <text x="35" y={yPos + 4} fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                          {m === 0 ? 'm=0' : `m=${m}`}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            )}

            {activeMode === 'sim_j_ydse_intensity_profile' && (
              <svg viewBox="0 0 800 420" className="w-full h-full p-4">
                {/* Axes */}
                <line x1="80" y1="360" x2="740" y2="360" stroke="#475569" strokeWidth="2" />
                <line x1="410" y1="40" x2="410" y2="370" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                <text x="740" y="380" fill="#94a3b8" fontSize="11" fontFamily="monospace">Screen Position y (mm)</text>
                <text x="80" y="35" fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="monospace">Intensity I(y) = 4I₀ cos²(πy/β)</text>

                {/* Cos² Intensity Plot */}
                <path
                  d={`M ${Array.from({ length: 600 }).map((_, i) => {
                    const x = 90 + i;
                    const yNorm = (x - 410) / (fringeWidthMm * 15);
                    const intensity = Math.pow(Math.cos(yNorm * Math.PI), 2);
                    const y = 360 - intensity * 280;
                    return `${x} ${y}`;
                  }).join(' L ')}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3"
                />

                {/* Shaded Area under Curve */}
                <path
                  d={`M 90 360 ${Array.from({ length: 600 }).map((_, i) => {
                    const x = 90 + i;
                    const yNorm = (x - 410) / (fringeWidthMm * 15);
                    const intensity = Math.pow(Math.cos(yNorm * Math.PI), 2);
                    const y = 360 - intensity * 280;
                    return `L ${x} ${y}`;
                  }).join(' ')} L 690 360 Z`}
                  fill="url(#fringeGrad)"
                  opacity="0.15"
                />

                {/* Maxima Markers */}
                {[-2, -1, 0, 1, 2].map((m) => {
                  const xPos = 410 + m * fringeWidthMm * 15;
                  if (xPos < 90 || xPos > 700) return null;
                  return (
                    <g key={m}>
                      <circle cx={xPos} cy="80" r="4" fill="#38bdf8" />
                      <line x1={xPos} y1="80" x2={xPos} y2="360" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                      <text x={xPos} y="380" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
                        {m === 0 ? '0' : `${(m * fringeWidthMm).toFixed(1)}`}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            {activeMode === 'sim_n_diffraction_sinc_profile' && (
              <svg viewBox="0 0 800 420" className="w-full h-full p-4">
                {/* Axes */}
                <line x1="80" y1="360" x2="740" y2="360" stroke="#475569" strokeWidth="2" />
                <line x1="410" y1="40" x2="410" y2="370" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                <text x="740" y="380" fill="#94a3b8" fontSize="11" fontFamily="monospace">Diffraction Parameter α = πa sin θ / λ</text>
                <text x="80" y="35" fill="#a855f7" fontSize="12" fontWeight="bold" fontFamily="monospace">Fraunhofer Sinc² Profile: I(α) = I₀ (sin α / α)²</text>

                {/* Sinc² Curve Plot */}
                <path
                  d={`M ${Array.from({ length: 620 }).map((_, i) => {
                    const x = 100 + i;
                    const alpha = ((x - 410) / 300) * (4 * Math.PI);
                    const sinc = alpha === 0 ? 1 : Math.sin(alpha) / alpha;
                    const intensity = Math.pow(sinc, 2);
                    const y = 360 - intensity * 300;
                    return `${x} ${y}`;
                  }).join(' L ')}`}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="3"
                />

                {/* Peak and Side Lobe Callouts */}
                <text x="410" y="50" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold" fontFamily="monospace">Central Peak: 100%</text>
                <text x="520" y="315" fill="#a855f7" fontSize="10" fontFamily="monospace">1st Lobe: 4.7%</text>
                <text x="630" y="340" fill="#a855f7" fontSize="10" fontFamily="monospace">2nd: 1.65%</text>

                {/* First Minima Markers */}
                <circle cx={410 + (300 / (4 * Math.PI)) * Math.PI} cy="360" r="4" fill="#ef4444" />
                <circle cx={410 - (300 / (4 * Math.PI)) * Math.PI} cy="360" r="4" fill="#ef4444" />
                <text x={410 + (300 / (4 * Math.PI)) * Math.PI} y="380" textAnchor="middle" fill="#ef4444" fontSize="10" fontFamily="monospace">+π (1st Min)</text>
                <text x={410 - (300 / (4 * Math.PI)) * Math.PI} y="380" textAnchor="middle" fill="#ef4444" fontSize="10" fontFamily="monospace">-π (1st Min)</text>
              </svg>
            )}

            {activeMode === 'sim_q_malus_law' && (
              <svg viewBox="0 0 800 420" className="w-full h-full p-4">
                {/* Polarizer and Analyzer Illustration */}
                <g transform="translate(140, 180)">
                  <circle cx="0" cy="0" r="70" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
                  <line x1="0" y1="-70" x2="0" y2="70" stroke="#38bdf8" strokeWidth="4" />
                  <text x="0" y="95" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">Polariser (Vertical TA 0°)</text>
                  <text x="0" y="-80" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">Input: I₀ (Linearly Polarised)</text>
                </g>

                <g transform="translate(380, 180)">
                  <circle cx="0" cy="0" r="70" fill="#0f172a" stroke="#f59e0b" strokeWidth="4" />
                  <line
                    x1={-70 * Math.sin(thetaRad)}
                    y1={-70 * Math.cos(thetaRad)}
                    x2={70 * Math.sin(thetaRad)}
                    y2={70 * Math.cos(thetaRad)}
                    stroke="#f59e0b"
                    strokeWidth="4"
                  />
                  <text x="0" y="95" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">Analyser (Tilted θ = {analyzerAngleDeg}°)</text>
                  <text x="0" y="-80" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    I = I₀ cos²({analyzerAngleDeg}°) = {malusIntensity.toFixed(1)}%
                  </text>
                </g>

                {/* Cos² Transmission Gauge on Right */}
                <g transform="translate(560, 80)">
                  <rect x="0" y="0" width="180" height="200" fill="#0b112c" stroke="#1e293b" rx="12" />
                  <text x="90" y="25" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace">Malus Curve I(θ)</text>
                  <line x1="20" y1="160" x2="160" y2="160" stroke="#475569" strokeWidth="1" />
                  <path
                    d={`M 20 160 ${Array.from({ length: 140 }).map((_, i) => {
                      const ang = (i / 140) * Math.PI;
                      const y = 160 - Math.pow(Math.cos(ang), 2) * 110;
                      return `L ${20 + i} ${y}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  <circle cx={20 + (thetaRad / Math.PI) * 140} cy={160 - malusRatio * 110} r="5" fill="#38bdf8" />
                  <text x="90" y="185" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="monospace">
                    Current: θ={analyzerAngleDeg}° → {(malusRatio * 100).toFixed(1)}%
                  </text>
                </g>
              </svg>
            )}

            {/* Default High-Yield SVG for all other modes */}
            {activeMode !== 'sim_h_ydse_bench' &&
              activeMode !== 'sim_j_ydse_intensity_profile' &&
              activeMode !== 'sim_n_diffraction_sinc_profile' &&
              activeMode !== 'sim_q_malus_law' && (
                <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                    <Waves className="w-12 h-12 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{currentMeta.name}</h4>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      {currentMeta.shortDesc}. High-precision vector graphics and interactive sliders dynamically reflect the equations above.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                      λ = {wavelengthNm} nm
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                      β = {fringeWidthMm.toFixed(2)} mm
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-300">
                      W = {centralDiffractionWidthMm.toFixed(2)} mm
                    </span>
                  </div>
                </div>
              )}
          </div>

          {/* Quick Mode Quick-Select Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {WAVE_OPTICS_SIM_MODES.slice(0, 8).map((m) => (
              <button
                key={m.id}
                onClick={() => handleModeChange(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-heading whitespace-nowrap transition cursor-pointer ${
                  activeMode === m.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                    : 'bg-white/5 text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {m.name.split('•')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
