'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Zap, Compass, Activity, ArrowRight, Eye, Sun, Sliders } from 'lucide-react';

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
    return <div className={`font-mono text-amber-300 ${className}`}>{math}</div>;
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
    return <span className={`font-mono text-amber-300 ${className}`}>{math}</span>;
  }
}

/**
 * Visualizer 1: Spherical Mirror Ray Tracer & Conjugate Foci
 * 1/f = 1/v + 1/u, m = -v/u
 */
export function SphericalMirrorRayVisualizer() {
  const [f, setF] = useState<number>(-20); // Concave mirror default f = -20 cm
  const [u, setU] = useState<number>(-35); // Object distance cm
  const [ho, setHo] = useState<number>(4); // Object height cm

  // Mirror formula: 1/v = 1/f - 1/u -> v = (u * f) / (u - f)
  const v = (u * f) / (u - f);
  const m = -v / u;
  const hi = m * ho;

  const isReal = v < 0; // In Cartesian convention with light from left, v < 0 is in front (real)
  const isVirtual = v > 0;
  const isErect = m > 0;
  const isMagnified = Math.abs(m) > 1;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Spherical Mirror Conjugate Foci &amp; Ray Tracer
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\frac{1}{f} = \frac{1}{v} + \frac{1}{u}, \quad m = -\frac{v}{u} = \frac{h_i}{h_o}" />
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setF(-20);
            setU(-35);
            setHo(4);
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
            Focal Length <InlineMath math="f" />: <span className="text-amber-400 font-mono font-bold">{f} cm ({f < 0 ? 'Concave' : 'Convex'})</span>
          </label>
          <input
            type="range"
            min="-50"
            max="-10"
            step="5"
            value={f}
            onChange={(e) => setF(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Object Distance <InlineMath math="u" />: <span className="text-cyan-400 font-mono font-bold">{u} cm</span>
          </label>
          <input
            type="range"
            min="-60"
            max="-15"
            step="1"
            value={u}
            onChange={(e) => setU(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Object Height <InlineMath math="h_o" />: <span className="text-emerald-400 font-mono font-bold">{ho} cm</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={ho}
            onChange={(e) => setHo(parseInt(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      {/* Output stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Image Distance (v)</span>
          <span className="text-base font-bold font-mono text-cyan-300">{v.toFixed(1)} cm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {isReal ? 'In front (Real)' : 'Behind (Virtual)'}
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Magnification (m)</span>
          <span className="text-base font-bold font-mono text-amber-400">{m.toFixed(2)}×</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {isErect ? 'Erect (+)' : 'Inverted (-)'}
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Image Height (h_i)</span>
          <span className="text-base font-bold font-mono text-purple-400">{Math.abs(hi).toFixed(1)} cm</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {isMagnified ? 'Magnified' : 'Diminished'}
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Image Nature</span>
          <span className="text-base font-bold font-mono text-emerald-400">
            {isReal ? 'Real & Inverted' : 'Virtual & Erect'}
          </span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {Math.abs(u) > 2 * Math.abs(f) ? 'Beyond 2F' : Math.abs(u) === 2 * Math.abs(f) ? 'At 2F (C)' : 'Between F & 2F'}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Snell’s Law & Total Internal Reflection (TIR)
 * Denser n1 to Rarer n2, Critical angle C = arcsin(n2/n1)
 */
export function SnellAndTIRVisualizer() {
  const [n1, setN1] = useState<number>(1.50); // Glass
  const [n2, setN2] = useState<number>(1.00); // Air
  const [iDeg, setIDeg] = useState<number>(45); // Incident angle

  const sinC = n2 / n1;
  const criticalAngleDeg = (Math.asin(Math.min(1, sinC)) * 180) / Math.PI;

  const iRad = (iDeg * Math.PI) / 180;
  const sinR = (n1 / n2) * Math.sin(iRad);

  const isTIR = sinR > 1.0;
  const isCritical = Math.abs(iDeg - criticalAngleDeg) < 0.5;

  const rDeg = !isTIR ? (Math.asin(sinR) * 180) / Math.PI : iDeg;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Sun className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Snell’s Law &amp; Total Internal Reflection (TIR) Explorer
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="n_1 \sin i = n_2 \sin r, \quad \sin C = \frac{n_2}{n_1} \quad (n_1 > n_2)" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Denser Medium <InlineMath math="n_1" />: <span className="text-cyan-400 font-mono font-bold">{n1.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="1.30"
            max="2.42"
            step="0.05"
            value={n1}
            onChange={(e) => setN1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Rarer Medium <InlineMath math="n_2" />: <span className="text-purple-400 font-mono font-bold">{n2.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="1.00"
            max="1.33"
            step="0.01"
            value={n2}
            onChange={(e) => setN2(parseFloat(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Angle of Incidence <InlineMath math="i" />: <span className="text-amber-400 font-mono font-bold">{iDeg}°</span>
          </label>
          <input
            type="range"
            min="0"
            max="85"
            step="1"
            value={iDeg}
            onChange={(e) => setIDeg(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
      </div>

      {/* Optical State Banner */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-white/50">Critical Angle:</span>
            <span className="text-amber-400 font-mono font-bold text-sm">
              <InlineMath math={`C = ${criticalAngleDeg.toFixed(2)}^\\circ`} />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/50">Refraction Angle:</span>
            <span className="text-cyan-400 font-mono font-bold">
              {isTIR ? `TIR: Reflected at ${iDeg}°` : `${rDeg.toFixed(1)}° into rarer medium`}
            </span>
          </div>
        </div>

        <div
          className={`px-3 py-2 rounded-xl border text-xs font-mono font-bold ${
            isTIR
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-md'
              : isCritical
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
          }`}
        >
          {isTIR
            ? '🔥 TOTAL INTERNAL REFLECTION (i > C)'
            : isCritical
            ? '⚡ CRITICAL ANGLE GRAZING EMERGENCE (r = 90°)'
            : '✓ NORMAL REFRACTION (i < C)'}
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: Lens Maker’s Formula & Immersion Calculator
 * 1/f = (nl/nm - 1)(1/R1 - 1/R2)
 */
export function ThinLensMakerVisualizer() {
  const [nl, setNl] = useState<number>(1.50); // Glass
  const [nm, setNm] = useState<number>(1.00); // Surrounding medium
  const [R1_cm, setR1_cm] = useState<number>(20); // cm
  const [R2_cm, setR2_cm] = useState<number>(-20); // cm

  const R1 = R1_cm * 1e-2;
  const R2 = R2_cm * 1e-2;

  // 1/f = (nl/nm - 1) * (1/R1 - 1/R2)
  const invF = (nl / nm - 1) * (1 / R1 - 1 / R2);
  const f_m = 1 / invF;
  const f_cm = f_m * 100;
  const powerD = invF; // Dioptres

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Lens Maker’s Formula &amp; Medium Immersion Engine
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\frac{1}{f} = \left(\frac{n_l}{n_m} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right), \quad P = \frac{1}{f\text{ (m)}}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Lens Index <InlineMath math="n_l" />: <span className="text-emerald-400 font-mono font-bold">{nl.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="1.40"
            max="1.80"
            step="0.02"
            value={nl}
            onChange={(e) => setNl(parseFloat(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Medium <InlineMath math="n_m" />: <span className="text-cyan-400 font-mono font-bold">{nm.toFixed(2)} ({nm === 1 ? 'Air' : nm === 1.33 ? 'Water' : 'Fluid'})</span>
          </label>
          <input
            type="range"
            min="1.00"
            max="1.65"
            step="0.05"
            value={nm}
            onChange={(e) => setNm(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Radius <InlineMath math="R_1" />: <span className="text-amber-400 font-mono font-bold">{R1_cm} cm</span>
          </label>
          <input
            type="range"
            min="10"
            max="50"
            step="5"
            value={R1_cm}
            onChange={(e) => setR1_cm(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Radius <InlineMath math="R_2" />: <span className="text-purple-400 font-mono font-bold">{R2_cm} cm</span>
          </label>
          <input
            type="range"
            min="-50"
            max="-10"
            step="5"
            value={R2_cm}
            onChange={(e) => setR2_cm(parseInt(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>
      </div>

      {/* Calculated Focal Length */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Focal Length in Medium</span>
          <span className="text-lg font-bold font-mono text-emerald-400">{f_cm.toFixed(1)} cm</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Optical Power</span>
          <span className="text-lg font-bold font-mono text-cyan-300">{powerD.toFixed(2)} D</span>
        </div>

        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-white/70">
          <span className="text-amber-400 font-bold block">Water Immersion Check:</span>
          When immersed in water (<InlineMath math="n_m = 1.33" />), a glass lens (<InlineMath math="n_l = 1.5" />) focal length increases by <span className="font-bold text-white">4×</span>!
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: Prism Refraction & Minimum Deviation
 * delta = i + e - A, mu = sin((A + dm)/2) / sin(A/2)
 */
export function PrismDispersionVisualizer() {
  const [A, setA] = useState<number>(60); // degrees
  const [mu, setMu] = useState<number>(1.50); // refractive index

  const A_rad = (A * Math.PI) / 180;
  // delta_m = 2 * arcsin(mu * sin(A/2)) - A
  const sinHalfA = Math.sin(A_rad / 2);
  const term = mu * sinHalfA;

  let deltaM_deg = 0;
  if (term <= 1.0) {
    const half_A_plus_dm = Math.asin(term);
    deltaM_deg = (2 * half_A_plus_dm * 180) / Math.PI - A;
  }

  const i_m = (A + deltaM_deg) / 2;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Prism Refraction &amp; Angle of Minimum Deviation
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\mu = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}, \quad \delta = i + e - A" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Prism Apex Angle <InlineMath math="A" />: <span className="text-amber-400 font-mono font-bold">{A}°</span>
          </label>
          <input
            type="range"
            min="30"
            max="75"
            step="5"
            value={A}
            onChange={(e) => setA(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Refractive Index <InlineMath math="\mu" />: <span className="text-cyan-400 font-mono font-bold">{mu.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="1.30"
            max="1.75"
            step="0.05"
            value={mu}
            onChange={(e) => setMu(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>
      </div>

      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Minimum Deviation (δ_m)</span>
          <span className="text-lg font-bold font-mono text-amber-400">{deltaM_deg.toFixed(1)}°</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Symmetric Incident Angle (i)</span>
          <span className="text-lg font-bold font-mono text-cyan-300">{i_m.toFixed(1)}°</span>
        </div>

        <div className="text-xs text-white/70 max-w-xs">
          At minimum deviation, the ray passes <span className="text-white font-bold">symmetrically</span> through the prism and parallel to the base!
        </div>
      </div>
    </div>
  );
}
