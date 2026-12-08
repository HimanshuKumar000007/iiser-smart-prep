import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Thermometer, TrendingUp, TrendingDown, Zap } from 'lucide-react';

export const TemperatureDependenceLab: React.FC = () => {
  type MaterialId = 'copper' | 'nichrome' | 'semiconductor' | 'superconductor';
  const [material, setMaterial] = useState<MaterialId>('copper');
  const [tempK, setTempK] = useState<number>(300); // Kelvin

  // Physical calculations
  // Reference T0 = 293 K (20 deg C)
  const T0 = 293;
  const deltaT = tempK - T0;

  let rhoNormalized = 1.0;
  let alphaDisplay = '+0.0039 K⁻¹';
  let mechanism = 'Phonon scattering: lattice vibration amplitude increases.';

  if (material === 'copper') {
    // Metal: rho = rho0 [1 + alpha * deltaT] for T > 100K, below 100K approaches residual rho_res ~ T^5 then constant
    if (tempK < 50) {
      rhoNormalized = 0.05 + 0.0001 * Math.pow(tempK / 50, 5);
    } else {
      rhoNormalized = Math.max(0.05, 1.0 + 0.0039 * deltaT);
    }
    alphaDisplay = '+0.0039 K⁻¹';
    mechanism = 'Metals: n is constant. Lattice vibrations (phonons) scatter electrons, reducing relaxation time τ.';
  } else if (material === 'nichrome') {
    // Alloy: very weak dependence
    rhoNormalized = 1.0 + 0.0004 * deltaT;
    alphaDisplay = '+0.0004 K⁻¹';
    mechanism = 'Alloys: high structural disorder dominates over thermal phonons, yielding near-zero temperature sensitivity.';
  } else if (material === 'semiconductor') {
    // Semiconductor: rho(T) = rho0 * exp(Eg / 2kB * (1/T - 1/T0))
    // Let Eg/(2kB) approx 2000 K
    const arg = 1800 * (1 / tempK - 1 / T0);
    rhoNormalized = Math.min(200, Math.max(0.005, Math.exp(arg)));
    alphaDisplay = '-0.045 K⁻¹ (Negative)';
    mechanism = 'Semiconductors: thermal energy excites valence electrons across bandgap Eg, causing carrier density n(T) to explode exponentially.';
  } else if (material === 'superconductor') {
    // Critical temperature Tc = 92 K (YBCO high-Tc superconductor)
    const Tc = 92;
    if (tempK < Tc) {
      rhoNormalized = 0.0;
      alphaDisplay = 'N/A (Zero Resistance)';
      mechanism = 'Superconducting state: electrons bind into Cooper pairs, traversing the lattice with strictly ZERO resistance!';
    } else {
      rhoNormalized = 0.6 + 0.004 * (tempK - Tc);
      alphaDisplay = '+0.004 K⁻¹ (Normal State)';
      mechanism = 'Normal metal state: thermal fluctuations destroy Cooper pairs, restoring normal resistivity.';
    }
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Temperature Dependence of Resistivity & Superconductivity
          </h3>
        </div>
        <button
          onClick={() => {
            setMaterial('copper');
            setTempK(300);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to 300 K
        </button>
      </div>

      {/* Material Selector Buttons */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'copper', label: 'Copper (Metal)', tag: 'α > 0 (Positive)' },
          { id: 'nichrome', label: 'Nichrome (Alloy)', tag: 'α ≈ 0 (Flat)' },
          { id: 'semiconductor', label: 'Silicon (Semiconductor)', tag: 'α < 0 (Negative)' },
          { id: 'superconductor', label: 'YBCO (Superconductor)', tag: 'Tc = 92 K' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setMaterial(item.id as MaterialId);
              if (item.id === 'superconductor' && tempK > 150) setTempK(85);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
              material === item.id
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-lg shadow-amber-500/10'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{item.label}</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white/70">
              {item.tag}
            </span>
          </button>
        ))}
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-rose-400" />
                Absolute Temperature (<InlineMath math="T" />)
              </span>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {tempK} K ({(tempK - 273.15).toFixed(1)} °C)
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="700"
              step="5"
              value={tempK}
              onChange={(e) => setTempK(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>10 K (Cryogenic)</span>
              <span>300 K (Room)</span>
              <span>700 K (Red Heat)</span>
            </div>
          </div>

          {/* Metric Readout Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Normalized Resistivity
              </span>
              <span
                className={`text-base font-bold font-mono block ${
                  material === 'superconductor' && tempK < 92 ? 'text-emerald-400 font-extrabold' : 'text-amber-400'
                }`}
              >
                {rhoNormalized === 0 ? '0.000 Ω·m (R=0)' : `${rhoNormalized.toFixed(3)} × ρ₀`}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Temperature Coeff. (\(\alpha\))
              </span>
              <span className="text-sm font-bold font-mono text-cyan-400">
                {alphaDisplay}
              </span>
            </div>
          </div>

          {/* Physical Mechanism Box */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
            <span className="font-bold text-amber-400 block uppercase tracking-wider text-[10px]">
              Microscopic Physics:
            </span>
            <p>{mechanism}</p>
          </div>
        </div>

        {/* Visualizer Column: Characteristic rho(T) Curve */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative h-64 rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex flex-col justify-between">
            <div className="flex justify-between items-center text-[11px] text-slate-400 border-b border-slate-900 pb-1.5">
              <span className="font-semibold text-slate-200">
                Resistivity vs Temperature Curve: \(\rho(T)\) vs \(T\)
              </span>
              <span className="font-mono text-amber-400 text-[10px]">
                {material === 'copper'
                  ? 'Linear above 100K'
                  : material === 'nichrome'
                  ? 'Nearly temperature-invariant'
                  : material === 'semiconductor'
                  ? 'Exponential activation n(T)'
                  : 'Zero resistance below Tc = 92K'}
              </span>
            </div>

            {/* SVG Plot */}
            <svg viewBox="0 0 380 180" className="w-full h-48">
              {/* Axes */}
              <line x1="40" y1="150" x2="360" y2="150" stroke="#334155" strokeWidth="1.5" />
              <line x1="50" y1="20" x2="50" y2="160" stroke="#334155" strokeWidth="1.5" />

              <text x="350" y="162" fill="#94A3B8" fontSize="9" fontFamily="monospace">T (K)</text>
              <text x="35" y="25" fill="#94A3B8" fontSize="9" fontFamily="monospace">ρ</text>

              {/* Metal Curve (Copper): linear slope */}
              {material === 'copper' && (
                <path
                  d="M 50 145 C 80 144 110 135 150 115 L 350 45"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
              )}

              {/* Alloy (Nichrome): almost horizontal line */}
              {material === 'nichrome' && (
                <line x1="50" y1="90" x2="350" y2="82" stroke="#F59E0B" strokeWidth="2.5" />
              )}

              {/* Semiconductor: exponential decay */}
              {material === 'semiconductor' && (
                <path
                  d="M 50 30 Q 90 140 350 145"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                />
              )}

              {/* Superconductor: step drop to zero */}
              {material === 'superconductor' && (
                <>
                  <line x1="50" y1="150" x2="110" y2="150" stroke="#10B981" strokeWidth="3" />
                  <line x1="110" y1="150" x2="110" y2="90" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="110" y1="90" x2="350" y2="40" stroke="#10B981" strokeWidth="2" />
                  <text x="110" y="162" fill="#10B981" fontSize="8" textAnchor="middle" fontFamily="monospace">Tc = 92K</text>
                </>
              )}

              {/* Active cursor indicator */}
              <circle
                cx={50 + (tempK / 700) * 300}
                cy={
                  material === 'superconductor' && tempK < 92
                    ? 150
                    : material === 'semiconductor'
                    ? Math.max(30, Math.min(145, 145 - (rhoNormalized / 5) * 60))
                    : Math.max(30, Math.min(145, 145 - (rhoNormalized / 2.5) * 80))
                }
                r="5"
                fill="#F43F5E"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </svg>

            <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-900 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" /> Red dot: Current Temperature State
              </span>
              <span className="text-slate-400 font-mono">
                \(\rho(T) = \rho_0 [1 + \alpha(T - T_0)]\)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
