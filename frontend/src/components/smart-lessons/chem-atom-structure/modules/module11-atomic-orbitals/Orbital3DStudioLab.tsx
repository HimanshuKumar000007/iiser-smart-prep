import React, { useState, useMemo } from 'react';
import { Box, RotateCcw } from 'lucide-react';
import { Orbital3DViewport } from '../../Orbital3DViewport';
import {
  ORBITAL_CATALOG,
  OrbitalId,
  generateRadialCurves,
  getOrbitalMeta,
} from '../../orbitalMathEngine';

const SUBSHELL_TABS = ['all', 's', 'p', 'd', 'f'] as const;

export const Orbital3DStudioLab: React.FC = () => {
  const [subshellFilter, setSubshellFilter] = useState<(typeof SUBSHELL_TABS)[number]>('d');
  const [orbitalId, setOrbitalId] = useState<OrbitalId>('3dz2');
  const [compareId, setCompareId] = useState<OrbitalId>('3dx2-y2');
  const [compareMode, setCompareMode] = useState(false);

  const [showAxes, setShowAxes] = useState(true);
  const [showPhase, setShowPhase] = useState(true);
  const [showAngularNodes, setShowAngularNodes] = useState(true);
  const [showRadialNodes, setShowRadialNodes] = useState(true);
  const [showIsosurface, setShowIsosurface] = useState(true);
  const [showCloud, setShowCloud] = useState(false);
  const [showRadialGraph, setShowRadialGraph] = useState(true);
  const [thresholdFactor, setThresholdFactor] = useState(0.35);
  const [view2DFallback, setView2DFallback] = useState(false);
  const [slicePlane, setSlicePlane] = useState<'xz' | 'xy' | 'yz'>('xz');

  const filteredList = ORBITAL_CATALOG.filter(
    (o) => subshellFilter === 'all' || o.subshell === subshellFilter
  );
  const meta = getOrbitalMeta(orbitalId);
  const radialData = useMemo(() => generateRadialCurves(orbitalId, 1, 100), [orbitalId]);
  const maxP = Math.max(1e-12, ...radialData.rows.map((r) => r.radialProb));

  const radialSvgPath = radialData.rows
    .map((row, idx) => {
      const x = 25 + (row.r / radialData.rMax) * 335;
      const y = 92 - (row.radialProb / maxP) * 76;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Box className="w-4 h-4" />
            Interactive Lab 11 · Three-Dimensional Atomic Orbital Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Analytic hydrogenic 3D surfaces &amp; probability clouds across s, p, all five d, and all seven f orbitals with mathematical nodal planes and cones.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubshellFilter('d');
            setOrbitalId('3dz2');
            setShowAxes(true);
            setShowPhase(true);
            setShowAngularNodes(true);
            setShowRadialNodes(true);
            setShowIsosurface(true);
            setShowCloud(false);
            setThresholdFactor(0.35);
            setView2DFallback(false);
            setCompareMode(false);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Subshell Filter + Orbital Picker */}
      <div className="space-y-2.5 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {SUBSHELL_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setSubshellFilter(tab);
                  if (tab !== 'all') {
                    const first = ORBITAL_CATALOG.find((o) => o.subshell === tab);
                    if (first) setOrbitalId(first.id);
                  }
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                  subshellFilter === tab
                    ? 'bg-amber-500 text-black border-amber-300 font-bold'
                    : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {tab === 'all' ? 'All (21)' : `${tab}-orbitals`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCompareMode((v) => !v)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              compareMode ? 'bg-violet-500 text-white border-violet-300' : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            {compareMode ? 'Exit Compare' : 'Compare Two Orbitals'}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {filteredList.map((orb) => (
            <button
              key={orb.id}
              type="button"
              onClick={() => setOrbitalId(orb.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                orbitalId === orb.id
                  ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {orb.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D / Compare Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className={compareMode ? 'lg:col-span-12 space-y-4' : 'lg:col-span-7 space-y-4'}>
          <div className={compareMode ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : ''}>
            <div className="space-y-1.5">
              {compareMode && <div className="text-xs font-mono text-cyan-300">Primary: {meta.label}</div>}
              <Orbital3DViewport
                orbitalId={orbitalId}
                showAxes={showAxes}
                showPhase={showPhase}
                showAngularNodes={showAngularNodes}
                showRadialNodes={showRadialNodes}
                showIsosurface={showIsosurface}
                showProbabilityCloud={showCloud}
                thresholdFactor={thresholdFactor}
                view2DFallback={view2DFallback}
                slicePlane={slicePlane}
              />
            </div>

            {compareMode && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-amber-300">Compare with:</span>
                  <select
                    value={compareId}
                    onChange={(e) => setCompareId(e.target.value as OrbitalId)}
                    className="rounded-md bg-[#050914] border border-white/15 px-2 py-0.5 text-xs text-white font-mono"
                  >
                    {ORBITAL_CATALOG.map((o) => (
                      <option key={o.id} value={o.id}>{o.label}</option>
                    ))}
                  </select>
                </div>
                <Orbital3DViewport
                  orbitalId={compareId}
                  showAxes={showAxes}
                  showPhase={showPhase}
                  showAngularNodes={showAngularNodes}
                  showRadialNodes={showRadialNodes}
                  showIsosurface={showIsosurface}
                  showProbabilityCloud={showCloud}
                  thresholdFactor={thresholdFactor}
                  view2DFallback={view2DFallback}
                  slicePlane={slicePlane}
                />
              </div>
            )}
          </div>

          {showRadialGraph && (
            <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
              <div className="flex justify-between text-[11px] font-mono text-amber-300 mb-1">
                <span>Radial Probability Distribution r²|R_{meta.n}{meta.l}(r)|²</span>
                <span className="text-slate-400">Radial nodes = {meta.radialNodes}</span>
              </div>
              <svg viewBox="0 0 380 105" className="w-full h-auto block">
                <line x1="25" y1="92" x2="365" y2="92" stroke="#475569" strokeWidth="1" />
                <path d={radialSvgPath} fill="none" stroke="#fbbf24" strokeWidth="2.2" />
                {meta.radialNodeRadiiA0.map((rn, idx) => (
                  <circle key={idx} cx={25 + (rn / radialData.rMax) * 335} cy="92" r="4" fill="#f43f5e" />
                ))}
              </svg>
            </div>
          )}
        </div>

        {/* Right Controls & Scientific Metadata */}
        <div className={compareMode ? 'lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-4' : 'lg:col-span-5 space-y-4'}>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showIsosurface} onChange={(e) => setShowIsosurface(e.target.checked)} className="accent-cyan-400" />
                Isodensity Lobe
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showCloud} onChange={(e) => setShowCloud(e.target.checked)} className="accent-cyan-400" />
                Probability Cloud
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showPhase} onChange={(e) => setShowPhase(e.target.checked)} className="accent-amber-400" />
                Wave Phase (±ψ)
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showAxes} onChange={(e) => setShowAxes(e.target.checked)} className="accent-slate-400" />
                x,y,z Axes
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showAngularNodes} onChange={(e) => setShowAngularNodes(e.target.checked)} className="accent-rose-400" />
                Angular Nodes
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showRadialNodes} onChange={(e) => setShowRadialNodes(e.target.checked)} className="accent-rose-400" />
                Radial Nodes
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showRadialGraph} onChange={(e) => setShowRadialGraph(e.target.checked)} className="accent-amber-400" />
                Radial Prob Graph
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={view2DFallback} onChange={(e) => setView2DFallback(e.target.checked)} className="accent-emerald-400" />
                2D Slice Fallback
              </label>
            </div>

            {view2DFallback && (
              <div className="flex gap-1.5 pt-1">
                {(['xz', 'xy', 'yz'] as const).map((pl) => (
                  <button
                    key={pl}
                    type="button"
                    onClick={() => setSlicePlane(pl)}
                    className={`px-2.5 py-0.5 rounded font-mono text-[11px] border cursor-pointer ${
                      slicePlane === pl ? 'bg-emerald-500 text-black border-emerald-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {pl.toUpperCase()} slice
                  </button>
                ))}
              </div>
            )}

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Isodensity Contour Threshold</span>
                <span className="font-mono text-cyan-300">{thresholdFactor.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.15}
                max={0.75}
                step={0.05}
                value={thresholdFactor}
                onChange={(e) => setThresholdFactor(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 font-mono text-xs space-y-1.5">
            <div className="text-cyan-300 font-bold text-sm">{meta.label} Orbital Specification</div>
            <div className="text-slate-300">n = {meta.n}, l = {meta.l} ({meta.subshell}) · {meta.mlNote}</div>
            <div className="text-slate-300">L = √({meta.l}({meta.l}+1)) ħ = {Math.sqrt(meta.l * (meta.l + 1)).toFixed(3)} ħ</div>
            <div className="text-amber-300">
              Nodes: {meta.radialNodes} radial + {meta.angularNodes} angular = {meta.totalNodes} total
            </div>
            <div className="text-rose-300 text-[11px] font-sans">{meta.angularNodeDesc}</div>
            <div className="text-slate-400 text-[11px] font-sans">
              Subshell occupancy capacity: {2 * (2 * meta.l + 1)} e⁻. Surface represents an isodensity contour from analytic spherical harmonics (not an enclosed 90% boundary).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
