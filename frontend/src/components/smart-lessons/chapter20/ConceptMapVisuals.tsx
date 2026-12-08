'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Zap, Compass, Activity, ArrowRight, Magnet, RefreshCw } from 'lucide-react';

export function MathExpression({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false
    });
    return (
      <div
        className={`overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <div className={`font-mono text-cyan-300 ${className}`}>{math}</div>;
  }
}

export function InlineMath({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false
    });
    return (
      <span
        className={`inline-block ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <span className={`font-mono text-cyan-300 ${className}`}>{math}</span>;
  }
}

/**
 * Visualizer 1: Magnetic Flux & Faraday's Law Simulator
 * Allows adjusting B, Area A, and angle theta to see Phi = B*A*cos(theta)
 */
export function FaradayFluxSimulator() {
  const [B, setB] = useState<number>(0.8); // Tesla
  const [area, setArea] = useState<number>(0.08); // m^2
  const [angleDeg, setAngleDeg] = useState<number>(30); // degrees between B and normal n

  const rad = (angleDeg * Math.PI) / 180;
  const cosTheta = Math.cos(rad);
  const flux = B * area * cosTheta; // Webers

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Magnetic Flux & Angle Resolver
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\Phi_B = \vec{B} \cdot \vec{A} = B A \cos\theta" />
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setB(0.8);
            setArea(0.08);
            setAngleDeg(30);
          }}
          className="p-1 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/5 transition"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Magnetic Field <InlineMath math="B" />: <span className="text-cyan-400 font-mono font-bold">{B.toFixed(2)} T</span>
          </label>
          <input
            type="range"
            min="0.1"
            max="2.0"
            step="0.05"
            value={B}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Loop Area <InlineMath math="A" />: <span className="text-cyan-400 font-mono font-bold">{(area * 10000).toFixed(0)} cm²</span>
          </label>
          <input
            type="range"
            min="0.01"
            max="0.20"
            step="0.01"
            value={area}
            onChange={(e) => setArea(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Angle <InlineMath math="\theta" /> (<InlineMath math="\hat{n}" /> to <InlineMath math="\vec{B}" />): <span className="text-amber-400 font-mono font-bold">{angleDeg}°</span>
          </label>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={angleDeg}
            onChange={(e) => setAngleDeg(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
      </div>

      {/* SVG Visualization */}
      <div className="relative bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center min-h-[160px]">
        <svg viewBox="0 0 400 130" className="w-full max-w-md h-32">
          {/* Uniform field lines */}
          {[-40, -20, 0, 20, 40].map((yOffset, i) => (
            <g key={i}>
              <line
                x1="40"
                y1={65 + yOffset}
                x2="340"
                y2={65 + yOffset}
                stroke="#06B6D4"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                strokeOpacity="0.45"
              />
              <polygon
                points={`340,${65 + yOffset} 332,${61 + yOffset} 332,${69 + yOffset}`}
                fill="#06B6D4"
                fillOpacity="0.7"
              />
            </g>
          ))}

          {/* Tilted Loop */}
          <g transform={`translate(190, 65) rotate(${angleDeg})`}>
            {/* Loop plane */}
            <ellipse
              cx="0"
              cy="0"
              rx="45"
              ry="18"
              fill="rgba(56, 189, 248, 0.15)"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
            {/* Area normal vector n */}
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-48"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <polygon points="0,-54 -4,-44 4,-44" fill="#F59E0B" />
            <text x="6" y="-38" fill="#F59E0B" fontSize="11" fontWeight="bold">
              n̂
            </text>
          </g>

          {/* B field vector label */}
          <text x="60" y="24" fill="#06B6D4" fontSize="11" fontWeight="bold">
            Uniform B →
          </text>
        </svg>

        {/* Readout badges */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t border-white/10 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-white/50">Flux:</span>
            <span className="font-mono font-bold text-cyan-300">
              <InlineMath math={`\\Phi_B = ${(flux * 1000).toFixed(2)}\\text{ mWb}`} />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/50">cos(θ):</span>
            <span className="font-mono font-semibold text-white/80">
              {cosTheta.toFixed(3)}
            </span>
          </div>
          <div className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            {angleDeg === 0
              ? 'Max Flux Linkage (θ = 0°)'
              : angleDeg === 90
              ? 'Zero Flux (Plane ∥ B)'
              : 'Intermediate Flux'}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Lenz's Law Direction Resolver
 * Demonstrates conservation of energy & induced current direction
 */
export function LenzLawDirectionVisualizer() {
  const [scenario, setScenario] = useState<'N_APPROACH' | 'N_RECEDE' | 'S_APPROACH' | 'S_RECEDE'>('N_APPROACH');

  const configs = {
    N_APPROACH: {
      magnetLabel: 'North Pole Moving Towards Loop',
      fluxChange: 'Increasing Flux (Into page)',
      inducedField: 'Opposes growth → Induces Repelling North face',
      currentDirection: 'Anticlockwise (as viewed from magnet)',
      repulsion: 'Repulsive Force (Mechanical work converted into electrical Joule heat)',
      ringColor: '#F59E0B',
      arrowDir: '→'
    },
    N_RECEDE: {
      magnetLabel: 'North Pole Moving Away from Loop',
      fluxChange: 'Decreasing Flux',
      inducedField: 'Opposes loss → Induces Attracting South face',
      currentDirection: 'Clockwise (as viewed from magnet)',
      repulsion: 'Attractive Force (Work required to pull magnet away)',
      ringColor: '#06B6D4',
      arrowDir: '←'
    },
    S_APPROACH: {
      magnetLabel: 'South Pole Moving Towards Loop',
      fluxChange: 'Increasing Flux (Opposite direction)',
      inducedField: 'Opposes growth → Induces Repelling South face',
      currentDirection: 'Clockwise (as viewed from magnet)',
      repulsion: 'Repulsive Force (Work done against magnetic repulsion)',
      ringColor: '#F59E0B',
      arrowDir: '→'
    },
    S_RECEDE: {
      magnetLabel: 'South Pole Moving Away from Loop',
      fluxChange: 'Decreasing Flux',
      inducedField: 'Opposes loss → Induces Attracting North face',
      currentDirection: 'Anticlockwise (as viewed from magnet)',
      repulsion: 'Attractive Force (Work required to separate poles)',
      ringColor: '#06B6D4',
      arrowDir: '←'
    }
  };

  const current = configs[scenario];

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Magnet className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Lenz’s Law & Energy Conservation Navigator
            </h4>
            <p className="text-xs text-white/50">
              Induced polarity always opposes the relative motion causing the flux change
            </p>
          </div>
        </div>
      </div>

      {/* Scenario Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(
          [
            ['N_APPROACH', 'N Approaching'],
            ['N_RECEDE', 'N Receding'],
            ['S_APPROACH', 'S Approaching'],
            ['S_RECEDE', 'S Receding']
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setScenario(key)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              scenario === key
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Diagram representation */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row items-center justify-around gap-4 py-2">
          {/* Bar Magnet */}
          {(() => {
            const isNorth = scenario === 'N_APPROACH' || scenario === 'N_RECEDE';
            const isApproach = scenario === 'N_APPROACH' || scenario === 'S_APPROACH';
            return (
              <div className="flex items-center gap-2">
                <div className="flex rounded-lg overflow-hidden border border-white/20 font-bold text-xs tracking-wider shadow-lg">
                  <div className={`px-4 py-2 text-white ${isNorth ? 'bg-rose-600' : 'bg-blue-600'}`}>
                    {isNorth ? 'N' : 'S'}
                  </div>
                  <div className={`px-4 py-2 text-white ${isNorth ? 'bg-blue-600' : 'bg-rose-600'}`}>
                    {isNorth ? 'S' : 'N'}
                  </div>
                </div>
                <span className="text-lg font-bold text-cyan-400">
                  {isApproach ? '→ moving in' : '← pulling out'}
                </span>
              </div>
            );
          })()}

          <div className="text-white/30 text-xl font-bold">VS</div>

          {/* Conducting Ring */}
          <div className="flex flex-col items-center">
            <div
              className="w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-xs shadow-inner"
              style={{ borderColor: current.ringColor }}
            >
              <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" style={{ animationDuration: '4s' }} />
            </div>
            <span className="text-[11px] font-mono mt-1 text-slate-300">
              {current.currentDirection.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Dynamic Analysis Cards */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5">
            <span className="text-white/40 block text-[10px] uppercase font-mono">Induced Effect</span>
            <span className="text-cyan-300 font-semibold">{current.inducedField}</span>
          </div>
          <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2.5">
            <span className="text-white/40 block text-[10px] uppercase font-mono">Conservation Principle</span>
            <span className="text-amber-300 font-medium">{current.repulsion}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Motional EMF & Rail Gun Power Balance
 * Sliding rod on rails in uniform B: E = B*v*l, P_mech = P_joule
 */
export function MotionalEMFVisualizer() {
  const [v, setV] = useState<number>(5); // m/s
  const [B, setB] = useState<number>(1.2); // T
  const [l, setL] = useState<number>(0.5); // m
  const [R, setR] = useState<number>(2.0); // Ohms

  const emf = B * v * l; // Volts
  const I = emf / R; // Amperes
  const F_mag = I * l * B; // Braking Force in Newtons
  const P_mech = F_mag * v; // Mechanical power Watts
  const P_joule = I * I * R; // Joule heating Watts

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Motional EMF & Power Equivalence Engine
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\mathcal{E} = B v l, \quad F = \frac{B^2 l^2 v}{R}, \quad P_{\text{mech}} = P_{\text{joule}} = \frac{B^2 l^2 v^2}{R}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Velocity <InlineMath math="v" />: <span className="text-emerald-400 font-mono font-bold">{v} m/s</span>
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={v}
            onChange={(e) => setV(parseInt(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Field <InlineMath math="B" />: <span className="text-cyan-400 font-mono font-bold">{B.toFixed(1)} T</span>
          </label>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.1"
            value={B}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Rod Length <InlineMath math="l" />: <span className="text-amber-400 font-mono font-bold">{l.toFixed(2)} m</span>
          </label>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={l}
            onChange={(e) => setL(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Resistance <InlineMath math="R" />: <span className="text-rose-400 font-mono font-bold">{R.toFixed(1)} Ω</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={R}
            onChange={(e) => setR(parseFloat(e.target.value))}
            className="w-full accent-rose-400"
          />
        </div>
      </div>

      {/* Calculated outputs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Induced EMF</span>
          <span className="text-base font-bold font-mono text-emerald-400">{emf.toFixed(2)} V</span>
        </div>
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Induced Current</span>
          <span className="text-base font-bold font-mono text-cyan-400">{I.toFixed(2)} A</span>
        </div>
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Braking Force</span>
          <span className="text-base font-bold font-mono text-amber-400">{F_mag.toFixed(2)} N</span>
        </div>
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Power Balance</span>
          <span className="text-base font-bold font-mono text-purple-400">
            {P_mech.toFixed(2)} W <span className="text-[10px] text-white/50">(Mech = Joule)</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: AC Generator Sinusoidal EMF Generator
 * Visualizes rotating coil in uniform magnetic field: e(t) = e0 * sin(wt)
 */
export function ACGeneratorVisualizer() {
  const [frequency, setFrequency] = useState<number>(50); // Hz
  const [N, setN] = useState<number>(100); // turns
  const [B, setB] = useState<number>(0.5); // T
  const [area, setArea] = useState<number>(0.04); // m^2

  const omega = 2 * Math.PI * frequency;
  const e0 = N * B * area * omega; // Peak EMF (V)
  const eRms = e0 / Math.SQRT2; // RMS EMF (V)

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              AC Generator Sinusoidal Output Calculator
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\mathcal{E}(t) = \mathcal{E}_0 \sin(\omega t), \quad \mathcal{E}_0 = N B A \omega" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Turns <InlineMath math="N" />: <span className="text-sky-400 font-mono font-bold">{N}</span>
          </label>
          <input
            type="range"
            min="20"
            max="300"
            step="10"
            value={N}
            onChange={(e) => setN(parseInt(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Field <InlineMath math="B" />: <span className="text-cyan-400 font-mono font-bold">{B.toFixed(2)} T</span>
          </label>
          <input
            type="range"
            min="0.1"
            max="1.5"
            step="0.05"
            value={B}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Area <InlineMath math="A" />: <span className="text-amber-400 font-mono font-bold">{(area * 10000).toFixed(0)} cm²</span>
          </label>
          <input
            type="range"
            min="0.01"
            max="0.10"
            step="0.005"
            value={area}
            onChange={(e) => setArea(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Frequency <InlineMath math="f" />: <span className="text-emerald-400 font-mono font-bold">{frequency} Hz</span>
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={frequency}
            onChange={(e) => setFrequency(parseInt(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      {/* Output wave stats */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Angular Speed (ω)</span>
          <span className="text-sm font-bold font-mono text-white/80">{omega.toFixed(1)} rad/s</span>
        </div>
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Peak EMF (E0)</span>
          <span className="text-lg font-bold font-mono text-sky-400">{e0.toFixed(1)} V</span>
        </div>
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">RMS Voltage (E_rms)</span>
          <span className="text-lg font-bold font-mono text-emerald-400">{eRms.toFixed(1)} V</span>
        </div>
        <div className="bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-lg text-xs font-mono text-sky-300">
          e(t) = {e0.toFixed(1)} sin({omega.toFixed(0)}t) V
        </div>
      </div>
    </div>
  );
}
