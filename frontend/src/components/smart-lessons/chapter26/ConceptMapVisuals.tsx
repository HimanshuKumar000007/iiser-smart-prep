'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  RotateCcw,
  Play,
  Pause,
  Sliders,
  Sparkles,
  Info,
  Layers,
  Activity,
  Zap,
  Target,
  Sun,
  Atom
} from 'lucide-react';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { displayMode: false, throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { displayMode: true, throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <div className="overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: html }} />;
}

// -------------------------------------------------------------
// 1. Rutherford Alpha Scattering & Impact Parameter Simulator
// -------------------------------------------------------------
export function RutherfordScatteringVisualizer() {
  const [impactParam, setImpactParam] = useState<number>(1.5); // in units of 10^-14 m
  const [alphaEnergy, setAlphaEnergy] = useState<number>(5.5); // in MeV
  const [targetZ, setTargetZ] = useState<number>(79); // Gold (Z=79)

  // Distance of closest approach r_min = (1 / 4πε0) * (2Ze^2 / K)
  // Constant k_e * 2e^2 = 2 * 1.44 MeV*fm = 2.88 MeV*fm
  // r_min = 2.88 * Z / K_MeV (in fm)
  const rMinFm = (2.88 * targetZ) / alphaEnergy;

  // Impact parameter in fm: impactParam * 10 fm
  const bFm = impactParam * 10;

  // Scattering angle cot(θ/2) = (4πε0 K / Ze^2) * b = 2 * b / r_min
  // θ = 2 * arctan(r_min / (2 * b))
  const thetaRad = 2 * Math.atan(rMinFm / (2 * (bFm || 0.001)));
  const thetaDeg = (thetaRad * 180) / Math.PI;

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Rutherford Alpha Scattering &amp; Impact Parameter \(b\)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
            Deflection: {thetaDeg.toFixed(1)}°
          </span>
        </div>
      </div>

      {/* SVG Trajectory Diagram */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 600 240" className="w-full h-full">
          {/* Axis */}
          <line x1="20" y1="120" x2="580" y2="120" stroke="#334155" strokeDasharray="4 4" strokeWidth="1" />
          
          {/* Nucleus (+Ze) */}
          <circle cx="380" cy="120" r="14" fill="#F59E0B" className="animate-pulse" />
          <circle cx="380" cy="120" r="28" fill="#F59E0B" opacity="0.2" />
          <text x="380" y="124" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
            +{targetZ}e
          </text>
          <text x="380" y="160" fill="#F59E0B" fontSize="10" textAnchor="middle">
            Gold Nucleus
          </text>

          {/* Incoming Alpha Path */}
          {(() => {
            const yOffset = 120 - impactParam * 30;
            // Hyperbolic trajectory curve
            // Approximated by quadratic/cubic bezier deflection
            const turnX = 380 - (rMinFm * 1.5);
            const endX = 20;
            const endY = yOffset + Math.tan(thetaRad) * (380 - endX);

            return (
              <g>
                {/* Impact parameter dimension */}
                <line x1="100" y1="120" x2="100" y2={yOffset} stroke="#38BDF8" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <text x="110" y={(120 + yOffset) / 2 + 4} fill="#38BDF8" fontSize="11" fontWeight="bold">
                  b = {bFm.toFixed(1)} fm
                </text>

                {/* Trajectory */}
                <path
                  d={`M 20 ${yOffset} L 300 ${yOffset} Q ${turnX} ${yOffset} ${380 - 150 * Math.cos(thetaRad)} ${120 - 150 * Math.sin(thetaRad)}`}
                  fill="none"
                  stroke="#EC4899"
                  strokeWidth="2.5"
                />

                {/* Alpha Particle Marker */}
                <circle cx="300" cy={yOffset} r="5" fill="#EC4899" />
                <text x="290" y={yOffset - 10} fill="#EC4899" fontSize="10" fontWeight="bold">
                  α (+2e)
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-[#080C1F] p-4 rounded-xl border border-white/5">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Impact Parameter b:</span>
            <span className="font-mono text-cyan-400 font-bold">{bFm.toFixed(1)} fm</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="3.5"
            step="0.1"
            value={impactParam}
            onChange={(e) => setImpactParam(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Alpha Kinetic Energy:</span>
            <span className="font-mono text-cyan-400 font-bold">{alphaEnergy} MeV</span>
          </div>
          <input
            type="range"
            min="3.0"
            max="9.0"
            step="0.5"
            value={alphaEnergy}
            onChange={(e) => setAlphaEnergy(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Target Nucleus Z:</span>
            <span className="font-mono text-cyan-400 font-bold">Z = {targetZ}</span>
          </div>
          <input
            type="range"
            min="29"
            max="92"
            step="1"
            value={targetZ}
            onChange={(e) => setTargetZ(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Numerical Metrics Output */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Closest Approach r_min</span>
          <span className="font-mono text-amber-300 font-bold">{rMinFm.toFixed(1)} fm</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Deflection Angle \(\theta\)</span>
          <span className="font-mono text-cyan-300 font-bold">{thetaDeg.toFixed(1)}°</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Scattering Regime</span>
          <span className="font-mono text-emerald-300 font-bold">
            {thetaDeg > 90 ? 'Backscatter (>90°)' : thetaDeg > 30 ? 'Moderate' : 'Glancing (<30°)'}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Cross Section Scaling</span>
          <span className="font-mono text-purple-300 font-bold">\(N \propto 1/\sin^4(\theta/2)\)</span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. Bohr Orbit & Virial Energy Simulator
// -------------------------------------------------------------
export function BohrOrbitEnergyVisualizer() {
  const [n, setN] = useState<number>(1);
  const [z, setZ] = useState<number>(1); // 1 = H, 2 = He+, 3 = Li2+

  // Bohr calculations
  // r_n = 0.529 * n^2 / Z in Angstroms
  const rAng = (0.529 * (n * n)) / z;

  // v_n = (c / 137) * (Z / n)
  const vFractionC = z / (137 * n);
  const vKmS = (300000 * z) / (137 * n);

  // Total Energy E_n = -13.6 * Z^2 / n^2 in eV
  const eTotal = -13.6 * (z * z) / (n * n);
  const kEnergy = -eTotal;
  const uEnergy = 2 * eTotal;

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Bohr Atomic Quantisation &amp; Virial Energy Balance
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            Total Energy \(E_{n}\) = {eTotal.toFixed(2)} eV
          </span>
        </div>
      </div>

      {/* Orbit Visualization SVG */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 220" className="w-full h-full">
          {/* Central Nucleus */}
          <circle cx="250" cy="110" r="12" fill="#EF4444" />
          <text x="250" y="114" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle">
            +{z}e
          </text>

          {/* Orbits n=1, 2, 3, 4 */}
          {[1, 2, 3, 4].map((orbitN) => {
            const rad = 25 * orbitN;
            const isCurrent = orbitN === n;
            return (
              <g key={orbitN}>
                <circle
                  cx="250"
                  cy="110"
                  r={rad}
                  fill="none"
                  stroke={isCurrent ? '#38BDF8' : '#334155'}
                  strokeWidth={isCurrent ? 2 : 1}
                  strokeDasharray={isCurrent ? 'none' : '3 3'}
                  opacity={isCurrent ? 1 : 0.5}
                />
                <text
                  x={250 + rad + 6}
                  y="113"
                  fill={isCurrent ? '#38BDF8' : '#64748B'}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  n={orbitN}
                </text>
              </g>
            );
          })}

          {/* Orbiting electron */}
          {(() => {
            const rad = 25 * n;
            return (
              <g>
                <circle cx={250 + rad} cy="110" r="5" fill="#38BDF8" className="animate-ping" opacity="0.4" />
                <circle cx={250 + rad} cy="110" r="4" fill="#38BDF8" />
                <text x={250 + rad} y="98" fill="#38BDF8" fontSize="10" textAnchor="middle" fontWeight="bold">
                  \(e^-\)
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#080C1F] p-4 rounded-xl border border-white/5">
        <div className="space-y-1.5">
          <label className="text-white/60 font-medium block">
            Principal Quantum Number \(n\):
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((val) => (
              <button
                key={val}
                onClick={() => setN(val)}
                className={`flex-1 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
                  n === val
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                    : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                }`}
              >
                n = {val}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-white/60 font-medium block">
            Hydrogen-like Ion (\(Z\)):
          </label>
          <div className="flex gap-2">
            {[
              { label: 'H (Z=1)', zVal: 1 },
              { label: 'He⁺ (Z=2)', zVal: 2 },
              { label: 'Li²⁺ (Z=3)', zVal: 3 }
            ].map((item) => (
              <button
                key={item.zVal}
                onClick={() => setZ(item.zVal)}
                className={`flex-1 py-1.5 rounded-lg border font-mono text-[11px] transition cursor-pointer ${
                  z === item.zVal
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Virial Theorem Balance Table */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Bohr Radius \(r_n\)</span>
          <span className="font-mono text-cyan-300 font-bold">{rAng.toFixed(3)} Å</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Orbital Velocity \(v_n\)</span>
          <span className="font-mono text-amber-300 font-bold">{vKmS.toFixed(0)} km/s</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Kinetic Energy \(K_n\)</span>
          <span className="font-mono text-emerald-300 font-bold">+{kEnergy.toFixed(2)} eV</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Potential Energy \(U_n\)</span>
          <span className="font-mono text-rose-300 font-bold">{uEnergy.toFixed(2)} eV</span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-300/90 flex items-center justify-between">
        <span>
          <strong>Virial Theorem Proof:</strong> E_n = -K_n = U_n / 2 &bull; Total energy is strictly negative, ensuring a bound state!
        </span>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. Hydrogen Spectral Series & Rydberg Transition Visualizer
// -------------------------------------------------------------
export function HydrogenSpectralSeriesVisualizer() {
  const [series, setSeries] = useState<'lyman' | 'balmer' | 'paschen' | 'brackett' | 'pfund'>('balmer');
  const [ni, setNi] = useState<number>(3);

  const seriesInfo = {
    lyman: { nf: 1, name: 'Lyman Series', region: 'Ultraviolet (UV)', minNi: 2, color: '#A855F7' },
    balmer: { nf: 2, name: 'Balmer Series', region: 'Visible Spectrum', minNi: 3, color: '#06B6D4' },
    paschen: { nf: 3, name: 'Paschen Series', region: 'Near Infrared (IR)', minNi: 4, color: '#EF4444' },
    brackett: { nf: 4, name: 'Brackett Series', region: 'Infrared (IR)', minNi: 5, color: '#F97316' },
    pfund: { nf: 5, name: 'Pfund Series', region: 'Far Infrared (IR)', minNi: 6, color: '#84CC16' }
  };

  const curr = seriesInfo[series];
  const effectiveNi = Math.max(ni, curr.minNi);

  // Rydberg wavelength: 1/λ = R_H * (1/nf^2 - 1/ni^2)
  // R_H ≈ 1.09737e7 m^-1
  const rH = 1.09737e7;
  const invLambda = rH * (1 / (curr.nf * curr.nf) - 1 / (effectiveNi * effectiveNi));
  const lambdaNm = (1 / invLambda) * 1e9;
  const deltaE = 13.6 * (1 / (curr.nf * curr.nf) - 1 / (effectiveNi * effectiveNi));

  // Series limit (ni -> infinity)
  const limitNm = ((curr.nf * curr.nf) / rH) * 1e9;

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Hydrogen Spectral Transitions &amp; Rydberg Equation
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-mono px-2.5 py-1 rounded border font-semibold"
            style={{
              color: curr.color,
              backgroundColor: `${curr.color}15`,
              borderColor: `${curr.color}35`
            }}
          >
            {curr.region}
          </span>
        </div>
      </div>

      {/* Energy Level Diagram */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 p-4 flex flex-col justify-between">
        {/* Horizontal energy levels n=1 to 6 */}
        {[6, 5, 4, 3, 2, 1].map((level) => {
          const eLevel = -13.6 / (level * level);
          const isTarget = level === curr.nf;
          const isSource = level === effectiveNi;

          return (
            <div key={level} className="flex items-center gap-3 relative">
              <span className="w-12 text-[10px] font-mono text-white/50 text-right">
                n = {level}
              </span>
              <div className="flex-1 relative flex items-center">
                <div
                  className={`w-full h-0.5 ${
                    isTarget ? 'bg-cyan-400 h-1' : isSource ? 'bg-amber-400 h-1' : 'bg-white/20'
                  }`}
                />
              </div>
              <span className="w-16 text-[10px] font-mono text-cyan-300 text-right">
                {eLevel.toFixed(2)} eV
              </span>
            </div>
          );
        })}
      </div>

      {/* Series Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
        {(Object.keys(seriesInfo) as (keyof typeof seriesInfo)[]).map((key) => (
          <button
            key={key}
            onClick={() => {
              setSeries(key);
              setNi(seriesInfo[key].minNi);
            }}
            className={`py-2 px-2 rounded-xl border font-medium transition cursor-pointer text-center ${
              series === key
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold shadow-md'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {seriesInfo[key].name.split(' ')[0]}
            <span className="block text-[10px] text-white/40 font-mono">
              \(n_f = {seriesInfo[key].nf}\)
            </span>
          </button>
        ))}
      </div>

      {/* Initial state n_i slider */}
      <div className="bg-[#080C1F] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-white/70">
            Initial Excited State \(n_i\) (transition to \(n_f = {curr.nf}\)):
          </span>
          <span className="font-mono text-amber-300 font-bold">
            n_i = {effectiveNi}
          </span>
        </div>
        <input
          type="range"
          min={curr.minNi}
          max={curr.minNi + 5}
          step="1"
          value={effectiveNi}
          onChange={(e) => setNi(parseInt(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
      </div>

      {/* Output Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Photon Energy \(\Delta E\)</span>
          <span className="font-mono text-amber-300 font-bold">{deltaE.toFixed(2)} eV</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Emission Wavelength \(\lambda\)</span>
          <span className="font-mono text-cyan-300 font-bold">{lambdaNm.toFixed(1)} nm</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Series Limit λ_min</span>
          <span className="font-mono text-purple-300 font-bold">{limitNm.toFixed(1)} nm</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Spectral Combinations</span>
          <span className="font-mono text-emerald-300 font-bold">
            {`N = n(n-1)/2 = ${effectiveNi}(${effectiveNi - 1})/2 = ${(effectiveNi * (effectiveNi - 1)) / 2}`}
          </span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. de Broglie Circular Standing Wave Visualizer
// -------------------------------------------------------------
export function DeBroglieStandingWaveVisualizer() {
  const [nWaves, setNWaves] = useState<number>(3); // n = 1, 2, 3, 4, 5

  // Generate sinusoidal standing wave nodes around circle
  const points = useMemo(() => {
    const pts: string[] = [];
    const baseR = 75;
    const amp = 10;
    const numSteps = 180;

    for (let i = 0; i <= numSteps; i++) {
      const theta = (i / numSteps) * 2 * Math.PI;
      const r = baseR + amp * Math.sin(nWaves * theta);
      const x = 200 + r * Math.cos(theta);
      const y = 110 + r * Math.sin(theta);
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  }, [nWaves]);

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            de Broglie Standing Wave Quantisation Condition
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
            \(2\pi r = n\lambda\) (n = {nWaves})
          </span>
        </div>
      </div>

      {/* Standing Wave SVG */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 400 220" className="w-full h-full">
          {/* Central Nucleus */}
          <circle cx="200" cy="110" r="10" fill="#EF4444" />
          <text x="200" y="113" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">
            +e
          </text>

          {/* Reference Classical Circular Orbit */}
          <circle cx="200" cy="110" r="75" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

          {/* Standing Wave Path */}
          <polygon
            points={points}
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2.5"
            className="transition-all duration-300"
          />

          {/* Wave crest indicator */}
          <text x="200" y="205" fill="#8B5CF6" fontSize="11" textAnchor="middle" fontWeight="bold">
            Constructive Phase Matching: Exactly {nWaves} de Broglie Wavelengths
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#080C1F] p-4 rounded-xl border border-white/5 text-xs">
        <span className="text-white/70">Select Orbital Harmonics \(n\):</span>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5, 6].map((harmonic) => (
            <button
              key={harmonic}
              onClick={() => setNWaves(harmonic)}
              className={`px-3 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
                nWaves === harmonic
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 font-bold'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
              }`}
            >
              n = {harmonic}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs text-purple-200/90 leading-relaxed">
        <strong>Theoretical Derivation:</strong> Circumference 2πr = nλ. Substituting de Broglie relation λ = h/p = h/(mv) gives 2πr = n(h/mv) ⟹ mvr = n(h/2π) = nℏ. This provides the rigorous wave-mechanical basis for Bohr’s empirical quantisation postulate!
      </div>
    </div>
  );
}
