import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, GitBranch, ArrowRight, CheckCircle2 } from 'lucide-react';

export const KirchhoffSolverLab: React.FC = () => {
  const [e1, setE1] = useState<number>(12); // Volts
  const [r1, setR1] = useState<number>(4); // Ohms
  const [e2, setE2] = useState<number>(6); // Volts
  const [r2, setR2] = useState<number>(2); // Ohms
  const [r3, setR3] = useState<number>(3); // Ohms (common branch)

  // Solving 2-loop linear system:
  // Loop 1: E1 - I1*R1 - I3*R3 = 0  =>  (R1 + R3)*I1 + R3*I2 = E1
  // Loop 2: E2 - I2*R2 - I3*R3 = 0  =>  R3*I1 + (R2 + R3)*I2 = E2
  // Let a1 = R1 + R3, b1 = R3, c1 = E1
  // Let a2 = R3, b2 = R2 + R3, c2 = E2
  const a1 = r1 + r3;
  const b1 = r3;
  const c1 = e1;

  const a2 = r3;
  const b2 = r2 + r3;
  const c2 = e2;

  // Cramer's rule determinant:
  const det = a1 * b2 - a2 * b1;
  const det1 = c1 * b2 - c2 * b1;
  const det2 = a1 * c2 - a2 * c1;

  const i1 = det1 / det;
  const i2 = det2 / det;
  const i3 = i1 + i2;

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 11
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Kirchhoff’s 2-Loop Network & Matrix Solver
          </h3>
        </div>
        <button
          onClick={() => {
            setE1(12);
            setR1(4);
            setE2(6);
            setR2(2);
            setR3(3);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Circuit
        </button>
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* Branch 1 Controls */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block font-mono">
              Branch 1 (Left Loop): E₁, R₁
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>EMF E₁:</span>
                  <span className="font-mono text-amber-300 font-bold">{e1} V</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="24"
                  step="1"
                  value={e1}
                  onChange={(e) => setE1(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Resistor R₁:</span>
                  <span className="font-mono text-amber-300 font-bold">{r1} Ω</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={r1}
                  onChange={(e) => setR1(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Branch 2 Controls */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-mono">
              Branch 2 (Right Loop): E₂, R₂
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>EMF E₂:</span>
                  <span className="font-mono text-cyan-300 font-bold">{e2} V</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="24"
                  step="1"
                  value={e2}
                  onChange={(e) => setE2(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Resistor R₂:</span>
                  <span className="font-mono text-cyan-300 font-bold">{r2} Ω</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="12"
                  step="1"
                  value={r2}
                  onChange={(e) => setR2(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* Middle Shared Resistor R3 */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold font-mono">Shared Central Resistor (\(R_3\)):</span>
              <span className="font-mono text-purple-400 font-bold text-sm">{r3} Ω</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={r3}
              onChange={(e) => setR3(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-purple-400"
            />
          </div>
        </div>

        {/* Visualizer & Dynamic Equations Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* Circuit Schematic Diagram */}
          <div className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 p-3 flex flex-col justify-between overflow-hidden">
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-900 pb-1">
              <span className="font-mono text-amber-400 flex items-center gap-1">
                <GitBranch className="w-3.5 h-3.5" /> Planar 2-Mesh Topology (Nodes A & B)
              </span>
              <span className="text-slate-300 font-mono text-[11px]">
                KCL Check: {i1.toFixed(2)} + {i2.toFixed(2)} = {i3.toFixed(2)} A
              </span>
            </div>

            {/* SVG Circuit Schematic */}
            <svg viewBox="0 0 400 110" className="w-full h-28">
              {/* Left loop wire */}
              <rect x="30" y="15" width="170" height="80" fill="none" stroke="#F59E0B" strokeWidth="2" rx="4" />
              {/* Right loop wire */}
              <rect x="200" y="15" width="170" height="80" fill="none" stroke="#38BDF8" strokeWidth="2" rx="4" />

              {/* Node A (top junction) */}
              <circle cx="200" cy="15" r="4" fill="#FFFFFF" />
              <text x="200" y="10" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="bold">Node A</text>

              {/* Node B (bottom junction) */}
              <circle cx="200" cy="95" r="4" fill="#FFFFFF" />
              <text x="200" y="106" fill="#FFFFFF" fontSize="9" textAnchor="middle" fontWeight="bold">Node B</text>

              {/* Center shared branch R3 */}
              <line x1="200" y1="15" x2="200" y2="95" stroke="#A855F7" strokeWidth="3" />
              <text x="215" y="58" fill="#A855F7" fontSize="9" fontWeight="bold" fontFamily="monospace">
                R₃ = {r3}Ω
              </text>

              {/* Battery E1 and Resistor R1 */}
              <text x="20" y="58" fill="#F59E0B" fontSize="9" fontWeight="bold" fontFamily="monospace">
                E₁={e1}V, R₁={r1}Ω
              </text>

              {/* Battery E2 and Resistor R2 */}
              <text x="295" y="58" fill="#38BDF8" fontSize="9" fontWeight="bold" fontFamily="monospace">
                E₂={e2}V, R₂={r2}Ω
              </text>

              {/* Loop direction arrows */}
              <text x="110" y="60" fill="#F59E0B" opacity="0.6" fontSize="12" textAnchor="middle">↻ Loop 1</text>
              <text x="290" y="60" fill="#38BDF8" opacity="0.6" fontSize="12" textAnchor="middle">↻ Loop 2</text>
            </svg>
          </div>

          {/* Computed Branch Currents Grid */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Branch 1 Current (I₁)</span>
              <span className={`text-base font-bold font-mono ${i1 >= 0 ? 'text-amber-400' : 'text-rose-400'}`}>
                {i1.toFixed(2)} A
              </span>
              <span className="text-[9px] text-slate-400 block font-mono">
                {i1 >= 0 ? 'Flows into Node A' : 'Flows out of Node A'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Branch 2 Current (I₂)</span>
              <span className={`text-base font-bold font-mono ${i2 >= 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                {i2.toFixed(2)} A
              </span>
              <span className="text-[9px] text-slate-400 block font-mono">
                {i2 >= 0 ? 'Flows into Node A' : 'Flows out of Node A'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950 border border-purple-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Central Branch (I₃)</span>
              <span className="text-base font-bold font-mono text-purple-400">
                {i3.toFixed(2)} A
              </span>
              <span className="text-[9px] text-slate-400 block font-mono">
                <InlineMath math="I_3 = I_1 + I_2" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
