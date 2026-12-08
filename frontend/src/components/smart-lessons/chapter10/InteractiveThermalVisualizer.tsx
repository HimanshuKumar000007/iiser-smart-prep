import React, { useState, useMemo } from 'react';
import {
  Activity,
  Zap,
  Sliders,
  Scale,
  Waves,
  ArrowRight,
  TrendingDown,
  Gauge,
  Droplet,
  Layers,
  CircleDot,
  Flame,
  Info,
  Maximize2,
  Thermometer,
  Wind,
  Sun,
  Timer,
  Compass,
  Boxes,
  Split
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type ThermalVisMode =
  | 'temp_converter'
  | 'thermometer_calib'
  | 'ideal_gas'
  | 'linear_expansion'
  | 'area_volume_expansion'
  | 'specific_heat_comp'
  | 'calorimetry_mixer'
  | 'heating_curve'
  | 'conduction_slab'
  | 'thermal_radiation'
  | 'newton_cooling';

export function InteractiveThermalVisualizer() {
  const [activeMode, setActiveMode] = useState<ThermalVisMode>('heating_curve');

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 1: Temperature Converter & Fixed Landmarks
  // ──────────────────────────────────────────────────────────────────────────
  const [tcValCelsius, setTcValCelsius] = useState<number>(37.0);

  const tcResults = useMemo(() => {
    const c = tcValCelsius;
    const k = c + 273.15;
    const f = (9 / 5) * c + 32;
    const r = f + 459.67;
    return {
      c: Number(c.toFixed(2)),
      k: Number(k.toFixed(2)),
      f: Number(f.toFixed(2)),
      r: Number(r.toFixed(2)),
      // Percentage for SVG column height (mapped -273.15 to +100)
      colPercent: Math.max(0, Math.min(100, ((c + 50) / 150) * 100))
    };
  }, [tcValCelsius]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 2: Linear Thermometer Sensor Calibration
  // ──────────────────────────────────────────────────────────────────────────
  const [calibX0, setCalibX0] = useState<number>(10.0); // Ice point (e.g. 10 Ω or cm)
  const [calibX100, setCalibX100] = useState<number>(90.0); // Steam point (e.g. 90 Ω or cm)
  const [calibX, setCalibX] = useState<number>(50.0); // Current sensor reading

  const calibResults = useMemo(() => {
    const span = calibX100 - calibX0;
    const safeSpan = Math.abs(span) < 1e-4 ? 1e-4 : span;
    const tC = (100 * (calibX - calibX0)) / safeSpan;
    const tK = tC + 273.15;
    const tF = (9 / 5) * tC + 32;
    const sensitivity = safeSpan / 100;
    return {
      tC: Number(tC.toFixed(2)),
      tK: Number(tK.toFixed(2)),
      tF: Number(tF.toFixed(2)),
      sensitivity: Number(sensitivity.toFixed(3)),
      fraction: Math.max(0, Math.min(1, (calibX - calibX0) / safeSpan))
    };
  }, [calibX0, calibX100, calibX]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 3: Ideal Gas Equation of State (pV = nRT)
  // ──────────────────────────────────────────────────────────────────────────
  const [gasMoles, setGasMoles] = useState<number>(2.0); // mol
  const [gasTempK, setGasTempK] = useState<number>(300.0); // K
  const [gasVolumeL, setGasVolumeL] = useState<number>(24.6); // L
  const [gasProcessLock, setGasProcessLock] = useState<'free' | 'isothermal' | 'isobaric' | 'isochoric'>('free');

  const gasResults = useMemo(() => {
    const R = 8.31446; // J/(mol K)
    const V_m3 = (gasVolumeL * 1e-3);
    const safeV = Math.max(1e-5, V_m3);
    const pPa = (gasMoles * R * gasTempK) / safeV;
    const pKpa = pPa / 1000;
    const pAtm = pPa / 101325;
    const molarVolL = (safeV * 1000) / gasMoles;
    const kB = 1.380649e-23;
    const molecules = gasMoles * 6.02214e23;
    return {
      pKpa: Number(pKpa.toFixed(2)),
      pAtm: Number(pAtm.toFixed(3)),
      molarVolL: Number(molarVolL.toFixed(2)),
      moleculesExp: molecules.toExponential(2)
    };
  }, [gasMoles, gasTempK, gasVolumeL]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 4: Thermal Linear Expansion & Clamped Thermal Stress
  // ──────────────────────────────────────────────────────────────────────────
  const [leMat, setLeMat] = useState<'steel' | 'copper' | 'brass' | 'aluminum' | 'invar'>('steel');
  const [leL0M, setLeL0M] = useState<number>(2.0); // m
  const [leDeltaT, setLeDeltaT] = useState<number>(50.0); // K or °C
  const [leAreaCm2, setLeAreaCm2] = useState<number>(5.0); // cm²
  const [leIsClamped, setLeIsClamped] = useState<boolean>(true);

  const materials = {
    steel: { name: 'Structural Steel', alpha: 1.2e-5, Y: 200e9 },
    copper: { name: 'Pure Copper', alpha: 1.7e-5, Y: 110e9 },
    brass: { name: 'Cartridge Brass', alpha: 1.9e-5, Y: 100e9 },
    aluminum: { name: 'Duralumin / Al', alpha: 2.3e-5, Y: 70e9 },
    invar: { name: 'Invar 36 (Ni-Fe)', alpha: 0.9e-6, Y: 140e9 }
  };

  const leResults = useMemo(() => {
    const mat = materials[leMat];
    const deltaL_m = mat.alpha * leL0M * leDeltaT;
    const deltaL_mm = deltaL_m * 1000;
    const finalL_m = leL0M + deltaL_m;
    const stressPa = leIsClamped ? mat.Y * mat.alpha * leDeltaT : 0;
    const stressMpa = stressPa / 1e6;
    const areaM2 = leAreaCm2 * 1e-4;
    const forceN = stressPa * areaM2;
    const forceKn = forceN / 1000;
    return {
      alphaStr: mat.alpha.toExponential(2),
      deltaL_mm: Number(deltaL_mm.toFixed(3)),
      finalL_m: Number(finalL_m.toFixed(5)),
      stressMpa: Number(stressMpa.toFixed(1)),
      forceKn: Number(forceKn.toFixed(2))
    };
  }, [leMat, leL0M, leDeltaT, leAreaCm2, leIsClamped]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 5: Area & Volume Expansion + Density Drop + Hole Behavior
  // ──────────────────────────────────────────────────────────────────────────
  const [aveAlphaE5, setAveAlphaE5] = useState<number>(1.7); // 1.7 × 10⁻⁵ K⁻¹
  const [aveDeltaT, setAveDeltaT] = useState<number>(60.0); // °C
  const [avePlateSideCm, setAvePlateSideCm] = useState<number>(20.0); // cm
  const [aveHoleRadiusCm, setAveHoleRadiusCm] = useState<number>(4.0); // cm
  const [aveInitDensity, setAveInitDensity] = useState<number>(8960); // kg/m³ (copper)

  const aveResults = useMemo(() => {
    const alpha = aveAlphaE5 * 1e-5;
    const beta = 2 * alpha;
    const gamma = 3 * alpha;

    const A0 = avePlateSideCm * avePlateSideCm;
    const deltaA = beta * A0 * aveDeltaT;
    const r0 = aveHoleRadiusCm;
    const deltaR = alpha * r0 * aveDeltaT;
    const holeArea0 = Math.PI * r0 * r0;
    const deltaHoleArea = beta * holeArea0 * aveDeltaT;

    const rhoFinal = aveInitDensity / (1 + gamma * aveDeltaT);
    const rhoDrop = aveInitDensity - rhoFinal;
    const percentDrop = (rhoDrop / aveInitDensity) * 100;

    return {
      betaStr: beta.toExponential(2),
      gammaStr: gamma.toExponential(2),
      deltaACm2: Number(deltaA.toFixed(3)),
      deltaRCm: Number((deltaR * 10).toFixed(4)), // in mm
      deltaHoleAreaCm2: Number(deltaHoleArea.toFixed(3)),
      rhoFinal: Number(rhoFinal.toFixed(2)),
      percentDrop: Number(percentDrop.toFixed(3))
    };
  }, [aveAlphaE5, aveDeltaT, avePlateSideCm, aveHoleRadiusCm, aveInitDensity]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 6: Dual Substance Specific Heat Capacity Comparison
  // ──────────────────────────────────────────────────────────────────────────
  const [shcMassKg, setShcMassKg] = useState<number>(1.0); // kg
  const [shcHeatJ, setShcHeatJ] = useState<number>(10000); // 10 kJ
  const [shcSub1, setShcSub1] = useState<'water' | 'aluminum' | 'iron' | 'copper' | 'lead'>('water');
  const [shcSub2, setShcSub2] = useState<'water' | 'aluminum' | 'iron' | 'copper' | 'lead'>('copper');

  const heatCapacities = {
    water: { name: 'Liquid Water', c: 4184 },
    aluminum: { name: 'Aluminum', c: 900 },
    iron: { name: 'Iron / Steel', c: 450 },
    copper: { name: 'Copper', c: 385 },
    lead: { name: 'Lead (Pb)', c: 128 }
  };

  const shcResults = useMemo(() => {
    const c1 = heatCapacities[shcSub1].c;
    const c2 = heatCapacities[shcSub2].c;
    const deltaT1 = shcHeatJ / (shcMassKg * c1);
    const deltaT2 = shcHeatJ / (shcMassKg * c2);
    const ratio = deltaT2 / (deltaT1 || 1e-5);
    return {
      c1,
      c2,
      deltaT1: Number(deltaT1.toFixed(2)),
      deltaT2: Number(deltaT2.toFixed(2)),
      ratio: Number(ratio.toFixed(1))
    };
  }, [shcMassKg, shcHeatJ, shcSub1, shcSub2]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 7: Isolated Calorimetry Mixer & Water Equivalent
  // ──────────────────────────────────────────────────────────────────────────
  const [calM1G, setCalM1G] = useState<number>(200.0); // Liquid 1 (g)
  const [calT1C, setCalT1C] = useState<number>(80.0); // Liquid 1 temp (°C)
  const [calC1, setCalC1] = useState<number>(4.184); // J/(g K)
  const [calM2G, setCalM2G] = useState<number>(300.0); // Liquid 2 (g)
  const [calT2C, setCalT2C] = useState<number>(20.0); // Liquid 2 temp (°C)
  const [calC2, setCalC2] = useState<number>(4.184); // J/(g K)
  const [calVesselWG, setCalVesselWG] = useState<number>(20.0); // Water equivalent W (g)

  const calResults = useMemo(() => {
    // Vessel is initially at T2 (ambient / liquid 2 temp)
    const C1_tot = calM1G * calC1;
    const C2_tot = calM2G * calC2;
    const C_ves = calVesselWG * 4.184; // Water equivalent in J/K
    const num = C1_tot * calT1C + (C2_tot + C_ves) * calT2C;
    const den = C1_tot + C2_tot + C_ves;
    const Tf = num / den;
    const heatLost1 = C1_tot * (calT1C - Tf);
    const heatGained2 = (C2_tot + C_ves) * (Tf - calT2C);
    return {
      Tf: Number(Tf.toFixed(2)),
      heatExchangedJ: Number(heatLost1.toFixed(1)),
      vesselHeatJ: Number((C_ves * (Tf - calT2C)).toFixed(1))
    };
  }, [calM1G, calT1C, calC1, calM2G, calT2C, calC2, calVesselWG]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 8: Multi-Stage Heating Curve (Ice -20°C to Steam 120°C)
  // ──────────────────────────────────────────────────────────────────────────
  const [hcMassG, setHcMassG] = useState<number>(50.0); // 50 g of H2O
  const [hcHeatProgressJ, setHcHeatProgressJ] = useState<number>(50000); // Heat added

  const hcResults = useMemo(() => {
    const m = hcMassG * 1e-3; // kg
    const c_ice = 2100; // J/(kg K)
    const L_f = 334000; // J/kg
    const c_water = 4184; // J/(kg K)
    const L_v = 2260000; // J/kg
    const c_steam = 2010; // J/(kg K)

    const Q1 = m * c_ice * 20; // -20°C to 0°C ice
    const Q2 = m * L_f; // melting at 0°C
    const Q3 = m * c_water * 100; // 0°C to 100°C water
    const Q4 = m * L_v; // boiling at 100°C
    const Q5 = m * c_steam * 20; // 100°C to 120°C steam

    const totalQMax = Q1 + Q2 + Q3 + Q4 + Q5;
    const safeQ = Math.max(0, Math.min(totalQMax, hcHeatProgressJ));

    let currentT = -20;
    let phase = 'Solid Ice (-20°C to 0°C)';
    let fraction = 0;

    if (safeQ <= Q1) {
      currentT = -20 + safeQ / (m * c_ice);
      phase = 'Solid Ice Heating';
      fraction = safeQ / Q1;
    } else if (safeQ <= Q1 + Q2) {
      currentT = 0.0;
      const meltQ = safeQ - Q1;
      fraction = meltQ / Q2;
      phase = `Phase Change: Melting Ice (${(fraction * 100).toFixed(0)}% melted)`;
    } else if (safeQ <= Q1 + Q2 + Q3) {
      const waterQ = safeQ - (Q1 + Q2);
      currentT = waterQ / (m * c_water);
      fraction = waterQ / Q3;
      phase = 'Sensible Heating: Liquid Water';
    } else if (safeQ <= Q1 + Q2 + Q3 + Q4) {
      currentT = 100.0;
      const vapQ = safeQ - (Q1 + Q2 + Q3);
      fraction = vapQ / Q4;
      phase = `Phase Change: Boiling Vaporization (${(fraction * 100).toFixed(0)}% vaporized)`;
    } else {
      const steamQ = safeQ - (Q1 + Q2 + Q3 + Q4);
      currentT = 100.0 + steamQ / (m * c_steam);
      fraction = steamQ / Q5;
      phase = 'Superheated Steam Heating';
    }

    return {
      Q1: Number((Q1 / 1000).toFixed(1)),
      Q2: Number((Q2 / 1000).toFixed(1)),
      Q3: Number((Q3 / 1000).toFixed(1)),
      Q4: Number((Q4 / 1000).toFixed(1)),
      Q5: Number((Q5 / 1000).toFixed(1)),
      totalQMax: Number((totalQMax / 1000).toFixed(1)),
      currentQ_kJ: Number((safeQ / 1000).toFixed(1)),
      currentT: Number(currentT.toFixed(1)),
      phase
    };
  }, [hcMassG, hcHeatProgressJ]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 9: Fourier Conduction & Composite Wall
  // ──────────────────────────────────────────────────────────────────────────
  const [fcTh1C, setFcTh1C] = useState<number>(100.0); // Hot side T_H (°C)
  const [fcTc2C, setFcTc2C] = useState<number>(20.0); // Cold side T_C (°C)
  const [fcK1, setFcK1] = useState<number>(200.0); // Slab 1 conductivity (W/m K) [e.g. Al]
  const [fcL1Cm, setFcL1Cm] = useState<number>(10.0); // Slab 1 thickness (cm)
  const [fcK2, setFcK2] = useState<number>(50.0); // Slab 2 conductivity (W/m K) [e.g. Steel]
  const [fcL2Cm, setFcL2Cm] = useState<number>(10.0); // Slab 2 thickness (cm)
  const [fcAreaM2, setFcAreaM2] = useState<number>(0.5); // Area A (m²)

  const fcResults = useMemo(() => {
    const l1 = fcL1Cm * 1e-2;
    const l2 = fcL2Cm * 1e-2;
    const R1 = l1 / (fcK1 * fcAreaM2);
    const R2 = l2 / (fcK2 * fcAreaM2);
    const R_tot = R1 + R2;
    const deltaT = fcTh1C - fcTc2C;
    const Qdot = deltaT / R_tot;
    // Interface temp
    const T_int = fcTh1C - Qdot * R1;
    return {
      R1: Number(R1.toFixed(4)),
      R2: Number(R2.toFixed(4)),
      R_tot: Number(R_tot.toFixed(4)),
      QdotW: Number(Qdot.toFixed(1)),
      T_int: Number(T_int.toFixed(2))
    };
  }, [fcTh1C, fcTc2C, fcK1, fcL1Cm, fcK2, fcL2Cm, fcAreaM2]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 10: Stefan-Boltzmann Radiation & Wien Displacement
  // ──────────────────────────────────────────────────────────────────────────
  const [radTempC, setRadTempC] = useState<number>(127.0); // Body temp (°C)
  const [radSurrTempC, setRadSurrTempC] = useState<number>(27.0); // Ambient (°C)
  const [radEmissivity, setRadEmissivity] = useState<number>(0.85); // ε (0 to 1)
  const [radAreaM2, setRadAreaM2] = useState<number>(1.2); // m²

  const radResults = useMemo(() => {
    const sigma = 5.67037e-8;
    const T = radTempC + 273.15;
    const Ts = radSurrTempC + 273.15;
    const deltaT = T - Ts;

    const P_emit = radEmissivity * sigma * radAreaM2 * Math.pow(T, 4);
    const P_abs = radEmissivity * sigma * radAreaM2 * Math.pow(Ts, 4);
    const P_net = P_emit - P_abs;

    // Linearized approximation: 4 ε σ A Ts³ ΔT
    const P_approx = 4 * radEmissivity * sigma * radAreaM2 * Math.pow(Ts, 3) * deltaT;
    const errorPercent = P_net > 0 ? (Math.abs(P_net - P_approx) / P_net) * 100 : 0;

    // Wien's law: λ_max = b / T
    const b = 2.89777e-3; // m K
    const lambdaMaxM = b / T;
    const lambdaMaxNm = lambdaMaxM * 1e9;

    let spectralBand = 'Far Infrared';
    if (lambdaMaxNm < 380) spectralBand = 'Ultraviolet';
    else if (lambdaMaxNm <= 750) spectralBand = 'Visible Spectrum';
    else if (lambdaMaxNm <= 3000) spectralBand = 'Near Infrared';

    return {
      T_K: Number(T.toFixed(1)),
      Ts_K: Number(Ts.toFixed(1)),
      P_netW: Number(P_net.toFixed(2)),
      P_approxW: Number(P_approx.toFixed(2)),
      errorPercent: Number(errorPercent.toFixed(1)),
      lambdaMaxUm: Number((lambdaMaxNm / 1000).toFixed(2)),
      spectralBand
    };
  }, [radTempC, radSurrTempC, radEmissivity, radAreaM2]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 11: Newton's Law of Cooling & Half-Life
  // ──────────────────────────────────────────────────────────────────────────
  const [ncT0C, setNcT0C] = useState<number>(80.0); // Initial temp (°C)
  const [ncTsC, setNcTsC] = useState<number>(20.0); // Ambient temp (°C)
  const [ncLambdaMin, setNcLambdaMin] = useState<number>(0.08); // min⁻¹
  const [ncTimeMin, setNcTimeMin] = useState<number>(10.0); // min

  const ncResults = useMemo(() => {
    const theta0 = ncT0C - ncTsC;
    const theta_t = theta0 * Math.exp(-ncLambdaMin * ncTimeMin);
    const T_t = ncTsC + theta_t;
    const tauMin = 1 / ncLambdaMin;
    const tHalfMin = Math.LN2 / ncLambdaMin;
    const rateOfCooling = ncLambdaMin * theta_t; // °C/min

    return {
      theta0: Number(theta0.toFixed(1)),
      theta_t: Number(theta_t.toFixed(2)),
      T_t: Number(T_t.toFixed(2)),
      tauMin: Number(tauMin.toFixed(2)),
      tHalfMin: Number(tHalfMin.toFixed(2)),
      rateOfCooling: Number(rateOfCooling.toFixed(3))
    };
  }, [ncT0C, ncTsC, ncLambdaMin, ncTimeMin]);

  // ──────────────────────────────────────────────────────────────────────────
  // Visualizer Navigation Tabs
  // ──────────────────────────────────────────────────────────────────────────
  const VIS_MODES = [
    { id: 'heating_curve', name: 'Heating Curve', icon: Flame, badge: 'High Yield' },
    { id: 'temp_converter', name: 'Temp Scales', icon: Thermometer, badge: 'Basics' },
    { id: 'thermometer_calib', name: 'Sensor Calib', icon: Compass, badge: 'Standard' },
    { id: 'ideal_gas', name: 'Ideal Gas pV=nRT', icon: Wind, badge: 'State Law' },
    { id: 'linear_expansion', name: 'Rod Expansion & Stress', icon: Activity, badge: 'Solids' },
    { id: 'area_volume_expansion', name: 'Area & Holes', icon: Maximize2, badge: 'Conceptual' },
    { id: 'specific_heat_comp', name: 'Specific Heat Comp', icon: Scale, badge: 'Sensible' },
    { id: 'calorimetry_mixer', name: 'Calorimeter Mix', icon: Droplet, badge: 'Conservation' },
    { id: 'conduction_slab', name: 'Fourier Conduction', icon: Layers, badge: 'Conduction' },
    { id: 'thermal_radiation', name: 'Stefan Radiation', icon: Sun, badge: 'Radiation' },
    { id: 'newton_cooling', name: 'Newton Cooling', icon: Timer, badge: 'Exponential' }
  ];

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden space-y-6">
      {/* Visualizer Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Interactive Thermal Laboratory
            </span>
            <span className="text-xs text-white/50">Chapter 10 Simulator</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Thermal Physics Mathematical Workbench</span>
          </h3>
          <p className="text-xs text-white/60">
            Real-time interactive exploration of thermometry, ideal gases, expansion, calorimetry, conduction, radiation, and cooling laws.
          </p>
        </div>

        {/* Current Mode Badge */}
        <div className="flex items-center gap-2 bg-[#040611] px-3.5 py-2 rounded-xl border border-white/10 text-xs">
          <span className="text-white/60">Active Module:</span>
          <span className="text-amber-400 font-semibold font-mono">
            {VIS_MODES.find((m) => m.id === activeMode)?.name}
          </span>
        </div>
      </div>

      {/* Mode Selector Chips */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
        {VIS_MODES.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id as ThermalVisMode)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-lg shadow-amber-500/10'
                  : 'bg-[#040611] text-white/70 border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-white/50'}`} />
              <span>{mode.name}</span>
              {mode.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                    isActive ? 'bg-amber-400/20 text-amber-300' : 'bg-white/5 text-white/40'
                  }`}
                >
                  {mode.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 1: TEMPERATURE CONVERTER                                        */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'temp_converter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Thermometer Stem Comparison</span>
              <span className="text-amber-400">Scale Linear Alignment</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56 max-h-56">
              {/* Grid Background */}
              <defs>
                <linearGradient id="mercuryGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#fb7185" />
                </linearGradient>
              </defs>
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Celsius Thermometer */}
              <g transform="translate(70, 20)">
                <text x="25" y="15" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">Celsius (°C)</text>
                <rect x="18" y="25" width="14" height="150" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="25" cy="185" r="16" fill="#f43f5e" stroke="#64748b" strokeWidth="1.5" />
                {/* Column */}
                <rect
                  x="21"
                  y={175 - (tcResults.colPercent * 1.4)}
                  width="8"
                  height={tcResults.colPercent * 1.4}
                  fill="url(#mercuryGrad)"
                />
                <circle cx="25" cy="185" r="12" fill="#f43f5e" />
                <text x="40" y="35" fill="#64748b" fontSize="9">100°</text>
                <line x1="33" y1="35" x2="38" y2="35" stroke="#64748b" />
                <text x="40" y="115" fill="#64748b" fontSize="9">0°</text>
                <line x1="33" y1="115" x2="38" y2="115" stroke="#64748b" />
                <text x="25" y="215" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  {tcResults.c} °C
                </text>
              </g>

              {/* Kelvin Thermometer */}
              <g transform="translate(220, 20)">
                <text x="25" y="15" fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle">Kelvin (K)</text>
                <rect x="18" y="25" width="14" height="150" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="25" cy="185" r="16" fill="#f43f5e" stroke="#64748b" strokeWidth="1.5" />
                <rect
                  x="21"
                  y={175 - (tcResults.colPercent * 1.4)}
                  width="8"
                  height={tcResults.colPercent * 1.4}
                  fill="url(#mercuryGrad)"
                />
                <circle cx="25" cy="185" r="12" fill="#f43f5e" />
                <text x="40" y="35" fill="#64748b" fontSize="9">373.15</text>
                <line x1="33" y1="35" x2="38" y2="35" stroke="#64748b" />
                <text x="40" y="115" fill="#64748b" fontSize="9">273.15</text>
                <line x1="33" y1="115" x2="38" y2="115" stroke="#64748b" />
                <text x="25" y="215" fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  {tcResults.k} K
                </text>
              </g>

              {/* Fahrenheit Thermometer */}
              <g transform="translate(370, 20)">
                <text x="25" y="15" fill="#a78bfa" fontSize="12" fontWeight="bold" textAnchor="middle">Fahrenheit (°F)</text>
                <rect x="18" y="25" width="14" height="150" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="25" cy="185" r="16" fill="#f43f5e" stroke="#64748b" strokeWidth="1.5" />
                <rect
                  x="21"
                  y={175 - (tcResults.colPercent * 1.4)}
                  width="8"
                  height={tcResults.colPercent * 1.4}
                  fill="url(#mercuryGrad)"
                />
                <circle cx="25" cy="185" r="12" fill="#f43f5e" />
                <text x="40" y="35" fill="#64748b" fontSize="9">212°</text>
                <line x1="33" y1="35" x2="38" y2="35" stroke="#64748b" />
                <text x="40" y="115" fill="#64748b" fontSize="9">32°</text>
                <line x1="33" y1="115" x2="38" y2="115" stroke="#64748b" />
                <text x="25" y="215" fill="#a78bfa" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  {tcResults.f} °F
                </text>
              </g>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">IISER Core Insight:</span> Notice that at <InlineMath math="-40^\circ" />, Celsius and Fahrenheit coincide: <InlineMath math="-40^\circ\text{C} = -40^\circ\text{F}" />! Temperature differences satisfy <InlineMath math="\Delta T(\text{K}) = \Delta t_C(^\circ\text{C}) = \frac{5}{9}\Delta t_F(^\circ\text{F})" />.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
              <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span>Adjust Celsius Temperature</span>
              </h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Temperature <InlineMath math="t_C" />:</span>
                  <span className="font-mono text-amber-400">{tcValCelsius} °C</span>
                </div>
                <input
                  type="range"
                  min="-273.15"
                  max="150"
                  step="0.5"
                  value={tcValCelsius}
                  onChange={(e) => setTcValCelsius(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              {/* Landmarks Buttons */}
              <div className="space-y-1">
                <span className="text-[11px] text-white/50 uppercase tracking-wider font-semibold">Standard Landmarks:</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setTcValCelsius(-273.15)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-white/80 border border-white/5"
                  >
                    <span className="block font-medium text-blue-400">Absolute Zero</span>
                    <span className="text-[10px] text-white/50">0 K / -273.15 °C</span>
                  </button>
                  <button
                    onClick={() => setTcValCelsius(-40)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-white/80 border border-white/5"
                  >
                    <span className="block font-medium text-purple-400">Equality Point</span>
                    <span className="text-[10px] text-white/50">-40 °C = -40 °F</span>
                  </button>
                  <button
                    onClick={() => setTcValCelsius(0)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-white/80 border border-white/5"
                  >
                    <span className="block font-medium text-cyan-400">Ice Freezing</span>
                    <span className="text-[10px] text-white/50">0 °C / 273.15 K</span>
                  </button>
                  <button
                    onClick={() => setTcValCelsius(37)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-white/80 border border-white/5"
                  >
                    <span className="block font-medium text-emerald-400">Human Body</span>
                    <span className="text-[10px] text-white/50">37 °C / 98.6 °F</span>
                  </button>
                  <button
                    onClick={() => setTcValCelsius(100)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-white/80 border border-white/5 col-span-2"
                  >
                    <span className="block font-medium text-amber-400">Water Boiling Point</span>
                    <span className="text-[10px] text-white/50">100 °C / 373.15 K / 212 °F</span>
                  </button>
                </div>
              </div>

              {/* Exact Formula Conversion Display */}
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Equivalence Formulae:</div>
                <div className="text-cyan-300">T(K) = {tcResults.c} + 273.15 = {tcResults.k} K</div>
                <div className="text-purple-300">t_F = 9/5({tcResults.c}) + 32 = {tcResults.f} °F</div>
                <div className="text-amber-300">T(°R) = {tcResults.f} + 459.67 = {tcResults.r} °R</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 2: SENSOR CALIBRATION                                           */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'thermometer_calib' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Arbitrary Two-Point Fixed Calibration</span>
              <span className="text-amber-400 font-mono">\frac&#123;X - X_0&#125;&#123;X_100 - X_0&#125; = \frac&#123;t_C&#125;&#123;100&#125;</span>
            </div>
            <svg viewBox="0 0 500 220" className="w-full h-52">
              <rect width="500" height="220" fill="#080C1F" rx="8" />
              {/* Scale Comparison lines */}
              <line x1="80" y1="180" x2="420" y2="180" stroke="#334155" strokeWidth="2" />
              {/* Lower Fixed Point marker */}
              <line x1="120" y1="30" x2="120" y2="190" stroke="#38bdf8" strokeDasharray="4,4" />
              <circle cx="120" cy="110" r="5" fill="#38bdf8" />
              <text x="120" y="25" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">Ice Point (0 °C)</text>
              <text x="120" y="205" fill="#38bdf8" fontSize="11" textAnchor="middle" fontFamily="monospace">X₀ = {calibX0}</text>

              {/* Upper Fixed Point marker */}
              <line x1="380" y1="30" x2="380" y2="190" stroke="#f43f5e" strokeDasharray="4,4" />
              <circle cx="380" cy="110" r="5" fill="#f43f5e" />
              <text x="380" y="25" fill="#f43f5e" fontSize="11" textAnchor="middle" fontWeight="bold">Steam Point (100 °C)</text>
              <text x="380" y="205" fill="#f43f5e" fontSize="11" textAnchor="middle" fontFamily="monospace">X₁₀₀ = {calibX100}</text>

              {/* Current Reading marker */}
              {(() => {
                const currentXPos = 120 + calibResults.fraction * 260;
                return (
                  <g>
                    <line x1={currentXPos} y1="40" x2={currentXPos} y2="180" stroke="#fbbf24" strokeWidth="2.5" />
                    <circle cx={currentXPos} cy="110" r="8" fill="#fbbf24" />
                    <text x={currentXPos} y="55" fill="#fbbf24" fontSize="12" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
                      X = {calibX}
                    </text>
                    <text x={currentXPos} y="135" fill="#fbbf24" fontSize="12" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
                      t_C = {calibResults.tC} °C
                    </text>
                  </g>
                );
              })()}
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Exam Calibration Rule:</span> For ANY faulty thermometer or arbitrary thermometric physical property (resistance, mercury length, thermoelectric EMF), the ratio <InlineMath math="\frac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}}" /> is strictly invariant!
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Sensor Parameters</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Ice Point Reading X₀:</span>
                  <span className="font-mono text-cyan-400">{calibX0}</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="40"
                  step="1"
                  value={calibX0}
                  onChange={(e) => setCalibX0(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Steam Point Reading X₁₀₀:</span>
                  <span className="font-mono text-rose-400">{calibX100}</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="150"
                  step="1"
                  value={calibX100}
                  onChange={(e) => setCalibX100(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Current Reading X:</span>
                  <span className="font-mono text-amber-400">{calibX}</span>
                </div>
                <input
                  type="range"
                  min={Math.min(calibX0 - 10, -30)}
                  max={Math.max(calibX100 + 10, 160)}
                  step="1"
                  value={calibX}
                  onChange={(e) => setCalibX(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs space-y-2">
                <div className="text-white/60 font-semibold">Calibrated Outputs:</div>
                <div className="grid grid-cols-2 gap-2 font-mono">
                  <div className="bg-black/30 p-2 rounded">Celsius: <span className="text-amber-400 font-bold">{calibResults.tC} °C</span></div>
                  <div className="bg-black/30 p-2 rounded">Kelvin: <span className="text-amber-400 font-bold">{calibResults.tK} K</span></div>
                  <div className="bg-black/30 p-2 rounded">Fahrenheit: <span className="text-amber-400 font-bold">{calibResults.tF} °F</span></div>
                  <div className="bg-black/30 p-2 rounded">Sensitivity: <span className="text-amber-400 font-bold">{calibResults.sensitivity} unit/°C</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 3: IDEAL GAS EQUATION (pV = nRT)                                */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'ideal_gas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Cylinder with Movable Piston & Gas Particles</span>
              <span className="text-amber-400 font-mono">p = \frac&#123;nRT&#125;&#123;V&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Cylinder walls */}
              <rect x="80" y="40" width="220" height="160" fill="none" stroke="#64748b" strokeWidth="4" />
              {/* Cylinder open top lines */}
              <line x1="80" y1="40" x2="300" y2="40" stroke="#080C1F" strokeWidth="6" />

              {/* Movable Piston Height mapped to Volume */}
              {(() => {
                // Map Volume 5L to 50L -> height 170 to 50
                const pistonY = 190 - (gasVolumeL / 50) * 140;
                return (
                  <g>
                    {/* Gas fill */}
                    <rect x="82" y={pistonY} width="216" height={198 - pistonY} fill="#f59e0b" fillOpacity="0.15" />
                    {/* Gas molecules simulation */}
                    <circle cx="120" cy={pistonY + 20} r="3" fill="#fbbf24" />
                    <circle cx="180" cy={pistonY + 35} r="3" fill="#fbbf24" />
                    <circle cx="240" cy={pistonY + 15} r="3" fill="#fbbf24" />
                    <circle cx="140" cy={pistonY + 60} r="3" fill="#fbbf24" />
                    <circle cx="210" cy={pistonY + 50} r="3" fill="#fbbf24" />
                    <circle cx="160" cy={pistonY + 80} r="3" fill="#fbbf24" />

                    {/* Piston head */}
                    <rect x="82" y={pistonY - 10} width="216" height="12" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1.5" />
                    {/* Piston Rod */}
                    <rect x="180" y={pistonY - 50} width="20" height="40" fill="#64748b" />
                    {/* Weight / Load on piston */}
                    <rect x="160" y={pistonY - 65} width="60" height="15" fill="#f43f5e" rx="3" />
                    <text x="190" y={pistonY - 54} fill="#fff" fontSize="9" textAnchor="middle" fontWeight="bold">LOAD (p)</text>
                  </g>
                );
              })()}

              {/* Gauge Meter on right */}
              <g transform="translate(350, 60)">
                <circle cx="60" cy="60" r="50" fill="#1e293b" stroke="#475569" strokeWidth="3" />
                <text x="60" y="45" fill="#94a3b8" fontSize="10" textAnchor="middle">PRESSURE</text>
                <text x="60" y="70" fill="#fbbf24" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  {gasResults.pKpa} kPa
                </text>
                <text x="60" y="85" fill="#94a3b8" fontSize="10" textAnchor="middle">
                  ({gasResults.pAtm} atm)
                </text>
              </g>

              <text x="190" y="225" fill="#94a3b8" fontSize="11" textAnchor="middle">
                Volume V = {gasVolumeL.toFixed(1)} L | Temp T = {gasTempK.toFixed(1)} K
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Gas Law Rule:</span> Always convert temperature to strict Kelvin before applying any ideal gas equation! Charles’s law and Boyle’s law fail completely if evaluated in Celsius.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Thermodynamic State Variables</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Temperature T:</span>
                  <span className="font-mono text-amber-400">{gasTempK.toFixed(0)} K ({Number((gasTempK - 273.15).toFixed(1))} °C)</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="600"
                  step="5"
                  value={gasTempK}
                  onChange={(e) => setGasTempK(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Volume V:</span>
                  <span className="font-mono text-cyan-400">{gasVolumeL.toFixed(1)} L</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="0.5"
                  value={gasVolumeL}
                  onChange={(e) => setGasVolumeL(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Amount of Substance n:</span>
                  <span className="font-mono text-purple-400">{gasMoles.toFixed(2)} mol</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={gasMoles}
                  onChange={(e) => setGasMoles(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Calculated Quantities:</div>
                <div className="text-amber-300">Absolute Pressure p = {gasResults.pKpa} kPa</div>
                <div className="text-cyan-300">Molar Volume V_m = {gasResults.molarVolL} L/mol</div>
                <div className="text-purple-300">Total Molecules N ≈ {gasResults.moleculesExp}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 4: LINEAR EXPANSION & THERMAL STRESS                            */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'linear_expansion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Rod Under Temperature Change ΔT</span>
              <span className="text-amber-400 font-mono">\Delta L = \alpha L_0 \Delta T</span>
            </div>
            <svg viewBox="0 0 500 220" className="w-full h-52">
              <rect width="500" height="220" fill="#080C1F" rx="8" />

              {/* Fixed Left Rigid Wall */}
              <rect x="50" y="30" width="16" height="160" fill="#475569" stroke="#94a3b8" />
              {/* Hatching for wall */}
              <line x1="40" y1="40" x2="50" y2="50" stroke="#64748b" />
              <line x1="40" y1="70" x2="50" y2="80" stroke="#64748b" />
              <line x1="40" y1="100" x2="50" y2="110" stroke="#64748b" />
              <line x1="40" y1="130" x2="50" y2="140" stroke="#64748b" />

              {/* Clamped Right Wall (conditional) */}
              {leIsClamped ? (
                <g>
                  <rect x="420" y="30" width="16" height="160" fill="#475569" stroke="#94a3b8" />
                  <text x="428" y="25" fill="#f43f5e" fontSize="10" textAnchor="middle" fontWeight="bold">RIGID CLAMP</text>
                </g>
              ) : (
                <text x="420" y="90" fill="#38bdf8" fontSize="10" textAnchor="middle">FREE EXPANSION</text>
              )}

              {/* Expanding Rod */}
              {(() => {
                const baseWidth = 320;
                // Exaggerate visual expansion for graphic clarity
                const visualExtra = leIsClamped ? 0 : Math.min(30, leResults.deltaL_mm * 10);
                return (
                  <g>
                    <rect x="66" y="90" width={baseWidth + visualExtra} height="40" fill="#f59e0b" stroke="#fbbf24" strokeWidth="2" rx="2" />
                    {/* Clamped Stress Arrows */}
                    {leIsClamped && (
                      <g>
                        <path d="M 120 110 L 80 110" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
                        <path d="M 370 110 L 410 110" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
                        <text x="230" y="115" fill="#fff" fontSize="12" textAnchor="middle" fontWeight="bold">
                          COMPRESSIVE STRESS σ = {leResults.stressMpa} MPa
                        </text>
                      </g>
                    )}
                    {!leIsClamped && (
                      <text x="230" y="115" fill="#080C1F" fontSize="12" textAnchor="middle" fontWeight="bold">
                        ΔL = +{leResults.deltaL_mm} mm
                      </text>
                    )}
                  </g>
                );
              })()}

              <text x="230" y="170" fill="#94a3b8" fontSize="11" textAnchor="middle">
                Material: {materials[leMat].name} (α = {leResults.alphaStr} K⁻¹)
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Thermal Stress Trap:</span> Notice that the thermal stress <InlineMath math="\sigma_{\text{th}} = Y\alpha\Delta T" /> is completely INDEPENDENT of the rod's initial length <InlineMath math="L_0" /> and cross-sectional area <InlineMath math="A" />! The compressive force <InlineMath math="F = A Y \alpha \Delta T" /> scales linearly with area.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Expansion Parameters</h4>

              {/* Material Selector */}
              <div>
                <label className="text-xs text-white/70 block mb-1">Select Material:</label>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {(Object.keys(materials) as (keyof typeof materials)[]).map((m) => (
                    <button
                      key={m}
                      onClick={() => setLeMat(m)}
                      className={`p-2 rounded-lg text-left border text-xs transition-all ${
                        leMat === m
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                          : 'bg-white/5 text-white/60 border-white/5 hover:border-white/20'
                      }`}
                    >
                      {materials[m].name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Temperature Change ΔT:</span>
                  <span className="font-mono text-amber-400">+{leDeltaT} K</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="150"
                  step="5"
                  value={leDeltaT}
                  onChange={(e) => setLeDeltaT(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Initial Length L₀:</span>
                  <span className="font-mono text-cyan-400">{leL0M.toFixed(1)} m</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={leL0M}
                  onChange={(e) => setLeL0M(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              {/* Clamping Toggle */}
              <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-xl border border-white/10 text-xs">
                <span className="text-white/80 font-medium">Clamped between Rigid Supports?</span>
                <button
                  onClick={() => setLeIsClamped(!leIsClamped)}
                  className={`px-3 py-1 rounded-lg font-bold transition-all ${
                    leIsClamped ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  }`}
                >
                  {leIsClamped ? 'Rigidly Clamped' : 'Free to Expand'}
                </button>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Expansion Calculations:</div>
                <div className="text-cyan-300">Elongation ΔL = +{leResults.deltaL_mm} mm</div>
                <div className="text-rose-300">Thermal Stress σ = {leResults.stressMpa} MPa</div>
                <div className="text-amber-300">Reaction Force F = {leResults.forceKn} kN</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 5: AREA & HOLE EXPANSION + DENSITY DROP                         */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'area_volume_expansion' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Superficial Expansion & Photographic Hole Magnification</span>
              <span className="text-amber-400 font-mono">\beta \approx 2\alpha, \quad \gamma \approx 3\alpha</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Expanding Plate with central hole */}
              <g transform="translate(80, 30)">
                <rect x="0" y="0" width="160" height="160" fill="#f59e0b" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="2" rx="4" />
                {/* Central circular hole */}
                <circle cx="80" cy="80" r="35" fill="#080C1F" stroke="#38bdf8" strokeWidth="2.5" />
                {/* Outward expansion arrows on hole perimeter */}
                <path d="M 80 40 L 80 25" stroke="#38bdf8" strokeWidth="2" />
                <path d="M 80 120 L 80 135" stroke="#38bdf8" strokeWidth="2" />
                <path d="M 40 80 L 25 80" stroke="#38bdf8" strokeWidth="2" />
                <path d="M 120 80 L 135 80" stroke="#38bdf8" strokeWidth="2" />
                <text x="80" y="84" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold">HOLE EXPANDS!</text>
              </g>

              {/* Explanatory callouts */}
              <g transform="translate(280, 50)">
                <text x="0" y="20" fill="#fbbf24" fontSize="13" fontWeight="bold">Photographic Rule:</text>
                <text x="0" y="45" fill="#e2e8f0" fontSize="11">Every dimension scales outward</text>
                <text x="0" y="65" fill="#e2e8f0" fontSize="11">Radius r: Δr = +{aveResults.deltaRCm} mm</text>
                <text x="0" y="90" fill="#38bdf8" fontSize="11">Hole Area: ΔA = +{aveResults.deltaHoleAreaCm2} cm²</text>
                <text x="0" y="120" fill="#f43f5e" fontSize="11">Density drops: -{aveResults.percentDrop}%</text>
                <text x="0" y="140" fill="#94a3b8" fontSize="10 font-mono">ρ_final = {aveResults.rhoFinal} kg/m³</text>
              </g>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Crucial IISER Exam Rule:</span> Heated metal never expands inward to fill a hole. The hole expands at the exact same percentage rate as if it were solid metal!
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Expansion & Hole Inputs</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Linear Coefficient α (×10⁻⁵ K⁻¹):</span>
                  <span className="font-mono text-amber-400">{aveAlphaE5}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3.0"
                  step="0.1"
                  value={aveAlphaE5}
                  onChange={(e) => setAveAlphaE5(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Temperature Rise ΔT:</span>
                  <span className="font-mono text-cyan-400">{aveDeltaT} °C</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="150"
                  step="5"
                  value={aveDeltaT}
                  onChange={(e) => setAveDeltaT(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Isotropic Relations:</div>
                <div className="text-amber-300">Area Coeff β ≈ 2α = {aveResults.betaStr} K⁻¹</div>
                <div className="text-cyan-300">Vol Coeff γ ≈ 3α = {aveResults.gammaStr} K⁻¹</div>
                <div className="text-rose-300">Density drop Δρ = {aveResults.percentDrop}%</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 6: SPECIFIC HEAT CAPACITY COMPARISON                            */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'specific_heat_comp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Equal Heat Added Q to Equal Masses m</span>
              <span className="text-amber-400 font-mono">\Delta T = \frac&#123;Q&#125;&#123;mc&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Substance 1 Bar */}
              <g transform="translate(80, 40)">
                <text x="50" y="15" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {heatCapacities[shcSub1].name}
                </text>
                <text x="50" y="30" fill="#94a3b8" fontSize="10" textAnchor="middle">
                  c₁ = {shcResults.c1} J/(kg K)
                </text>
                {/* Bar */}
                <rect x="25" y="45" width="50" height="130" fill="#1e293b" rx="4" />
                <rect
                  x="25"
                  y={175 - Math.min(130, shcResults.deltaT1 * 2.5)}
                  width="50"
                  height={Math.min(130, shcResults.deltaT1 * 2.5)}
                  fill="#38bdf8"
                  rx="4"
                />
                <text x="50" y="195" fill="#38bdf8" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  +{shcResults.deltaT1} °C
                </text>
              </g>

              {/* Substance 2 Bar */}
              <g transform="translate(280, 40)">
                <text x="50" y="15" fill="#f43f5e" fontSize="12" fontWeight="bold" textAnchor="middle">
                  {heatCapacities[shcSub2].name}
                </text>
                <text x="50" y="30" fill="#94a3b8" fontSize="10" textAnchor="middle">
                  c₂ = {shcResults.c2} J/(kg K)
                </text>
                <rect x="25" y="45" width="50" height="130" fill="#1e293b" rx="4" />
                <rect
                  x="25"
                  y={175 - Math.min(130, shcResults.deltaT2 * 2.5)}
                  width="50"
                  height={Math.min(130, shcResults.deltaT2 * 2.5)}
                  fill="#f43f5e"
                  rx="4"
                />
                <text x="50" y="195" fill="#f43f5e" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  +{shcResults.deltaT2} °C
                </text>
              </g>

              {/* Comparison callout */}
              <text x="250" y="225" fill="#fbbf24" fontSize="11" textAnchor="middle" fontWeight="bold">
                {heatCapacities[shcSub2].name} heats up {shcResults.ratio}× FASTER than {heatCapacities[shcSub1].name}!
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Water's High Specific Heat:</span> Water's immense specific heat (<InlineMath math="4184\text{ J/(kg K)}" />) means it absorbs tremendous heat with minimal temperature change, explaining sea breezes and its use as an engine coolant.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Comparison Parameters</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Heat Added Q:</span>
                  <span className="font-mono text-amber-400">{(shcHeatJ / 1000).toFixed(1)} kJ</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="30000"
                  step="1000"
                  value={shcHeatJ}
                  onChange={(e) => setShcHeatJ(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1">Substance 1:</label>
                <select
                  value={shcSub1}
                  onChange={(e) => setShcSub1(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white"
                >
                  {Object.keys(heatCapacities).map((s) => (
                    <option key={s} value={s} className="bg-[#080C1F]">{heatCapacities[s as keyof typeof heatCapacities].name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1">Substance 2:</label>
                <select
                  value={shcSub2}
                  onChange={(e) => setShcSub2(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs text-white"
                >
                  {Object.keys(heatCapacities).map((s) => (
                    <option key={s} value={s} className="bg-[#080C1F]">{heatCapacities[s as keyof typeof heatCapacities].name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 7: CALORIMETRY MIXER & WATER EQUIVALENT                         */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'calorimetry_mixer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Isolated Calorimeter Thermal Equilibrium</span>
              <span className="text-amber-400 font-mono">\sum Q = 0 \iff Q_&#123;\text&#123;lost&#125;&#125; = Q_&#123;\text&#123;gained&#125;&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Insulated Calorimeter Vessel */}
              <g transform="translate(140, 30)">
                {/* Outer casing */}
                <rect x="0" y="0" width="220" height="170" fill="#1e293b" stroke="#475569" strokeWidth="3" rx="8" />
                {/* Insulation layer */}
                <rect x="10" y="10" width="200" height="150" fill="#334155" rx="6" />
                {/* Inner copper calorimeter */}
                <rect x="25" y="25" width="170" height="130" fill="#78350f" fillOpacity="0.4" stroke="#d97706" strokeWidth="2" rx="4" />
                {/* Liquid mix */}
                <rect x="27" y="65" width="166" height="88" fill="#38bdf8" fillOpacity="0.3" />

                {/* Thermometer inserted */}
                <rect x="60" y="5" width="8" height="120" rx="4" fill="#64748b" />
                <rect x="62" y="70" width="4" height="55" fill="#f43f5e" />
                {/* Stirrer inserted */}
                <line x1="150" y1="5" x2="150" y2="130" stroke="#cbd5e1" strokeWidth="3" />
                <line x1="135" y1="130" x2="165" y2="130" stroke="#cbd5e1" strokeWidth="3" />

                {/* Temperature Readout */}
                <rect x="45" y="80" width="130" height="30" fill="#040611" rx="4" stroke="#fbbf24" />
                <text x="110" y="100" fill="#fbbf24" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  T_f = {calResults.Tf} °C
                </text>
              </g>

              <text x="250" y="225" fill="#94a3b8" fontSize="11" textAnchor="middle">
                Total Heat Exchanged = {calResults.heatExchangedJ} J | Vessel Absorption = {calResults.vesselHeatJ} J
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Water Equivalent Rule:</span> The water equivalent <InlineMath math="W = \frac{m_{\text{cal}} c_{\text{cal}}}{c_w}" /> allows treating the calorimeter container as if it were an extra mass <InlineMath math="W" /> of pure water.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Mixture Ingredients</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Hot Liquid m₁:</span>
                  <span className="font-mono text-rose-400">{calM1G} g at {calT1C} °C</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={calM1G}
                  onChange={(e) => setCalM1G(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Cold Liquid m₂:</span>
                  <span className="font-mono text-cyan-400">{calM2G} g at {calT2C} °C</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={calM2G}
                  onChange={(e) => setCalM2G(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Water Equivalent W:</span>
                  <span className="font-mono text-amber-400">{calVesselWG} g</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={calVesselWG}
                  onChange={(e) => setCalVesselWG(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Equilibrium Solution:</div>
                <div className="text-amber-300 font-bold text-sm">Final Temp T_f = {calResults.Tf} °C</div>
                <div className="text-cyan-300">Heat Exchanged: {calResults.heatExchangedJ} J</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 8: HEATING CURVE (ICE TO STEAM)                                 */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'heating_curve' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Piecewise Heating Curve for Water (-20°C to 120°C)</span>
              <span className="text-amber-400 font-mono">\text&#123;Plateaus at &#125; 0^\circ\text&#123;C, &#125; 100^\circ\text&#123;C</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Axes */}
              <line x1="60" y1="200" x2="460" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="20" x2="60" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="450" y="215" fill="#94a3b8" fontSize="10">Heat Q</text>
              <text x="45" y="25" fill="#94a3b8" fontSize="10">T (°C)</text>

              {/* Grid Lines & Axis Labels */}
              <line x1="55" y1="160" x2="460" y2="160" stroke="#334155" strokeDasharray="3,3" />
              <text x="35" y="164" fill="#38bdf8" fontSize="10" fontFamily="monospace">0°</text>

              <line x1="55" y1="60" x2="460" y2="60" stroke="#334155" strokeDasharray="3,3" />
              <text x="25" y="64" fill="#f43f5e" fontSize="10" fontFamily="monospace">100°</text>

              {/* Heating Profile Line */}
              {/* Point 0: (-20°C at Q=0) -> (60, 185) */}
              {/* Point 1: (0°C ice at Q1) -> (90, 160) */}
              {/* Point 2: (0°C water at Q1+Q2) -> (170, 160) Plateau (Fusion) */}
              {/* Point 3: (100°C water at Q1+Q2+Q3) -> (240, 60) */}
              {/* Point 4: (100°C steam at Q1+Q2+Q3+Q4) -> (420, 60) Plateau (Vaporization - much longer!) */}
              {/* Point 5: (120°C steam) -> (450, 35) */}
              <polyline
                points="60,185 90,160 170,160 240,60 420,60 450,35"
                fill="none"
                stroke="#64748b"
                strokeWidth="2.5"
              />

              {/* Labels on curve */}
              <text x="120" y="152" fill="#38bdf8" fontSize="9" fontWeight="bold">mL_f (Fusion)</text>
              <text x="300" y="52" fill="#f43f5e" fontSize="9" fontWeight="bold">mL_v (Vaporization)</text>

              {/* Current Operating Point marker */}
              {(() => {
                // Map current Q to coordinates
                const total = hcResults.totalQMax || 1;
                const progress = hcResults.currentQ_kJ / total;
                // Interpolate along polyline segments
                const px = 60 + progress * 390;
                // Height based on currentT (-20 to 120 -> 185 to 35)
                const py = 160 - (hcResults.currentT / 100) * 100;
                return (
                  <g>
                    <circle cx={px} cy={py} r="6" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
                    <line x1={px} y1={py} x2={px} y2="200" stroke="#fbbf24" strokeDasharray="2,2" />
                  </g>
                );
              })()}

              <text x="250" y="232" fill="#fbbf24" fontSize="11" textAnchor="middle" fontWeight="bold">
                T = {hcResults.currentT} °C | {hcResults.phase}
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">IISER Latent Heat Insight:</span> The boiling plateau (<InlineMath math="L_v = 2260\text{ kJ/kg}" />) is nearly 7× wider than the melting plateau (<InlineMath math="L_f = 334\text{ kJ/kg}" />) because boiling completely breaks intermolecular hydrogen bonds rather than merely loosening them!
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Add Heat Energy</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Heat Added Q:</span>
                  <span className="font-mono text-amber-400">{hcResults.currentQ_kJ} kJ / {hcResults.totalQMax} kJ</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={hcResults.totalQMax * 1000}
                  step="500"
                  value={hcHeatProgressJ}
                  onChange={(e) => setHcHeatProgressJ(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Mass of Water/Ice:</span>
                  <span className="font-mono text-cyan-400">{hcMassG} g</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={hcMassG}
                  onChange={(e) => setHcMassG(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Stage Thresholds:</div>
                <div className="text-blue-300">Ice Heating: Q₁ = {hcResults.Q1} kJ</div>
                <div className="text-cyan-300">Melting Ice: Q₂ = {hcResults.Q2} kJ</div>
                <div className="text-emerald-300">Water Heating: Q₃ = {hcResults.Q3} kJ</div>
                <div className="text-rose-300">Boiling Water: Q₄ = {hcResults.Q4} kJ</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 9: FOURIER CONDUCTION & COMPOSITE WALL                          */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'conduction_slab' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Steady 1D Conduction Across Composite Wall</span>
              <span className="text-amber-400 font-mono">\dot&#123;Q&#125; = \frac&#123;\Delta T&#125;&#123;R_1 + R_2&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Hot Reservoir on left */}
              <rect x="50" y="40" width="40" height="150" fill="#f43f5e" rx="4" />
              <text x="70" y="115" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">
                {fcTh1C}°
              </text>
              <text x="70" y="130" fill="#fff" fontSize="9" textAnchor="middle">HOT</text>

              {/* Slab 1 */}
              <rect x="90" y="40" width="140" height="150" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2" />
              <text x="160" y="80" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
                Slab 1 (k₁ = {fcK1})
              </text>
              <text x="160" y="100" fill="#94a3b8" fontSize="10" textAnchor="middle">
                R₁ = {fcResults.R1} K/W
              </text>

              {/* Slab 2 */}
              <rect x="230" y="40" width="140" height="150" fill="#fbbf24" fillOpacity="0.2" stroke="#fbbf24" strokeWidth="2" />
              <text x="300" y="80" fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle">
                Slab 2 (k₂ = {fcK2})
              </text>
              <text x="300" y="100" fill="#94a3b8" fontSize="10" textAnchor="middle">
                R₂ = {fcResults.R2} K/W
              </text>

              {/* Cold Reservoir on right */}
              <rect x="370" y="40" width="40" height="150" fill="#38bdf8" rx="4" />
              <text x="390" y="115" fill="#080C1F" fontSize="12" fontWeight="bold" textAnchor="middle">
                {fcTc2C}°
              </text>
              <text x="390" y="130" fill="#080C1F" fontSize="9" textAnchor="middle">COLD</text>

              {/* Interface Temperature callout */}
              <line x1="230" y1="20" x2="230" y2="200" stroke="#fff" strokeDasharray="3,3" />
              <text x="230" y="30" fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle">
                T_int = {fcResults.T_int} °C
              </text>

              {/* Heat current arrow */}
              <path d="M 120 160 L 340 160" stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrow)" />
              <text x="230" y="152" fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="middle">
                Heat Rate Q̇ = {fcResults.QdotW} W
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Ohm’s Law Analogy:</span> Thermal conduction is mathematically identical to electrical resistance: <InlineMath math="\dot{Q} = \frac{\Delta T}{R_{\text{th}}}" /> analogous to <InlineMath math="I = \frac{V}{R}" />! In series, resistances sum directly: <InlineMath math="R_{\text{total}} = R_1 + R_2" />.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Conduction Parameters</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Hot Temperature T_H:</span>
                  <span className="font-mono text-rose-400">{fcTh1C} °C</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="200"
                  step="5"
                  value={fcTh1C}
                  onChange={(e) => setFcTh1C(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Cold Temperature T_C:</span>
                  <span className="font-mono text-cyan-400">{fcTc2C} °C</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="40"
                  step="5"
                  value={fcTc2C}
                  onChange={(e) => setFcTc2C(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Conductivity Slab 1 (k₁):</span>
                  <span className="font-mono text-cyan-400">{fcK1} W/(m K)</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="400"
                  step="10"
                  value={fcK1}
                  onChange={(e) => setFcK1(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Conductivity Slab 2 (k₂):</span>
                  <span className="font-mono text-amber-400">{fcK2} W/(m K)</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={fcK2}
                  onChange={(e) => setFcK2(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Thermal Circuit Solution:</div>
                <div className="text-amber-300 font-bold">Interface Temp T_int = {fcResults.T_int} °C</div>
                <div className="text-cyan-300">Total Resistance R_tot = {fcResults.R_tot} K/W</div>
                <div className="text-emerald-300">Steady Heat Rate Q̇ = {fcResults.QdotW} W</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 10: STEFAN-BOLTZMANN RADIATION & WIEN DISPLACEMENT              */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'thermal_radiation' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Stefan-Boltzmann Fourth-Power Exchange & Wien's Law</span>
              <span className="text-amber-400 font-mono">P_&#123;\text&#123;net&#125;&#125; = \varepsilon\sigma A (T^4 - T_s^4)</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Radiating Sphere */}
              <circle cx="160" cy="110" r="55" fill="#f59e0b" fillOpacity="0.4" stroke="#fbbf24" strokeWidth="2" />
              <circle cx="160" cy="110" r="45" fill="#f43f5e" fillOpacity="0.6" />
              <text x="160" y="105" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle">
                T = {radResults.T_K} K
              </text>
              <text x="160" y="125" fill="#fff" fontSize="10" textAnchor="middle">
                ε = {radEmissivity}
              </text>

              {/* Radiation waves outwards */}
              <circle cx="160" cy="110" r="70" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4,4" />
              <circle cx="160" cy="110" r="85" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />

              {/* Ambient Container boundary */}
              <rect x="30" y="20" width="260" height="180" fill="none" stroke="#475569" strokeWidth="2" rx="8" />
              <text x="50" y="38" fill="#94a3b8" fontSize="10 font-mono">Surroundings T_s = {radResults.Ts_K} K</text>

              {/* Readout panel on right */}
              <g transform="translate(310, 40)">
                <text x="0" y="20" fill="#fbbf24" fontSize="13" fontWeight="bold">Net Radiant Power:</text>
                <text x="0" y="45" fill="#fff" fontSize="16" fontWeight="bold" fontFamily="monospace">
                  {radResults.P_netW} W
                </text>

                <text x="0" y="75" fill="#94a3b8" fontSize="11">Linear Approx (4εσAT_s³ΔT):</text>
                <text x="0" y="95" fill="#38bdf8" fontSize="13" fontFamily="monospace">
                  {radResults.P_approxW} W ({radResults.errorPercent}% error)
                </text>

                <text x="0" y="125" fill="#fbbf24" fontSize="11">Wien Peak Wavelength λ_max:</text>
                <text x="0" y="145" fill="#a78bfa" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  {radResults.lambdaMaxUm} µm
                </text>
                <text x="0" y="165" fill="#a78bfa" fontSize="10">Band: {radResults.spectralBand}</text>
              </g>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">IISER Radiation Warning:</span> Never plug Celsius temperatures into <InlineMath math="T^4 - T_s^4" />! The linearized approximation is valid ONLY when <InlineMath math="\Delta T \ll T_s" /> (error exceeds 10% for large temperature drops).
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Radiation Parameters</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Body Temperature:</span>
                  <span className="font-mono text-amber-400">{radTempC} °C ({radResults.T_K} K)</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={radTempC}
                  onChange={(e) => setRadTempC(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Surroundings Temp T_s:</span>
                  <span className="font-mono text-cyan-400">{radSurrTempC} °C ({radResults.Ts_K} K)</span>
                </div>
                <input
                  type="range"
                  min="-20"
                  max="100"
                  step="5"
                  value={radSurrTempC}
                  onChange={(e) => setRadSurrTempC(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Emissivity ε:</span>
                  <span className="font-mono text-purple-400">{radEmissivity}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={radEmissivity}
                  onChange={(e) => setRadEmissivity(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 11: NEWTON'S LAW OF COOLING & EXPONENTIAL DECAY                 */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'newton_cooling' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Exponential Temperature Decay Curve</span>
              <span className="text-amber-400 font-mono">T(t) = T_s + (T_0 - T_s) e^&#123;-\lambda t&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Axes */}
              <line x1="60" y1="200" x2="460" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="20" x2="60" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="450" y="215" fill="#94a3b8" fontSize="10">Time t</text>
              <text x="45" y="25" fill="#94a3b8" fontSize="10">T (°C)</text>

              {/* Ambient Asymptote */}
              <line x1="55" y1="160" x2="460" y2="160" stroke="#38bdf8" strokeDasharray="4,4" strokeWidth="1.5" />
              <text x="410" y="152" fill="#38bdf8" fontSize="10" fontFamily="monospace">
                Ambient T_s = {ncTsC}°C
              </text>

              {/* Initial Temperature marker */}
              <circle cx="60" cy="50" r="5" fill="#f43f5e" />
              <text x="40" y="55" fill="#f43f5e" fontSize="10" fontFamily="monospace">T₀</text>

              {/* Exponential Decay Curve */}
              {/* Path from (60, 50) approaching y=160 asymptotically */}
              <path
                d="M 60 50 Q 150 140 450 158"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.5"
              />

              {/* Current time operating point */}
              {(() => {
                const maxTime = 40;
                const tx = 60 + (ncTimeMin / maxTime) * 380;
                // Temperature position
                const ty = 160 - (ncResults.theta_t / ncResults.theta0) * 110;
                return (
                  <g>
                    <circle cx={tx} cy={ty} r="6" fill="#f43f5e" stroke="#fff" strokeWidth="2" />
                    <line x1={tx} y1={ty} x2={tx} y2="200" stroke="#f43f5e" strokeDasharray="2,2" />
                    <text x={tx} y={ty - 10} fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      {ncResults.T_t} °C
                    </text>
                  </g>
                );
              })()}

              <text x="250" y="232" fill="#94a3b8" fontSize="11" textAnchor="middle">
                Time Constant τ = {ncResults.tauMin} min | Half-life t_half = {ncResults.tHalfMin} min
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Asymptotic Approach:</span> Notice that the temperature curve NEVER crosses the ambient line at any finite time. As <InlineMath math="t \to \infty" />, <InlineMath math="T(t) \to T_s" />. It is the EXCESS temperature that halves every <InlineMath math="t_{\text{half}}" />!
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Cooling Dynamics</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Elapsed Time t:</span>
                  <span className="font-mono text-amber-400">{ncTimeMin.toFixed(1)} min</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="0.5"
                  value={ncTimeMin}
                  onChange={(e) => setNcTimeMin(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Initial Temp T₀:</span>
                  <span className="font-mono text-rose-400">{ncT0C} °C</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="95"
                  step="1"
                  value={ncT0C}
                  onChange={(e) => setNcT0C(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Cooling Constant λ:</span>
                  <span className="font-mono text-cyan-400">{ncLambdaMin.toFixed(3)} min⁻¹</span>
                </div>
                <input
                  type="range"
                  min="0.02"
                  max="0.25"
                  step="0.01"
                  value={ncLambdaMin}
                  onChange={(e) => setNcLambdaMin(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Instantaneous Status:</div>
                <div className="text-amber-300 font-bold">Current Temp T(t) = {ncResults.T_t} °C</div>
                <div className="text-cyan-300">Excess θ(t) = {ncResults.theta_t} °C</div>
                <div className="text-rose-300">Cooling Rate = {ncResults.rateOfCooling} °C/min</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
