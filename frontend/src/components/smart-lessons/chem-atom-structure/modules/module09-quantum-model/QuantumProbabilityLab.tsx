import React, { useState, useMemo } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { Orbital3DViewport } from '../../Orbital3DViewport';
import {
  OrbitalId,
  evaluateRadialRnl,
  generateRadialCurves,
  getOrbitalMeta,
} from '../../orbitalMathEngine';

const SUPPORTED_ORBITALS: OrbitalId[] = ['1s', '2s', '2pz', '3s', '3pz', '3dz2'];

export const QuantumProbabilityLab: React.FC = () => {
  const [orbitalId, setOrbitalId] = useState<OrbitalId>('1s');
  const [Z, setZ] = useState(1);
  const [probeR, setProbeR] = useState(1.0);
  const [showCloud, setShowCloud] = useState(true);
  const [showSurface, setShowSurface] = useState(true);
  const [showNodes, setShowNodes] = useState(true);
  const [view2D, setView2D] = useState(false);

  const meta = getOrbitalMeta(orbitalId);
  const curves = useMemo(() => generateRadialCurves(orbitalId, Z, 120), [orbitalId, Z]);

  const maxR2 = Math.max(1e-12, ...curves.rows.map((r) => r.R2));
  const maxP = Math.max(1e-12, ...curves.rows.map((r) => r.radialProb));

  const buildCurvePath = (getter: (row: (typeof curves.rows)[number]) => number, normMax: number) =>
    curves.rows
      .map((row, idx) => {
        const x = 30 + (row.r / curves.rMax) * 355;
        const y = 135 - (getter(row) / normMax) * 108;
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  const clampedProbeR = Math.min(curves.rMax, probeR);
  const RVal = evaluateRadialRnl(meta.n, meta.l, clampedProbeR, Z);
  const pointDensityS = meta.l === 0 ? (RVal * RVal) / (4 * Math.PI) : RVal * RVal;
  const shellProb = clampedProbeR * clampedProbeR * RVal * RVal;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sparkles className="w-4 h-4" />
            Interactive Lab 09 · Quantum Wave Function &amp; Probability Density Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Compare point density |ψ|² (max at r=0 for 1s) against radial shell probability P(r) = 4πr²|ψ|² = r²|R_nl(r)|² (0 at origin, max at r = a₀ for 1s).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setOrbitalId('1s');
            setZ(1);
            setProbeR(1.0);
            setView2D(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Selector & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {SUPPORTED_ORBITALS.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setOrbitalId(id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                orbitalId === id
                  ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {getOrbitalMeta(id).label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setView2D((v) => !v)}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-amber-300 cursor-pointer"
          >
            {view2D ? 'Switch to 3D View' : '2D Cross-Section Slice'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6">
          <Orbital3DViewport
            orbitalId={orbitalId}
            Z={Z}
            showIsosurface={showSurface}
            showProbabilityCloud={showCloud}
            showRadialNodes={showNodes}
            showAngularNodes={showNodes}
            view2DFallback={view2D}
            heightClass="h-[290px]"
          />
          <div className="flex flex-wrap gap-3 text-xs text-slate-300 pt-2">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showCloud} onChange={(e) => setShowCloud(e.target.checked)} className="accent-cyan-400" />
              Sampled Cloud
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showSurface} onChange={(e) => setShowSurface(e.target.checked)} className="accent-amber-400" />
              Isodensity Surface
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={showNodes} onChange={(e) => setShowNodes(e.target.checked)} className="accent-rose-400" />
              Nodes
            </label>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-amber-300">— Radial Prob P(r) = r²|R|²</span>
              <span className="text-cyan-300">-- Point Density |R(r)|²</span>
            </div>
            <svg viewBox="0 0 400 155" className="w-full h-auto block" role="img" aria-label="Radial probability vs point probability density graph">
              <line x1="30" y1="135" x2="388" y2="135" stroke="#475569" strokeWidth="1" />
              <line x1="30" y1="18" x2="30" y2="135" stroke="#475569" strokeWidth="1" />

              <path d={buildCurvePath((r) => r.R2, maxR2)} fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
              <path d={buildCurvePath((r) => r.radialProb, maxP)} fill="none" stroke="#fbbf24" strokeWidth="2.4" />

              {/* Radial node dots */}
              {curves.radialNodesZ.map((rn, idx) => (
                <circle key={idx} cx={30 + (rn / curves.rMax) * 355} cy="135" r="4" fill="#f43f5e" />
              ))}

              {/* Probe line */}
              <line
                x1={30 + (clampedProbeR / curves.rMax) * 355}
                y1="20"
                x2={30 + (clampedProbeR / curves.rMax) * 355}
                y2="135"
                stroke="#4ade80"
                strokeWidth="1.3"
                strokeDasharray="2 2"
              />
              <text x="385" y="149" fill="#94a3b8" fontSize="8.5" textAnchor="end" fontFamily="monospace">
                r / a₀ (max {curves.rMax.toFixed(1)})
              </text>
            </svg>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-300">Nuclear Charge Z (Hydrogenic)</span>
                <span className="font-mono text-amber-300">Z = {Z}</span>
              </div>
              <input type="range" min={1} max={3} value={Z} onChange={(e) => setZ(Number(e.target.value))} className="w-full accent-amber-400" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-300">Radial Distance Probe r</span>
                <span className="font-mono text-emerald-300">{clampedProbeR.toFixed(2)} a₀</span>
              </div>
              <input type="range" min={0} max={curves.rMax} step={0.1} value={clampedProbeR} onChange={(e) => setProbeR(Number(e.target.value))} className="w-full accent-emerald-400" />
            </div>
            <div className="font-mono text-[11px] space-y-1 pt-1 text-slate-300">
              <div>R_nl(r) = {RVal.toFixed(4)} a₀^(−3/2) · r²|R|² = {shellProb.toFixed(4)} a₀⁻¹</div>
              <div>
                Radial nodes: {meta.radialNodes} {curves.radialNodesZ.length > 0 ? `(at r = ${curves.radialNodesZ.map((v) => v.toFixed(2)).join(', ')} a₀)` : ''} · Angular nodes: {meta.angularNodes}
              </div>
              {meta.l === 0 && (
                <div className="text-cyan-300 text-[10.5px] font-sans">
                  s-orbital point density |ψ|² = |R|²/(4π) = {pointDensityS.toFixed(4)} a₀⁻³ (largest at nucleus r = 0, whereas radial shell factor 4πr² vanishes at r = 0!).
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
