import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Layers, Scale, Sparkles } from 'lucide-react';

interface Material {
  id: string;
  name: string;
  category: 'Conductor' | 'Alloy' | 'Semiconductor' | 'Insulator';
  rho: number; // Ohm.m
  density: number; // kg/m^3
  color: string;
}

const MATERIALS: Material[] = [
  { id: 'silver', name: 'Silver (Ag)', category: 'Conductor', rho: 1.59e-8, density: 10490, color: '#E2E8F0' },
  { id: 'copper', name: 'Copper (Cu)', category: 'Conductor', rho: 1.68e-8, density: 8960, color: '#F97316' },
  { id: 'aluminium', name: 'Aluminium (Al)', category: 'Conductor', rho: 2.65e-8, density: 2700, color: '#94A3B8' },
  { id: 'nichrome', name: 'Nichrome (Ni-Cr Alloy)', category: 'Alloy', rho: 1.10e-6, density: 8400, color: '#F59E0B' },
  { id: 'carbon', name: 'Carbon / Graphite', category: 'Semiconductor', rho: 3.50e-5, density: 2260, color: '#475569' },
  { id: 'silicon', name: 'Silicon (Intrinsic)', category: 'Semiconductor', rho: 2.30e3, density: 2330, color: '#38BDF8' }
];

export const WireResistanceDesignerLab: React.FC = () => {
  const [materialA, setMaterialA] = useState<Material>(MATERIALS[1]); // Copper
  const [lengthA, setLengthA] = useState<number>(2.0); // meters
  const [diameterA, setDiameterA] = useState<number>(1.0); // mm

  const [materialB, setMaterialB] = useState<Material>(MATERIALS[3]); // Nichrome
  const [lengthB, setLengthB] = useState<number>(2.0); // meters
  const [diameterB, setDiameterB] = useState<number>(1.0); // mm

  // Calculations for Wire A
  const areaA = (Math.PI * Math.pow((diameterA * 1e-3) / 2, 2)); // m^2
  const resistanceA = (materialA.rho * lengthA) / areaA; // Ohm
  const massA = materialA.density * lengthA * areaA; // kg

  // Calculations for Wire B
  const areaB = (Math.PI * Math.pow((diameterB * 1e-3) / 2, 2)); // m^2
  const resistanceB = (materialB.rho * lengthB) / areaB; // Ohm
  const massB = materialB.density * lengthB * areaB; // kg

  const ratio = resistanceB / Math.max(1e-12, resistanceA);

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 06
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Wire Resistance & Geometric Scaling Designer
          </h3>
        </div>
        <button
          onClick={() => {
            setMaterialA(MATERIALS[1]);
            setLengthA(2.0);
            setDiameterA(1.0);
            setMaterialB(MATERIALS[3]);
            setLengthB(2.0);
            setDiameterB(1.0);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Dimensions
        </button>
      </div>

      {/* Comparative Wire Cards: Wire A vs Wire B */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Wire A Card */}
        <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              Conductor Wire A
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              ρ = {materialA.rho.toExponential(2)} Ω·m
            </span>
          </div>

          {/* Material Picker */}
          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 block font-medium">Select Material:</label>
            <select
              value={materialA.id}
              onChange={(e) => {
                const found = MATERIALS.find((m) => m.id === e.target.value);
                if (found) setMaterialA(found);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
            >
              {MATERIALS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.category})
                </option>
              ))}
            </select>
          </div>

          {/* Length Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Length (L):</span>
              <span className="font-mono text-amber-300 font-bold">{lengthA.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="20"
              step="0.1"
              value={lengthA}
              onChange={(e) => setLengthA(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Diameter Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Diameter (d):</span>
              <span className="font-mono text-amber-300 font-bold">{diameterA.toFixed(2)} mm</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="4.0"
              step="0.05"
              value={diameterA}
              onChange={(e) => setDiameterA(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Wire Visual Representation */}
          <div className="h-16 bg-slate-900 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
            <div
              style={{
                width: `${Math.min(90, Math.max(15, lengthA * 4))}%`,
                height: `${Math.min(45, Math.max(4, diameterA * 8))}px`,
                backgroundColor: materialA.color,
                borderRadius: '4px',
                boxShadow: `0 0 12px ${materialA.color}40`
              }}
              className="transition-all duration-200 border border-white/20"
            />
          </div>

          {/* Readout */}
          <div className="grid grid-cols-2 gap-2 text-center pt-1 border-t border-slate-900">
            <div className="p-2 rounded-lg bg-slate-900 border border-amber-500/20">
              <span className="text-[10px] text-slate-400 block font-mono uppercase">Resistance (R_A)</span>
              <span className="text-sm font-bold font-mono text-amber-400">
                {resistanceA < 1 ? `${(resistanceA * 1e3).toFixed(2)} mΩ` : resistanceA > 1e6 ? `${(resistanceA / 1e6).toFixed(2)} MΩ` : `${resistanceA.toFixed(3)} Ω`}
              </span>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-mono uppercase">Wire Mass</span>
              <span className="text-sm font-bold font-mono text-slate-300">
                {massA < 1 ? `${(massA * 1e3).toFixed(1)} g` : `${massA.toFixed(3)} kg`}
              </span>
            </div>
          </div>
        </div>

        {/* Wire B Card */}
        <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
              Conductor Wire B
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              ρ = {materialB.rho.toExponential(2)} Ω·m
            </span>
          </div>

          {/* Material Picker */}
          <div className="space-y-1">
            <label className="text-[11px] text-slate-400 block font-medium">Select Material:</label>
            <select
              value={materialB.id}
              onChange={(e) => {
                const found = MATERIALS.find((m) => m.id === e.target.value);
                if (found) setMaterialB(found);
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
            >
              {MATERIALS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.category})
                </option>
              ))}
            </select>
          </div>

          {/* Length Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Length (L):</span>
              <span className="font-mono text-cyan-300 font-bold">{lengthB.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="20"
              step="0.1"
              value={lengthB}
              onChange={(e) => setLengthB(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Diameter Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Diameter (d):</span>
              <span className="font-mono text-cyan-300 font-bold">{diameterB.toFixed(2)} mm</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="4.0"
              step="0.05"
              value={diameterB}
              onChange={(e) => setDiameterB(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Wire Visual Representation */}
          <div className="h-16 bg-slate-900 rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
            <div
              style={{
                width: `${Math.min(90, Math.max(15, lengthB * 4))}%`,
                height: `${Math.min(45, Math.max(4, diameterB * 8))}px`,
                backgroundColor: materialB.color,
                borderRadius: '4px',
                boxShadow: `0 0 12px ${materialB.color}40`
              }}
              className="transition-all duration-200 border border-white/20"
            />
          </div>

          {/* Readout */}
          <div className="grid grid-cols-2 gap-2 text-center pt-1 border-t border-slate-900">
            <div className="p-2 rounded-lg bg-slate-900 border border-cyan-500/20">
              <span className="text-[10px] text-slate-400 block font-mono uppercase">Resistance (R_B)</span>
              <span className="text-sm font-bold font-mono text-cyan-400">
                {resistanceB < 1 ? `${(resistanceB * 1e3).toFixed(2)} mΩ` : resistanceB > 1e6 ? `${(resistanceB / 1e6).toFixed(2)} MΩ` : `${resistanceB.toFixed(3)} Ω`}
              </span>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-mono uppercase">Wire Mass</span>
              <span className="text-sm font-bold font-mono text-slate-300">
                {massB < 1 ? `${(massB * 1e3).toFixed(1)} g` : `${massB.toFixed(3)} kg`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Comparative Ratio Callout */}
      <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="text-slate-300">
          Direct Comparison: <strong className="text-white">{materialB.name}</strong> vs <strong className="text-white">{materialA.name}</strong>
        </span>
        <div className="flex items-center gap-2 font-mono">
          <span className="text-slate-400">Ratio \(R_B / R_A\):</span>
          <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-bold text-sm border border-amber-500/30">
            {ratio > 1000 ? ratio.toExponential(2) : ratio.toFixed(2)}×
          </span>
        </div>
      </div>
    </div>
  );
};
