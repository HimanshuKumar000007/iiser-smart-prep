import { useState, useMemo } from 'react';
import {
  Activity,
  ArrowDownCircle,
  RotateCcw,
  Info
} from 'lucide-react';

type MaterialType = 'steel' | 'brittle' | 'elastomer';

function getSteelStress(eVal: number): number {
  if (eVal <= 0.00125) {
    // Linear Hookean up to 250 MPa with slope Y = 200,000 MPa (200 GPa)
    return eVal * 200000;
  } else if (eVal <= 0.0020) {
    // Elastic transition up to 275 MPa
    const frac = (eVal - 0.00125) / (0.0020 - 0.00125);
    return 250 + frac * 25;
  } else if (eVal <= 0.015) {
    // Yield Plateau (~275 MPa)
    return 275 + Math.sin((eVal - 0.0100) * 800) * 2.5;
  } else if (eVal <= 0.16) {
    // Strain Hardening to UTS (450 MPa)
    const frac = (eVal - 0.015) / (0.16 - 0.015);
    return 275 + (450 - 275) * Math.sin(frac * (Math.PI / 2));
  } else {
    // Necking to Fracture (~380 MPa at 0.22)
    const frac = (eVal - 0.16) / (0.25 - 0.16);
    return 450 - frac * 70;
  }
}

function getStressForMaterial(mat: MaterialType, eVal: number): number {
  if (mat === 'steel') {
    return getSteelStress(eVal);
  } else if (mat === 'brittle') {
    return eVal <= 0.008 ? (eVal / 0.008) * 220 : 0;
  } else {
    return Math.min(25, 1.2 * Math.sinh(eVal * 0.9));
  }
}

export function StressStrainCurveLab() {
  const [material, setMaterial] = useState<MaterialType>('steel');
  const [strainInput, setStrainInput] = useState(0.04); // Normalized slider 0 to 1
  const [isUnloaded, setIsUnloaded] = useState(false);

  // Material Curve Models & Landmark Points
  const model = useMemo(() => {
    if (material === 'steel') {
      const maxStrain = 0.25; // 25% elongation
      const eps = strainInput * maxStrain;
      const sigma = getSteelStress(eps);
      let region = 'Proportional Linear Region (OA)';
      let statusType: 'elastic' | 'yield' | 'plastic' | 'uts' | 'fracture' = 'elastic';

      if (eps <= 0.00125) {
        region = 'Proportional Limit (Point P: Hookean, Y = 200 GPa)';
        statusType = 'elastic';
      } else if (eps <= 0.0020) {
        region = 'Elastic Limit (Point E: Fully Reversible)';
        statusType = 'elastic';
      } else if (eps <= 0.015) {
        region = 'Yield Plateau (Point Y: Plastic Slip)';
        statusType = 'yield';
      } else if (eps <= 0.16) {
        region = 'Strain Hardening Region (Approaching UTS)';
        statusType = 'plastic';
      } else {
        if (eps >= 0.22) {
          region = 'Rupture / Fracture (Point F)';
          statusType = 'fracture';
        } else {
          region = 'Necking Instability (Point U to F)';
          statusType = 'uts';
        }
      }

      // Linear elastic unloading slope Y = 200,000 MPa (200 GPa)
      let plasticResidualStrain = 0;
      if (eps > 0.0020) {
        const elasticRecovery = sigma / 200000;
        plasticResidualStrain = Math.max(0, eps - elasticRecovery);
      }

      return {
        name: 'Structural Carbon Steel (Ductile)',
        maxStrain,
        maxStressPlot: 500,
        eps,
        sigma: Math.max(0, sigma),
        region,
        statusType,
        plasticResidualStrain,
        isFractured: eps >= 0.22
      };
    } else if (material === 'brittle') {
      const maxStrain = 0.015;
      const eps = strainInput * maxStrain;
      const sigma = getStressForMaterial('brittle', eps);
      let region = 'Steep Linear Elastic (High Modulus)';
      let statusType: 'elastic' | 'fracture' = 'elastic';

      if (eps <= 0.008) {
        region = 'Elastic Range (Hookean)';
        statusType = 'elastic';
      } else {
        region = 'Catastrophic Brittle Fracture (Zero Plastic Yield)';
        statusType = 'fracture';
      }

      return {
        name: 'Cast Iron / Glass (Brittle Solid)',
        maxStrain,
        maxStressPlot: 300,
        eps,
        sigma,
        region,
        statusType,
        plasticResidualStrain: 0,
        isFractured: eps > 0.008
      };
    } else {
      const maxStrain = 4.0; // 400% elongation
      const eps = strainInput * maxStrain;
      const sigma = getStressForMaterial('elastomer', eps);
      return {
        name: 'Vulcanized Rubber (Elastomer)',
        maxStrain,
        maxStressPlot: 25,
        eps,
        sigma: Math.min(25, sigma),
        region: eps < 2.5 ? 'Reversible Polymer Uncoiling' : 'Crystalline Polymer Chain Stiffening',
        statusType: 'elastic' as const,
        plasticResidualStrain: 0,
        isFractured: false
      };
    }
  }, [material, strainInput]);

  // Exact Numerical Integration of Area Under Curve: ∫_0^ε σ(ε') dε'
  const energy = useMemo(() => {
    const currentEps = model.eps;
    if (currentEps <= 0) return { totalWork: 0, elasticEnergy: 0, plasticWork: 0 };
    const steps = 100;
    const dEps = currentEps / steps;
    let totalWork = 0;
    for (let i = 0; i < steps; i++) {
      const e1 = i * dEps;
      const e2 = (i + 1) * dEps;
      const s1 = getStressForMaterial(material, e1);
      const s2 = getStressForMaterial(material, e2);
      totalWork += 0.5 * (s1 + s2) * dEps;
    }
    // Units: MPa * strain = (10^6 N/m^2) * 1 = 10^6 J/m^3 = MJ/m^3
    let elasticEnergy = 0;
    if (material === 'steel') {
      elasticEnergy = (model.sigma * model.sigma) / (2 * 200000);
    } else if (material === 'brittle') {
      elasticEnergy = (model.sigma * model.sigma) / (2 * 27500);
    } else {
      elasticEnergy = totalWork;
    }
    const plasticWork = Math.max(0, totalWork - elasticEnergy);
    return {
      totalWork,
      elasticEnergy,
      plasticWork
    };
  }, [material, model.eps, model.sigma]);

  const handleReset = () => {
    setStrainInput(0.04);
    setIsUnloaded(false);
  };

  // SVG Chart Geometry
  const svgWidth = 460;
  const svgHeight = 220;
  const paddingLeft = 45;
  const paddingBottom = 30;
  const paddingTop = 20;
  const paddingRight = 20;
  const plotW = svgWidth - paddingLeft - paddingRight;
  const plotH = svgHeight - paddingTop - paddingBottom;

  const toSvgX = (strainVal: number) => paddingLeft + (strainVal / model.maxStrain) * plotW;
  const toSvgY = (stressVal: number) => paddingTop + plotH - (stressVal / model.maxStressPlot) * plotH;

  // Generate SVG path for the entire material curve
  const curvePath = useMemo(() => {
    const points: string[] = [];
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const eVal = t * model.maxStrain;
      const sVal = getStressForMaterial(material, eVal);
      const x = toSvgX(eVal);
      const y = toSvgY(sVal);
      points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return points.join(' ');
  }, [material, model.maxStrain, model.maxStressPlot]);

  // Current Coordinates
  const currentPtX = toSvgX(model.eps);
  const currentPtY = toSvgY(model.sigma);

  // Unload line points (elastic recovery to permanent set)
  const unloadPtX = toSvgX(model.plasticResidualStrain);
  const unloadPtY = toSvgY(0);

  return (
    <div className="w-full rounded-2xl bg-[#060919] border border-cyan-500/20 p-4 sm:p-6 space-y-5 font-heading">
      {/* Header & Material Type Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
              Experimental Tensile Testing Laboratory
            </h3>
          </div>
          <p className="text-[11.5px] text-white/50">
            Interactive stress–strain response, work of deformation integration, and plastic permanent set
          </p>
        </div>

        {/* Material Selector Buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-[#090D22] border border-white/10 rounded-xl">
          <button
            onClick={() => {
              setMaterial('steel');
              setStrainInput(0.04);
              setIsUnloaded(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              material === 'steel'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Ductile (Steel)
          </button>
          <button
            onClick={() => {
              setMaterial('brittle');
              setStrainInput(0.35);
              setIsUnloaded(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              material === 'brittle'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Brittle (Cast Iron)
          </button>
          <button
            onClick={() => {
              setMaterial('elastomer');
              setStrainInput(0.4);
              setIsUnloaded(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              material === 'elastomer'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Elastomer (Rubber)
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="p-4 rounded-xl bg-[#070D1F] border border-white/5 space-y-4">
        {/* Active Landmark Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-300 font-bold">
              {model.name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-white/40 font-mono">Region:</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-white/5 text-white/90 border border-white/10">
              {model.region}
            </span>
          </div>
        </div>

        {/* Visual Specimen Bar (Dynamically Stretches & Necks) */}
        <div className="space-y-1.5 font-mono text-xs">
          <div className="flex justify-between text-[11px] text-white/50">
            <span>Undeformed Gauge Length (L₀)</span>
            <span>
              Instantaneous Strain: <strong className="text-cyan-300">{(model.eps * 100).toFixed(2)}%</strong> (ε = {model.eps.toFixed(4)})
            </span>
          </div>

          <div className="relative w-full h-8 bg-[#090D24] rounded-lg border border-white/10 overflow-hidden flex items-center px-2">
            {/* Clamped Ends */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-white/20 border-r border-white/30 z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-3 bg-white/20 border-l border-white/30 z-10" />

            {/* Deforming Core Rod */}
            {!model.isFractured ? (
              <div
                className="h-3 rounded-full transition-all duration-75 relative mx-auto"
                style={{
                  width: `${Math.min(94, 55 + (model.eps / model.maxStrain) * 39)}%`,
                  backgroundColor:
                    model.statusType === 'elastic'
                      ? '#10b981'
                      : model.statusType === 'yield'
                      ? '#a855f7'
                      : model.statusType === 'plastic'
                      ? '#f59e0b'
                      : '#ef4444',
                  boxShadow: '0 0 12px rgba(56, 189, 248, 0.3)'
                }}
              >
                {/* Visual Necking Demonstration near UTS */}
                {material === 'steel' && model.eps > 0.16 && (
                  <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-3.5 bg-black/60 rounded-full border border-rose-500/40" />
                )}
              </div>
            ) : (
              <div className="w-full flex items-center justify-center gap-4 text-rose-400 font-bold text-xs tracking-wider">
                <span>[ BROKEN PIECE 1 ]</span>
                <span className="text-white/40">⚡ FRACTURE GAP ⚡</span>
                <span>[ BROKEN PIECE 2 ]</span>
              </div>
            )}
          </div>
        </div>

        {/* SVG Stress-Strain Curve */}
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto bg-[#040612] rounded-xl border border-white/5 select-none"
        >
          {/* Grid lines */}
          <line
            x1={paddingLeft}
            y1={paddingTop}
            x2={paddingLeft}
            y2={paddingTop + plotH}
            stroke="#1e293b"
            strokeWidth="1.5"
          />
          <line
            x1={paddingLeft}
            y1={paddingTop + plotH}
            x2={paddingLeft + plotW}
            y2={paddingTop + plotH}
            stroke="#1e293b"
            strokeWidth="1.5"
          />

          {/* Sub-grid lines */}
          {[0.25, 0.5, 0.75].map((frac) => (
            <g key={frac}>
              <line
                x1={paddingLeft}
                y1={paddingTop + plotH * frac}
                x2={paddingLeft + plotW}
                y2={paddingTop + plotH * frac}
                stroke="#0f172a"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <line
                x1={paddingLeft + plotW * frac}
                y1={paddingTop}
                x2={paddingLeft + plotW * frac}
                y2={paddingTop + plotH}
                stroke="#0f172a"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            </g>
          ))}

          {/* Axis Labels */}
          <text
            x={paddingLeft + plotW / 2}
            y={svgHeight - 8}
            fill="#94a3b8"
            fontSize="9.5"
            fontFamily="monospace"
            textAnchor="middle"
          >
            Engineering Strain (ε = ΔL/L₀) →
          </text>
          <text
            x={paddingLeft - 10}
            y={paddingTop - 5}
            fill="#94a3b8"
            fontSize="9"
            fontFamily="monospace"
            textAnchor="end"
          >
            σ (MPa)
          </text>

          {/* Full Theoretical Curve Line */}
          <path d={curvePath} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />

          {/* Key Milestone Annotations for Steel */}
          {material === 'steel' && (
            <>
              {/* Proportional Limit Point P */}
              <circle cx={toSvgX(0.00125)} cy={toSvgY(250)} r="3" fill="#38bdf8" />
              <text x={toSvgX(0.00125) - 6} y={toSvgY(250) - 8} fill="#38bdf8" fontSize="8" fontFamily="monospace">
                P (250)
              </text>

              {/* Elastic Yield Point E */}
              <circle cx={toSvgX(0.0020)} cy={toSvgY(275)} r="3" fill="#a855f7" />
              <text x={toSvgX(0.0020) + 4} y={toSvgY(275) - 8} fill="#a855f7" fontSize="8" fontFamily="monospace">
                E (Yield)
              </text>

              {/* Ultimate Tensile Strength Point U */}
              <circle cx={toSvgX(0.16)} cy={toSvgY(450)} r="3.5" fill="#f59e0b" />
              <text x={toSvgX(0.16)} y={toSvgY(450) - 8} fill="#f59e0b" fontSize="8" fontFamily="monospace" textAnchor="middle">
                UTS (450)
              </text>

              {/* Fracture Point F */}
              <circle cx={toSvgX(0.22)} cy={toSvgY(380)} r="3.5" fill="#ef4444" />
              <text x={toSvgX(0.22) + 6} y={toSvgY(380)} fill="#ef4444" fontSize="8" fontFamily="monospace">
                Fracture
              </text>
            </>
          )}

          {/* Key Milestone Annotation for Brittle */}
          {material === 'brittle' && (
            <>
              <circle cx={toSvgX(0.008)} cy={toSvgY(220)} r="4" fill="#ef4444" />
              <text x={toSvgX(0.008) + 8} y={toSvgY(220) + 3} fill="#ef4444" fontSize="9" fontFamily="monospace">
                Brittle Rupture (220 MPa)
              </text>
            </>
          )}

          {/* Unload Path (Elastic Recovery line demonstrating permanent set) */}
          {isUnloaded && model.plasticResidualStrain > 0 && (
            <>
              <line
                x1={currentPtX}
                y1={currentPtY}
                x2={unloadPtX}
                y2={unloadPtY}
                stroke="#f43f5e"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle cx={unloadPtX} cy={unloadPtY} r="4.5" fill="#f43f5e" />
              <text x={unloadPtX} y={unloadPtY - 8} fill="#f43f5e" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
                Permanent Set: {(model.plasticResidualStrain * 100).toFixed(2)}%
              </text>
            </>
          )}

          {/* Current Operating Point Cursor */}
          {!model.isFractured && (
            <>
              <circle cx={currentPtX} cy={currentPtY} r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
              <line
                x1={paddingLeft}
                y1={currentPtY}
                x2={currentPtX}
                y2={currentPtY}
                stroke="rgba(16,185,129,0.35)"
                strokeDasharray="3 3"
              />
              <line
                x1={currentPtX}
                y1={paddingTop + plotH}
                x2={currentPtX}
                y2={currentPtY}
                stroke="rgba(16,185,129,0.35)"
                strokeDasharray="3 3"
              />
            </>
          )}
        </svg>

        {/* Dynamic Deformation State Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/5 font-mono text-xs">
          <div className="p-2.5 rounded-xl bg-[#080D20] space-y-1">
            <span className="text-[10px] text-white/40 block">Deformation Nature:</span>
            <span className={`font-bold ${
              model.statusType === 'elastic'
                ? 'text-emerald-400'
                : model.statusType === 'fracture'
                ? 'text-rose-400'
                : 'text-amber-400'
            }`}>
              {model.statusType === 'elastic' ? '✓ Reversible (Elastic)' : model.statusType === 'fracture' ? '✕ Specimen Fractured' : '⚠ Irreversible (Plastic Flow)'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#080D20] space-y-1">
            <span className="text-[10px] text-white/40 block">Residual Strain on Unload:</span>
            <span className={`font-bold ${model.plasticResidualStrain > 0 ? 'text-rose-300' : 'text-emerald-300'}`}>
              {model.plasticResidualStrain > 0
                ? `${(model.plasticResidualStrain * 100).toFixed(2)}% Permanent Set`
                : '0.00% (Complete Elastic Recovery)'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#080D20] space-y-1">
            <span className="text-[10px] text-white/40 block">Total Work Density (∫σ dε):</span>
            <span className="text-cyan-300 font-bold block">
              {energy.totalWork.toFixed(2)} MJ/m³
            </span>
            <span className="text-[9.5px] text-white/50 block font-mono">
              Elastic: {energy.elasticEnergy.toFixed(2)} | Plastic: {energy.plasticWork.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Applied Strain Slider & Interactive Unload Action */}
      <div className="p-4 rounded-xl bg-[#080D20] border border-white/5 space-y-3 font-sans">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-xs font-mono text-white/80 flex items-center gap-1.5 font-heading">
            <span>Apply Tensile Strain (Pull Specimen):</span>
            <span className="text-emerald-400 font-bold">
              {(model.eps * 100).toFixed(2)}% (σ = {model.sigma.toFixed(1)} MPa)
            </span>
          </label>

          <button
            onClick={() => setIsUnloaded(!isUnloaded)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              isUnloaded
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
            }`}
          >
            <ArrowDownCircle className="w-3.5 h-3.5" />
            <span>{isUnloaded ? 'Reload Tensile Force' : 'Simulate Unloading Material'}</span>
          </button>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.005"
          value={strainInput}
          onChange={(e) => {
            setStrainInput(Number(e.target.value));
            setIsUnloaded(false);
          }}
          className="w-full accent-emerald-400 cursor-pointer h-2 bg-white/10 rounded-lg"
        />

        <div className="flex justify-between items-center text-[10px] text-white/40 font-mono">
          <span>ε = 0%</span>
          <span>ε = {(model.maxStrain * 0.5 * 100).toFixed(0)}%</span>
          <span>ε = {(model.maxStrain * 100).toFixed(0)}% Max</span>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-white/60 hover:text-white cursor-pointer ml-3"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Educational Callout */}
      <div className="p-3.5 rounded-xl bg-[#080D20] border border-emerald-500/20 text-xs font-sans text-white/70 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Why is the unloading slope constant?</strong> When unloaded beyond the yield point (e.g. at 1% strain with σ = 275 MPa), the crystalline atomic lattice recovers elastically along a line parallel to the initial linear slope (<span className="font-mono text-cyan-300">Y = 200 GPa</span>). The elastic recovery is <span className="font-mono text-cyan-300">ε_rec = σ / Y = 275 / 200,000 = 0.001375 (0.1375%)</span>, leaving behind an exact permanent plastic set of <span className="font-mono text-rose-300 font-bold">0.8625% (0.008625)</span>.
        </p>
      </div>
    </div>
  );
}
