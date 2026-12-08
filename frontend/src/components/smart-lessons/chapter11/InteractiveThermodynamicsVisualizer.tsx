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
  Split,
  RefreshCw,
  TrendingUp,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type ThermoVisMode =
  | 'first_law_flow'
  | 'pv_work_integral'
  | 'gas_state_explorer'
  | 'process_comparator'
  | 'isothermal_vs_adiabatic'
  | 'heat_capacity_models'
  | 'cyclic_engine_loop'
  | 'free_expansion_demo'
  | 'heat_engine_balance'
  | 'carnot_cycle_4stage'
  | 'refrigerator_heatpump'
  | 'zeroth_law_bodies';

export function InteractiveThermodynamicsVisualizer() {
  const [activeMode, setActiveMode] = useState<ThermoVisMode>('first_law_flow');

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 1: First Law Energy Flow Balance (ΔU = Q - W_by)
  // ──────────────────────────────────────────────────────────────────────────
  const [flHeatQ, setFlHeatQ] = useState<number>(500); // Joules
  const [flWorkBy, setFlWorkBy] = useState<number>(200); // Joules

  const flResults = useMemo(() => {
    const deltaU = flHeatQ - flWorkBy;
    return {
      deltaU,
      isHeating: deltaU > 0,
      isCooling: deltaU < 0,
      isConstantU: deltaU === 0,
      qFlowText: flHeatQ > 0 ? 'Heat Entering System (+Q)' : flHeatQ < 0 ? 'Heat Leaving System (-Q)' : 'Adiabatic (Q = 0)',
      wFlowText: flWorkBy > 0 ? 'Expansion Work Done By Gas (+W)' : flWorkBy < 0 ? 'Compression Work Done On Gas (-W)' : 'Isochoric (W = 0)'
    };
  }, [flHeatQ, flWorkBy]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 2: Quasistatic P-V Work Integral (W = ∫p dV)
  // ──────────────────────────────────────────────────────────────────────────
  const [pvPressKpa, setPvPressKpa] = useState<number>(100.0); // kPa
  const [pvViL, setPvViL] = useState<number>(10.0); // Liters
  const [pvVfL, setPvVfL] = useState<number>(25.0); // Liters
  const [pvProcessType, setPvProcessType] = useState<'isobaric' | 'linear_expansion'>('isobaric');
  const [pvEndPressKpa, setPvEndPressKpa] = useState<number>(150.0); // for linear process

  const pvResults = useMemo(() => {
    const viM3 = pvViL * 1e-3;
    const vfM3 = pvVfL * 1e-3;
    const deltaVM3 = vfM3 - viM3;
    const p1Pa = pvPressKpa * 1e3;
    const p2Pa = pvProcessType === 'isobaric' ? p1Pa : pvEndPressKpa * 1e3;

    // Trapezoidal work for linear path: (p1 + p2)/2 * ΔV
    const workJ = ((p1Pa + p2Pa) / 2) * deltaVM3;
    const isExpansion = deltaVM3 > 0;
    const isCompression = deltaVM3 < 0;

    return {
      deltaVL: Number((pvVfL - pvViL).toFixed(1)),
      workJ: Number(workJ.toFixed(1)),
      isExpansion,
      isCompression
    };
  }, [pvPressKpa, pvViL, pvVfL, pvProcessType, pvEndPressKpa]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 3: Ideal Gas State Explorer (pV = nRT)
  // ──────────────────────────────────────────────────────────────────────────
  const [stateMoles, setStateMoles] = useState<number>(1.0); // mol
  const [stateTempK, setStateTempK] = useState<number>(300.0); // K
  const [stateVolL, setStateVolL] = useState<number>(24.62); // L

  const stateResults = useMemo(() => {
    const R = 8.31446;
    const vM3 = Math.max(1e-4, stateVolL * 1e-3);
    const pPa = (stateMoles * R * stateTempK) / vM3;
    const pKpa = pPa / 1e3;
    const pAtm = pPa / 101325;
    const molarVol = (vM3 * 1000) / stateMoles;

    return {
      pKpa: Number(pKpa.toFixed(2)),
      pAtm: Number(pAtm.toFixed(3)),
      molarVol: Number(molarVol.toFixed(2))
    };
  }, [stateMoles, stateTempK, stateVolL]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 4: 5 Thermodynamic Processes Comparator
  // ──────────────────────────────────────────────────────────────────────────
  const [compProcess, setCompProcess] = useState<'isothermal' | 'isochoric' | 'isobaric' | 'adiabatic' | 'cyclic'>('isothermal');
  const [compGasType, setCompGasType] = useState<'monatomic' | 'diatomic'>('monatomic');
  const [compViL, setCompViL] = useState<number>(10.0);
  const [compVfL, setCompVfL] = useState<number>(20.0);
  const [compTiK, setCompTiK] = useState<number>(300.0);
  const [compPiKpa, setCompPiKpa] = useState<number>(100.0);

  const compResults = useMemo(() => {
    const R = 8.31446;
    const gamma = compGasType === 'monatomic' ? 5 / 3 : 7 / 5;
    const cvMolar = R / (gamma - 1);
    const cpMolar = gamma * cvMolar;

    const viM3 = compViL * 1e-3;
    const vfM3 = compVfL * 1e-3;
    const piPa = compPiKpa * 1e3;
    const moles = (piPa * viM3) / (R * compTiK);

    let pfPa = piPa;
    let tfK = compTiK;
    let workJ = 0;
    let deltaUJ = 0;
    let heatQJ = 0;

    if (compProcess === 'isothermal') {
      tfK = compTiK;
      pfPa = (piPa * viM3) / vfM3;
      workJ = moles * R * compTiK * Math.log(vfM3 / viM3);
      deltaUJ = 0;
      heatQJ = workJ;
    } else if (compProcess === 'isochoric') {
      // vf = vi, temperature changes
      tfK = compTiK * 1.5; // illustrative 50% heating
      pfPa = piPa * 1.5;
      workJ = 0;
      deltaUJ = moles * cvMolar * (tfK - compTiK);
      heatQJ = deltaUJ;
    } else if (compProcess === 'isobaric') {
      pfPa = piPa;
      tfK = compTiK * (vfM3 / viM3);
      workJ = piPa * (vfM3 - viM3);
      deltaUJ = moles * cvMolar * (tfK - compTiK);
      heatQJ = moles * cpMolar * (tfK - compTiK);
    } else if (compProcess === 'adiabatic') {
      heatQJ = 0;
      pfPa = piPa * Math.pow(viM3 / vfM3, gamma);
      tfK = compTiK * Math.pow(viM3 / vfM3, gamma - 1);
      workJ = (piPa * viM3 - pfPa * vfM3) / (gamma - 1);
      deltaUJ = -workJ;
    } else if (compProcess === 'cyclic') {
      // Illustrative rectangular cycle
      const pLow = piPa;
      const pHigh = piPa * 1.8;
      const vLow = viM3;
      const vHigh = vfM3;
      workJ = (pHigh - pLow) * (vHigh - vLow);
      deltaUJ = 0;
      heatQJ = workJ;
      tfK = compTiK;
      pfPa = piPa;
    }

    return {
      moles: Number(moles.toFixed(3)),
      pfKpa: Number((pfPa / 1e3).toFixed(1)),
      tfK: Number(tfK.toFixed(1)),
      workJ: Number(workJ.toFixed(1)),
      deltaUJ: Number(deltaUJ.toFixed(1)),
      heatQJ: Number(heatQJ.toFixed(1)),
      gamma: Number(gamma.toFixed(2))
    };
  }, [compProcess, compGasType, compViL, compVfL, compTiK, compPiKpa]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 5: Isothermal vs Adiabatic Slope Comparison
  // ──────────────────────────────────────────────────────────────────────────
  const [slopeGasType, setSlopeGasType] = useState<'monatomic' | 'diatomic'>('monatomic');
  const [slopeExpRatio, setSlopeExpRatio] = useState<number>(2.0); // V_f / V_i

  const slopeResults = useMemo(() => {
    const gamma = slopeGasType === 'monatomic' ? 5 / 3 : 7 / 5;
    const p0 = 200.0; // kPa
    const T0 = 400.0; // K

    // Isothermal at V_f = r * V_0
    const p_iso = p0 / slopeExpRatio;
    const T_iso = T0;

    // Adiabatic at V_f = r * V_0
    const p_ad = p0 / Math.pow(slopeExpRatio, gamma);
    const T_ad = T0 / Math.pow(slopeExpRatio, gamma - 1);

    return {
      gamma: Number(gamma.toFixed(3)),
      p_iso: Number(p_iso.toFixed(1)),
      T_iso: Number(T_iso.toFixed(1)),
      p_ad: Number(p_ad.toFixed(1)),
      T_ad: Number(T_ad.toFixed(1)),
      tempDrop: Number((T0 - T_ad).toFixed(1)),
      slopeRatio: Number(gamma.toFixed(2))
    };
  }, [slopeGasType, slopeExpRatio]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 6: Heat Capacity Molecular Models & Equipartition
  // ──────────────────────────────────────────────────────────────────────────
  const [dofGasChoice, setDofGasChoice] = useState<'monatomic' | 'diatomic' | 'polyatomic'>('monatomic');

  const dofResults = useMemo(() => {
    const R = 8.31446;
    let f = 3;
    let description = 'Monatomic (He, Ne, Ar): 3 translational degrees of freedom.';
    if (dofGasChoice === 'diatomic') {
      f = 5;
      description = 'Rigid Diatomic (N₂, O₂, Air): 3 translational + 2 rotational degrees of freedom.';
    } else if (dofGasChoice === 'polyatomic') {
      f = 6;
      description = 'Non-linear Polyatomic (H₂O, CH₄): 3 translational + 3 rotational degrees of freedom.';
    }

    const cv = (f / 2) * R;
    const cp = ((f + 2) / 2) * R;
    const gamma = (f + 2) / f;
    const isobaricWorkFraction = (2 / (f + 2)) * 100;
    const isobaricInternalFraction = (f / (f + 2)) * 100;

    return {
      f,
      cv: Number(cv.toFixed(2)),
      cp: Number(cp.toFixed(2)),
      gamma: Number(gamma.toFixed(3)),
      isobaricWorkFraction: Number(isobaricWorkFraction.toFixed(1)),
      isobaricInternalFraction: Number(isobaricInternalFraction.toFixed(1)),
      description
    };
  }, [dofGasChoice]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 7: Rectangular Cyclic Engine Loop (∮ p dV)
  // ──────────────────────────────────────────────────────────────────────────
  const [cycPhKpa, setCycPhKpa] = useState<number>(200.0);
  const [cycPlKpa, setCycPlKpa] = useState<number>(100.0);
  const [cycVlL, setCycVlL] = useState<number>(10.0);
  const [cycVhL, setCycVhL] = useState<number>(30.0);
  const [cycDirection, setCycDirection] = useState<'clockwise' | 'counterclockwise'>('clockwise');

  const cycResults = useMemo(() => {
    const deltaPKpa = cycPhKpa - cycPlKpa;
    const deltaVL = cycVhL - cycVlL;
    const areaJ = deltaPKpa * 1e3 * (deltaVL * 1e-3);
    const netWorkJ = cycDirection === 'clockwise' ? areaJ : -areaJ;

    return {
      deltaPKpa,
      deltaVL,
      netWorkJ: Number(netWorkJ.toFixed(1)),
      nature: cycDirection === 'clockwise' ? 'Heat Engine (Produces Net Work)' : 'Refrigerator (Consumes Net Work)'
    };
  }, [cycPhKpa, cycPlKpa, cycVlL, cycVhL, cycDirection]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 8: Free Expansion vs Reversible Isothermal Expansion
  // ──────────────────────────────────────────────────────────────────────────
  const [feMoles, setFeMoles] = useState<number>(1.0);
  const [feTempK, setFeTempK] = useState<number>(300.0);
  const [feVolRatio, setFeVolRatio] = useState<number>(2.0);

  const feResults = useMemo(() => {
    const R = 8.31446;
    // Reversible isothermal
    const revWorkJ = feMoles * R * feTempK * Math.log(feVolRatio);
    const revHeatJ = revWorkJ;
    const revDeltaU = 0;
    const revDeltaS_univ = 0;

    // Free expansion
    const freeWorkJ = 0;
    const freeHeatJ = 0;
    const freeDeltaU = 0;
    const freeDeltaS_univ = feMoles * R * Math.log(feVolRatio);

    return {
      revWorkJ: Number(revWorkJ.toFixed(1)),
      revHeatJ: Number(revHeatJ.toFixed(1)),
      revDeltaU,
      revDeltaS_univ,
      freeWorkJ,
      freeHeatJ,
      freeDeltaU,
      freeDeltaS_univ: Number(freeDeltaS_univ.toFixed(2))
    };
  }, [feMoles, feTempK, feVolRatio]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 9: Heat Engine Thermal Efficiency & Second Law Limits
  // ──────────────────────────────────────────────────────────────────────────
  const [engThK, setEngThK] = useState<number>(600.0);
  const [engTcK, setEngTcK] = useState<number>(300.0);
  const [engQhJ, setEngQhJ] = useState<number>(1000.0);
  const [engQcJ, setEngQcJ] = useState<number>(600.0);

  const engResults = useMemo(() => {
    const carnotEfficiency = 1 - engTcK / engThK;
    const actualWork = engQhJ - engQcJ;
    const actualEfficiency = engQhJ > 0 ? actualWork / engQhJ : 0;
    const isViolatingSecondLaw = actualEfficiency > carnotEfficiency;

    return {
      carnotEfficiency: Number((carnotEfficiency * 100).toFixed(1)),
      actualEfficiency: Number((actualEfficiency * 100).toFixed(1)),
      actualWork: Number(actualWork.toFixed(1)),
      isViolatingSecondLaw
    };
  }, [engThK, engTcK, engQhJ, engQcJ]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 10: 4-Stage Carnot Cycle
  // ──────────────────────────────────────────────────────────────────────────
  const [carnotThK, setCarnotThK] = useState<number>(600.0);
  const [carnotTcK, setCarnotTcK] = useState<number>(300.0);
  const [carnotQhJ, setCarnotQhJ] = useState<number>(1200.0);

  const carnotResults = useMemo(() => {
    const eta = 1 - carnotTcK / carnotThK;
    const wOut = carnotQhJ * eta;
    const qC = carnotQhJ * (carnotTcK / carnotThK);

    return {
      etaPercent: Number((eta * 100).toFixed(1)),
      wOut: Number(wOut.toFixed(1)),
      qC: Number(qC.toFixed(1)),
      tempRatio: Number((carnotTcK / carnotThK).toFixed(3))
    };
  }, [carnotThK, carnotTcK, carnotQhJ]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 11: Refrigerator & Heat Pump COP
  // ──────────────────────────────────────────────────────────────────────────
  const [refThK, setRefThK] = useState<number>(310.0); // Hot room (37°C)
  const [refTcK, setRefTcK] = useState<number>(260.0); // Cold freezer (-13°C)
  const [refWorkInputJ, setRefWorkInputJ] = useState<number>(200.0);

  const refResults = useMemo(() => {
    const deltaT = refThK - refTcK;
    const safeDeltaT = Math.max(1, deltaT);
    const copR = refTcK / safeDeltaT;
    const copHP = refThK / safeDeltaT;
    const coolingExtractedJ = refWorkInputJ * copR;
    const heatDumpedJ = coolingExtractedJ + refWorkInputJ;

    return {
      copR: Number(copR.toFixed(2)),
      copHP: Number(copHP.toFixed(2)),
      coolingExtractedJ: Number(coolingExtractedJ.toFixed(1)),
      heatDumpedJ: Number(heatDumpedJ.toFixed(1))
    };
  }, [refThK, refTcK, refWorkInputJ]);

  // ──────────────────────────────────────────────────────────────────────────
  // Mode 12: Zeroth Law Three-Body Simulator
  // ──────────────────────────────────────────────────────────────────────────
  const [zBodyATemp, setZBodyATemp] = useState<number>(320);
  const [zBodyBTemp, setZBodyBTemp] = useState<number>(320);
  const [zBodyCTemp, setZBodyCTemp] = useState<number>(320);

  const zResults = useMemo(() => {
    const aEqC = zBodyATemp === zBodyCTemp;
    const bEqC = zBodyBTemp === zBodyCTemp;
    const aEqB = zBodyATemp === zBodyBTemp;
    const isTransitive = aEqC && bEqC && aEqB;

    return {
      aEqC,
      bEqC,
      aEqB,
      isTransitive
    };
  }, [zBodyATemp, zBodyBTemp, zBodyCTemp]);

  // ──────────────────────────────────────────────────────────────────────────
  // Navigation Tabs for 12 Modes
  // ──────────────────────────────────────────────────────────────────────────
  const VIS_MODES = [
    { id: 'first_law_flow', name: 'First Law Flow', icon: Zap, badge: 'Core Balance' },
    { id: 'carnot_cycle_4stage', name: 'Carnot 4-Stage', icon: Flame, badge: 'High Yield' },
    { id: 'pv_work_integral', name: 'P-V Work (∫p dV)', icon: Activity, badge: 'Work' },
    { id: 'gas_state_explorer', name: 'State (pV=nRT)', icon: Wind, badge: 'Ideal Gas' },
    { id: 'process_comparator', name: '5 Processes Comp', icon: Layers, badge: 'Comparison' },
    { id: 'isothermal_vs_adiabatic', name: 'Iso vs Adiabat', icon: TrendingDown, badge: 'Slope γ' },
    { id: 'heat_capacity_models', name: 'Heat Capacities', icon: Scale, badge: 'Mayer & γ' },
    { id: 'cyclic_engine_loop', name: 'Cyclic P-V Loop', icon: RefreshCw, badge: 'Cycles' },
    { id: 'free_expansion_demo', name: 'Free Expansion', icon: Split, badge: 'Irreversible' },
    { id: 'heat_engine_balance', name: 'Heat Engine η', icon: Cpu, badge: '2nd Law' },
    { id: 'refrigerator_heatpump', name: 'Fridge & Heat Pump', icon: Thermometer, badge: 'COP' },
    { id: 'zeroth_law_bodies', name: 'Zeroth Law', icon: Compass, badge: 'Equilibrium' }
  ];

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden space-y-6">
      {/* Visualizer Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Interactive Thermodynamics Laboratory
            </span>
            <span className="text-xs text-white/50">Chapter 11 Simulator</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Thermodynamics Mathematical Simulation Workbench</span>
          </h3>
          <p className="text-xs text-white/60">
            Real-time interactive exploration of First Law energy flow, P-V work, 5 thermodynamic processes, molecular heat capacities, Carnot engines, refrigerators, and Second Law limits.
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
              onClick={() => setActiveMode(mode.id as ThermoVisMode)}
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
      {/* MODE 1: FIRST LAW ENERGY FLOW BALANCE                                */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'first_law_flow' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Thermodynamic System Boundary Energy Exchange</span>
              <span className="text-amber-400 font-mono">\Delta U = Q - W_&#123;\text&#123;by&#125;&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* System Boundary */}
              <rect x="150" y="45" width="200" height="150" fill="#1e293b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6,4" rx="12" />
              <text x="250" y="70" fill="#f59e0b" fontSize="12" fontWeight="bold" textAnchor="middle" letterSpacing="1">
                SYSTEM BOUNDARY
              </text>

              {/* Internal Energy State Box */}
              <rect x="180" y="90" width="140" height="70" fill="#040611" stroke="#38bdf8" strokeWidth="2" rx="8" />
              <text x="250" y="112" fill="#94a3b8" fontSize="10" textAnchor="middle">
                INTERNAL ENERGY CHANGE
              </text>
              <text x="250" y="140" fill={flResults.deltaU >= 0 ? '#38bdf8' : '#f43f5e'} fontSize="18" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                ΔU = {flResults.deltaU > 0 ? `+${flResults.deltaU}` : flResults.deltaU} J
              </text>

              {/* Heat Q Arrow (Left) */}
              <g transform="translate(30, 95)">
                {flHeatQ >= 0 ? (
                  <>
                    <path d="M 0 30 L 105 30" stroke="#f43f5e" strokeWidth="4" />
                    <polygon points="115,30 100,24 100,36" fill="#f43f5e" />
                    <text x="50" y="18" fill="#f43f5e" fontSize="12" fontWeight="bold" textAnchor="middle">
                      +Q in = {flHeatQ} J
                    </text>
                  </>
                ) : (
                  <>
                    <path d="M 115 30 L 10 30" stroke="#f43f5e" strokeWidth="4" />
                    <polygon points="0,30 15,24 15,36" fill="#f43f5e" />
                    <text x="50" y="18" fill="#f43f5e" fontSize="12" fontWeight="bold" textAnchor="middle">
                      -Q out = {Math.abs(flHeatQ)} J
                    </text>
                  </>
                )}
              </g>

              {/* Work W_by Arrow (Right) */}
              <g transform="translate(360, 95)">
                {flWorkBy >= 0 ? (
                  <>
                    <path d="M 0 30 L 95 30" stroke="#10b981" strokeWidth="4" />
                    <polygon points="105,30 90,24 90,36" fill="#10b981" />
                    <text x="50" y="18" fill="#10b981" fontSize="12" fontWeight="bold" textAnchor="middle">
                      +W by = {flWorkBy} J
                    </text>
                  </>
                ) : (
                  <>
                    <path d="M 105 30 L 10 30" stroke="#10b981" strokeWidth="4" />
                    <polygon points="0,30 15,24 15,36" fill="#10b981" />
                    <text x="50" y="18" fill="#10b981" fontSize="12" fontWeight="bold" textAnchor="middle">
                      -W on = {Math.abs(flWorkBy)} J
                    </text>
                  </>
                )}
              </g>

              <text x="250" y="222" fill="#94a3b8" fontSize="11" textAnchor="middle">
                {flResults.qFlowText} | {flResults.wFlowText}
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Strict Sign Convention:</span> Heat entering the system is strictly positive (<InlineMath math="Q > 0" />). Work done BY the gas during expansion is strictly positive (<InlineMath math="W_{\text{by}} > 0" />). The First Law states <InlineMath math="\Delta U = Q - W_{\text{by}}" />.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Energy Transfers</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Heat Added to System (Q):</span>
                  <span className="font-mono text-rose-400">{flHeatQ > 0 ? `+${flHeatQ}` : flHeatQ} J</span>
                </div>
                <input
                  type="range"
                  min="-800"
                  max="1000"
                  step="50"
                  value={flHeatQ}
                  onChange={(e) => setFlHeatQ(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Work Done by System (W_by):</span>
                  <span className="font-mono text-emerald-400">{flWorkBy > 0 ? `+${flWorkBy}` : flWorkBy} J</span>
                </div>
                <input
                  type="range"
                  min="-800"
                  max="1000"
                  step="50"
                  value={flWorkBy}
                  onChange={(e) => setFlWorkBy(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Quick Preset Buttons */}
              <div className="space-y-1">
                <span className="text-[11px] text-white/50 uppercase tracking-wider font-semibold">Special Case Presets:</span>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  <button
                    onClick={() => { setFlHeatQ(500); setFlWorkBy(0); }}
                    className="p-1.5 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-left text-white/80"
                  >
                    <span className="block font-bold text-amber-400">Isochoric (W = 0)</span>
                    <span className="text-[10px] text-white/50">ΔU = Q = +500 J</span>
                  </button>
                  <button
                    onClick={() => { setFlHeatQ(0); setFlWorkBy(300); }}
                    className="p-1.5 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-left text-white/80"
                  >
                    <span className="block font-bold text-cyan-400">Adiabatic Exp (Q = 0)</span>
                    <span className="text-[10px] text-white/50">ΔU = -W = -300 J (Cools)</span>
                  </button>
                  <button
                    onClick={() => { setFlHeatQ(0); setFlWorkBy(-300); }}
                    className="p-1.5 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-left text-white/80"
                  >
                    <span className="block font-bold text-purple-400">Adiabatic Comp</span>
                    <span className="text-[10px] text-white/50">ΔU = +300 J (Heats)</span>
                  </button>
                  <button
                    onClick={() => { setFlHeatQ(400); setFlWorkBy(400); }}
                    className="p-1.5 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-left text-white/80"
                  >
                    <span className="block font-bold text-emerald-400">Isothermal (ΔU = 0)</span>
                    <span className="text-[10px] text-white/50">Q = W = +400 J</span>
                  </button>
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Energy Balance:</div>
                <div className="text-cyan-300 font-bold">ΔU = {flHeatQ} - ({flWorkBy}) = {flResults.deltaU} J</div>
                <div className="text-amber-300">Thermal State: {flResults.deltaU > 0 ? 'Temperature Rises (+ΔT)' : flResults.deltaU < 0 ? 'Temperature Drops (-ΔT)' : 'Constant Temperature (ΔT = 0)'}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 2: QUASISTATIC P-V WORK INTEGRAL                                */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'pv_work_integral' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Signed Area Under Path on P-V Diagram</span>
              <span className="text-amber-400 font-mono">W_&#123;\text&#123;by&#125;&#125; = \int_&#123;V_i&#125;^&#123;V_f&#125; p(V) \, dV</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Axes */}
              <line x1="60" y1="200" x2="450" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="30" x2="60" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="440" y="215" fill="#94a3b8" fontSize="10">Volume V</text>
              <text x="40" y="35" fill="#94a3b8" fontSize="10">Pressure p</text>

              {/* Map coordinates to SVG */}
              {(() => {
                const x1 = 60 + (pvViL / 40) * 360;
                const x2 = 60 + (pvVfL / 40) * 360;
                const y1 = 200 - (pvPressKpa / 250) * 160;
                const y2 = pvProcessType === 'isobaric' ? y1 : 200 - (pvEndPressKpa / 250) * 160;

                return (
                  <g>
                    {/* Shaded Area under Curve */}
                    <polygon
                      points={`${x1},200 ${x1},${y1} ${x2},${y2} ${x2},200`}
                      fill={pvResults.isExpansion ? '#10b981' : '#f43f5e'}
                      fillOpacity="0.25"
                      stroke={pvResults.isExpansion ? '#10b981' : '#f43f5e'}
                      strokeWidth="1"
                      strokeDasharray="4,2"
                    />

                    {/* Process Path Line */}
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fbbf24" strokeWidth="3" />

                    {/* Path Direction Arrow */}
                    <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r="4" fill="#fbbf24" />

                    {/* Initial State Point */}
                    <circle cx={x1} cy={y1} r="6" fill="#38bdf8" />
                    <text x={x1} y={y1 - 10} fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">
                      State 1 ({pvViL} L, {pvPressKpa} kPa)
                    </text>
                    <line x1={x1} y1={y1} x2={x1} y2="200" stroke="#38bdf8" strokeDasharray="3,3" />

                    {/* Final State Point */}
                    <circle cx={x2} cy={y2} r="6" fill="#f43f5e" />
                    <text x={x2} y={y2 - 10} fill="#f43f5e" fontSize="10" textAnchor="middle" fontWeight="bold">
                      State 2 ({pvVfL} L, {pvProcessType === 'isobaric' ? pvPressKpa : pvEndPressKpa} kPa)
                    </text>
                    <line x1={x2} y1={y2} x2={x2} y2="200" stroke="#f43f5e" strokeDasharray="3,3" />

                    {/* Work Annotation */}
                    <text x={(x1 + x2) / 2} y="150" fill="#fbbf24" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      W = {pvResults.workJ > 0 ? `+${pvResults.workJ}` : pvResults.workJ} J
                    </text>
                  </g>
                );
              })()}

              <text x="250" y="232" fill="#94a3b8" fontSize="11" textAnchor="middle">
                {pvResults.isExpansion ? 'Expansion: Area is POSITIVE (+W)' : pvResults.isCompression ? 'Compression: Area is NEGATIVE (-W)' : 'Zero Volume Change: W = 0'}
              </text>
            </svg>
            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Graphical Work Rule:</span> The area under the path on a P-V graph is the work done BY the gas. Moving left-to-right (expansion) gives positive work; moving right-to-left (compression) gives negative work.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Path Controls</h4>

              <div>
                <label className="text-xs text-white/70 block mb-1">Process Type:</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setPvProcessType('isobaric')}
                    className={`p-2 rounded-lg border font-bold ${pvProcessType === 'isobaric' ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-white/5 text-white/60 border-white/5'}`}
                  >
                    Constant Pressure
                  </button>
                  <button
                    onClick={() => setPvProcessType('linear_expansion')}
                    className={`p-2 rounded-lg border font-bold ${pvProcessType === 'linear_expansion' ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-white/5 text-white/60 border-white/5'}`}
                  >
                    Linear P-V Slope
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Initial Volume V_i:</span>
                  <span className="font-mono text-cyan-400">{pvViL} L</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="35"
                  step="1"
                  value={pvViL}
                  onChange={(e) => setPvViL(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Final Volume V_f:</span>
                  <span className="font-mono text-rose-400">{pvVfL} L</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="35"
                  step="1"
                  value={pvVfL}
                  onChange={(e) => setPvVfL(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Initial Pressure p_1:</span>
                  <span className="font-mono text-amber-400">{pvPressKpa} kPa</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="220"
                  step="10"
                  value={pvPressKpa}
                  onChange={(e) => setPvPressKpa(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Integral Output:</div>
                <div className="text-amber-300 font-bold text-sm">W = {pvResults.workJ} Joules</div>
                <div className="text-cyan-300">ΔV = {pvResults.deltaVL} Liters ({Number((pvResults.deltaVL * 1e-3).toFixed(4))} m³)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 4: 5 THERMODYNAMIC PROCESSES COMPARATOR                         */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'process_comparator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Dynamic P-V Process Path Simulation</span>
              <span className="text-amber-400 font-mono">Process: {compProcess.toUpperCase()}</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Axes */}
              <line x1="60" y1="200" x2="450" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="20" x2="60" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="440" y="215" fill="#94a3b8" fontSize="10">Volume V</text>
              <text x="40" y="25" fill="#94a3b8" fontSize="10">Pressure p</text>

              {/* Initial Point State 1 */}
              <circle cx="120" cy="110" r="6" fill="#38bdf8" />
              <text x="120" y="95" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">State 1</text>

              {/* Process Curve */}
              {compProcess === 'isothermal' && (
                <path d="M 120 110 Q 200 145 320 165" fill="none" stroke="#fbbf24" strokeWidth="3" />
              )}
              {compProcess === 'adiabatic' && (
                <path d="M 120 110 Q 180 160 320 185" fill="none" stroke="#a78bfa" strokeWidth="3" />
              )}
              {compProcess === 'isobaric' && (
                <line x1="120" y1="110" x2="320" y2="110" stroke="#10b981" strokeWidth="3" />
              )}
              {compProcess === 'isochoric' && (
                <line x1="120" y1="110" x2="120" y2="45" stroke="#f43f5e" strokeWidth="3" />
              )}
              {compProcess === 'cyclic' && (
                <polygon points="120,110 320,110 320,170 120,170" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="2" />
              )}

              {/* Final State Point */}
              {compProcess !== 'cyclic' && (
                <g>
                  <circle
                    cx={compProcess === 'isochoric' ? 120 : 320}
                    cy={compProcess === 'isobaric' ? 110 : compProcess === 'isothermal' ? 165 : compProcess === 'adiabatic' ? 185 : 45}
                    r="6"
                    fill="#f59e0b"
                  />
                  <text
                    x={compProcess === 'isochoric' ? 120 : 320}
                    y={compProcess === 'isobaric' ? 95 : compProcess === 'isothermal' ? 155 : compProcess === 'adiabatic' ? 175 : 35}
                    fill="#f59e0b"
                    fontSize="10"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    State 2
                  </text>
                </g>
              )}

              {/* Numerical readout on plot */}
              <text x="250" y="225" fill="#fbbf24" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                W = {compResults.workJ} J | Q = {compResults.heatQJ} J | ΔU = {compResults.deltaUJ} J
              </text>
            </svg>

            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Comparative Process Physics:</span> Isobaric heating does the most expansion work (<InlineMath math="p\Delta V" />). Isochoric does ZERO work. Adiabatic has zero heat transfer (<InlineMath math="Q = 0" />). Isothermal ideal gas has zero internal energy change (<InlineMath math="\Delta U = 0" />).
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Select Process Mode</h4>

              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {(['isothermal', 'isochoric', 'isobaric', 'adiabatic', 'cyclic'] as const).map((proc) => (
                  <button
                    key={proc}
                    onClick={() => setCompProcess(proc)}
                    className={`p-2 rounded-lg border font-bold capitalize transition-all ${
                      compProcess === proc
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                        : 'bg-white/5 text-white/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    {proc}
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1">Working Gas Model:</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setCompGasType('monatomic')}
                    className={`p-1.5 rounded border ${compGasType === 'monatomic' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold' : 'bg-white/5 text-white/60 border-white/5'}`}
                  >
                    Monatomic (γ = 1.67)
                  </button>
                  <button
                    onClick={() => setCompGasType('diatomic')}
                    className={`p-1.5 rounded border ${compGasType === 'diatomic' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold' : 'bg-white/5 text-white/60 border-white/5'}`}
                  >
                    Diatomic (γ = 1.40)
                  </button>
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Final State 2 Outputs:</div>
                <div className="text-amber-300">Final Pressure: {compResults.pfKpa} kPa</div>
                <div className="text-cyan-300">Final Temperature: {compResults.tfK} K</div>
                <div className="text-rose-300">Heat Transfer Q: {compResults.heatQJ} J</div>
                <div className="text-emerald-300">Work Done W_by: {compResults.workJ} J</div>
                <div className="text-purple-300">Internal Energy ΔU: {compResults.deltaUJ} J</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 5: ISOTHERMAL VS ADIABATIC SLOPE COMPARISON                     */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'isothermal_vs_adiabatic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Slope Comparison: Adiabat is γ times steeper</span>
              <span className="text-amber-400 font-mono">(dp/dV)_&#123;\text&#123;ad&#125;&#125; = \gamma (dp/dV)_&#123;\text&#123;iso&#125;&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Axes */}
              <line x1="60" y1="200" x2="450" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="20" x2="60" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="440" y="215" fill="#94a3b8" fontSize="10">Volume V</text>
              <text x="40" y="25" fill="#94a3b8" fontSize="10">Pressure p</text>

              {/* Shared Initial Point (V_0, p_0) */}
              <circle cx="120" cy="50" r="6" fill="#fbbf24" />
              <text x="120" y="38" fill="#fbbf24" fontSize="11" textAnchor="middle" fontWeight="bold">
                (V₀, p₀, T₀ = 400 K)
              </text>

              {/* Isothermal curve (T = const) */}
              <path d="M 120 50 Q 220 110 380 135" fill="none" stroke="#38bdf8" strokeWidth="3" />
              <text x="390" y="130" fill="#38bdf8" fontSize="11" fontWeight="bold">
                Isotherm (T = 400 K)
              </text>

              {/* Adiabatic curve (steeper, cools) */}
              <path d="M 120 50 Q 200 135 380 180" fill="none" stroke="#f43f5e" strokeWidth="3" />
              <text x="390" y="180" fill="#f43f5e" fontSize="11" fontWeight="bold">
                Adiabat (T = {slopeResults.T_ad} K)
              </text>

              {/* Slope Tangents Indicator */}
              <text x="250" y="232" fill="#fbbf24" fontSize="11" textAnchor="middle" fontWeight="bold">
                Adiabatic slope is {slopeResults.slopeRatio}× STEEPER than Isothermal slope!
              </text>
            </svg>

            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Critical IISER Diagnostic:</span> When expanding from the same starting point, the adiabat ALWAYS lies strictly BELOW the isotherm on a P-V graph because the gas loses temperature during expansion (<InlineMath math="\Delta T = -{slopeResults.tempDrop}\text{ K}" />).
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Expansion Parameters</h4>

              <div>
                <label className="text-xs text-white/70 block mb-1">Gas Type (γ):</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => setSlopeGasType('monatomic')}
                    className={`p-2 rounded-lg border font-bold ${slopeGasType === 'monatomic' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'bg-white/5 text-white/60 border-white/5'}`}
                  >
                    Monatomic (γ = 1.67)
                  </button>
                  <button
                    onClick={() => setSlopeGasType('diatomic')}
                    className={`p-2 rounded-lg border font-bold ${slopeGasType === 'diatomic' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'bg-white/5 text-white/60 border-white/5'}`}
                  >
                    Diatomic (γ = 1.40)
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Volume Expansion Ratio V_f / V_i:</span>
                  <span className="font-mono text-amber-400">{slopeExpRatio.toFixed(1)}×</span>
                </div>
                <input
                  type="range"
                  min="1.2"
                  max="4.0"
                  step="0.2"
                  value={slopeExpRatio}
                  onChange={(e) => setSlopeExpRatio(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-2">
                <div className="text-white/60">State Comparisons at V_f:</div>
                <div className="flex justify-between bg-black/30 p-2 rounded">
                  <span className="text-cyan-300">Isothermal:</span>
                  <span className="text-cyan-300 font-bold">{slopeResults.p_iso} kPa, {slopeResults.T_iso} K</span>
                </div>
                <div className="flex justify-between bg-black/30 p-2 rounded">
                  <span className="text-rose-300">Adiabatic:</span>
                  <span className="text-rose-300 font-bold">{slopeResults.p_ad} kPa, {slopeResults.T_ad} K</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 10: 4-STAGE CARNOT CYCLE                                        */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'carnot_cycle_4stage' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Reversible 4-Stage Carnot Engine Cycle on P-V Diagram</span>
              <span className="text-amber-400 font-mono">\eta_C = 1 - \frac&#123;T_C&#125;&#123;T_H&#125;</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Axes */}
              <line x1="60" y1="200" x2="450" y2="200" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="20" x2="60" y2="200" stroke="#475569" strokeWidth="2" />
              <text x="440" y="215" fill="#94a3b8" fontSize="10">Volume V</text>
              <text x="40" y="25" fill="#94a3b8" fontSize="10">Pressure p</text>

              {/* Carnot 4 vertices */}
              {/* A: (120, 50) - Start of hot isotherm */}
              {/* B: (220, 90) - End of hot isotherm, start of adiabat */}
              {/* C: (360, 160) - End of adiabat, start of cold isotherm */}
              {/* D: (220, 140) - End of cold isotherm, start of adiabat comp */}
              <polygon
                points="120,50 220,90 360,160 220,140"
                fill="#f59e0b"
                fillOpacity="0.2"
                stroke="#f59e0b"
                strokeWidth="2.5"
              />

              {/* Vertex A */}
              <circle cx="120" cy="50" r="5" fill="#f43f5e" />
              <text x="110" y="45" fill="#f43f5e" fontSize="10" fontWeight="bold">A (T_H)</text>

              {/* Vertex B */}
              <circle cx="220" cy="90" r="5" fill="#f43f5e" />
              <text x="230" y="85" fill="#f43f5e" fontSize="10" fontWeight="bold">B (T_H)</text>

              {/* Vertex C */}
              <circle cx="360" cy="160" r="5" fill="#38bdf8" />
              <text x="375" y="165" fill="#38bdf8" fontSize="10" fontWeight="bold">C (T_C)</text>

              {/* Vertex D */}
              <circle cx="220" cy="140" r="5" fill="#38bdf8" />
              <text x="205" y="150" fill="#38bdf8" fontSize="10" fontWeight="bold">D (T_C)</text>

              {/* Heat Arrows */}
              <text x="170" y="60" fill="#f43f5e" fontSize="11" fontWeight="bold">Q_H in at T_H</text>
              <text x="290" y="160" fill="#38bdf8" fontSize="11" fontWeight="bold">Q_C out at T_C</text>

              {/* Center Work Callout */}
              <text x="230" y="115" fill="#fbbf24" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                W_net = {carnotResults.wOut} J
              </text>

              <text x="250" y="232" fill="#94a3b8" fontSize="11" textAnchor="middle">
                Carnot Efficiency η_C = {carnotResults.etaPercent}% | Q_C = {carnotResults.qC} J
              </text>
            </svg>

            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Carnot Principle:</span> Composed of two isotherms (<InlineMath math="T_H" /> and <InlineMath math="T_C" />) and two adiabats. Heat is absorbed ONLY at <InlineMath math="T_H" /> and rejected ONLY at <InlineMath math="T_C" />. The efficiency <InlineMath math="\eta_C = 1 - T_C / T_H" /> depends strictly on Kelvin temperatures.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Reservoir Temperatures</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Hot Reservoir T_H:</span>
                  <span className="font-mono text-rose-400">{carnotThK} K ({Number((carnotThK - 273.15).toFixed(1))} °C)</span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="1000"
                  step="25"
                  value={carnotThK}
                  onChange={(e) => setCarnotThK(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Cold Reservoir T_C:</span>
                  <span className="font-mono text-cyan-400">{carnotTcK} K ({Number((carnotTcK - 273.15).toFixed(1))} °C)</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max={Math.min(carnotThK - 50, 500)}
                  step="10"
                  value={carnotTcK}
                  onChange={(e) => setCarnotTcK(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Heat Input Q_H:</span>
                  <span className="font-mono text-amber-400">{carnotQhJ} J</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={carnotQhJ}
                  onChange={(e) => setCarnotQhJ(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Carnot Performance:</div>
                <div className="text-amber-300 font-bold text-sm">Efficiency η_C = {carnotResults.etaPercent}%</div>
                <div className="text-emerald-300">Net Work Produced: W_out = {carnotResults.wOut} J</div>
                <div className="text-rose-300">Waste Heat Rejected: Q_C = {carnotResults.qC} J</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 11: REFRIGERATOR & HEAT PUMP COP                                */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'refrigerator_heatpump' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Refrigeration Cycle (Counterclockwise P-V Path)</span>
              <span className="text-amber-400 font-mono">\mathrm&#123;COP&#125;_&#123;HP&#125; = \mathrm&#123;COP&#125;_R + 1</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Hot Environment (Kitchen / Room) */}
              <rect x="40" y="30" width="420" height="40" fill="#f43f5e" fillOpacity="0.2" stroke="#f43f5e" strokeWidth="1.5" rx="6" />
              <text x="250" y="55" fill="#f43f5e" fontSize="13" fontWeight="bold" textAnchor="middle">
                HOT ENVIRONMENT T_H = {refThK} K ({Number((refThK - 273.15).toFixed(1))} °C)
              </text>

              {/* Cold Refrigerated Space (Freezer) */}
              <rect x="40" y="170" width="420" height="40" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1.5" rx="6" />
              <text x="250" y="195" fill="#38bdf8" fontSize="13" fontWeight="bold" textAnchor="middle">
                COLD SPACE T_C = {refTcK} K ({Number((refTcK - 273.15).toFixed(1))} °C)
              </text>

              {/* Compressor Core */}
              <circle cx="250" cy="120" r="35" fill="#1e293b" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="250" y="118" fill="#fbbf24" fontSize="11" fontWeight="bold" textAnchor="middle">COMPRESSOR</text>
              <text x="250" y="132" fill="#94a3b8" fontSize="9" textAnchor="middle">W_in = {refWorkInputJ} J</text>

              {/* Upward heat flow arrow (Q_C from cold) */}
              <path d="M 250 170 L 250 155" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrow)" />
              <text x="290" y="165" fill="#38bdf8" fontSize="10 font-bold">Q_C = {refResults.coolingExtractedJ} J</text>

              {/* Upward heat flow arrow (Q_H into hot) */}
              <path d="M 250 85 L 250 70" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
              <text x="290" y="80" fill="#f43f5e" fontSize="10 font-bold">Q_H = {refResults.heatDumpedJ} J</text>

              <text x="250" y="232" fill="#fbbf24" fontSize="11" textAnchor="middle" fontWeight="bold">
                Refrigerator COP_R = {refResults.copR} | Heat Pump COP_HP = {refResults.copHP}
              </text>
            </svg>

            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Refrigerator vs Heat Pump Relation:</span> For any cycle between the same temperatures, <InlineMath math="\mathrm{COP}_{\text{HP}} = \mathrm{COP}_R + 1" />. A heat pump delivers more heat (<InlineMath math="Q_H = Q_C + W_{\text{in}}" />) because all electrical compressor work also turns into thermal energy in the room.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Temperature Settings</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Room Temp T_H:</span>
                  <span className="font-mono text-rose-400">{refThK} K</span>
                </div>
                <input
                  type="range"
                  min="290"
                  max="350"
                  step="2"
                  value={refThK}
                  onChange={(e) => setRefThK(parseFloat(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Cold Temp T_C:</span>
                  <span className="font-mono text-cyan-400">{refTcK} K</span>
                </div>
                <input
                  type="range"
                  min="230"
                  max={Math.min(refThK - 5, 290)}
                  step="2"
                  value={refTcK}
                  onChange={(e) => setRefTcK(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Compressor Work Input:</span>
                  <span className="font-mono text-amber-400">{refWorkInputJ} J</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="50"
                  value={refWorkInputJ}
                  onChange={(e) => setRefWorkInputJ(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                <div className="text-white/60">Coefficient of Performance:</div>
                <div className="text-cyan-300 font-bold">Refrigerator COP_R = {refResults.copR}</div>
                <div className="text-amber-300 font-bold">Heat Pump COP_HP = {refResults.copHP}</div>
                <div className="text-rose-300">Room Exhaust Q_H = {refResults.heatDumpedJ} J</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* MODE 12: ZEROTH LAW THREE-BODY SIMULATOR                             */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      {activeMode === 'zeroth_law_bodies' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
            <div className="text-xs text-white/60 mb-2 font-mono flex justify-between w-full">
              <span>Zeroth Law Transitivity & Temperature State</span>
              <span className="text-amber-400 font-mono">(T_A = T_C \land T_B = T_C) \implies T_A = T_B</span>
            </div>
            <svg viewBox="0 0 500 240" className="w-full h-56">
              <rect width="500" height="240" fill="#080C1F" rx="8" />

              {/* Body A */}
              <rect x="50" y="40" width="110" height="80" fill="#1e293b" stroke={zResults.aEqB ? '#10b981' : '#f59e0b'} strokeWidth="2.5" rx="8" />
              <text x="105" y="70" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle">BODY A</text>
              <text x="105" y="95" fill="#fbbf24" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                {zBodyATemp} K
              </text>

              {/* Body B */}
              <rect x="340" y="40" width="110" height="80" fill="#1e293b" stroke={zResults.aEqB ? '#10b981' : '#f59e0b'} strokeWidth="2.5" rx="8" />
              <text x="395" y="70" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle">BODY B</text>
              <text x="395" y="95" fill="#fbbf24" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                {zBodyBTemp} K
              </text>

              {/* Reference Body C (Thermometer) */}
              <rect x="195" y="140" width="110" height="70" fill="#040611" stroke="#38bdf8" strokeWidth="2.5" rx="8" />
              <text x="250" y="165" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">THERMOMETER C</text>
              <text x="250" y="190" fill="#38bdf8" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                {zBodyCTemp} K
              </text>

              {/* Contact lines */}
              <line x1="160" y1="80" x2="340" y2="80" stroke={zResults.aEqB ? '#10b981' : '#f43f5e'} strokeWidth="2" strokeDasharray="4,3" />
              <line x1="105" y1="120" x2="195" y2="160" stroke={zResults.aEqC ? '#10b981' : '#f43f5e'} strokeWidth="2" />
              <line x1="395" y1="120" x2="305" y2="160" stroke={zResults.bEqC ? '#10b981' : '#f43f5e'} strokeWidth="2" />

              <text x="250" y="232" fill={zResults.isTransitive ? '#10b981' : '#f43f5e'} fontSize="11" textAnchor="middle" fontWeight="bold">
                {zResults.isTransitive ? '✓ Transitive Thermal Equilibrium Holds: T_A = T_B' : '✕ Out of Equilibrium: Heat Transfer Occurs'}
              </text>
            </svg>

            <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-300 w-full">
              <span className="font-bold">Foundation of Thermometry:</span> The Zeroth Law guarantees that if bodies A and B are each separately in thermal equilibrium with thermometer C, they will experience zero net heat transfer when placed in direct thermal contact.
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#040611] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-semibold text-white/90">Body Temperatures</h4>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Body A Temp:</span>
                  <span className="font-mono text-amber-400">{zBodyATemp} K</span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="400"
                  step="5"
                  value={zBodyATemp}
                  onChange={(e) => setZBodyATemp(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Body B Temp:</span>
                  <span className="font-mono text-amber-400">{zBodyBTemp} K</span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="400"
                  step="5"
                  value={zBodyBTemp}
                  onChange={(e) => setZBodyBTemp(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-white/70 mb-1">
                  <span>Thermometer C Temp:</span>
                  <span className="font-mono text-cyan-400">{zBodyCTemp} K</span>
                </div>
                <input
                  type="range"
                  min="250"
                  max="400"
                  step="5"
                  value={zBodyCTemp}
                  onChange={(e) => setZBodyCTemp(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={() => { setZBodyATemp(320); setZBodyBTemp(320); setZBodyCTemp(320); }}
                  className="w-full py-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-mono font-bold"
                >
                  Set Mutual Thermal Equilibrium (320 K)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
