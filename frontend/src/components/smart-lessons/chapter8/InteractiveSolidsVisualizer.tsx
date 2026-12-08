import React, { useState, useMemo } from 'react';
import {
  Compass,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
  TrendingUp,
  Maximize2,
  Sliders,
  Scale,
  Activity,
  Layers,
  ArrowRight,
  Split,
  Flame,
  Info,
  Maximize,
  Minimize
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type VisMode =
  | 'stress_strain'
  | 'hookes_law'
  | 'stress_strain_curve'
  | 'elastic_moduli'
  | 'poisson_effect'
  | 'wire_comparison'
  | 'elastic_energy'
  | 'series_parallel';

export function InteractiveSolidsVisualizer() {
  const [activeMode, setActiveMode] = useState<VisMode>('stress_strain_curve');

  // ── Mode 1: Stress & Strain Calculator ───────────────────────────────────
  const [ssForce, setSsForce] = useState(200); // N
  const [ssAreaMm2, setSsAreaMm2] = useState(2.0); // mm²
  const [ssLengthM, setSsLengthM] = useState(2.0); // m
  const [ssExtMm, setSsExtMm] = useState(1.0); // mm
  const [ssIsTensile, setSsIsTensile] = useState(true);

  const ssResults = useMemo(() => {
    const areaM2 = Math.max(1e-8, ssAreaMm2 * 1e-6);
    const lengthM = Math.max(0.01, ssLengthM);
    const extM = (ssExtMm * 1e-3);
    const stressPa = ssForce / areaM2;
    const strain = extM / lengthM;
    const percentStrain = strain * 100;
    const ymPa = strain > 0 ? stressPa / strain : 0;

    return {
      stressPa,
      stressMpa: Number((stressPa / 1e6).toFixed(3)),
      strain: Number(strain.toFixed(6)),
      percentStrain: Number(percentStrain.toFixed(4)),
      ymGpa: Number((ymPa / 1e9).toFixed(3)),
      nature: ssIsTensile ? 'Tensile (Elongation)' : 'Compressive (Shortening)'
    };
  }, [ssForce, ssAreaMm2, ssLengthM, ssExtMm, ssIsTensile]);

  // ── Mode 2: Hooke's Law & Axial Stiffness ────────────────────────────────
  const [hookeYgpa, setHookeYgpa] = useState(200); // GPa (Steel)
  const [hookeLengthM, setHookeLengthM] = useState(2.0); // m
  const [hookeDiamMm, setHookeDiamMm] = useState(1.128); // mm (gives ~1 mm² area)
  const [hookeForceN, setHookeForceN] = useState(100); // N

  const hookeResults = useMemo(() => {
    const radiusM = (Math.max(0.1, hookeDiamMm) / 2) * 1e-3;
    const areaM2 = Math.PI * radiusM * radiusM;
    const lengthM = Math.max(0.1, hookeLengthM);
    const yPa = hookeYgpa * 1e9;
    const stiffness = (yPa * areaM2) / lengthM; // N/m
    const compliance = 1 / stiffness; // m/N
    const elongationM = hookeForceN / stiffness;
    const elongationMm = elongationM * 1000;
    const strain = elongationM / lengthM;
    const stressMpa = (hookeForceN / areaM2) / 1e6;

    return {
      areaMm2: Number((areaM2 * 1e6).toFixed(3)),
      stiffness: Number(stiffness.toFixed(1)),
      complianceSci: compliance.toExponential(3),
      elongationMm: Number(elongationMm.toFixed(4)),
      strain: Number(strain.toFixed(6)),
      stressMpa: Number(stressMpa.toFixed(2))
    };
  }, [hookeYgpa, hookeLengthM, hookeDiamMm, hookeForceN]);

  // ── Mode 3: Interactive Stress–Strain Curve Explorer ─────────────────────
  const [curvePreset, setCurvePreset] = useState<'steel' | 'glass' | 'rubber'>('steel');
  const [curveStrain, setCurveStrain] = useState(0.001); // active strain slider

  const curveData = useMemo(() => {
    if (curvePreset === 'steel') {
      // Mild Steel (Ductile)
      const propLimit = 0.0015; // Point A
      const yieldPoint = 0.0025; // Point B
      const utsStrain = 0.15; // Point D
      const fractureStrain = 0.25; // Point E
      const Y = 200e9; // 200 GPa
      const sigmaP = Y * propLimit; // 300 MPa
      const sigmaY = 350e6; // 350 MPa
      const sigmaUTS = 500e6; // 500 MPa
      const sigmaFracture = 420e6; // 420 MPa

      let currentStress = 0;
      let region = '';
      let isPlastic = false;

      if (curveStrain <= propLimit) {
        currentStress = Y * curveStrain;
        region = 'Region OA: Linear Proportional Region (Hooke’s Law strictly valid)';
      } else if (curveStrain <= yieldPoint) {
        const t = (curveStrain - propLimit) / (yieldPoint - propLimit);
        currentStress = sigmaP + (sigmaY - sigmaP) * Math.sin(t * Math.PI * 0.5);
        region = 'Region AB: Elastic non-linear region (100% recoverable, Hooke’s law invalid)';
      } else if (curveStrain <= utsStrain) {
        isPlastic = true;
        const t = (curveStrain - yieldPoint) / (utsStrain - yieldPoint);
        currentStress = sigmaY + (sigmaUTS - sigmaY) * Math.sin(t * Math.PI * 0.5);
        region = 'Region BD: Plastic strain hardening (Permanent deformation occurs)';
      } else if (curveStrain <= fractureStrain) {
        isPlastic = true;
        const t = (curveStrain - utsStrain) / (fractureStrain - utsStrain);
        currentStress = sigmaUTS - (sigmaUTS - sigmaFracture) * (t * t);
        region = 'Region DE: Necking & ductile fracture';
      } else {
        isPlastic = true;
        currentStress = 0;
        region = 'Point E: Specimen fractured into two pieces!';
      }

      const permanentSet = isPlastic ? Math.max(0, curveStrain - currentStress / Y) : 0;

      return {
        material: 'Mild Structural Steel (Ductile Metal)',
        sigmaMpa: Number((currentStress / 1e6).toFixed(1)),
        region,
        isPlastic,
        permanentSet: Number((permanentSet * 100).toFixed(3)),
        propLimitStrain: propLimit,
        yieldStrain: yieldPoint,
        utsStrain,
        fractureStrain,
        sigmaP_Mpa: sigmaP / 1e6,
        sigmaY_Mpa: sigmaY / 1e6,
        sigmaUTS_Mpa: sigmaUTS / 1e6,
        sigmaF_Mpa: sigmaFracture / 1e6,
        behavior: 'Large plastic gap between UTS and fracture indicates HIGH DUCTILITY.'
      };
    } else if (curvePreset === 'glass') {
      // Glass (Brittle)
      const fractureStrain = 0.003;
      const Y = 70e9; // 70 GPa
      const currentStress = curveStrain <= fractureStrain ? Y * curveStrain : 0;
      const isFractured = curveStrain > fractureStrain;

      return {
        material: 'Inorganic Silica Glass (Brittle Solid)',
        sigmaMpa: Number((currentStress / 1e6).toFixed(1)),
        region: isFractured ? 'Fractured! Catastrophic brittle failure with zero necking.' : 'Linear elastic deformation right up to fracture point',
        isPlastic: false,
        permanentSet: 0,
        propLimitStrain: fractureStrain,
        yieldStrain: fractureStrain,
        utsStrain: fractureStrain,
        fractureStrain,
        sigmaP_Mpa: 210,
        sigmaY_Mpa: 210,
        sigmaUTS_Mpa: 210,
        sigmaF_Mpa: 210,
        behavior: 'Fracture point coincides with elastic limit. ZERO plastic deformation.'
      };
    } else {
      // Rubber / Elastomer
      const maxStrain = 5.0; // 500%
      // Non-linear sigmoid-like S-curve
      const stressMpa = 5 * Math.tanh(curveStrain * 0.8) + 2 * Math.pow(curveStrain / 4, 3);
      return {
        material: 'Vulcanized Natural Rubber (Elastomer)',
        sigmaMpa: Number(stressMpa.toFixed(2)),
        region: 'Non-linear reversible elastic uncoiling of polymer chains (Elastic Hysteresis)',
        isPlastic: false,
        permanentSet: 0,
        propLimitStrain: 0.001,
        yieldStrain: 5.0,
        utsStrain: 5.0,
        fractureStrain: 5.5,
        sigmaP_Mpa: 0.1,
        sigmaY_Mpa: 10,
        sigmaUTS_Mpa: 12,
        sigmaF_Mpa: 12,
        behavior: 'Enormous elastic strain (up to 500%) without obeying Hooke’s law.'
      };
    }
  }, [curvePreset, curveStrain]);

  // ── Mode 4: Elastic Moduli & Inter-Relations ──────────────────────────────
  const [modYgpa, setModYgpa] = useState(200); // GPa
  const [modNu, setModNu] = useState(0.25); // Poisson's ratio

  const moduliResults = useMemo(() => {
    const Y = modYgpa;
    const nu = Math.max(-0.95, Math.min(0.499, modNu));

    // G = Y / [2(1 + nu)]
    const G = Y / (2 * (1 + nu));
    // B = Y / [3(1 - 2*nu)]
    const B = Y / (3 * (1 - 2 * nu));
    // Compressibility kappa = 1 / B (in GPa^-1)
    const kappa = 1 / B;

    // Verify consistency: 9/Y = 3/G + 1/B
    const checkY = (9 * B * G) / (3 * B + G);

    return {
      Y: Number(Y.toFixed(1)),
      G: Number(G.toFixed(2)),
      B: Number(B.toFixed(2)),
      kappa: Number(kappa.toFixed(4)),
      checkY: Number(checkY.toFixed(1)),
      isCloseToIncompressible: nu >= 0.48,
      status:
        nu === 0.5
          ? 'Perfect Incompressibility (B → ∞, ΔV = 0)'
          : nu < 0
          ? 'Auxetic Material (Expands laterally under tension)'
          : 'Normal Isotropic Solid'
    };
  }, [modYgpa, modNu]);

  // ── Mode 5: Poisson's Ratio & Lateral Contraction ────────────────────────
  const [poiLengthM, setPoiLengthM] = useState(2.0); // m
  const [poiDiamMm, setPoiDiamMm] = useState(10.0); // mm
  const [poiStrain, setPoiStrain] = useState(0.002); // 0.2%
  const [poiNu, setPoiNu] = useState(0.30);

  const poiResults = useMemo(() => {
    const extM = poiLengthM * poiStrain;
    const extMm = extM * 1000;
    const transStrain = -poiNu * poiStrain;
    const deltaDMm = poiDiamMm * transStrain;
    const newDiamMm = poiDiamMm + deltaDMm;
    const volStrain = poiStrain * (1 - 2 * poiNu);
    const percentVol = volStrain * 100;

    return {
      extMm: Number(extMm.toFixed(3)),
      transStrain: Number(transStrain.toFixed(6)),
      deltaDMm: Number(deltaDMm.toFixed(4)),
      newDiamMm: Number(newDiamMm.toFixed(4)),
      percentVol: Number(percentVol.toFixed(3)),
      volTendency:
        poiNu === 0.5
          ? 'Zero volume change (Incompressible)'
          : poiNu < 0.5
          ? 'Volume INCREASES under tension (ΔV > 0)'
          : 'Volume decreases'
    };
  }, [poiLengthM, poiDiamMm, poiStrain, poiNu]);

  // ── Mode 6: Wire Elongation & Scaling Comparator ─────────────────────────
  const [w1Len, setW1Len] = useState(2.0); // m
  const [w1Diam, setW1Diam] = useState(1.0); // mm
  const [w1Y, setW1Y] = useState(200); // GPa (Steel)
  const [w1Force, setW1Force] = useState(100); // N

  const [w2Len, setW2Len] = useState(2.0); // m
  const [w2Diam, setW2Diam] = useState(2.0); // mm (double diam)
  const [w2Y, setW2Y] = useState(200); // GPa (Steel)
  const [w2Force, setW2Force] = useState(100); // N

  const wireCompResults = useMemo(() => {
    const a1 = (Math.PI * Math.pow(w1Diam * 1e-3, 2)) / 4;
    const a2 = (Math.PI * Math.pow(w2Diam * 1e-3, 2)) / 4;

    const deltaL1 = (w1Force * w1Len) / (a1 * w1Y * 1e9);
    const deltaL2 = (w2Force * w2Len) / (a2 * w2Y * 1e9);

    const k1 = (w1Y * 1e9 * a1) / w1Len;
    const k2 = (w2Y * 1e9 * a2) / w2Len;

    const ratioExt = deltaL2 > 0 ? deltaL1 / deltaL2 : 1;
    const ratioK = k1 > 0 ? k2 / k1 : 1;

    return {
      ext1Mm: Number((deltaL1 * 1000).toFixed(4)),
      ext2Mm: Number((deltaL2 * 1000).toFixed(4)),
      ratioExt: Number(ratioExt.toFixed(2)),
      k1: Number(k1.toFixed(0)),
      k2: Number(k2.toFixed(0)),
      ratioK: Number(ratioK.toFixed(2))
    };
  }, [w1Len, w1Diam, w1Y, w1Force, w2Len, w2Diam, w2Y, w2Force]);

  // ── Mode 7: Elastic Energy & 50% Dissipation Paradox ─────────────────────
  const [energyForceN, setEnergyForceN] = useState(100); // N
  const [energyExtMm, setEnergyExtMm] = useState(1.0); // mm
  const [energyLenM, setEnergyLenM] = useState(2.0); // m
  const [energyAreaMm2, setEnergyAreaMm2] = useState(1.0); // mm²

  const energyResults = useMemo(() => {
    const extM = energyExtMm * 1e-3;
    const volM3 = energyAreaMm2 * 1e-6 * energyLenM;

    // Stored elastic energy U = 0.5 * F * deltaL
    const uJ = 0.5 * energyForceN * extM;
    // Work done by gravity/constant force W = F * deltaL
    const wGravJ = energyForceN * extM;
    // Dissipated heat
    const heatJ = wGravJ - uJ;
    // Energy density u = U / Vol
    const uDensityJm3 = volM3 > 0 ? uJ / volM3 : 0;

    return {
      uJ: Number(uJ.toFixed(4)),
      wGravJ: Number(wGravJ.toFixed(4)),
      heatJ: Number(heatJ.toFixed(4)),
      uDensityKjM3: Number((uDensityJm3 / 1000).toFixed(2))
    };
  }, [energyForceN, energyExtMm, energyLenM, energyAreaMm2]);

  // ── Mode 8: Series & Parallel Composite Wires ────────────────────────────
  const [spK1, setSpK1] = useState(1000); // N/m
  const [spK2, setSpK2] = useState(2000); // N/m
  const [spTotalForce, setSpTotalForce] = useState(10); // N
  const [spIsParallel, setSpIsParallel] = useState(false);

  const spResults = useMemo(() => {
    const k1 = Math.max(1, spK1);
    const k2 = Math.max(1, spK2);
    const F = spTotalForce;

    if (spIsParallel) {
      // Parallel: common extension deltaL, forces add
      const kEq = k1 + k2;
      const deltaL_M = F / kEq;
      const f1 = k1 * deltaL_M;
      const f2 = k2 * deltaL_M;

      return {
        mode: 'Parallel (Rigid horizontal bar)',
        kEq: Number(kEq.toFixed(1)),
        commonExtMm: Number((deltaL_M * 1000).toFixed(3)),
        f1: Number(f1.toFixed(2)),
        f2: Number(f2.toFixed(2)),
        rule: 'Both wires undergo identical elongation; stiffer wire carries larger share of load.'
      };
    } else {
      // Series: common force F, extensions add
      const kEq = (k1 * k2) / (k1 + k2);
      const deltaL1_M = F / k1;
      const deltaL2_M = F / k2;
      const totalExtM = deltaL1_M + deltaL2_M;

      return {
        mode: 'Series (End-to-End connection)',
        kEq: Number(kEq.toFixed(1)),
        ext1Mm: Number((deltaL1_M * 1000).toFixed(3)),
        ext2Mm: Number((deltaL2_M * 1000).toFixed(3)),
        totalExtMm: Number((totalExtM * 1000).toFixed(3)),
        commonForce: F,
        rule: 'Identical tension transmits through both segments; compliances add: 1/k_eq = 1/k1 + 1/k2.'
      };
    }
  }, [spK1, spK2, spTotalForce, spIsParallel]);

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
            Solid Mechanics &amp; Elasticity Interactive Laboratory
          </h3>
          <p className="text-xs text-white/60">
            Real-time interactive exploration of stress-strain curves, Hooke's law limits, elastic moduli inter-relations, Poisson thinning, and composite wire systems.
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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { id: 'stress_strain_curve', label: '1. Stress–Strain Curve', icon: TrendingUp },
          { id: 'hookes_law', label: "2. Hooke's Law & k", icon: Zap },
          { id: 'stress_strain', label: '3. Stress & Strain', icon: Sliders },
          { id: 'elastic_moduli', label: '4. Elastic Moduli (Y, G, B)', icon: Layers },
          { id: 'poisson_effect', label: "5. Poisson's Ratio", icon: Minimize },
          { id: 'wire_comparison', label: '6. Wire Scaling (d²)', icon: Scale },
          { id: 'elastic_energy', label: '7. Stored Energy (50%)', icon: Flame },
          { id: 'series_parallel', label: '8. Series & Parallel', icon: Split }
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

      {/* ── MODE 1: STRESS–STRAIN CURVE EXPLORER (High Priority) ─────────── */}
      {activeMode === 'stress_strain_curve' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* SVG Interactive Curve */}
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center relative min-h-[320px]">
              <div className="flex justify-between items-center text-xs font-mono text-amber-400 mb-2">
                <span>Engineering Stress–Strain Diagram (σ vs ε)</span>
                <span className="text-white/50">{curveData.material}</span>
              </div>

              <svg viewBox="0 0 360 200" className="w-full h-64">
                <defs>
                  <linearGradient id="curveResilience" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                  </linearGradient>
                </defs>

                {/* Axes */}
                <line x1="35" y1="170" x2="340" y2="170" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                <line x1="35" y1="170" x2="35" y2="20" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />

                {/* Labels */}
                <text x="345" y="174" fill="#f59e0b" fontSize="9" fontFamily="monospace" fontWeight="bold">ε</text>
                <text x="30" y="15" fill="#f59e0b" fontSize="9" textAnchor="end" fontFamily="monospace" fontWeight="bold">σ (MPa)</text>
                <text x="35" y="185" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">O (0,0)</text>

                {curvePreset === 'steel' && (
                  <>
                    {/* Resilience Area shaded under OA */}
                    <polygon points="35,170 85,100 85,170" fill="url(#curveResilience)" />

                    {/* Proportional line OA */}
                    <line x1="35" y1="170" x2="85" y2="100" stroke="#10b981" strokeWidth="2.5" />
                    {/* Non-linear elastic curve AB */}
                    <path d="M 85 100 Q 100 88, 115 85" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                    {/* Plastic hardening curve B to D */}
                    <path d="M 115 85 Q 180 40, 240 45" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                    {/* Necking curve D to E */}
                    <path d="M 240 45 Q 280 50, 310 70" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,2" />

                    {/* Point A (Proportional Limit) */}
                    <circle cx="85" cy="100" r="3.5" fill="#10b981" />
                    <text x="85" y="93" fill="#10b981" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">A (σ_P)</text>

                    {/* Point B (Elastic Limit / Yield Point) */}
                    <circle cx="115" cy="85" r="3.5" fill="#38bdf8" />
                    <text x="115" y="78" fill="#38bdf8" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">B (σ_y)</text>

                    {/* Point D (UTS) */}
                    <circle cx="240" cy="45" r="4" fill="#f59e0b" />
                    <text x="240" y="38" fill="#f59e0b" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">D (UTS)</text>

                    {/* Point E (Fracture) */}
                    <circle cx="310" cy="70" r="4" fill="#ef4444" />
                    <text x="315" y="75" fill="#ef4444" fontSize="8" fontWeight="bold" fontFamily="monospace">E (Fracture)</text>

                    {/* Unloading Dotted Line if in plastic region */}
                    {curveStrain > 0.0025 && (
                      <g>
                        <line
                          x1={35 + (curveStrain / 0.25) * 275}
                          y1={170 - (curveData.sigmaMpa / 500) * 125}
                          x2={Math.max(35, 35 + (curveStrain / 0.25) * 275 - 50)}
                          y2={170}
                          stroke="#a855f7"
                          strokeDasharray="3,3"
                          strokeWidth="1.5"
                        />
                        <text
                          x={Math.max(35, 35 + (curveStrain / 0.25) * 275 - 50)}
                          y="182"
                          fill="#a855f7"
                          fontSize="8"
                          fontFamily="monospace"
                          textAnchor="middle"
                        >
                          Permanent Set
                        </text>
                      </g>
                    )}

                    {/* Active point marker */}
                    {(() => {
                      const px = 35 + (curveStrain / 0.25) * 275;
                      const py = 170 - (curveData.sigmaMpa / 500) * 125;
                      return (
                        <g>
                          <circle cx={px} cy={py} r="5" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
                          <line x1={px} y1={py} x2={px} y2={170} stroke="rgba(255,255,255,0.3)" strokeDasharray="2,2" />
                        </g>
                      );
                    })()}
                  </>
                )}

                {curvePreset === 'glass' && (
                  <>
                    {/* Linear to fracture */}
                    <line x1="35" y1="170" x2="260" y2="50" stroke="#38bdf8" strokeWidth="2.5" />
                    <circle cx="260" cy="50" r="4.5" fill="#ef4444" />
                    <text x="265" y="55" fill="#ef4444" fontSize="9" fontWeight="bold" fontFamily="monospace">E (Brittle Rupture)</text>
                  </>
                )}

                {curvePreset === 'rubber' && (
                  <>
                    {/* Sigmoid S-curve */}
                    <path d="M 35 170 Q 120 160, 200 120 T 310 40" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                    <text x="220" y="110" fill="#f59e0b" fontSize="8" fontFamily="monospace">Non-Linear Elastic</text>
                  </>
                )}
              </svg>

              <div className="flex justify-between items-center text-[10px] text-white/50 font-mono mt-1 px-2">
                <span className="text-emerald-400">Green OA: Linear Elastic</span>
                <span className="text-cyan-400">Blue AB: Non-linear Elastic</span>
                <span className="text-amber-400">Orange BD: Plastic Flow</span>
                <span className="text-rose-400">Red DE: Necking</span>
              </div>
            </div>

            {/* Controls & Metrics */}
            <div className="lg:col-span-5 space-y-4">
              {/* Preset Selector */}
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                    Material Preset:
                  </span>
                  <div className="flex gap-1.5">
                    {(['steel', 'glass', 'rubber'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => {
                          setCurvePreset(p);
                          setCurveStrain(p === 'rubber' ? 1.0 : 0.001);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono capitalize transition-all cursor-pointer ${
                          curvePreset === p
                            ? 'bg-amber-500 text-black font-bold'
                            : 'bg-white/5 text-white/60 hover:text-white'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Strain Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Applied Strain (ε):</span>
                    <span className="font-mono text-cyan-300 font-bold">
                      {curveStrain} ({(curveStrain * 100).toFixed(2)}%)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={curvePreset === 'steel' ? 0.25 : curvePreset === 'glass' ? 0.0035 : 5.0}
                    step={curvePreset === 'steel' ? 0.001 : curvePreset === 'glass' ? 0.0001 : 0.05}
                    value={curveStrain}
                    onChange={(e) => setCurveStrain(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>0 (Unstrained)</span>
                    <span>Proportional</span>
                    <span>UTS / Fracture</span>
                  </div>
                </div>
              </div>

              {/* Readouts Card */}
              <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3 text-xs">
                <div>
                  <span className="text-white/40 text-[10px] block font-mono uppercase">Current Deformation State:</span>
                  <span className="text-white font-semibold">{curveData.region}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 bg-black/40 rounded-lg">
                    <span className="text-white/40 text-[10px] block font-mono">Instantaneous Stress σ:</span>
                    <span className="text-amber-400 font-mono font-bold text-base">
                      {curveData.sigmaMpa} MPa
                    </span>
                  </div>
                  <div className="p-2.5 bg-black/40 rounded-lg">
                    <span className="text-white/40 text-[10px] block font-mono">Permanent Set ε_p:</span>
                    <span className={curveData.permanentSet > 0 ? 'text-rose-400 font-mono font-bold text-base' : 'text-emerald-400 font-mono font-bold text-base'}>
                      {curveData.permanentSet}%
                    </span>
                  </div>
                </div>

                <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[11px] text-amber-200">
                  <span className="font-bold">IISER Diagnostic: </span>
                  {curveData.behavior}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 2: HOOKE'S LAW & AXIAL STIFFNESS ────────────────────────── */}
      {activeMode === 'hookes_law' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[280px]">
              <div className="text-xs font-mono text-amber-400 mb-2">
                Linear Force–Extension Graph (Slope = Axial Stiffness k)
              </div>

              <svg viewBox="0 0 320 180" className="w-full h-56">
                <line x1="35" y1="150" x2="300" y2="150" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                <line x1="35" y1="150" x2="35" y2="20" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

                <text x="305" y="154" fill="#f59e0b" fontSize="9" fontFamily="monospace">ΔL (mm)</text>
                <text x="30" y="15" fill="#f59e0b" fontSize="9" textAnchor="end" fontFamily="monospace">F (N)</text>

                {/* Shaded Triangular Area = Stored Elastic Energy */}
                <polygon points="35,150 240,40 240,150" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.4)" />
                <text x="160" y="125" fill="#f59e0b" fontSize="9" fontFamily="monospace">Area = U = ½FΔL</text>

                {/* Linear Force-Extension Line */}
                <line x1="35" y1="150" x2="260" y2="25" stroke="#38bdf8" strokeWidth="2.5" />

                {/* Active Operating Point */}
                <circle cx="240" cy="40" r="4.5" fill="#10b981" />
                <text x="245" y="38" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  F = {hookeForceN} N
                </text>
              </svg>

              <div className="text-center font-mono text-xs text-white/70">
                Stiffness: <span className="text-amber-400 font-bold">k = YA / L₀ = {hookeResults.stiffness} N/m</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test D &amp; E Verification
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Young's Modulus (Y):</span>
                    <span className="font-mono text-cyan-300 font-bold">{hookeYgpa} GPa</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="400"
                    step="10"
                    value={hookeYgpa}
                    onChange={(e) => setHookeYgpa(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Wire Diameter (d):</span>
                    <span className="font-mono text-amber-300 font-bold">{hookeDiamMm} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3.0"
                    step="0.05"
                    value={hookeDiamMm}
                    onChange={(e) => setHookeDiamMm(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Tensile Load (F):</span>
                    <span className="font-mono text-emerald-300 font-bold">{hookeForceN} N</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="10"
                    value={hookeForceN}
                    onChange={(e) => setHookeForceN(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Elongation ΔL</span>
                  <span className="text-amber-400 font-mono font-bold text-sm">
                    {hookeResults.elongationMm} mm
                  </span>
                  <span className="text-white/40 text-[10px] block">FL₀ / (AY)</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Stiffness k</span>
                  <span className="text-cyan-400 font-mono font-bold text-sm">
                    {hookeResults.stiffness.toLocaleString()} N/m
                  </span>
                  <span className="text-white/40 text-[10px] block">YA / L₀</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 3: STRESS & STRAIN CALCULATOR ──────────────────────────── */}
      {activeMode === 'stress_strain' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative min-h-[280px]">
              <svg viewBox="-120 -70 240 140" className="w-full h-56">
                {/* Horizontal Rod */}
                <rect x="-70" y="-12" width="140" height="24" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />

                {/* Elongation Extension segment in dotted amber */}
                <rect x="70" y="-12" width="20" height="24" rx="2" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeDasharray="2,2" strokeWidth="1.2" />

                {/* Cross section hatch at left */}
                <ellipse cx="-70" cy="0" rx="4" ry="12" fill="#38bdf8" />

                {/* Applied Pulling Arrows */}
                {ssIsTensile ? (
                  <>
                    <line x1="90" y1="0" x2="115" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                    <polygon points="115,0 105,-4 105,4" fill="#f59e0b" />
                    <text x="105" y="-8" fill="#f59e0b" fontSize="8" fontFamily="monospace" fontWeight="bold">+F</text>

                    <line x1="-70" y1="0" x2="-95" y2="0" stroke="#f59e0b" strokeWidth="2.5" />
                    <polygon points="-95,0 -85,-4 -85,4" fill="#f59e0b" />
                    <text x="-95" y="-8" fill="#f59e0b" fontSize="8" fontFamily="monospace" fontWeight="bold">-F</text>
                  </>
                ) : (
                  <>
                    <line x1="110" y1="0" x2="80" y2="0" stroke="#ef4444" strokeWidth="2.5" />
                    <polygon points="80,0 90,-4 90,4" fill="#ef4444" />
                    <text x="95" y="-8" fill="#ef4444" fontSize="8" fontFamily="monospace" fontWeight="bold">F_comp</text>
                  </>
                )}

                <text x="0" y="30" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                  L₀ = {ssLengthM} m, A = {ssAreaMm2} mm²
                </text>
              </svg>

              <div className="font-mono text-xs text-white/80 mt-1">
                Loading Type: <span className="text-amber-400 font-bold">{ssResults.nature}</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                    Test A &amp; B Inputs
                  </span>
                  <button
                    onClick={() => setSsIsTensile(!ssIsTensile)}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/10 text-white/80 cursor-pointer"
                  >
                    Toggle {ssIsTensile ? 'Compression' : 'Tension'}
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Axial Load (F):</span>
                    <span className="font-mono text-amber-300 font-bold">{ssForce} N</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="25"
                    value={ssForce}
                    onChange={(e) => setSsForce(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Cross-Section Area (A):</span>
                    <span className="font-mono text-cyan-300 font-bold">{ssAreaMm2} mm²</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10.0"
                    step="0.5"
                    value={ssAreaMm2}
                    onChange={(e) => setSsAreaMm2(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Output Metric Cards */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Stress σ</span>
                  <span className="text-amber-400 font-mono font-bold text-sm">
                    {ssResults.stressMpa} MPa
                  </span>
                  <span className="text-white/40 text-[10px] block">F / A₀</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Strain ε</span>
                  <span className="text-emerald-400 font-mono font-bold text-sm">
                    {ssResults.strain}
                  </span>
                  <span className="text-white/40 text-[10px] block">ΔL / L₀ ({ssResults.percentStrain}%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 4: ELASTIC MODULI (Y, G, B) ─────────────────────────────── */}
      {activeMode === 'elastic_moduli' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[300px]">
              <div className="text-xs font-mono text-amber-400 mb-2">
                Elastic Moduli Inter-Relations for Isotropic Solids
              </div>

              <div className="grid grid-cols-3 gap-2.5 py-4">
                <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-center">
                  <span className="text-[10px] font-mono text-amber-400 block uppercase font-bold">Young's (Y)</span>
                  <span className="text-lg font-mono font-bold text-white mt-1 block">{moduliResults.Y} GPa</span>
                  <span className="text-[9px] text-white/50 font-mono mt-0.5 block">Tensile Resistance</span>
                </div>
                <div className="p-3 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-center">
                  <span className="text-[10px] font-mono text-cyan-400 block uppercase font-bold">Shear (G)</span>
                  <span className="text-lg font-mono font-bold text-white mt-1 block">{moduliResults.G} GPa</span>
                  <span className="text-[9px] text-white/50 font-mono mt-0.5 block">Y / [2(1+ν)]</span>
                </div>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-center">
                  <span className="text-[10px] font-mono text-emerald-400 block uppercase font-bold">Bulk (B)</span>
                  <span className="text-lg font-mono font-bold text-white mt-1 block">
                    {moduliResults.isCloseToIncompressible ? '→ ∞' : `${moduliResults.B} GPa`}
                  </span>
                  <span className="text-[9px] text-white/50 font-mono mt-0.5 block">Y / [3(1-2ν)]</span>
                </div>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs space-y-1 font-mono">
                <div className="flex justify-between">
                  <span className="text-white/60">Cross-Check 9/Y = 3/G + 1/B:</span>
                  <span className="text-emerald-400 font-bold">{moduliResults.checkY} GPa ✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Compressibility κ = 1/B:</span>
                  <span className="text-cyan-300 font-bold">{moduliResults.kappa} GPa⁻¹</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test I Verification
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Young's Modulus (Y):</span>
                    <span className="font-mono text-amber-300 font-bold">{modYgpa} GPa</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="400"
                    step="10"
                    value={modYgpa}
                    onChange={(e) => setModYgpa(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Poisson's Ratio (ν):</span>
                    <span className="font-mono text-cyan-300 font-bold">{modNu}</span>
                  </div>
                  <input
                    type="range"
                    min="-0.2"
                    max="0.49"
                    step="0.01"
                    value={modNu}
                    onChange={(e) => setModNu(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>-0.2 (Auxetic)</span>
                    <span>0.25 (Test I)</span>
                    <span>0.49 (Rubber)</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200">
                <span className="font-bold text-amber-400 uppercase text-[10px] block font-mono">Condition:</span>
                {moduliResults.status}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 5: POISSON'S RATIO ──────────────────────────────────────── */}
      {activeMode === 'poisson_effect' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[280px]">
              <svg viewBox="-110 -60 220 120" className="w-full h-56">
                {/* Undeformed wire outline in faint grey */}
                <rect x="-60" y="-18" width="120" height="36" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="3,3" />

                {/* Deformed wire (longer, thinner) */}
                {(() => {
                  const scaleW = 120 * (1 + poiStrain * 5);
                  const scaleH = 36 * (1 - poiNu * poiStrain * 5);
                  return (
                    <rect
                      x={-scaleW / 2}
                      y={-scaleH / 2}
                      width={scaleW}
                      height={scaleH}
                      rx="3"
                      fill="#1e293b"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                  );
                })()}

                {/* Arrows showing lateral contraction */}
                <line x1="0" y1="-28" x2="0" y2="-18" stroke="#38bdf8" strokeWidth="2" />
                <polygon points="0,-18 -3,-24 3,-24" fill="#38bdf8" />
                <line x1="0" y1="28" x2="0" y2="18" stroke="#38bdf8" strokeWidth="2" />
                <polygon points="0,18 -3,24 3,24" fill="#38bdf8" />

                <text x="0" y="-34" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                  Lateral Thinning (Δd &lt; 0)
                </text>
              </svg>

              <div className="text-center font-mono text-xs text-white/80">
                Volume Behavior: <span className="text-amber-400 font-bold">{poiResults.volTendency}</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test H Verification
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Poisson’s Ratio (ν):</span>
                    <span className="font-mono text-cyan-300 font-bold">{poiNu}</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="0.5"
                    step="0.02"
                    value={poiNu}
                    onChange={(e) => setPoiNu(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40 font-mono">
                    <span>0 (Cork)</span>
                    <span>0.30 (Test H)</span>
                    <span>0.50 (Rubber)</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Axial Strain (ε):</span>
                    <span className="font-mono text-amber-300 font-bold">{poiStrain}</span>
                  </div>
                  <input
                    type="range"
                    min="0.0005"
                    max="0.005"
                    step="0.0005"
                    value={poiStrain}
                    onChange={(e) => setPoiStrain(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Output cards */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Transverse Strain ε_perp</span>
                  <span className="text-rose-400 font-mono font-bold text-sm">
                    {poiResults.transStrain}
                  </span>
                  <span className="text-white/40 text-[10px] block">-ν ε_parallel</span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-white/50 text-[10px] block font-mono">Diameter Change Δd</span>
                  <span className="text-rose-400 font-mono font-bold text-sm">
                    {poiResults.deltaDMm} mm
                  </span>
                  <span className="text-white/40 text-[10px] block">New: {poiResults.newDiamMm} mm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 6: WIRE SCALING (d²) ────────────────────────────────────── */}
      {activeMode === 'wire_comparison' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[280px]">
              <div className="text-xs font-mono text-amber-400 mb-3">
                Wire Elongation Ratio: ΔL₁ / ΔL₂ = (d₂ / d₁)²
              </div>

              <div className="space-y-4 py-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-cyan-400">Wire 1 (d = {w1Diam} mm):</span>
                    <span className="text-cyan-400 font-bold">{wireCompResults.ext1Mm} mm stretch</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full rounded-full" style={{ width: '80%' }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-amber-400">Wire 2 (d = {w2Diam} mm):</span>
                    <span className="text-amber-400 font-bold">{wireCompResults.ext2Mm} mm stretch</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-500 h-full rounded-full"
                      style={{ width: `${Math.min(100, (wireCompResults.ext2Mm / (wireCompResults.ext1Mm || 1)) * 80)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 mt-2 font-mono">
                <span className="font-bold text-amber-400 uppercase text-[10px] block">Test N Finding:</span>
                Wire 1 stretches {wireCompResults.ratioExt}× more than Wire 2 due to the inverse-square diameter dependence.
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test N Parameters
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Wire 1 Diameter (d₁):</span>
                    <span className="font-mono text-cyan-300 font-bold">{w1Diam} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3.0"
                    step="0.1"
                    value={w1Diam}
                    onChange={(e) => setW1Diam(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Wire 2 Diameter (d₂):</span>
                    <span className="font-mono text-amber-300 font-bold">{w2Diam} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="4.0"
                    step="0.1"
                    value={w2Diam}
                    onChange={(e) => setW2Diam(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 7: ELASTIC ENERGY (50% PARADOX) ─────────────────────────── */}
      {activeMode === 'elastic_energy' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[280px]">
              <div className="text-xs font-mono text-amber-400 mb-2">
                Work Done by Gravity vs Stored Elastic Energy (The 50% Rule)
              </div>

              <div className="space-y-3 py-2 font-mono text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-white/70">Work Done by Load (W = FΔL):</span>
                    <span className="text-cyan-400 font-bold">{energyResults.wGravJ} J (100%)</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full" style={{ width: '100%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-emerald-400">Stored Elastic Potential Energy (U = ½FΔL):</span>
                    <span className="text-emerald-400 font-bold">{energyResults.uJ} J (50%)</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: '50%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-rose-400">Dissipated as Heat (ΔQ = ½FΔL):</span>
                    <span className="text-rose-400 font-bold">{energyResults.heatJ} J (50%)</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full" style={{ width: '50%' }} />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-200 mt-2 font-mono">
                <span className="font-bold text-amber-400 uppercase text-[10px] block">Test J &amp; K Finding:</span>
                Stored energy density = {energyResults.uDensityKjM3} kJ/m³. Exactly 50% of gravitational work is stored as potential energy; the remaining 50% is dissipated as heat!
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Test J &amp; K Parameters
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Applied Force (F):</span>
                    <span className="font-mono text-cyan-300 font-bold">{energyForceN} N</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="500"
                    step="10"
                    value={energyForceN}
                    onChange={(e) => setEnergyForceN(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Extension (ΔL):</span>
                    <span className="font-mono text-amber-300 font-bold">{energyExtMm} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="5.0"
                    step="0.1"
                    value={energyExtMm}
                    onChange={(e) => setEnergyExtMm(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MODE 8: SERIES & PARALLEL ────────────────────────────────────── */}
      {activeMode === 'series_parallel' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#040611] border border-white/10 rounded-2xl p-4 flex flex-col justify-center min-h-[280px]">
              <div className="text-xs font-mono text-amber-400 mb-2">
                Configuration: {spResults.mode}
              </div>

              <div className="grid grid-cols-2 gap-3 py-3 text-xs font-mono">
                <div className="p-3 bg-black/40 border border-white/10 rounded-xl space-y-1">
                  <span className="text-white/50 block text-[10px]">Wire 1 Stiffness (k₁)</span>
                  <span className="text-cyan-400 font-bold text-base">{spK1} N/m</span>
                </div>
                <div className="p-3 bg-black/40 border border-white/10 rounded-xl space-y-1">
                  <span className="text-white/50 block text-[10px]">Wire 2 Stiffness (k₂)</span>
                  <span className="text-amber-400 font-bold text-base">{spK2} N/m</span>
                </div>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-white/70">Equivalent Stiffness k_eq:</span>
                  <span className="text-emerald-400 font-bold text-sm">{spResults.kEq} N/m</span>
                </div>
                {spIsParallel ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-white/70">Common Extension ΔL:</span>
                      <span className="text-amber-300 font-bold">{spResults.commonExtMm} mm</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-white/50 border-t border-white/10 pt-1">
                      <span>Force on Wire 1: {spResults.f1} N</span>
                      <span>Force on Wire 2: {spResults.f2} N</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-white/70">Total Extension ΔL_total:</span>
                      <span className="text-amber-300 font-bold">{spResults.totalExtMm} mm</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-white/50 border-t border-white/10 pt-1">
                      <span>Wire 1 Stretch: {spResults.ext1Mm} mm</span>
                      <span>Wire 2 Stretch: {spResults.ext2Mm} mm</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                    Test L &amp; M Parameters
                  </h4>
                  <button
                    onClick={() => setSpIsParallel(!spIsParallel)}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30 cursor-pointer"
                  >
                    Switch to {spIsParallel ? 'Series' : 'Parallel'}
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Wire 1 Stiffness (k₁):</span>
                    <span className="font-mono text-cyan-300 font-bold">{spK1} N/m</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="250"
                    value={spK1}
                    onChange={(e) => setSpK1(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Wire 2 Stiffness (k₂):</span>
                    <span className="font-mono text-amber-300 font-bold">{spK2} N/m</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="250"
                    value={spK2}
                    onChange={(e) => setSpK2(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Applied Tension (F):</span>
                    <span className="font-mono text-emerald-300 font-bold">{spTotalForce} N</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={spTotalForce}
                    onChange={(e) => setSpTotalForce(parseFloat(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
