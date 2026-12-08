import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, LineChart, Layers, Sliders, Info, Compass } from 'lucide-react';

interface MetalSpec {
  name: string;
  phi: number; // in eV
  color: string;
}

const METALS: MetalSpec[] = [
  { name: 'Cesium (Cs)', phi: 2.14, color: '#f59e0b' },
  { name: 'Potassium (K)', phi: 2.30, color: '#ec4899' },
  { name: 'Sodium (Na)', phi: 2.75, color: '#10b981' },
  { name: 'Zinc (Zn)', phi: 4.31, color: '#6366f1' },
  { name: 'Copper (Cu)', phi: 4.65, color: '#06b6d4' },
];

const H_EV = 4.135667e-15; // eV * s

export const PhotoelectricGraphsLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intensity_iv' | 'frequency_iv' | 'vs_freq'>('intensity_iv');
  const [selectedMetalIdx, setSelectedMetalIdx] = useState<number>(0);
  const [compareMetalIdx, setCompareMetalIdx] = useState<number>(2);
  const [freq, setFreq] = useState<number>(7.5); // x 10^14 Hz
  const [intensity, setIntensity] = useState<number>(60); // mW/cm^2
  const [curV, setCurV] = useState<number>(1.5); // Volts on I-V curve probe

  const metal = METALS[selectedMetalIdx];
  const compareMetal = METALS[compareMetalIdx];

  // Calculations for primary metal
  const f_hz = freq * 1e14;
  const photon_energy_ev = H_EV * f_hz;
  const vs_ev = Math.max(0, photon_energy_ev - metal.phi);
  const stopping_v = vs_ev; // V_s in volts
  const f0_hz = (metal.phi / H_EV);
  const f0_display = (f0_hz / 1e14).toFixed(2);

  // Calculations for compare metal (for Graph C)
  const f0_compare_hz = (compareMetal.phi / H_EV);
  const f0_compare_display = (f0_compare_hz / 1e14).toFixed(2);

  const resetAll = () => {
    setActiveTab('intensity_iv');
    setSelectedMetalIdx(0);
    setCompareMetalIdx(2);
    setFreq(7.5);
    setIntensity(60);
    setCurV(1.5);
  };

  // Helper to map graph coordinates:
  // SVG size: 540 x 280
  // Margins: left=55, right=30, top=25, bottom=40
  const width = 540;
  const height = 280;
  const padL = 60;
  const padR = 25;
  const padT = 30;
  const padB = 40;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  // I-V function generator
  const getIVCurvePath = (stopV: number, satI: number) => {
    // V ranges from -3.5 V to +4.0 V
    const minV = -3.5;
    const maxV = 4.0;
    const points: string[] = [];
    const steps = 80;

    for (let i = 0; i <= steps; i++) {
      const v = minV + (i / steps) * (maxV - minV);
      let curr = 0;
      if (v <= -stopV) {
        curr = 0;
      } else if (v >= 0) {
        // Approaches saturation current asymptotically
        curr = satI * (1 - 0.25 * Math.exp(-v / 0.8));
      } else {
        // Between -stopV and 0
        const frac = (v + stopV) / stopV;
        curr = (satI * 0.75) * Math.pow(frac, 1.8);
      }
      const x = padL + ((v - minV) / (maxV - minV)) * plotW;
      const y = (padT + plotH) - (curr / 100) * plotH;
      points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return points.join(' ');
  };

  // Current at probe V
  let probeCurrent = 0;
  if (curV <= -stopping_v) {
    probeCurrent = 0;
  } else if (curV >= 0) {
    probeCurrent = intensity * (1 - 0.25 * Math.exp(-curV / 0.8));
  } else {
    const frac = (curV + stopping_v) / (stopping_v || 0.001);
    probeCurrent = (intensity * 0.75) * Math.pow(Math.max(0, frac), 1.8);
  }

  return (
    <div className="my-8 rounded-2xl border border-sky-500/30 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-xs font-bold tracking-wider text-sky-400 uppercase">
              Simulation 25.03
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Active Empirical Engine
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">
            Photoelectric Characteristic Curves &amp; Parametric Analyzer
          </h3>
          <p className="text-xs text-slate-400">
            Interactive multi-curve analyzer demonstrating the 4 cardinal experimental laws of photoemission
          </p>
        </div>

        <button
          onClick={resetAll}
          className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Lab
        </button>
      </div>

      {/* Graph Mode Tabs */}
      <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-800/60 pb-3">
        <button
          onClick={() => setActiveTab('intensity_iv')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
            activeTab === 'intensity_iv'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <LineChart className="h-3.5 w-3.5" />
          <span>Graph A: <InlineMath math="I \text{ vs } V" /> (Intensity Variation)</span>
        </button>

        <button
          onClick={() => setActiveTab('frequency_iv')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
            activeTab === 'frequency_iv'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Graph B: <InlineMath math="I \text{ vs } V" /> (Frequency Variation)</span>
        </button>

        <button
          onClick={() => setActiveTab('vs_freq')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
            activeTab === 'vs_freq'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          <span>Graph C: <InlineMath math="V_s \text{ vs } f" /> (Universal Law)</span>
        </button>
      </div>

      {/* Main Grid: Graph + Controls */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* SVG Graph View (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between">
          <div className="relative w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none">
              {/* Background grid */}
              <defs>
                <pattern id="grid_lab3" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="2,2" />
                </pattern>
              </defs>
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="url(#grid_lab3)" />

              {/* Zero axes */}
              {activeTab !== 'vs_freq' ? (
                <>
                  {/* V = 0 vertical line (at padL + (3.5/7.5)*plotW) */}
                  <line
                    x1={padL + (3.5 / 7.5) * plotW}
                    y1={padT}
                    x2={padL + (3.5 / 7.5) * plotW}
                    y2={padT + plotH}
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  {/* I = 0 horizontal axis */}
                  <line
                    x1={padL}
                    y1={padT + plotH}
                    x2={padL + plotW}
                    y2={padT + plotH}
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />

                  {/* V-axis tick labels */}
                  {[-3, -2, -1, 0, 1, 2, 3].map((val) => {
                    const xPos = padL + ((val + 3.5) / 7.5) * plotW;
                    return (
                      <g key={val}>
                        <line x1={xPos} y1={padT + plotH} x2={xPos} y2={padT + plotH + 5} stroke="#64748b" />
                        <text
                          x={xPos}
                          y={padT + plotH + 16}
                          fill="#94a3b8"
                          fontSize="10"
                          textAnchor="middle"
                          fontFamily="sans-serif"
                        >
                          {val > 0 ? `+${val}` : val}
                        </text>
                      </g>
                    );
                  })}

                  {/* I-axis tick labels */}
                  {[25, 50, 75, 100].map((currVal) => {
                    const yPos = (padT + plotH) - (currVal / 100) * plotH;
                    return (
                      <g key={currVal}>
                        <line x1={padL - 5} y1={yPos} x2={padL} y2={yPos} stroke="#64748b" />
                        <text
                          x={padL - 10}
                          y={yPos + 3}
                          fill="#94a3b8"
                          fontSize="9"
                          textAnchor="end"
                          fontFamily="sans-serif"
                        >
                          {currVal}
                        </text>
                      </g>
                    );
                  })}

                  {/* Axis labels */}
                  <text
                    x={padL + plotW / 2}
                    y={height - 6}
                    fill="#cbd5e1"
                    fontSize="11"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Collector Potential V (Volts) →
                  </text>
                  <text
                    x={-height / 2 + 10}
                    y={16}
                    fill="#cbd5e1"
                    fontSize="11"
                    textAnchor="middle"
                    fontWeight="600"
                    transform="rotate(-90)"
                  >
                    Photocurrent I (μA) →
                  </text>
                </>
              ) : (
                <>
                  {/* Graph C: Vs vs Frequency axes */}
                  {/* Horizontal Frequency Axis at Vs = 0 */}
                  <line
                    x1={padL}
                    y1={padT + plotH}
                    x2={padL + plotW}
                    y2={padT + plotH}
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />
                  {/* Vertical Vs Axis at f = 0 (padL) */}
                  <line
                    x1={padL}
                    y1={padT}
                    x2={padL}
                    y2={padT + plotH}
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />

                  {/* Frequency ticks (4 to 12 x 10^14 Hz) */}
                  {[4, 6, 8, 10, 12].map((fVal) => {
                    const xPos = padL + ((fVal - 4) / 8) * plotW;
                    return (
                      <g key={fVal}>
                        <line x1={xPos} y1={padT + plotH} x2={xPos} y2={padT + plotH + 5} stroke="#64748b" />
                        <text
                          x={xPos}
                          y={padT + plotH + 16}
                          fill="#94a3b8"
                          fontSize="10"
                          textAnchor="middle"
                          fontFamily="sans-serif"
                        >
                          {fVal}
                        </text>
                      </g>
                    );
                  })}

                  {/* Vs ticks (0 to 3 V) */}
                  {[0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((vVal) => {
                    const yPos = (padT + plotH) - (vVal / 3.0) * plotH;
                    return (
                      <g key={vVal}>
                        <line x1={padL - 5} y1={yPos} x2={padL} y2={yPos} stroke="#64748b" />
                        <text
                          x={padL - 10}
                          y={yPos + 3}
                          fill="#94a3b8"
                          fontSize="9"
                          textAnchor="end"
                          fontFamily="sans-serif"
                        >
                          {vVal.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Axis labels */}
                  <text
                    x={padL + plotW / 2}
                    y={height - 6}
                    fill="#cbd5e1"
                    fontSize="11"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Incident Frequency f (× 10¹⁴ Hz) →
                  </text>
                  <text
                    x={-height / 2 + 10}
                    y={16}
                    fill="#cbd5e1"
                    fontSize="11"
                    textAnchor="middle"
                    fontWeight="600"
                    transform="rotate(-90)"
                  >
                    Stopping Potential V_s (Volts) →
                  </text>
                </>
              )}

              {/* CURVES BASED ON ACTIVE TAB */}
              {activeTab === 'intensity_iv' && (
                <>
                  {/* Three intensity curves: I1 = 30, I2 = 60, I3 = 90 */}
                  <path
                    d={getIVCurvePath(stopping_v, 30)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="4,2"
                    opacity="0.8"
                  />
                  <path
                    d={getIVCurvePath(stopping_v, 60)}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <path
                    d={getIVCurvePath(stopping_v, 90)}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeDasharray="4,2"
                    opacity="0.8"
                  />

                  {/* Common stopping potential label */}
                  {stopping_v > 0 && (
                    <g>
                      <circle
                        cx={padL + ((-stopping_v + 3.5) / 7.5) * plotW}
                        cy={padT + plotH}
                        r="4.5"
                        fill="#ef4444"
                      />
                      <line
                        x1={padL + ((-stopping_v + 3.5) / 7.5) * plotW}
                        y1={padT + plotH}
                        x2={padL + ((-stopping_v + 3.5) / 7.5) * plotW}
                        y2={padT + 40}
                        stroke="#ef4444"
                        strokeWidth="1"
                        strokeDasharray="2,2"
                      />
                      <rect
                        x={padL + ((-stopping_v + 3.5) / 7.5) * plotW - 40}
                        y={padT + 22}
                        width="80"
                        height="18"
                        rx="4"
                        fill="#1e1e2e"
                        stroke="#ef4444"
                        strokeWidth="1"
                      />
                      <text
                        x={padL + ((-stopping_v + 3.5) / 7.5) * plotW}
                        y={padT + 34}
                        fill="#fca5a5"
                        fontSize="9"
                        textAnchor="middle"
                        fontWeight="bold"
                      >
                        -V_s = -{stopping_v.toFixed(2)} V
                      </text>
                    </g>
                  )}

                  {/* Curve labels */}
                  <text x={padL + plotW - 10} y={padT + plotH - (90 / 100) * plotH - 6} fill="#f59e0b" fontSize="10" textAnchor="end" fontWeight="bold">
                    I₃ (High Intensity)
                  </text>
                  <text x={padL + plotW - 10} y={padT + plotH - (60 / 100) * plotH - 6} fill="#10b981" fontSize="10" textAnchor="end" fontWeight="bold">
                    I₂ (Medium Intensity)
                  </text>
                  <text x={padL + plotW - 10} y={padT + plotH - (30 / 100) * plotH - 6} fill="#38bdf8" fontSize="10" textAnchor="end" fontWeight="bold">
                    I₁ (Low Intensity)
                  </text>
                </>
              )}

              {activeTab === 'frequency_iv' && (
                <>
                  {/* Three frequency curves: f1=6.0, f2=8.0, f3=10.0 x 10^14 Hz at same intensity 60 */}
                  {(() => {
                    const vs1 = Math.max(0, H_EV * 6.0e14 - metal.phi);
                    const vs2 = Math.max(0, H_EV * 8.0e14 - metal.phi);
                    const vs3 = Math.max(0, H_EV * 10.0e14 - metal.phi);
                    return (
                      <>
                        <path d={getIVCurvePath(vs1, 60)} fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3,2" />
                        <path d={getIVCurvePath(vs2, 60)} fill="none" stroke="#a855f7" strokeWidth="2.5" />
                        <path d={getIVCurvePath(vs3, 60)} fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="3,2" />

                        {/* Three distinct stopping potentials */}
                        <circle cx={padL + ((-vs1 + 3.5) / 7.5) * plotW} cy={padT + plotH} r="4" fill="#38bdf8" />
                        <circle cx={padL + ((-vs2 + 3.5) / 7.5) * plotW} cy={padT + plotH} r="4" fill="#a855f7" />
                        <circle cx={padL + ((-vs3 + 3.5) / 7.5) * plotW} cy={padT + plotH} r="4" fill="#ec4899" />

                        <text x={padL + ((-vs1 + 3.5) / 7.5) * plotW} y={padT + plotH - 8} fill="#38bdf8" fontSize="9" textAnchor="middle">-V_s1</text>
                        <text x={padL + ((-vs2 + 3.5) / 7.5) * plotW} y={padT + plotH - 8} fill="#a855f7" fontSize="9" textAnchor="middle">-V_s2</text>
                        <text x={padL + ((-vs3 + 3.5) / 7.5) * plotW} y={padT + plotH - 8} fill="#ec4899" fontSize="9" textAnchor="middle">-V_s3</text>

                        {/* Single shared saturation plateau */}
                        <line x1={padL + (2.0 / 7.5) * plotW} y1={padT + plotH - (60 / 100) * plotH} x2={padL + plotW} y2={padT + plotH - (60 / 100) * plotH} stroke="#94a3b8" strokeDasharray="2,2" strokeWidth="1" />
                        <text x={padL + plotW - 10} y={padT + plotH - (60 / 100) * plotH - 6} fill="#e2e8f0" fontSize="10" textAnchor="end" fontWeight="bold">
                          Common Saturation Level (Same Intensity)
                        </text>
                      </>
                    );
                  })()}
                </>
              )}

              {activeTab === 'vs_freq' && (
                <>
                  {/* Graph C: Vs vs f straight line: Vs = (h/e)*f - phi/e */}
                  {/* Line for metal 1 */}
                  {(() => {
                    const f0_1 = metal.phi / H_EV / 1e14;
                    const x_f0_1 = padL + ((f0_1 - 4) / 8) * plotW;
                    const f_max = 12;
                    const vs_at_max_1 = Math.max(0, H_EV * f_max * 1e14 - metal.phi);
                    const y_max_1 = (padT + plotH) - (vs_at_max_1 / 3.0) * plotH;

                    // Line for compare metal
                    const f0_2 = compareMetal.phi / H_EV / 1e14;
                    const x_f0_2 = padL + ((f0_2 - 4) / 8) * plotW;
                    const vs_at_max_2 = Math.max(0, H_EV * f_max * 1e14 - compareMetal.phi);
                    const y_max_2 = (padT + plotH) - (vs_at_max_2 / 3.0) * plotH;

                    return (
                      <>
                        {/* Metal 1 line */}
                        <line
                          x1={Math.max(padL, x_f0_1)}
                          y1={padT + plotH}
                          x2={padL + plotW}
                          y2={y_max_1}
                          stroke={metal.color}
                          strokeWidth="2.5"
                        />
                        <circle cx={x_f0_1} cy={padT + plotH} r="4.5" fill={metal.color} />
                        <text x={x_f0_1} y={padT + plotH - 8} fill={metal.color} fontSize="9" fontWeight="bold" textAnchor="middle">
                          f₀ ({metal.name.split(' ')[0]})
                        </text>

                        {/* Metal 2 line */}
                        <line
                          x1={Math.max(padL, x_f0_2)}
                          y1={padT + plotH}
                          x2={padL + plotW}
                          y2={y_max_2}
                          stroke={compareMetal.color}
                          strokeWidth="2"
                          strokeDasharray="4,2"
                        />
                        <circle cx={x_f0_2} cy={padT + plotH} r="4.5" fill={compareMetal.color} />
                        <text x={x_f0_2} y={padT + plotH - 8} fill={compareMetal.color} fontSize="9" fontWeight="bold" textAnchor="middle">
                          f₀ ({compareMetal.name.split(' ')[0]})
                        </text>

                        {/* Parallel slope notation */}
                        <rect x={padL + 20} y={padT + 15} width="190" height="42" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                        <text x={padL + 30} y={padT + 30} fill="#38bdf8" fontSize="10" fontWeight="bold">
                          Universal Slope = h/e
                        </text>
                        <text x={padL + 30} y={padT + 46} fill="#94a3b8" fontSize="9">
                          Slope = 4.14 × 10⁻¹⁵ V·s (Identical for ALL metals)
                        </text>
                      </>
                    );
                  })()}
                </>
              )}

              {/* Probe marker on I-V curve for Graph A */}
              {activeTab === 'intensity_iv' && (
                <g>
                  <circle
                    cx={padL + ((curV + 3.5) / 7.5) * plotW}
                    cy={(padT + plotH) - (probeCurrent / 100) * plotH}
                    r="5"
                    fill="#38bdf8"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Quick Graph Key / Subtitle */}
          <div className="mt-2 flex items-center justify-between border-t border-slate-900 pt-2 text-[11px] text-slate-400">
            <span>
              {activeTab === 'intensity_iv' && 'V_s is invariant with intensity; I_sat scales linearly with intensity.'}
              {activeTab === 'frequency_iv' && 'V_s increases linearly with frequency; I_sat remains identical.'}
              {activeTab === 'vs_freq' && 'Universal slope h/e = 4.14×10⁻¹⁵ V·s across all elements.'}
            </span>
            <span className="font-mono text-sky-400">Target: {metal.name}</span>
          </div>
        </div>

        {/* Controls & Telemetry (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="space-y-4">
            {/* Target Material Selector */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Primary Photocathode Metal
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {METALS.map((m, idx) => (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMetalIdx(idx)}
                    className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-all ${
                      selectedMetalIdx === idx
                        ? 'border border-sky-400 bg-sky-500/20 text-white shadow-sm'
                        : 'border border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{m.name}</span>
                      <span className="font-mono text-[10px] text-amber-400">{m.phi.toFixed(2)} eV</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Compare Metal Selector (for Graph C only) */}
            {activeTab === 'vs_freq' && (
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Comparison Photocathode (Graph C)
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  {METALS.map((m, idx) => (
                    <button
                      key={m.name}
                      onClick={() => setCompareMetalIdx(idx)}
                      className={`rounded-lg px-2 py-1 text-left text-xs font-medium transition-all ${
                        compareMetalIdx === idx
                          ? 'border border-purple-400 bg-purple-500/20 text-white shadow-sm'
                          : 'border border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Frequency Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Incident Frequency (f)</span>
                <span className="font-mono font-bold text-sky-400">{freq.toFixed(2)} × 10¹⁴ Hz</span>
              </div>
              <input
                type="range"
                min="4.5"
                max="12.0"
                step="0.1"
                value={freq}
                onChange={(e) => setFreq(parseFloat(e.target.value))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>4.5 × 10¹⁴ Hz (Red)</span>
                <span>Threshold: {f0_display} × 10¹⁴ Hz</span>
                <span>12.0 × 10¹⁴ Hz (UV)</span>
              </div>
            </div>

            {/* Interactive Voltage Probe Slider for Graph A */}
            {activeTab === 'intensity_iv' && (
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-300">Voltage Probe (V)</span>
                  <span className="font-mono font-bold text-amber-400">{curV >= 0 ? `+${curV.toFixed(2)}` : curV.toFixed(2)} V</span>
                </div>
                <input
                  type="range"
                  min="-3.5"
                  max="3.5"
                  step="0.05"
                  value={curV}
                  onChange={(e) => setCurV(parseFloat(e.target.value))}
                  className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>-3.5 V (Retarding)</span>
                  <span>0 V</span>
                  <span>+3.5 V (Accelerating)</span>
                </div>
              </div>
            )}
          </div>

          {/* Telemetry Panel */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live Spectroscopic Readout
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400">Photon Energy:</span>{' '}
                <span className="font-mono font-bold text-sky-400">{photon_energy_ev.toFixed(2)} eV</span>
              </div>
              <div>
                <span className="text-slate-400">Work Function <InlineMath math="\phi" />:</span>{' '}
                <span className="font-mono font-bold text-amber-400">{metal.phi.toFixed(2)} eV</span>
              </div>
              <div>
                <span className="text-slate-400">Stopping Potential <InlineMath math="V_s" />:</span>{' '}
                <span className={`font-mono font-bold ${stopping_v > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {stopping_v > 0 ? `${stopping_v.toFixed(2)} V` : '0.00 V (No emission)'}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Probe Current:</span>{' '}
                <span className="font-mono font-bold text-indigo-400">{probeCurrent.toFixed(1)} μA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PhotoelectricGraphsLab;
