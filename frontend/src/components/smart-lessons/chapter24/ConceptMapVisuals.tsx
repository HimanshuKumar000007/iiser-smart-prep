'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Zap, Compass, Activity, ArrowRight, Waves, Radio, Eye, Sun } from 'lucide-react';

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
 * Visualizer 1: Huygens Wavefront Envelope & Secondary Wavelets
 * Constructs forward envelope of secondary spherical wavelets
 */
export function HuygensWavefrontVisualizer() {
  const [waveType, setWaveType] = useState<'PLANE' | 'SPHERICAL' | 'REFRACTION'>('PLANE');
  const [radius, setRadius] = useState<number>(30); // wavelet radius in px

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Waves className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Huygens’ Wavefront &amp; Secondary Wavelet Simulator
            </h4>
            <p className="text-xs text-white/50">
              Every point on a primary wavefront acts as a secondary source of spherical wavelets (radius <InlineMath math="r = v\Delta t" />)
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setWaveType('PLANE');
            setRadius(30);
          }}
          className="p-1 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/5 transition"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        {(
          [
            ['PLANE', 'Plane Wavefront', 'Linear parallel envelope'],
            ['SPHERICAL', 'Spherical Wavefront', 'Point source expansion'],
            ['REFRACTION', 'Refraction across Boundary', 'Snell velocity ratio v1 > v2']
          ] as const
        ).map(([type, label, hint]) => (
          <button
            key={type}
            onClick={() => setWaveType(type)}
            className={`px-3 py-1.5 rounded-xl border text-xs transition cursor-pointer flex-1 text-left ${
              waveType === type
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
            }`}
          >
            <span className="font-bold block">{label}</span>
            <span className="text-[10px] opacity-70">{hint}</span>
          </button>
        ))}
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-xs">
        <div className="flex items-center justify-between mb-1">
          <label className="text-white/60 font-medium">
            Wavelet Propagation Time (<InlineMath math="r = v\Delta t" />):
          </label>
          <span className="text-cyan-400 font-mono font-bold">{radius} px</span>
        </div>
        <input
          type="range"
          min="10"
          max="60"
          value={radius}
          onChange={(e) => setRadius(parseInt(e.target.value))}
          className="w-full accent-cyan-400"
        />
      </div>

      {/* Graphical Representation */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center min-h-[160px]">
        <svg viewBox="0 0 400 120" className="w-full max-w-md h-32">
          {waveType === 'PLANE' && (
            <g>
              {/* Primary Wavefront at x = 80 */}
              <line x1="80" y1="15" x2="80" y2="105" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="50" y="65" fill="#F59E0B" fontSize="10" fontWeight="bold">
                W₁
              </text>

              {/* Secondary wavelets centered on W1 */}
              {[25, 45, 65, 85].map((y, i) => (
                <g key={i}>
                  <circle cx="80" cy={y} r="2.5" fill="#38BDF8" />
                  <path
                    d={`M 80,${y - radius} A ${radius},${radius} 0 0 1 80,${y + radius}`}
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                    strokeOpacity="0.7"
                  />
                </g>
              ))}

              {/* Forward envelope tangent surface W2 */}
              <line
                x1={80 + radius}
                y1="15"
                x2={80 + radius}
                y2="105"
                stroke="#10B981"
                strokeWidth="2.5"
              />
              <text x={85 + radius} y="65" fill="#10B981" fontSize="10" fontWeight="bold">
                W₂ (Envelope)
              </text>
            </g>
          )}

          {waveType === 'SPHERICAL' && (
            <g transform="translate(100, 60)">
              {/* Point source */}
              <circle cx="0" cy="0" r="4" fill="#F59E0B" />
              <text x="-25" y="-10" fill="#F59E0B" fontSize="10" fontWeight="bold">
                Source
              </text>

              {/* Primary spherical wavefront */}
              <circle cx="0" cy="0" r="40" fill="none" stroke="#F59E0B" strokeWidth="2" />

              {/* Secondary wavelets */}
              {[-30, 0, 30].map((angleDeg, i) => {
                const aRad = (angleDeg * Math.PI) / 180;
                const px = 40 * Math.cos(aRad);
                const py = 40 * Math.sin(aRad);
                return (
                  <circle
                    key={i}
                    cx={px}
                    cy={py}
                    r={radius * 0.7}
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                );
              })}

              {/* Outer expanded envelope */}
              <circle cx="0" cy="0" r={40 + radius * 0.7} fill="none" stroke="#10B981" strokeWidth="2.5" />
            </g>
          )}

          {waveType === 'REFRACTION' && (
            <g>
              {/* Boundary interface at x = 180 */}
              <line x1="180" y1="10" x2="180" y2="110" stroke="rgba(255,255,255,0.3)" strokeDasharray="4 3" />
              <text x="120" y="20" fill="rgba(255,255,255,0.5)" fontSize="9">
                Medium 1 (v₁)
              </text>
              <text x="210" y="20" fill="rgba(255,255,255,0.5)" fontSize="9">
                Medium 2 (v₂ &lt; v₁)
              </text>

              {/* Incident tilted wavefront */}
              <line x1="110" y1="30" x2="160" y2="90" stroke="#F59E0B" strokeWidth="2.5" />
              {/* Refracted compressed wavefront */}
              <line x1="180" y1="45" x2="215" y2="95" stroke="#10B981" strokeWidth="2.5" />
              <text x="225" y="80" fill="#10B981" fontSize="10" fontWeight="bold">
                λ₂ = λ₁/n
              </text>
            </g>
          )}
        </svg>

        <div className="w-full flex items-center justify-between text-xs text-white/60 pt-2 border-t border-white/5">
          <span>Forward wave envelope propagates along wavefront normal (rays).</span>
          <span className="font-mono text-cyan-400">Backwards wavelets have zero amplitude.</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Young’s Double-Slit Experiment (YDSE) Simulator
 * Fringe width beta = lambda * D / d, intensity I(y) = 4I0 cos^2(pi*d*y / (lambda*D))
 */
export function YDSEInterferencePatternVisualizer() {
  const [lambda_nm, setLambda_nm] = useState<number>(550); // green
  const [d_mm, setD_mm] = useState<number>(0.25); // slit separation mm
  const [D_m, setD_m] = useState<number>(1.2); // screen distance m
  const [t_um, setT_um] = useState<number>(0); // mica film thickness um (0 to 10)
  const mu_film = 1.5;

  const lambda = lambda_nm * 1e-9;
  const d = d_mm * 1e-3;
  const D = D_m;

  // Fringe width: beta = lambda * D / d
  const beta_m = (lambda * D) / d;
  const beta_mm = beta_m * 1e3;

  // Fringe shift due to film: delta_y = (D/d) * (mu - 1) * t
  const t = t_um * 1e-6;
  const shift_mm = (D / d) * (mu_film - 1) * t * 1e3;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Young’s Double Slit Experiment (YDSE) Engine
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\beta = \frac{\lambda D}{d}, \quad I(y) = 4I_0 \cos^2\left(\frac{\pi d y}{\lambda D}\right), \quad \Delta y = \frac{D}{d}(\mu - 1)t" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Wavelength <InlineMath math="\lambda" />: <span className="text-emerald-400 font-mono font-bold">{lambda_nm} nm</span>
          </label>
          <input
            type="range"
            min="400"
            max="700"
            step="10"
            value={lambda_nm}
            onChange={(e) => setLambda_nm(parseInt(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Slit Spacing <InlineMath math="d" />: <span className="text-cyan-400 font-mono font-bold">{d_mm.toFixed(2)} mm</span>
          </label>
          <input
            type="range"
            min="0.10"
            max="0.80"
            step="0.05"
            value={d_mm}
            onChange={(e) => setD_mm(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Screen Distance <InlineMath math="D" />: <span className="text-amber-400 font-mono font-bold">{D_m.toFixed(1)} m</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="2.5"
            step="0.1"
            value={D_m}
            onChange={(e) => setD_m(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Thin Sheet <InlineMath math="t" />: <span className="text-purple-400 font-mono font-bold">{t_um} µm</span>
          </label>
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            value={t_um}
            onChange={(e) => setT_um(parseInt(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>
      </div>

      {/* Calculated outputs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Fringe Width (β)</span>
          <span className="text-base font-bold font-mono text-emerald-400">{beta_mm.toFixed(2)} mm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Uniform dark/bright spacing</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Angular Width (θ)</span>
          <span className="text-base font-bold font-mono text-cyan-300">{((lambda / d) * 1e3).toFixed(2)} mrad</span>
          <span className="text-[10px] text-white/50 block mt-0.5">θ = λ / d</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Central Shift (Δy)</span>
          <span className="text-base font-bold font-mono text-purple-400">{shift_mm.toFixed(2)} mm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Shift towards covered slit</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Max Intensity I_max</span>
          <span className="text-base font-bold font-mono text-amber-400">4 I₀</span>
          <span className="text-[10px] text-white/50 block mt-0.5">I_min = 0 (Total contrast)</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Fraunhofer Single Slit Diffraction Visualizer
 * Central maximum width 2*lambda*D / a, secondary maxima intensity 4/(n+1/2)^2 pi^2
 */
export function SingleSlitDiffractionVisualizer() {
  const [a_mm, setA_mm] = useState<number>(0.15); // slit width mm
  const [lambda_nm, setLambda_nm] = useState<number>(600); // nm
  const [D_m, setD_m] = useState<number>(1.0); // m

  const a = a_mm * 1e-3;
  const lambda = lambda_nm * 1e-9;
  const D = D_m;

  // Angular half-width of central maximum: theta = lambda / a
  const thetaHalf = lambda / a; // radians
  // Linear full width of central maximum: W = 2 * lambda * D / a
  const W_central_mm = (2 * lambda * D / a) * 1e3;
  // Secondary fringe width: beta = lambda * D / a
  const W_secondary_mm = (lambda * D / a) * 1e3;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Single-Slit Fraunhofer Diffraction Analyzer
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="a \sin\theta = m\lambda \text{ (minima)}, \quad W_{\text{central}} = \frac{2\lambda D}{a} = 2\beta_{\text{secondary}}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Slit Width <InlineMath math="a" />: <span className="text-cyan-400 font-mono font-bold">{a_mm.toFixed(2)} mm</span>
          </label>
          <input
            type="range"
            min="0.05"
            max="0.50"
            step="0.02"
            value={a_mm}
            onChange={(e) => setA_mm(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Wavelength <InlineMath math="\lambda" />: <span className="text-purple-400 font-mono font-bold">{lambda_nm} nm</span>
          </label>
          <input
            type="range"
            min="400"
            max="700"
            step="20"
            value={lambda_nm}
            onChange={(e) => setLambda_nm(parseInt(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Screen Distance <InlineMath math="D" />: <span className="text-amber-400 font-mono font-bold">{D_m.toFixed(1)} m</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={D_m}
            onChange={(e) => setD_m(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
      </div>

      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Central Max Linear Width (2β)</span>
          <span className="text-base font-bold font-mono text-cyan-300">{W_central_mm.toFixed(2)} mm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Twice the width of secondary maxima!</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Secondary Max Linear Width (β)</span>
          <span className="text-base font-bold font-mono text-emerald-400">{W_secondary_mm.toFixed(2)} mm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">λD / a</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">1st Secondary Intensity</span>
          <span className="text-base font-bold font-mono text-amber-400">4.5% of I₀ (I₀ / 22)</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Rapid intensity decay</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: Malus’s Law & Polarization Transmission
 * I = I0 * cos^2(theta)
 */
export function MalusLawPolarizationVisualizer() {
  const [thetaDeg, setThetaDeg] = useState<number>(30); // angle between polarizer and analyzer

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const cosTheta = Math.cos(thetaRad);
  const transmissionRatio = cosTheta * cosTheta; // I / I1

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Sun className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Malus’s Law &amp; Crossed Polaroids Simulator
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="I = I_0 \cos^2\theta, \quad I_{\text{after P}} = \frac{I_{\text{unpolarized}}}{2}" />
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-xs">
        <div className="flex items-center justify-between mb-1">
          <label className="text-white/60 font-medium">
            Angle Between Transmission Axes (<InlineMath math="\theta" />):
          </label>
          <span className="text-purple-400 font-mono font-bold">{thetaDeg}°</span>
        </div>
        <input
          type="range"
          min="0"
          max="90"
          step="5"
          value={thetaDeg}
          onChange={(e) => setThetaDeg(parseInt(e.target.value))}
          className="w-full accent-purple-400"
        />
      </div>

      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-white/50">Transmission Factor cos²(θ):</span>
            <span className="text-purple-300 font-mono font-bold text-sm">
              {(transmissionRatio * 100).toFixed(1)}% of polarized beam
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/50">Total from Unpolarized Light:</span>
            <span className="text-emerald-400 font-mono font-bold">
              {(0.5 * transmissionRatio * 100).toFixed(1)}% of I_unpol
            </span>
          </div>
        </div>

        <div
          className={`px-3 py-2 rounded-xl border text-xs font-mono font-bold ${
            thetaDeg === 90
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-md'
              : thetaDeg === 0
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-md'
              : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
          }`}
        >
          {thetaDeg === 90
            ? '🚫 CROSSED POLAROIDS: Total Extinction (I = 0)'
            : thetaDeg === 0
            ? '✨ PARALLEL POLAROIDS: 100% Transmission'
            : `Partial Transmission: ${(transmissionRatio * 100).toFixed(0)}%`}
        </div>
      </div>
    </div>
  );
}
