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
  Maximize2
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type VisMode =
  | 'hydrostatic_pressure'
  | 'hydraulic_lift'
  | 'continuity_flow'
  | 'bernoulli_venturi'
  | 'torricelli_efflux'
  | 'viscous_shear'
  | 'stokes_terminal'
  | 'poiseuille_pipe'
  | 'drop_vs_bubble'
  | 'capillary_tube';

export function InteractiveFluidsVisualizer() {
  const [activeMode, setActiveMode] = useState<VisMode>('bernoulli_venturi');

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 1: Hydrostatic Pressure at Depth
  // ──────────────────────────────────────────────────────────────────────────
  const [hpDepthM, setHpDepthM] = useState(10.0); // m
  const [hpFluidType, setHpFluidType] = useState<'water' | 'seawater' | 'mercury' | 'oil'>('water');
  const [hpAtmKpa, setHpAtmKpa] = useState(101.325); // kPa

  const hpFluidDensities = {
    water: { name: 'Fresh Water', rho: 1000 },
    seawater: { name: 'Seawater', rho: 1025 },
    mercury: { name: 'Mercury (Hg)', rho: 13600 },
    oil: { name: 'Mineral Oil', rho: 850 }
  };

  const hpResults = useMemo(() => {
    const rho = hpFluidDensities[hpFluidType].rho;
    const g = 9.80665;
    const pAtmPa = hpAtmKpa * 1000;
    const pGaugePa = rho * g * hpDepthM;
    const pAbsPa = pAtmPa + pGaugePa;
    const pAbsAtm = pAbsPa / 101325;
    const pressureHeadM = pGaugePa / (rho * g);

    return {
      rho,
      pGaugeKpa: Number((pGaugePa / 1000).toFixed(2)),
      pAbsKpa: Number((pAbsPa / 1000).toFixed(2)),
      pAbsAtm: Number(pAbsAtm.toFixed(2)),
      pressureHeadM: Number(pressureHeadM.toFixed(2))
    };
  }, [hpDepthM, hpFluidType, hpAtmKpa]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 2: Hydraulic Lift & Pascal's Law
  // ──────────────────────────────────────────────────────────────────────────
  const [hlForce1N, setHlForce1N] = useState(150); // N
  const [hlDiam1Cm, setHlDiam1Cm] = useState(4.0); // cm
  const [hlDiam2Cm, setHlDiam2Cm] = useState(20.0); // cm
  const [hlStroke1Cm, setHlStroke1Cm] = useState(20.0); // cm

  const hlResults = useMemo(() => {
    const d1M = hlDiam1Cm * 1e-2;
    const d2M = hlDiam2Cm * 1e-2;
    const a1M2 = (Math.PI * d1M * d1M) / 4;
    const a2M2 = (Math.PI * d2M * d2M) / 4;
    const stroke1M = hlStroke1Cm * 1e-2;

    const areaRatio = a2M2 / a1M2;
    const force2N = hlForce1N * areaRatio;
    const stroke2M = stroke1M / areaRatio;
    const stroke2Cm = stroke2M * 100;
    const workInJ = hlForce1N * stroke1M;
    const workOutJ = force2N * stroke2M;
    const pressureKpa = (hlForce1N / a1M2) / 1000;

    return {
      areaRatio: Number(areaRatio.toFixed(2)),
      force2N: Number(force2N.toFixed(1)),
      stroke2Cm: Number(stroke2Cm.toFixed(3)),
      stroke2Mm: Number((stroke2Cm * 10).toFixed(2)),
      workJ: Number(workInJ.toFixed(2)),
      pressureKpa: Number(pressureKpa.toFixed(2)),
      liftMassKg: Number((force2N / 9.8).toFixed(1))
    };
  }, [hlForce1N, hlDiam1Cm, hlDiam2Cm, hlStroke1Cm]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 3: Streamline Flow & Continuity
  // ──────────────────────────────────────────────────────────────────────────
  const [cfDiam1Cm, setCfDiam1Cm] = useState(6.0); // cm
  const [cfDiam2Cm, setCfDiam2Cm] = useState(3.0); // cm
  const [cfVel1Ms, setCfVel1Ms] = useState(2.0); // m/s
  const [cfFluidRho, setCfFluidRho] = useState(1000); // kg/m³

  const cfResults = useMemo(() => {
    const d1M = cfDiam1Cm * 1e-2;
    const d2M = cfDiam2Cm * 1e-2;
    const a1M2 = (Math.PI * d1M * d1M) / 4;
    const a2M2 = (Math.PI * d2M * d2M) / 4;

    const vel2Ms = cfVel1Ms * (a1M2 / a2M2);
    const flowRateM3s = a1M2 * cfVel1Ms;
    const flowRateLps = flowRateM3s * 1000;
    const massFlowRateKgs = flowRateM3s * cfFluidRho;
    const speedRatio = a1M2 / a2M2;

    return {
      a1Cm2: Number((a1M2 * 1e4).toFixed(2)),
      a2Cm2: Number((a2M2 * 1e4).toFixed(2)),
      vel2Ms: Number(vel2Ms.toFixed(2)),
      speedRatio: Number(speedRatio.toFixed(2)),
      flowRateLps: Number(flowRateLps.toFixed(3)),
      massFlowRateKgs: Number(massFlowRateKgs.toFixed(3))
    };
  }, [cfDiam1Cm, cfDiam2Cm, cfVel1Ms, cfFluidRho]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 4: Bernoulli & Venturi Tube
  // ──────────────────────────────────────────────────────────────────────────
  const [bvDiam1Cm, setBvDiam1Cm] = useState(8.0); // cm
  const [bvDiam2Cm, setBvDiam2Cm] = useState(4.0); // cm
  const [bvVel1Ms, setBvVel1Ms] = useState(1.5); // m/s
  const [bvP1Kpa, setBvP1Kpa] = useState(150.0); // kPa
  const [bvRho, setBvRho] = useState(1000); // kg/m³

  const bvResults = useMemo(() => {
    const d1M = bvDiam1Cm * 1e-2;
    const d2M = bvDiam2Cm * 1e-2;
    const a1M2 = (Math.PI * d1M * d1M) / 4;
    const a2M2 = (Math.PI * d2M * d2M) / 4;

    const vel2Ms = bvVel1Ms * (a1M2 / a2M2);
    const dynamicP1Pa = 0.5 * bvRho * bvVel1Ms * bvVel1Ms;
    const dynamicP2Pa = 0.5 * bvRho * vel2Ms * vel2Ms;
    const deltaDynamicPa = dynamicP2Pa - dynamicP1Pa;

    const p1Pa = bvP1Kpa * 1000;
    const p2Pa = p1Pa - deltaDynamicPa;
    const deltaPKpa = deltaDynamicPa / 1000;
    const p2Kpa = p2Pa / 1000;

    // Manometer differential height in water column
    const deltaHWaterCm = (deltaDynamicPa / (bvRho * 9.80665)) * 100;

    // Stagnation pressure
    const pStagKpa = (p1Pa + dynamicP1Pa) / 1000;

    return {
      vel2Ms: Number(vel2Ms.toFixed(2)),
      dynamicP1Kpa: Number((dynamicP1Pa / 1000).toFixed(2)),
      dynamicP2Kpa: Number((dynamicP2Pa / 1000).toFixed(2)),
      p2Kpa: Number(p2Kpa.toFixed(2)),
      deltaPKpa: Number(deltaPKpa.toFixed(2)),
      deltaHWaterCm: Number(deltaHWaterCm.toFixed(1)),
      pStagKpa: Number(pStagKpa.toFixed(2))
    };
  }, [bvDiam1Cm, bvDiam2Cm, bvVel1Ms, bvP1Kpa, bvRho]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 5: Torricelli Efflux & Projectile Range
  // ──────────────────────────────────────────────────────────────────────────
  const [teTankHeightH, setTeTankHeightH] = useState(10.0); // m
  const [teOrificeDepthH, setTeOrificeDepthH] = useState(5.0); // m

  const teResults = useMemo(() => {
    const H = teTankHeightH;
    const h = Math.min(H, Math.max(0.1, teOrificeDepthH));
    const elevation = H - h;
    const g = 9.80665;

    const effluxSpeed = Math.sqrt(2 * g * h);
    const fallTime = Math.sqrt((2 * elevation) / g);
    const horizontalRange = 2 * Math.sqrt(h * elevation);
    const maxRange = H;
    const optimalDepth = H / 2;

    return {
      h: Number(h.toFixed(2)),
      elevation: Number(elevation.toFixed(2)),
      effluxSpeed: Number(effluxSpeed.toFixed(2)),
      fallTime: Number(fallTime.toFixed(2)),
      range: Number(horizontalRange.toFixed(2)),
      maxRange: Number(maxRange.toFixed(2)),
      optimalDepth: Number(optimalDepth.toFixed(2)),
      isOptimal: Math.abs(h - optimalDepth) < 0.2
    };
  }, [teTankHeightH, teOrificeDepthH]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 6: Viscosity & Laminar Couette Shear Flow
  // ──────────────────────────────────────────────────────────────────────────
  const [vsAreaM2, setVsAreaM2] = useState(0.25); // m²
  const [vsGapMm, setVsGapMm] = useState(1.0); // mm
  const [vsSpeedMs, setVsSpeedMs] = useState(0.5); // m/s
  const [vsEtaPas, setVsEtaPas] = useState(0.80); // Pa·s (motor oil)

  const vsResults = useMemo(() => {
    const dM = Math.max(1e-5, vsGapMm * 1e-3);
    const velGrad = vsSpeedMs / dM;
    const shearStressPa = vsEtaPas * velGrad;
    const forceN = shearStressPa * vsAreaM2;
    const powerW = forceN * vsSpeedMs;

    return {
      velGrad: Number(velGrad.toFixed(1)),
      shearStressPa: Number(shearStressPa.toFixed(1)),
      forceN: Number(forceN.toFixed(2)),
      powerW: Number(powerW.toFixed(2))
    };
  }, [vsAreaM2, vsGapMm, vsSpeedMs, vsEtaPas]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 7: Stokes' Drag & Terminal Settling Velocity
  // ──────────────────────────────────────────────────────────────────────────
  const [stRadiusMm, setStRadiusMm] = useState(1.0); // mm
  const [stRhoSolid, setStRhoSolid] = useState(7800); // kg/m³ (steel)
  const [stRhoFluid, setStRhoFluid] = useState(1260); // kg/m³ (glycerin)
  const [stEtaPas, setStEtaPas] = useState(1.0); // Pa·s

  const stResults = useMemo(() => {
    const rM = stRadiusMm * 1e-3;
    const g = 9.80665;
    const volM3 = (4 / 3) * Math.PI * Math.pow(rM, 3);
    const massKg = volM3 * stRhoSolid;
    const weightN = massKg * g;
    const buoyantN = volM3 * stRhoFluid * g;

    // Terminal velocity
    const vtMs = (2 / 9) * (Math.pow(rM, 2) * (stRhoSolid - stRhoFluid) * g) / stEtaPas;
    const vtCms = vtMs * 100;

    // Stokes Drag at terminal velocity
    const dragN = 6 * Math.PI * stEtaPas * rM * Math.abs(vtMs);

    // Particle Reynolds number
    const rep = (stRhoFluid * Math.abs(vtMs) * (2 * rM)) / stEtaPas;

    return {
      weightMn: Number((weightN * 1000).toFixed(3)),
      buoyantMn: Number((buoyantN * 1000).toFixed(3)),
      dragMn: Number((dragN * 1000).toFixed(3)),
      vtCms: Number(vtCms.toFixed(2)),
      vtMs: Number(vtMs.toFixed(4)),
      rep: Number(rep.toFixed(4)),
      isStokesValid: rep < 1.0,
      isRising: stRhoSolid < stRhoFluid
    };
  }, [stRadiusMm, stRhoSolid, stRhoFluid, stEtaPas]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 8: Poiseuille Laminar Pipe Flow
  // ──────────────────────────────────────────────────────────────────────────
  const [ppRadiusMm, setPpRadiusMm] = useState(1.0); // mm
  const [ppLengthM, setPpLengthM] = useState(1.0); // m
  const [ppDeltaPKpa, setPpDeltaPKpa] = useState(5.0); // kPa
  const [ppEtaPas, setPpEtaPas] = useState(1.0e-3); // Pa·s (water)

  const ppResults = useMemo(() => {
    const rM = ppRadiusMm * 1e-3;
    const deltaPPa = ppDeltaPKpa * 1000;
    const r4 = Math.pow(rM, 4);

    const dischargeM3s = (Math.PI * r4 * deltaPPa) / (8 * ppEtaPas * ppLengthM);
    const dischargeMls = dischargeM3s * 1e6;
    const dischargeLpm = dischargeM3s * 60000;

    const areaM2 = Math.PI * rM * rM;
    const meanVelMs = dischargeM3s / areaM2;
    const maxCenterVelMs = 2 * meanVelMs;

    const hydRes = (8 * ppEtaPas * ppLengthM) / (Math.PI * r4);

    // 10% radius reduction comparison
    const rConstricted = rM * 0.9;
    const dischargeConstricted = (Math.PI * Math.pow(rConstricted, 4) * deltaPPa) / (8 * ppEtaPas * ppLengthM);
    const dropPercent = (1 - dischargeConstricted / dischargeM3s) * 100;

    return {
      dischargeMls: Number(dischargeMls.toFixed(3)),
      dischargeLpm: Number(dischargeLpm.toFixed(4)),
      meanVelMs: Number(meanVelMs.toFixed(3)),
      maxCenterVelMs: Number(maxCenterVelMs.toFixed(3)),
      hydResSci: hydRes.toExponential(2),
      dropPercent: Number(dropPercent.toFixed(1))
    };
  }, [ppRadiusMm, ppLengthM, ppDeltaPKpa, ppEtaPas]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 9: Surface Tension (Drop vs Soap Bubble)
  // ──────────────────────────────────────────────────────────────────────────
  const [dbRadiusMm, setDbRadiusMm] = useState(1.0); // mm
  const [dbGammaNm, setDbGammaNm] = useState(0.072); // N/m (water)
  const [dbType, setDbType] = useState<'drop' | 'bubble' | 'cavity'>('bubble');

  const dbResults = useMemo(() => {
    const rM = Math.max(1e-5, dbRadiusMm * 1e-3);
    const pAtm = 101325; // Pa

    let interfaces = 1;
    let excessPPa = (2 * dbGammaNm) / rM;
    let label = 'Liquid Drop in Air';

    if (dbType === 'bubble') {
      interfaces = 2;
      excessPPa = (4 * dbGammaNm) / rM;
      label = 'Hollow Soap Bubble in Air';
    } else if (dbType === 'cavity') {
      interfaces = 1;
      excessPPa = (2 * dbGammaNm) / rM;
      label = 'Air Bubble Inside Liquid';
    }

    const absInternalPPa = pAtm + excessPPa;
    const areaM2 = 4 * Math.PI * rM * rM;
    const surfaceEnergyUj = interfaces * dbGammaNm * areaM2 * 1e6; // microJoules

    // Paradox comparison with double size bubble
    const doubleRadiusR = rM * 2;
    const doubleRadiusExcessP = (interfaces === 2 ? 4 : 2) * dbGammaNm / doubleRadiusR;

    return {
      label,
      interfaces,
      excessPPa: Number(excessPPa.toFixed(1)),
      absInternalKpa: Number((absInternalPPa / 1000).toFixed(3)),
      surfaceEnergyUj: Number(surfaceEnergyUj.toFixed(2)),
      doubleRadiusExcessP: Number(doubleRadiusExcessP.toFixed(1)),
      pressureRatio: Number((excessPPa / doubleRadiusExcessP).toFixed(1))
    };
  }, [dbRadiusMm, dbGammaNm, dbType]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 10: Capillary Rise & Jurin's Law
  // ──────────────────────────────────────────────────────────────────────────
  const [crRadiusMm, setCrRadiusMm] = useState(0.25); // mm
  const [crThetaDeg, setCrThetaDeg] = useState(0); // deg (pure water on glass)
  const [crGammaNm, setCrGammaNm] = useState(0.073); // N/m
  const [crRho, setCrRho] = useState(1000); // kg/m³
  const [crAvailableLenCm, setCrAvailableLenCm] = useState(8.0); // cm

  const crResults = useMemo(() => {
    const rM = crRadiusMm * 1e-3;
    const thetaRad = (crThetaDeg * Math.PI) / 180;
    const cosTheta = Math.cos(thetaRad);
    const g = 9.80665;

    // Jurin's theoretical height
    const hTheoreticalM = (2 * crGammaNm * cosTheta) / (crRho * g * rM);
    const hTheoreticalCm = hTheoreticalM * 100;

    // Meniscus radius of curvature
    const rMeniscusMm = Math.abs(cosTheta) > 1e-4 ? crRadiusMm / Math.abs(cosTheta) : 999;

    // Insufficient length check
    const isInsufficient = hTheoreticalCm > 0 && crAvailableLenCm < hTheoreticalCm;
    let actualHeightCm = hTheoreticalCm;
    let effectiveMeniscusR = rMeniscusMm;

    if (isInsufficient) {
      actualHeightCm = crAvailableLenCm;
      effectiveMeniscusR = (hTheoreticalCm / crAvailableLenCm) * rMeniscusMm;
    }

    const isDepression = cosTheta < -1e-4;

    return {
      hTheoreticalCm: Number(hTheoreticalCm.toFixed(2)),
      actualHeightCm: Number(actualHeightCm.toFixed(2)),
      rMeniscusMm: Number(rMeniscusMm.toFixed(3)),
      effectiveMeniscusR: Number(effectiveMeniscusR.toFixed(3)),
      isInsufficient,
      isDepression,
      nature: isDepression ? 'Capillary Depression (Non-wetting)' : 'Capillary Rise (Wetting)'
    };
  }, [crRadiusMm, crThetaDeg, crGammaNm, crRho, crAvailableLenCm]);

  return (
    <div className="w-full bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 text-white space-y-6 shadow-2xl">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            <span>Interactive Laboratory</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading mt-0.5">
            Fluid Mechanics &amp; Dynamics Interactive Laboratory
          </h3>
          <p className="text-xs text-white/60">
            Real-time interactive simulations of hydrostatic pressure, hydraulic multipliers, continuity, Bernoulli's Venturi effect, Torricelli efflux, Stokes drag, Poiseuille flow, and capillarity.
          </p>
        </div>

        {/* Quick Mode Badge */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            {activeMode.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      {/* Mode Selection Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: 'bernoulli_venturi', label: '1. Venturi & Bernoulli', icon: Waves },
          { id: 'torricelli_efflux', label: '2. Torricelli Efflux', icon: Droplet },
          { id: 'continuity_flow', label: '3. Continuity Equation', icon: ArrowRight },
          { id: 'hydrostatic_pressure', label: '4. Hydrostatic Depth', icon: Gauge },
          { id: 'hydraulic_lift', label: '5. Hydraulic Lift (Pascal)', icon: Scale },
          { id: 'stokes_terminal', label: '6. Stokes Drag & v_t', icon: CircleDot },
          { id: 'poiseuille_pipe', label: '7. Poiseuille Flow (r⁴)', icon: Sliders },
          { id: 'viscous_shear', label: '8. Viscous Shear Stress', icon: Layers },
          { id: 'drop_vs_bubble', label: '9. Drop vs Bubble (2γ/r)', icon: Droplet },
          { id: 'capillary_tube', label: "10. Jurin's Capillary Rise", icon: Zap }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveMode(item.id as VisMode)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left cursor-pointer border ${
                isActive
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                  : 'bg-white/[0.02] text-white/70 hover:text-white border-white/5 hover:border-white/10'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-400' : 'text-white/40'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── MODE 1: BERNOULLI & VENTURI TUBE (High Priority) ─────────────── */}
      {activeMode === 'bernoulli_venturi' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* SVG Interactive Venturi Diagram */}
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>VENTURI PRESSURE-SPEED COUPLING</span>
                <span className="text-amber-400">p₁ + ½ρv₁² = p₂ + ½ρv₂²</span>
              </div>

              <svg viewBox="0 0 540 240" className="w-full h-auto drop-shadow-lg">
                <defs>
                  <linearGradient id="fluidFlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id="manometerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0369a1" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="30" y1="170" x2="510" y2="170" stroke="#334155" strokeDasharray="4,4" />

                {/* Outer Venturi Tube Walls */}
                {/* Top Contour */}
                <path
                  d="M 40 110 L 180 110 Q 220 110 250 140 L 290 140 Q 320 110 360 110 L 500 110"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="4"
                />
                {/* Bottom Contour */}
                <path
                  d="M 40 230 L 180 230 Q 220 230 250 200 L 290 200 Q 320 230 360 230 L 500 230"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="4"
                />

                {/* Fluid Body */}
                <path
                  d="M 40 112 L 180 112 Q 220 112 250 142 L 290 142 Q 320 112 360 112 L 500 112 L 500 228 L 360 228 Q 320 228 290 198 L 250 198 Q 220 228 180 228 L 40 228 Z"
                  fill="url(#fluidFlow)"
                />

                {/* Streamlines inside tube */}
                <path d="M 40 135 L 180 135 Q 220 135 250 152 L 290 152 Q 320 135 360 135 L 500 135" fill="none" stroke="#e0f2fe" strokeWidth="1.5" strokeDasharray="6,4" />
                <path d="M 40 170 L 180 170 L 250 170 L 290 170 L 360 170 L 500 170" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="8,4" />
                <path d="M 40 205 L 180 205 Q 220 205 250 188 L 290 188 Q 320 205 360 205 L 500 205" fill="none" stroke="#e0f2fe" strokeWidth="1.5" strokeDasharray="6,4" />

                {/* Velocity vectors */}
                {/* Section 1 inlet vector */}
                <line x1="100" y1="170" x2="140" y2="170" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow)" />
                <polygon points="145,170 135,165 135,175" fill="#f59e0b" />
                <text x="95" y="195" fill="#f59e0b" fontSize="11" fontFamily="monospace">v₁ = {bvVel1Ms} m/s</text>

                {/* Throat vector (longer, faster) */}
                <line x1="255" y1="170" x2="285" y2="170" stroke="#f59e0b" strokeWidth="4" />
                <polygon points="290,170 280,164 280,176" fill="#f59e0b" />
                <text x="250" y="190" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">v₂ = {bvResults.vel2Ms} m/s</text>

                {/* Vertical Manometer Tubes */}
                {/* Manometer 1 (Inlet) */}
                <rect x="120" y="25" width="20" height="85" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                {/* Fluid Column 1 (High pressure -> High column) */}
                <rect x="122" y="45" width="16" height="65" fill="url(#manometerGrad)" />
                <line x1="115" y1="45" x2="145" y2="45" stroke="#38bdf8" strokeWidth="2" />
                <text x="80" y="40" fill="#38bdf8" fontSize="11" fontFamily="monospace">h₁ (High p₁)</text>

                {/* Manometer 2 (Throat - Lower pressure -> Lower column) */}
                <rect x="260" y="25" width="20" height="115" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                {/* Fluid Column 2 (Lower liquid height because p₂ is low!) */}
                <rect x="262" y="85" width="16" height="55" fill="url(#manometerGrad)" />
                <line x1="255" y1="85" x2="285" y2="85" stroke="#38bdf8" strokeWidth="2" />
                <text x="290" y="80" fill="#f43f5e" fontSize="11" fontFamily="monospace">h₂ (Low p₂!)</text>

                {/* Differential height Δh bracket */}
                <line x1="145" y1="45" x2="255" y2="45" stroke="#f43f5e" strokeDasharray="3,3" />
                <line x1="255" y1="45" x2="255" y2="85" stroke="#f43f5e" strokeWidth="2" />
                <text x="260" y="65" fill="#f43f5e" fontSize="10" fontFamily="monospace" fontWeight="bold">Δh = {bvResults.deltaHWaterCm} cm</text>

                {/* Callout annotations */}
                <text x="60" y="220" fill="#94a3b8" fontSize="10">Wide Inlet A₁</text>
                <text x="250" y="215" fill="#94a3b8" fontSize="10">Throat A₂</text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">IISER Core Insight:</span> In horizontal streamline flow, where the pipe constricts to throat area <InlineMath math="A_2" />, continuity forces velocity to surge to <InlineMath math="v_2 > v_1" />. By Bernoulli’s conservation law, kinetic energy density jumps by <InlineMath math="\frac{1}{2}\rho(v_2^2 - v_1^2)" />, causing static pressure <InlineMath math="p_2" /> to drop sharply!
              </div>
            </div>

            {/* Controls & Numerical Readouts */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Venturi Parameters</span>
                </h4>

                {/* Sliders */}
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Inlet Diameter D₁:</span>
                      <span className="font-mono text-amber-400">{bvDiam1Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="5.0"
                      max="12.0"
                      step="0.5"
                      value={bvDiam1Cm}
                      onChange={(e) => setBvDiam1Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Throat Diameter D₂:</span>
                      <span className="font-mono text-amber-400">{bvDiam2Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="2.0"
                      max={Math.max(2.5, bvDiam1Cm - 1.0)}
                      step="0.5"
                      value={bvDiam2Cm}
                      onChange={(e) => setBvDiam2Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Inlet Flow Velocity v₁:</span>
                      <span className="font-mono text-amber-400">{bvVel1Ms.toFixed(2)} m/s</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="4.0"
                      step="0.1"
                      value={bvVel1Ms}
                      onChange={(e) => setBvVel1Ms(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Inlet Static Pressure p₁:</span>
                      <span className="font-mono text-amber-400">{bvP1Kpa.toFixed(1)} kPa</span>
                    </div>
                    <input
                      type="range"
                      min="110"
                      max="250"
                      step="5"
                      value={bvP1Kpa}
                      onChange={(e) => setBvP1Kpa(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Readout Cards */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Throat Velocity v₂</div>
                    <div className="text-base font-bold font-mono text-amber-400">{bvResults.vel2Ms} m/s</div>
                    <div className="text-[10px] text-white/40">Continuity (D₁/D₂)²</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Static Pressure Drop Δp</div>
                    <div className="text-base font-bold font-mono text-rose-400">{bvResults.deltaPKpa} kPa</div>
                    <div className="text-[10px] text-white/40">p₁ - p₂</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Throat Pressure p₂</div>
                    <div className="text-base font-bold font-mono text-sky-400">{bvResults.p2Kpa} kPa</div>
                    <div className="text-[10px] text-white/40">Reduced static head</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Stagnation Pressure</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{bvResults.pStagKpa} kPa</div>
                    <div className="text-[10px] text-white/40">p₁ + ½ρv₁²</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 2: TORRICELLI EFFLUX & HORIZONTAL RANGE ─────────────────── */}
      {activeMode === 'torricelli_efflux' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>TORRICELLI EFFLUX JET SIMULATION</span>
                <span className="text-amber-400">v = √(2gh), R = 2√(h(H-h))</span>
              </div>

              <svg viewBox="0 0 520 250" className="w-full h-auto drop-shadow-lg">
                {/* Ground Datum */}
                <line x1="20" y1="230" x2="500" y2="230" stroke="#475569" strokeWidth="3" />

                {/* Reservoir Tank */}
                <rect x="40" y="30" width="110" height="200" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
                {/* Water inside Tank */}
                <rect x="42" y="50" width="106" height="178" fill="#0284c7" fillOpacity="0.4" />
                <line x1="40" y1="50" x2="150" y2="50" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3,2" />
                <text x="60" y="45" fill="#38bdf8" fontSize="10" fontFamily="monospace">Water Surface</text>

                {/* Hole Position (h from top, elevation from bottom) */}
                {(() => {
                  const holeY = 50 + (teResults.h / teTankHeightH) * 178;
                  const jetLength = (teResults.range / teTankHeightH) * 280;
                  return (
                    <g>
                      {/* Hole Orifice */}
                      <circle cx="150" cy={holeY} r="4" fill="#f43f5e" />
                      {/* Depth Arrow */}
                      <line x1="165" y1="50" x2="165" y2={holeY} stroke="#f59e0b" strokeWidth="1.5" />
                      <text x="170" y={(50 + holeY) / 2} fill="#f59e0b" fontSize="10" fontFamily="monospace">h = {teResults.h}m</text>

                      {/* Elevation Arrow */}
                      <line x1="165" y1={holeY} x2="165" y2="230" stroke="#38bdf8" strokeWidth="1.5" />
                      <text x="170" y={(holeY + 230) / 2} fill="#38bdf8" fontSize="10" fontFamily="monospace">H-h = {teResults.elevation}m</text>

                      {/* Jet Parabolic Trajectory: x(t) = v*t, y(t) = holeY + 0.5*g*t^2 */}
                      <path
                        d={`M 150 ${holeY} Q ${150 + jetLength * 0.55} ${holeY} ${150 + jetLength} 230`}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3"
                        strokeDasharray="4,2"
                      />

                      {/* Impact Point */}
                      <circle cx={150 + jetLength} cy="230" r="5" fill="#f59e0b" />
                      {/* Range dimension line */}
                      <line x1="150" y1="240" x2={150 + jetLength} y2="240" stroke="#f59e0b" strokeWidth="1.5" />
                      <text x={150 + jetLength / 2 - 25} y="248" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold">
                        Range R = {teResults.range} m
                      </text>
                    </g>
                  );
                })()}
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Maximum Range Rule:</span> The horizontal range reaches its absolute peak <InlineMath math="R_{\max} = H" /> when the hole is drilled exactly halfway down (<InlineMath math="h = H/2 = {teResults.optimalDepth} \text{ m}" />). Holes at complementary depths (e.g. <InlineMath math="h" /> and <InlineMath math="H-h" />) yield the identical horizontal range!
              </div>
            </div>

            {/* Controls */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Tank Geometry</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Total Water Height H:</span>
                      <span className="font-mono text-amber-400">{teTankHeightH.toFixed(1)} m</span>
                    </div>
                    <input
                      type="range"
                      min="4.0"
                      max="16.0"
                      step="1.0"
                      value={teTankHeightH}
                      onChange={(e) => setTeTankHeightH(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Hole Depth h from Surface:</span>
                      <span className="font-mono text-amber-400">{teOrificeDepthH.toFixed(1)} m</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max={teTankHeightH - 0.5}
                      step="0.5"
                      value={teOrificeDepthH}
                      onChange={(e) => setTeOrificeDepthH(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Readouts */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Efflux Speed v</div>
                    <div className="text-base font-bold font-mono text-amber-400">{teResults.effluxSpeed} m/s</div>
                    <div className="text-[10px] text-white/40">√(2gh)</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Horizontal Range R</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{teResults.range} m</div>
                    <div className="text-[10px] text-white/40">2√(h·(H-h))</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Fall Duration</div>
                    <div className="text-base font-bold font-mono text-sky-400">{teResults.fallTime} s</div>
                    <div className="text-[10px] text-white/40">√[2(H-h)/g]</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Max Range Peak</div>
                    <div className="text-base font-bold font-mono text-purple-400">{teResults.maxRange} m</div>
                    <div className="text-[10px] text-white/40">at h = {teResults.optimalDepth} m</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 3: CONTINUITY EQUATION & PIPE FLOW ───────────────────────── */}
      {activeMode === 'continuity_flow' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>INCOMPRESSIBLE MASS CONSERVATION</span>
                <span className="text-amber-400">A₁v₁ = A₂v₂ = Q</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                <defs>
                  <linearGradient id="pipeContr" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0369a1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
                  </linearGradient>
                </defs>

                {/* Pipe Contour: wide on left, contracting to right */}
                <path
                  d="M 40 40 L 180 40 L 320 80 L 460 80 L 460 160 L 320 160 L 180 200 L 40 200 Z"
                  fill="url(#pipeContr)"
                  stroke="#64748b"
                  strokeWidth="3"
                />

                {/* Streamlines showing crowding */}
                <line x1="40" y1="80" x2="180" y2="80" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="6,4" />
                <line x1="180" y1="80" x2="320" y2="100" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="6,4" />
                <line x1="320" y1="100" x2="460" y2="100" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="6,4" />

                <line x1="40" y1="120" x2="460" y2="120" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8,4" />

                <line x1="40" y1="160" x2="180" y2="160" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="6,4" />
                <line x1="180" y1="160" x2="320" y2="140" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="6,4" />
                <line x1="320" y1="140" x2="460" y2="140" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="6,4" />

                {/* Velocity vectors */}
                <line x1="100" y1="120" x2="135" y2="120" stroke="#f59e0b" strokeWidth="3" />
                <polygon points="140,120 130,115 130,125" fill="#f59e0b" />
                <text x="75" y="145" fill="#f59e0b" fontSize="11" fontFamily="monospace">v₁ = {cfVel1Ms} m/s</text>

                <line x1="360" y1="120" x2="420" y2="120" stroke="#f59e0b" strokeWidth="4" />
                <polygon points="425,120 415,114 415,126" fill="#f59e0b" />
                <text x="360" y="145" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">v₂ = {cfResults.vel2Ms} m/s</text>

                <text x="60" y="30" fill="#94a3b8" fontSize="11">D₁ = {cfDiam1Cm} cm (A₁ = {cfResults.a1Cm2} cm²)</text>
                <text x="330" y="70" fill="#94a3b8" fontSize="11">D₂ = {cfDiam2Cm} cm (A₂ = {cfResults.a2Cm2} cm²)</text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Inverse Square Diameter Law:</span> Because cross-sectional area scales with <InlineMath math="D^2" />, fluid speed scales inversely with diameter squared: <InlineMath math="\frac{v_2}{v_1} = \left(\frac{D_1}{D_2}\right)^2 = {cfResults.speedRatio}\times" />. Halving pipe diameter increases speed 4-fold!
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Pipe Diameters &amp; Speed</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Inlet Diameter D₁:</span>
                      <span className="font-mono text-amber-400">{cfDiam1Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="4.0"
                      max="12.0"
                      step="0.5"
                      value={cfDiam1Cm}
                      onChange={(e) => setCfDiam1Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Constricted Diameter D₂:</span>
                      <span className="font-mono text-amber-400">{cfDiam2Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max={cfDiam1Cm}
                      step="0.5"
                      value={cfDiam2Cm}
                      onChange={(e) => setCfDiam2Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Inlet Velocity v₁:</span>
                      <span className="font-mono text-amber-400">{cfVel1Ms.toFixed(2)} m/s</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="5.0"
                      step="0.1"
                      value={cfVel1Ms}
                      onChange={(e) => setCfVel1Ms(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Throat Speed v₂</div>
                    <div className="text-base font-bold font-mono text-amber-400">{cfResults.vel2Ms} m/s</div>
                    <div className="text-[10px] text-white/40">{cfResults.speedRatio}× speedup</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Volume Flow Rate Q</div>
                    <div className="text-base font-bold font-mono text-sky-400">{cfResults.flowRateLps} L/s</div>
                    <div className="text-[10px] text-white/40">A₁v₁ = A₂v₂</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Mass Flow Rate ṁ</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{cfResults.massFlowRateKgs} kg/s</div>
                    <div className="text-[10px] text-white/40">ρ Q</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Area Ratio A₁/A₂</div>
                    <div className="text-base font-bold font-mono text-purple-400">{cfResults.speedRatio}</div>
                    <div className="text-[10px] text-white/40">(D₁/D₂)²</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 4: HYDROSTATIC PRESSURE AT DEPTH ────────────────────────── */}
      {activeMode === 'hydrostatic_pressure' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>HYDROSTATIC PRESSURE PROFILE</span>
                <span className="text-amber-400">p = p₀ + ρgh</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                {/* Free surface */}
                <rect x="50" y="30" width="220" height="170" fill="#0284c7" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="2" />
                <line x1="45" y1="30" x2="275" y2="30" stroke="#38bdf8" strokeWidth="3" />
                <text x="60" y="24" fill="#38bdf8" fontSize="10" fontFamily="monospace">Atmosphere p₀ = {hpAtmKpa} kPa</text>

                {/* Submerged probe at depth h */}
                {(() => {
                  const probeY = 30 + (hpDepthM / 50.0) * 160;
                  return (
                    <g>
                      <line x1="280" y1="30" x2="280" y2={probeY} stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="280" cy={probeY} r="4" fill="#f59e0b" />
                      <text x="290" y={(30 + probeY) / 2} fill="#f59e0b" fontSize="11" fontFamily="monospace">h = {hpDepthM} m</text>

                      {/* Pressure Sensor Box */}
                      <rect x="120" y={probeY - 12} width="80" height="24" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                      <text x="125" y={probeY + 4} fill="#f59e0b" fontSize="10" fontFamily="monospace">p = {hpResults.pAbsKpa} kPa</text>
                    </g>
                  );
                })()}

                {/* Pressure Gradient Triangular Chart on Right */}
                <polygon points="380,30 380,190 480,190" fill="#f59e0b" fillOpacity="0.15" stroke="#f59e0b" strokeWidth="2" />
                <text x="360" y="25" fill="#94a3b8" fontSize="10">p₀</text>
                <text x="390" y="205" fill="#f59e0b" fontSize="10" fontFamily="monospace">p_gauge = ρgh</text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Hydrostatic Paradox:</span> Pressure depends solely on vertical depth <InlineMath math="h" /> and density <InlineMath math="\rho" />. At 10 m depth in fresh water, hydrostatic gauge pressure is approximately 1 atmosphere (98.1 kPa), doubling total absolute pressure to ~2 atm!
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-amber-400" />
                  <span>Fluid &amp; Depth Controls</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-white/70 block mb-1">Select Fluid:</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['water', 'seawater', 'mercury', 'oil'] as const).map((ft) => (
                        <button
                          key={ft}
                          onClick={() => setHpFluidType(ft)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                            hpFluidType === ft
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                              : 'bg-white/[0.02] text-white/60 border-white/5'
                          }`}
                        >
                          {hpFluidDensities[ft].name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Depth h:</span>
                      <span className="font-mono text-amber-400">{hpDepthM.toFixed(1)} m</span>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="50.0"
                      step="0.5"
                      value={hpDepthM}
                      onChange={(e) => setHpDepthM(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Gauge Pressure</div>
                    <div className="text-base font-bold font-mono text-amber-400">{hpResults.pGaugeKpa} kPa</div>
                    <div className="text-[10px] text-white/40">ρgh</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Absolute Pressure</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{hpResults.pAbsKpa} kPa</div>
                    <div className="text-[10px] text-white/40">p₀ + ρgh</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Atmosphere Equiv</div>
                    <div className="text-base font-bold font-mono text-sky-400">{hpResults.pAbsAtm} atm</div>
                    <div className="text-[10px] text-white/40">p_abs / 101.3 kPa</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Fluid Density ρ</div>
                    <div className="text-base font-bold font-mono text-purple-400">{hpResults.rho} kg/m³</div>
                    <div className="text-[10px] text-white/40">Incompressible</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 5: HYDRAULIC LIFT & PASCAL'S LAW ─────────────────────────── */}
      {activeMode === 'hydraulic_lift' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>PASCAL HYDRAULIC FORCE MULTIPLIER</span>
                <span className="text-amber-400">F₂ = F₁(A₂/A₁), W₁ = W₂</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                {/* U-tube container connecting narrow and wide pistons */}
                <path
                  d="M 60 70 L 60 180 L 440 180 L 440 70 L 320 70 L 320 150 L 120 150 L 120 70 Z"
                  fill="#0369a1"
                  fillOpacity="0.5"
                  stroke="#64748b"
                  strokeWidth="3"
                />

                {/* Input Piston 1 (Narrow) */}
                <rect x="62" y="85" width="56" height="15" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
                <line x1="90" y1="40" x2="90" y2="85" stroke="#f59e0b" strokeWidth="4" />
                <polygon points="90,85 85,75 95,75" fill="#f59e0b" />
                <text x="65" y="35" fill="#f59e0b" fontSize="11" fontFamily="monospace">F₁ = {hlForce1N} N</text>
                <text x="60" y="125" fill="#bae6fd" fontSize="9">Δx₁ = {hlStroke1Cm} cm</text>

                {/* Output Piston 2 (Wide) */}
                <rect x="322" y="75" width="116" height="20" fill="#10b981" stroke="#059669" strokeWidth="2" />
                {/* Load Car/Weight on Output Piston */}
                <rect x="345" y="35" width="70" height="40" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                <text x="350" y="60" fill="#e2e8f0" fontSize="11" fontFamily="monospace" fontWeight="bold">LOAD</text>
                <text x="330" y="25" fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">F₂ = {hlResults.force2N} N</text>
                <text x="340" y="125" fill="#bae6fd" fontSize="9">Δx₂ = {hlResults.stroke2Cm} cm</text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Work Conservation Check:</span> While output force is amplified by <InlineMath math="{hlResults.areaRatio}\times" />, output stroke is curtailed by the exact same factor (<InlineMath math="\Delta x_2 = {hlResults.stroke2Cm} \text{ cm}" />). Input work (<InlineMath math="F_1 \Delta x_1" />) and output work (<InlineMath math="F_2 \Delta x_2" />) are both identically <InlineMath math="{hlResults.workJ} \text{ J}" />!
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Hydraulic Specifications</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Effort Force F₁:</span>
                      <span className="font-mono text-amber-400">{hlForce1N} N</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      step="10"
                      value={hlForce1N}
                      onChange={(e) => setHlForce1N(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Piston 1 Diameter D₁:</span>
                      <span className="font-mono text-amber-400">{hlDiam1Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="2.0"
                      max="8.0"
                      step="0.5"
                      value={hlDiam1Cm}
                      onChange={(e) => setHlDiam1Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Load Piston Diameter D₂:</span>
                      <span className="font-mono text-amber-400">{hlDiam2Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="10.0"
                      max="40.0"
                      step="1.0"
                      value={hlDiam2Cm}
                      onChange={(e) => setHlDiam2Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Piston 1 Stroke Δx₁:</span>
                      <span className="font-mono text-amber-400">{hlStroke1Cm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="5.0"
                      max="40.0"
                      step="1.0"
                      value={hlStroke1Cm}
                      onChange={(e) => setHlStroke1Cm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Load Force F₂</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{hlResults.force2N} N</div>
                    <div className="text-[10px] text-white/40">Lifts {hlResults.liftMassKg} kg</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Load Stroke Δx₂</div>
                    <div className="text-base font-bold font-mono text-sky-400">{hlResults.stroke2Cm} cm</div>
                    <div className="text-[10px] text-white/40">{hlResults.stroke2Mm} mm</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Force Multiplication</div>
                    <div className="text-base font-bold font-mono text-amber-400">{hlResults.areaRatio}×</div>
                    <div className="text-[10px] text-white/40">(D₂/D₁)²</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Conserved Work</div>
                    <div className="text-base font-bold font-mono text-purple-400">{hlResults.workJ} J</div>
                    <div className="text-[10px] text-white/40">W_in = W_out</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 6: STOKES' DRAG & TERMINAL VELOCITY ─────────────────────── */}
      {activeMode === 'stokes_terminal' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>CREEPING STOKES FLOW &amp; TERMINAL VELOCITY</span>
                <span className="text-amber-400">v_t = 2r²(ρ_s - ρ_f)g / (9η)</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                {/* Fluid Column */}
                <rect x="80" y="20" width="140" height="180" fill="#0369a1" fillOpacity="0.3" stroke="#64748b" strokeWidth="2" />

                {/* Sphere */}
                <circle cx="150" cy="110" r={Math.max(6, stRadiusMm * 8)} fill="#94a3b8" stroke="#f59e0b" strokeWidth="2" />

                {/* Force vectors at terminal equilibrium */}
                {/* Weight (Downward) */}
                <line x1="150" y1="110" x2="150" y2="175" stroke="#ef4444" strokeWidth="3" />
                <polygon points="150,180 145,170 155,170" fill="#ef4444" />
                <text x="160" y="165" fill="#ef4444" fontSize="10" fontFamily="monospace">W = {stResults.weightMn} mN</text>

                {/* Buoyant Force (Upward) */}
                <line x1="140" y1="110" x2="140" y2="70" stroke="#38bdf8" strokeWidth="2.5" />
                <polygon points="140,65 135,75 145,75" fill="#38bdf8" />
                <text x="75" y="75" fill="#38bdf8" fontSize="10" fontFamily="monospace">F_B = {stResults.buoyantMn}mN</text>

                {/* Viscous Drag Force (Upward opposing motion) */}
                <line x1="160" y1="110" x2="160" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
                <polygon points="160,55 155,65 165,65" fill="#f59e0b" />
                <text x="170" y="65" fill="#f59e0b" fontSize="10" fontFamily="monospace">F_d = {stResults.dragMn}mN</text>

                {/* Terminal speed indicator on right */}
                <rect x="280" y="40" width="180" height="140" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                <text x="295" y="70" fill="#94a3b8" fontSize="11">Terminal Speed v_t:</text>
                <text x="295" y="100" fill="#f59e0b" fontSize="20" fontFamily="monospace" fontWeight="bold">
                  {stResults.vtCms} cm/s
                </text>
                <text x="295" y="130" fill="#94a3b8" fontSize="11">Particle Reynolds Re_p:</text>
                <text x="295" y="155" fill={stResults.isStokesValid ? '#10b981' : '#ef4444'} fontSize="14" fontFamily="monospace" fontWeight="bold">
                  {stResults.rep} {stResults.isStokesValid ? '(Creeping Re < 1 ✓)' : '(Turbulent Re > 1 ✗)'}
                </text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Radius Squared Scaling:</span> Terminal settling velocity scales with the SQUARE of particle radius (<InlineMath math="v_t \propto r^2" />). Doubling the radius increases terminal velocity 4-fold! If <InlineMath math="\rho_s < \rho_f" />, the particle ascends upward (e.g. air bubble in water).
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Stokes Parameters</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Sphere Radius r:</span>
                      <span className="font-mono text-amber-400">{stRadiusMm.toFixed(2)} mm</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="3.0"
                      step="0.1"
                      value={stRadiusMm}
                      onChange={(e) => setStRadiusMm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Sphere Density ρ_s:</span>
                      <span className="font-mono text-amber-400">{stRhoSolid} kg/m³</span>
                    </div>
                    <input
                      type="range"
                      min="500"
                      max="11000"
                      step="250"
                      value={stRhoSolid}
                      onChange={(e) => setStRhoSolid(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Fluid Viscosity η:</span>
                      <span className="font-mono text-amber-400">{stEtaPas.toFixed(2)} Pa·s</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="3.0"
                      step="0.1"
                      value={stEtaPas}
                      onChange={(e) => setStEtaPas(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Terminal Speed v_t</div>
                    <div className="text-base font-bold font-mono text-amber-400">{stResults.vtCms} cm/s</div>
                    <div className="text-[10px] text-white/40">{stResults.vtMs} m/s</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Stokes Drag F_d</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{stResults.dragMn} mN</div>
                    <div className="text-[10px] text-white/40">6πηrv_t</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Effective Weight</div>
                    <div className="text-base font-bold font-mono text-rose-400">{(stResults.weightMn - stResults.buoyantMn).toFixed(3)} mN</div>
                    <div className="text-[10px] text-white/40">W - F_B</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Reynolds Regime</div>
                    <div className="text-base font-bold font-mono text-purple-400">{stResults.rep}</div>
                    <div className="text-[10px] text-white/40">{stResults.isStokesValid ? 'Creeping flow' : 'Turbulent wake'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 7: POISEUILLE PIPE FLOW (r⁴ Sensitivity) ────────────────── */}
      {activeMode === 'poiseuille_pipe' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>POISEUILLE PARABOLIC VELOCITY PROFILE</span>
                <span className="text-amber-400">Q = πr⁴Δp / (8ηL), u_max = 2 v_avg</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                {/* Pipe Walls */}
                <rect x="40" y="40" width="420" height="140" fill="#0369a1" fillOpacity="0.2" stroke="#64748b" strokeWidth="4" />
                {/* Centerline */}
                <line x1="40" y1="110" x2="460" y2="110" stroke="#475569" strokeDasharray="6,4" />

                {/* Parabolic Velocity Profile Vector Arrows */}
                {/* Centerline maximum arrow */}
                <line x1="200" y1="110" x2="340" y2="110" stroke="#f59e0b" strokeWidth="3" />
                <polygon points="345,110 335,105 335,115" fill="#f59e0b" />
                <text x="350" y="114" fill="#f59e0b" fontSize="10" fontFamily="monospace">u_max = {ppResults.maxCenterVelMs} m/s</text>

                {/* Intermediate arrows showing parabolic curve */}
                <line x1="200" y1="80" x2="305" y2="80" stroke="#38bdf8" strokeWidth="2" />
                <polygon points="310,80 300,76 300,84" fill="#38bdf8" />

                <line x1="200" y1="140" x2="305" y2="140" stroke="#38bdf8" strokeWidth="2" />
                <polygon points="310,140 300,136 300,144" fill="#38bdf8" />

                <line x1="200" y1="55" x2="245" y2="55" stroke="#38bdf8" strokeWidth="1.5" />
                <polygon points="250,55 242,52 242,58" fill="#38bdf8" />

                <line x1="200" y1="165" x2="245" y2="165" stroke="#38bdf8" strokeWidth="1.5" />
                <polygon points="250,165 242,162 242,168" fill="#38bdf8" />

                {/* Parabola Envelope Curve */}
                <path d="M 200 42 Q 350 110 200 178" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,2" />

                <text x="50" y="32" fill="#94a3b8" fontSize="11">Radius r = {ppRadiusMm} mm</text>
                <text x="50" y="200" fill="#f43f5e" fontSize="10">No-slip at wall: u(r) = 0</text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Extreme Radius Sensitivity:</span> A mere 10% narrowing of pipe radius (<InlineMath math="r \to 0.9r" />) slashes volumetric flow rate by <InlineMath math="{ppResults.dropPercent}\%" /> due to the fourth-power relation (<InlineMath math="Q \propto r^4" />). Centerline velocity is always exactly twice the average speed!
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Poiseuille Variables</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Tube Radius r:</span>
                      <span className="font-mono text-amber-400">{ppRadiusMm.toFixed(2)} mm</span>
                    </div>
                    <input
                      type="range"
                      min="0.3"
                      max="2.5"
                      step="0.1"
                      value={ppRadiusMm}
                      onChange={(e) => setPpRadiusMm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Pressure Difference Δp:</span>
                      <span className="font-mono text-amber-400">{ppDeltaPKpa.toFixed(1)} kPa</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="20.0"
                      step="0.5"
                      value={ppDeltaPKpa}
                      onChange={(e) => setPpDeltaPKpa(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Tube Length L:</span>
                      <span className="font-mono text-amber-400">{ppLengthM.toFixed(1)} m</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="5.0"
                      step="0.2"
                      value={ppLengthM}
                      onChange={(e) => setPpLengthM(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Discharge Q</div>
                    <div className="text-base font-bold font-mono text-amber-400">{ppResults.dischargeMls} mL/s</div>
                    <div className="text-[10px] text-white/40">{ppResults.dischargeLpm} L/min</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Centerline Speed u_max</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{ppResults.maxCenterVelMs} m/s</div>
                    <div className="text-[10px] text-white/40">2 × v_avg</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Mean Speed v_avg</div>
                    <div className="text-base font-bold font-mono text-sky-400">{ppResults.meanVelMs} m/s</div>
                    <div className="text-[10px] text-white/40">Q / Area</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">10% Stenosis Loss</div>
                    <div className="text-base font-bold font-mono text-rose-400">-{ppResults.dropPercent}%</div>
                    <div className="text-[10px] text-white/40">From r⁴ scaling</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 8: VISCOUS SHEAR STRESS (Couette Flow) ──────────────────── */}
      {activeMode === 'viscous_shear' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>NEWTON'S VISCOSITY LAW (COUETTE SHEAR)</span>
                <span className="text-amber-400">τ = η(du/dy), F = ηA(v/d)</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                {/* Stationary Bottom Plate */}
                <rect x="40" y="170" width="420" height="20" fill="#334155" stroke="#64748b" strokeWidth="2" />
                <text x="50" y="205" fill="#94a3b8" fontSize="10">Stationary Plate (u = 0)</text>

                {/* Moving Top Plate */}
                <rect x="80" y="50" width="340" height="20" fill="#475569" stroke="#f59e0b" strokeWidth="2" />
                {/* Pulling Force Vector on Top Plate */}
                <line x1="420" y1="60" x2="480" y2="60" stroke="#f59e0b" strokeWidth="3" />
                <polygon points="485,60 475,55 475,65" fill="#f59e0b" />
                <text x="430" y="45" fill="#f59e0b" fontSize="11" fontFamily="monospace">F = {vsResults.forceN} N</text>

                {/* Fluid Layer between plates */}
                <rect x="80" y="70" width="340" height="100" fill="#0284c7" fillOpacity="0.25" />

                {/* Linear Velocity Gradient Profile */}
                <polygon points="120,70 120,170 240,70" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="2" />
                <text x="130" y="125" fill="#f59e0b" fontSize="11" fontFamily="monospace">du/dy = {vsResults.velGrad} s⁻¹</text>

                {/* Gap Dimension */}
                <line x1="60" y1="70" x2="60" y2="170" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="25" y="125" fill="#38bdf8" fontSize="10" fontFamily="monospace">d = {vsGapMm}mm</text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Newtonian Fluid Trait:</span> Shear stress <InlineMath math="\tau" /> is strictly proportional to the velocity gradient <InlineMath math="du/dy" />. The mechanical power dissipated as heat in the fluid film is <InlineMath math="P = F \cdot v = {vsResults.powerW} \text{ W}" />.
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Shear Parameters</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Plate Velocity v:</span>
                      <span className="font-mono text-amber-400">{vsSpeedMs.toFixed(2)} m/s</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="2.0"
                      step="0.05"
                      value={vsSpeedMs}
                      onChange={(e) => setVsSpeedMs(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Film Thickness d:</span>
                      <span className="font-mono text-amber-400">{vsGapMm.toFixed(1)} mm</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="3.0"
                      step="0.1"
                      value={vsGapMm}
                      onChange={(e) => setVsGapMm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Dynamic Viscosity η:</span>
                      <span className="font-mono text-amber-400">{vsEtaPas.toFixed(2)} Pa·s</span>
                    </div>
                    <input
                      type="range"
                      min="0.05"
                      max="2.0"
                      step="0.05"
                      value={vsEtaPas}
                      onChange={(e) => setVsEtaPas(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Shear Stress τ</div>
                    <div className="text-base font-bold font-mono text-amber-400">{vsResults.shearStressPa} Pa</div>
                    <div className="text-[10px] text-white/40">η (v/d)</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Pulling Force F</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{vsResults.forceN} N</div>
                    <div className="text-[10px] text-white/40">τ × Area</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Velocity Gradient</div>
                    <div className="text-base font-bold font-mono text-sky-400">{vsResults.velGrad} s⁻¹</div>
                    <div className="text-[10px] text-white/40">du/dy</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Dissipated Power</div>
                    <div className="text-base font-bold font-mono text-purple-400">{vsResults.powerW} W</div>
                    <div className="text-[10px] text-white/40">F × v (Heat)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 9: DROP VS SOAP BUBBLE (Excess Pressure) ────────────────── */}
      {activeMode === 'drop_vs_bubble' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>YOUNG-LAPLACE EXCESS PRESSURE</span>
                <span className="text-amber-400">{dbResults.interfaces === 2 ? 'Δp = 4γ/r' : 'Δp = 2γ/r'}</span>
              </div>

              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-lg">
                {/* Concentric Spheres Visualization */}
                <g transform="translate(160, 110)">
                  {dbType === 'drop' && (
                    <circle r={Math.max(20, dbRadiusMm * 30)} fill="#0284c7" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="3" />
                  )}

                  {dbType === 'bubble' && (
                    <g>
                      {/* Outer boundary */}
                      <circle r={Math.max(20, dbRadiusMm * 30)} fill="#0284c7" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2.5" />
                      {/* Inner boundary */}
                      <circle r={Math.max(16, dbRadiusMm * 30 - 5)} fill="#0f172a" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4,2" />
                    </g>
                  )}

                  {dbType === 'cavity' && (
                    <g>
                      <rect x="-100" y="-80" width="200" height="160" fill="#0284c7" fillOpacity="0.4" />
                      <circle r={Math.max(20, dbRadiusMm * 30)} fill="#0f172a" stroke="#e0f2fe" strokeWidth="2.5" />
                    </g>
                  )}

                  {/* Outward Radial Arrows for Excess Pressure */}
                  <line x1="0" y1="0" x2="35" y2="-20" stroke="#f59e0b" strokeWidth="2" />
                  <polygon points="38,-22 30,-25 33,-16" fill="#f59e0b" />
                  <text x="-35" y="5" fill="#f59e0b" fontSize="12" fontFamily="monospace" fontWeight="bold">
                    Δp = {dbResults.excessPPa} Pa
                  </text>
                </g>

                {/* Paradox Info on Right */}
                <rect x="300" y="30" width="180" height="160" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                <text x="315" y="55" fill="#94a3b8" fontSize="11">System Configuration:</text>
                <text x="315" y="75" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  {dbResults.label}
                </text>

                <text x="315" y="105" fill="#94a3b8" fontSize="11">Active Interfaces:</text>
                <text x="315" y="125" fill="#f59e0b" fontSize="14" fontFamily="monospace" fontWeight="bold">
                  {dbResults.interfaces} {dbResults.interfaces === 2 ? '(Inner & Outer)' : '(Single Surface)'}
                </text>

                <text x="315" y="150" fill="#94a3b8" fontSize="10">Connected Paradox:</text>
                <text x="315" y="170" fill="#10b981" fontSize="10">
                  Small bubble blows into big!
                </text>
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Crucial Factor of 2:</span> A hollow soap bubble in air has TWO liquid-gas interfaces (inner air and outer ambient air), so excess pressure is <InlineMath math="\Delta p = \frac{4\gamma}{r}" />. In contrast, a liquid drop or submerged air cavity has only ONE interface (<InlineMath math="\Delta p = \frac{2\gamma}{r}" />).
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Geometry &amp; System</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-white/70 block mb-1">Select System Type:</label>
                    <div className="grid grid-cols-3 gap-1">
                      {[
                        { id: 'bubble', label: 'Soap Bubble' },
                        { id: 'drop', label: 'Liquid Drop' },
                        { id: 'cavity', label: 'Air Cavity' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setDbType(t.id as any)}
                          className={`px-2 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                            dbType === t.id
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                              : 'bg-white/[0.02] text-white/60 border-white/5'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Radius r:</span>
                      <span className="font-mono text-amber-400">{dbRadiusMm.toFixed(2)} mm</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="3.0"
                      step="0.1"
                      value={dbRadiusMm}
                      onChange={(e) => setDbRadiusMm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Surface Tension γ:</span>
                      <span className="font-mono text-amber-400">{dbGammaNm.toFixed(3)} N/m</span>
                    </div>
                    <input
                      type="range"
                      min="0.025"
                      max="0.080"
                      step="0.005"
                      value={dbGammaNm}
                      onChange={(e) => setDbGammaNm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Excess Pressure Δp</div>
                    <div className="text-base font-bold font-mono text-amber-400">{dbResults.excessPPa} Pa</div>
                    <div className="text-[10px] text-white/40">{dbResults.interfaces === 2 ? '4γ/r' : '2γ/r'}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Absolute Inside p</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{dbResults.absInternalKpa} kPa</div>
                    <div className="text-[10px] text-white/40">p_atm + Δp</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Active Surfaces</div>
                    <div className="text-base font-bold font-mono text-sky-400">{dbResults.interfaces}</div>
                    <div className="text-[10px] text-white/40">Interfaces count</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Surface Energy</div>
                    <div className="text-base font-bold font-mono text-purple-400">{dbResults.surfaceEnergyUj} μJ</div>
                    <div className="text-[10px] text-white/40">n·γ·Area</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 10: CAPILLARY RISE & JURIN'S LAW ─────────────────────────── */}
      {activeMode === 'capillary_tube' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2 font-mono">
                <span>JURIN'S LAW &amp; MENISCUS CURVATURE</span>
                <span className="text-amber-400">h = 2γ cosθ / (ρgr)</span>
              </div>

              <svg viewBox="0 0 500 240" className="w-full h-auto drop-shadow-lg">
                {/* Reservoir Liquid */}
                <rect x="40" y="150" width="420" height="70" fill={crResults.isDepression ? '#475569' : '#0284c7'} fillOpacity="0.4" stroke="#64748b" strokeWidth="2" />
                <line x1="30" y1="150" x2="470" y2="150" stroke="#38bdf8" strokeWidth="2" />
                <text x="50" y="170" fill="#94a3b8" fontSize="10">Reservoir Surface (Datum)</text>

                {/* Vertical Capillary Tube */}
                <rect x="220" y="30" width="60" height="180" fill="none" stroke="#e2e8f0" strokeWidth="3" />

                {/* Raised / Depressed Liquid Column inside tube */}
                {(() => {
                  const clampedRiseCm = Math.min(10, Math.max(-4, crResults.actualHeightCm));
                  const meniscusY = 150 - clampedRiseCm * 10;
                  return (
                    <g>
                      {/* Column */}
                      <rect
                        x="222"
                        y={Math.min(150, meniscusY)}
                        width="56"
                        height={Math.abs(150 - meniscusY)}
                        fill={crResults.isDepression ? '#64748b' : '#38bdf8'}
                        fillOpacity="0.6"
                      />

                      {/* Meniscus Curve */}
                      {crResults.isDepression ? (
                        /* Convex Meniscus for mercury */
                        <path d={`M 222 ${meniscusY} Q 250 ${meniscusY - 8} 278 ${meniscusY}`} fill="none" stroke="#f59e0b" strokeWidth="3" />
                      ) : (
                        /* Concave Meniscus for water */
                        <path d={`M 222 ${meniscusY} Q 250 ${meniscusY + 8} 278 ${meniscusY}`} fill="none" stroke="#f59e0b" strokeWidth="3" />
                      )}

                      {/* Height annotation arrow */}
                      <line x1="295" y1="150" x2="295" y2={meniscusY} stroke="#f59e0b" strokeWidth="2" />
                      <text x="305" y={(150 + meniscusY) / 2} fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">
                        h = {crResults.actualHeightCm} cm
                      </text>
                    </g>
                  );
                })()}
              </svg>

              <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300">
                <span className="font-bold">Insufficient Length Rule:</span> If the tube length <InlineMath math="l" /> is less than the theoretical rise height <InlineMath math="h" />, liquid NEVER overflows! Instead, the meniscus flattens to a larger radius of curvature <InlineMath math="R' = {crResults.effectiveMeniscusR} \text{ mm}" /> such that <InlineMath math="h \cdot R = l \cdot R'" />.
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-4">
                <h4 className="text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Capillary Parameters</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Tube Radius r:</span>
                      <span className="font-mono text-amber-400">{crRadiusMm.toFixed(2)} mm</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="1.0"
                      step="0.05"
                      value={crRadiusMm}
                      onChange={(e) => setCrRadiusMm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Contact Angle θ:</span>
                      <span className="font-mono text-amber-400">{crThetaDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="140"
                      step="5"
                      value={crThetaDeg}
                      onChange={(e) => setCrThetaDeg(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-white/70 mb-1">
                      <span>Available Tube Length l:</span>
                      <span className="font-mono text-amber-400">{crAvailableLenCm.toFixed(1)} cm</span>
                    </div>
                    <input
                      type="range"
                      min="2.0"
                      max="15.0"
                      step="0.5"
                      value={crAvailableLenCm}
                      onChange={(e) => setCrAvailableLenCm(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Equilibrium Rise h</div>
                    <div className="text-base font-bold font-mono text-amber-400">{crResults.actualHeightCm} cm</div>
                    <div className="text-[10px] text-white/40">{crResults.nature}</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Meniscus Radius R</div>
                    <div className="text-base font-bold font-mono text-emerald-400">{crResults.effectiveMeniscusR} mm</div>
                    <div className="text-[10px] text-white/40">r / cos θ</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Theoretical Jurin h</div>
                    <div className="text-base font-bold font-mono text-sky-400">{crResults.hTheoreticalCm} cm</div>
                    <div className="text-[10px] text-white/40">Infinite tube limit</div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-white/50 text-[11px]">Insufficient Length?</div>
                    <div className="text-base font-bold font-mono text-purple-400">
                      {crResults.isInsufficient ? 'YES (Flattens)' : 'NO (Normal)'}
                    </div>
                    <div className="text-[10px] text-white/40">No overflow guaranteed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
