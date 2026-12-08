import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Cpu, Zap, Layers, RefreshCw } from 'lucide-react';

export const CircuitBuilderLab: React.FC = () => {
  type LabMode = 'resistors' | 'cells';
  const [labMode, setLabMode] = useState<LabMode>('cells');

  // Resistors Mode State
  const [resistorTopology, setResistorTopology] = useState<'series' | 'parallel'>('series');
  const [r1, setR1] = useState<number>(10);
  const [r2, setR2] = useState<number>(20);
  const [vIn, setVIn] = useState<number>(12);

  // Cells Mode State (Unequal parallel / series cells)
  const [cellTopology, setCellTopology] = useState<'series_aiding' | 'series_opposing' | 'parallel'>('parallel');
  const [e1, setE1] = useState<number>(12); // Volts
  const [rCell1, setRCell1] = useState<number>(1.0); // Ohms
  const [e2, setE2] = useState<number>(6); // Volts
  const [rCell2, setRCell2] = useState<number>(2.0); // Ohms
  const [rExtLoad, setRExtLoad] = useState<number>(5.0); // Ohms

  // Computations for Cells Mode
  let eEq = 0;
  let rEq = 0;
  let iLoad = 0;
  let i1 = 0;
  let i2 = 0;

  if (cellTopology === 'series_aiding') {
    eEq = e1 + e2;
    rEq = rCell1 + rCell2;
    iLoad = eEq / (rExtLoad + rEq);
    i1 = iLoad;
    i2 = iLoad;
  } else if (cellTopology === 'series_opposing') {
    eEq = Math.abs(e1 - e2);
    rEq = rCell1 + rCell2;
    iLoad = eEq / (rExtLoad + rEq);
    i1 = e1 >= e2 ? iLoad : -iLoad;
    i2 = e2 >= e1 ? iLoad : -iLoad;
  } else {
    // Parallel Unequal Cells: Millman's / Equivalent Formula
    // E_eq = (E1/r1 + E2/r2) / (1/r1 + 1/r2)
    const g1 = 1 / rCell1;
    const g2 = 1 / rCell2;
    eEq = (e1 * g1 + e2 * g2) / (g1 + g2);
    rEq = 1 / (g1 + g2);
    iLoad = eEq / (rExtLoad + rEq);
    const vTerminal = iLoad * rExtLoad;
    i1 = (e1 - vTerminal) / rCell1;
    i2 = (e2 - vTerminal) / rCell2;
  }

  // Resistor Mode Computations
  const rResistorEq = resistorTopology === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const iResistorTotal = vIn / rResistorEq;
  const vR1 = resistorTopology === 'series' ? iResistorTotal * r1 : vIn;
  const vR2 = resistorTopology === 'series' ? iResistorTotal * r2 : vIn;
  const iR1 = resistorTopology === 'series' ? iResistorTotal : vIn / r1;
  const iR2 = resistorTopology === 'series' ? iResistorTotal : vIn / r2;

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Network Combinator: Resistors & Unequal Parallel Cells
          </h3>
        </div>
        <button
          onClick={() => {
            setLabMode('cells');
            setCellTopology('parallel');
            setE1(12);
            setRCell1(1.0);
            setE2(6);
            setRCell2(2.0);
            setRExtLoad(5.0);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Lab
        </button>
      </div>

      {/* Main Mode Toggle: Resistors vs Cells */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => setLabMode('cells')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              labMode === 'cells'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Cell Combinations (Unequal EMF Mixing)
          </button>
          <button
            onClick={() => setLabMode('resistors')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              labMode === 'resistors'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Resistor Networks (Divider Rules)
          </button>
        </div>

        {/* Sub-topology selector */}
        {labMode === 'cells' ? (
          <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setCellTopology('parallel')}
              className={`px-2.5 py-1 rounded transition-all ${
                cellTopology === 'parallel' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              Parallel
            </button>
            <button
              onClick={() => setCellTopology('series_aiding')}
              className={`px-2.5 py-1 rounded transition-all ${
                cellTopology === 'series_aiding' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              Series Aiding (+ - + -)
            </button>
            <button
              onClick={() => setCellTopology('series_opposing')}
              className={`px-2.5 py-1 rounded transition-all ${
                cellTopology === 'series_opposing' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              Series Opposing (+ - - +)
            </button>
          </div>
        ) : (
          <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setResistorTopology('series')}
              className={`px-2.5 py-1 rounded transition-all ${
                resistorTopology === 'series' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              Series (R = R₁ + R₂)
            </button>
            <button
              onClick={() => setResistorTopology('parallel')}
              className={`px-2.5 py-1 rounded transition-all ${
                resistorTopology === 'parallel' ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              Parallel (1/R = 1/R₁ + 1/R₂)
            </button>
          </div>
        )}
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3.5">
          {labMode === 'cells' ? (
            <>
              {/* Cell 1: E1 and r1 */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-amber-400 block uppercase tracking-wider font-mono">
                  Cell 1 Parameters (E₁, r₁)
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>EMF (E₁):</span>
                      <span className="font-mono text-amber-300 font-bold">{e1.toFixed(1)} V</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="24"
                      step="0.5"
                      value={e1}
                      onChange={(e) => setE1(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Int. Res (r₁):</span>
                      <span className="font-mono text-amber-300 font-bold">{rCell1.toFixed(1)} Ω</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="5.0"
                      step="0.1"
                      value={rCell1}
                      onChange={(e) => setRCell1(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Cell 2: E2 and r2 */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-cyan-400 block uppercase tracking-wider font-mono">
                  Cell 2 Parameters (E₂, r₂)
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>EMF (E₂):</span>
                      <span className="font-mono text-cyan-300 font-bold">{e2.toFixed(1)} V</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="24"
                      step="0.5"
                      value={e2}
                      onChange={(e) => setE2(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Int. Res (r₂):</span>
                      <span className="font-mono text-cyan-300 font-bold">{rCell2.toFixed(1)} Ω</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="5.0"
                      step="0.1"
                      value={rCell2}
                      onChange={(e) => setRCell2(parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>
                </div>
              </div>

              {/* External Load R */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold">External Load (<InlineMath math="R" />)</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">{rExtLoad.toFixed(1)} Ω</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="15"
                  step="0.5"
                  value={rExtLoad}
                  onChange={(e) => setRExtLoad(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </>
          ) : (
            <>
              {/* Resistors mode inputs */}
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold">Resistor R₁:</span>
                  <span className="font-mono text-amber-400 font-bold text-sm">{r1} Ω</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="1"
                  value={r1}
                  onChange={(e) => setR1(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold">Resistor R₂:</span>
                  <span className="font-mono text-cyan-400 font-bold text-sm">{r2} Ω</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="1"
                  value={r2}
                  onChange={(e) => setR2(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300 font-semibold">Supply Voltage:</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">{vIn} V</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  step="1"
                  value={vIn}
                  onChange={(e) => setVIn(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </>
          )}
        </div>

        {/* Visualizer & Derived Quantities Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* Equivalent Source Card */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex justify-between items-center border-b border-slate-900 pb-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
                {labMode === 'cells' ? 'Thevenin / Millman Equivalent Cell' : 'Equivalent Resistor Network'}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {labMode === 'cells' ? cellTopology.replace('_', ' ').toUpperCase() : resistorTopology.toUpperCase()}
              </span>
            </div>

            {labMode === 'cells' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-amber-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Equivalent EMF</span>
                  <span className="text-base font-bold font-mono text-amber-400">{eEq.toFixed(2)} V</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-rose-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Equivalent Int. Res</span>
                  <span className="text-base font-bold font-mono text-rose-400">{rEq.toFixed(2)} Ω</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Load Current (I_L)</span>
                  <span className="text-base font-bold font-mono text-emerald-400">{iLoad.toFixed(2)} A</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-amber-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Equivalent R_eq</span>
                  <span className="text-base font-bold font-mono text-amber-400">{rResistorEq.toFixed(2)} Ω</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Total Current</span>
                  <span className="text-base font-bold font-mono text-emerald-400">{iResistorTotal.toFixed(2)} A</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-cyan-500/20">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Total Power</span>
                  <span className="text-base font-bold font-mono text-cyan-400">
                    {(vIn * iResistorTotal).toFixed(1)} W
                  </span>
                </div>
              </div>
            )}

            {/* Individual Branch Currents in Cells Mode */}
            {labMode === 'cells' && (
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between items-center font-mono">
                  <span>Branch Current from Cell 1 (<InlineMath math="I_1" />):</span>
                  <span className={i1 >= 0 ? 'text-amber-400 font-bold' : 'text-rose-400 font-bold'}>
                    {i1.toFixed(2)} A {i1 < 0 && '(Being Charged!)'}
                  </span>
                </div>
                <div className="flex justify-between items-center font-mono">
                  <span>Branch Current from Cell 2 (<InlineMath math="I_2" />):</span>
                  <span className={i2 >= 0 ? 'text-cyan-400 font-bold' : 'text-rose-400 font-bold'}>
                    {i2.toFixed(2)} A {i2 < 0 && '(Being Charged!)'}
                  </span>
                </div>
                {cellTopology === 'parallel' && (
                  <p className="text-[11px] text-slate-400 border-t border-slate-800 pt-1">
                    Notice: <InlineMath math="\mathcal{E}_{\text{eq}} = \frac{\mathcal{E}_1/r_1 + \mathcal{E}_2/r_2}{1/r_1 + 1/r_2}" />. If <InlineMath math="\mathcal{E}_1 \neq \mathcal{E}_2" />, the stronger cell charges the weaker cell even under zero external load!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
