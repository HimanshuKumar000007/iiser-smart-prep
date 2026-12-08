import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  ATOMIC_ELEMENTS_1_TO_36,
  AUFBAU_SUBSHELL_ORDER,
  computeSpinOnlyMagneticMoment,
  getElectronicConfiguration,
  validateQuantumNumbers,
} from '../../../atomEngine';
import {
  evaluateOrbitalPsi,
  generateProbabilityCloud,
  generateRadialCurves,
  getOrbitalMeta,
  OrbitalId,
} from '../../../orbitalMathEngine';
import { InlineMath, useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useLabStyles() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    shell: isLight
      ? 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-sm text-slate-900'
      : 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-500/25 bg-[#080d22] p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-lg text-slate-100',
    inset: isLight
      ? 'rounded-xl border border-slate-200 bg-slate-50/90'
      : 'rounded-xl border border-white/10 bg-[#050814]',
    btnNeutral: isLight
      ? 'min-h-[38px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800'
      : 'min-h-[38px] bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200',
    svgBg: isLight ? '#f8fafc' : '#050814',
    gridLine: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
    textMain: isLight ? '#0f172a' : '#f1f5f9',
    textMuted: isLight ? '#475569' : '#94a3b8',
  };
}

// ============================================================================
// 14. QUANTUM NUMBER VALIDATOR (Topic 6 · Mod 6.5 & 6.6)
// ============================================================================
export const QuantumNumberValidator: React.FC = () => {
  const st = useLabStyles();
  const [n, setN] = useState(3);
  const [l, setL] = useState(2);
  const [ml, setMl] = useState(0);
  const [ms, setMs] = useState<number>(0.5);

  const val = useMemo(() => validateQuantumNumbers({ n, l, ml, ms }), [n, l, ml, ms]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 14 · Pauli / Angular / Projection Constraints
          </span>
          <h4 className="text-base font-bold font-heading">Quantum Number Validator</h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs">
          {[
            { lbl: 'Valid 3dz²', n: 3, l: 2, ml: 0, ms: 0.5 },
            { lbl: 'Test 2d (Invalid)', n: 2, l: 2, ml: 0, ms: 0.5 },
            { lbl: 'Test 3f (Invalid)', n: 3, l: 3, ml: 1, ms: -0.5 },
          ].map((p) => (
            <button
              key={p.lbl}
              type="button"
              onClick={() => {
                setN(p.n);
                setL(p.l);
                setMl(p.ml);
                setMs(p.ms);
              }}
              className={`px-2 py-1 rounded-lg font-mono cursor-pointer ${st.btnNeutral}`}
            >
              {p.lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-2.5">
          {!val.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/35 space-y-1.5 text-xs">
              <div className="font-bold text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" /> Invalid Quantum Set ({n}, {l}, {ml}, {ms})
              </div>
              <ul className="list-disc list-inside space-y-1 text-rose-300">
                {val.reasons.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center gap-2 text-xs text-emerald-300 font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                Valid Set · Shell {val.shellLabel} ({n}) · Subshell {val.subshellLabel}
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">Subshell Orbitals (2l+1)</div>
                  <div className="font-bold text-cyan-400">{val.orbitalsInSubshell} ({val.maxElectronsSubshell} e⁻ max)</div>
                </div>
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">Shell Capacity (n², 2n²)</div>
                  <div className="font-bold text-amber-400">{val.orbitalsInShell} orb · {val.maxElectronsShell} e⁻</div>
                </div>
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">Nodes (Radial / Angular)</div>
                  <div className="font-bold text-emerald-400">{val.radialNodes} rad · {val.angularNodes} ang</div>
                </div>
                <div className={`p-2 ${st.inset}`}>
                  <div className="text-[10px] opacity-70">|L| &amp; L_z</div>
                  <div className="font-bold">√[{l}({l + 1})]ℏ ({val.angularMomentumHbar.toFixed(2)}ℏ) · L_z={ml}ℏ</div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-6 order-2 lg:order-1 grid grid-cols-2 gap-2 text-xs font-mono">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <span className="font-bold block">n (Shell: 1..5)</span>
            <div className="flex flex-wrap gap-1">
              {[1, 2, 3, 4, 5].map((nv) => (
                <button key={nv} type="button" onClick={() => setN(nv)} className={`min-h-[34px] px-2.5 rounded border cursor-pointer ${n === nv ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral}`}>{nv}</button>
              ))}
            </div>
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <span className="font-bold block">l (0=s..3=f)</span>
            <div className="flex flex-wrap gap-1">
              {[0, 1, 2, 3].map((lv) => (
                <button key={lv} type="button" onClick={() => setL(lv)} className={`min-h-[34px] px-2.5 rounded border cursor-pointer ${l === lv ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral}`}>{lv} ({'spdf'[lv]})</button>
              ))}
            </div>
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <span className="font-bold block">m_l (−l..+l)</span>
            <div className="flex flex-wrap gap-1">
              {[-3, -2, -1, 0, 1, 2, 3].map((mv) => (
                <button key={mv} type="button" onClick={() => setMl(mv)} className={`min-h-[32px] px-2 rounded border cursor-pointer ${ml === mv ? 'bg-emerald-500 text-black font-bold border-emerald-400' : st.btnNeutral}`}>{mv > 0 ? `+${mv}` : mv}</button>
              ))}
            </div>
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <span className="font-bold block">m_s (Spin)</span>
            <div className="flex flex-wrap gap-1">
              {[{ lbl: '+½', v: 0.5 }, { lbl: '−½', v: -0.5 }, { lbl: '0 (Test)', v: 0 }].map((sv) => (
                <button key={sv.lbl} type="button" onClick={() => setMs(sv.v)} className={`min-h-[32px] px-2 rounded border cursor-pointer ${ms === sv.v ? 'bg-purple-500 text-white font-bold border-purple-400' : st.btnNeutral}`}>{sv.lbl}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 15. ATOMIC ORBITAL EXPLORER (Topic 6 · Mod 6.7)
// ============================================================================
const SUBSHELL_ORBITAL_GROUPS: Record<'s' | 'p' | 'd' | 'f', { id: OrbitalId; short: string; plane: 'xz' | 'xy' | 'yz' }[]> = {
  s: [
    { id: '1s', short: '1s', plane: 'xz' },
    { id: '2s', short: '2s', plane: 'xz' },
    { id: '3s', short: '3s', plane: 'xz' },
  ],
  p: [
    { id: '2px', short: '2px', plane: 'xz' },
    { id: '2py', short: '2py', plane: 'xy' },
    { id: '2pz', short: '2pz', plane: 'xz' },
    { id: '3pz', short: '3pz', plane: 'xz' },
  ],
  d: [
    { id: '3dxy', short: '3dxy', plane: 'xy' },
    { id: '3dxz', short: '3dxz', plane: 'xz' },
    { id: '3dyz', short: '3dyz', plane: 'yz' },
    { id: '3dx2-y2', short: '3dx²−y²', plane: 'xy' },
    { id: '3dz2', short: '3dz²', plane: 'xz' },
  ],
  f: [
    { id: '4fz3', short: '4fz³', plane: 'xz' },
    { id: '4fxz2', short: '4fxz²', plane: 'xz' },
    { id: '4fyz2', short: '4fyz²', plane: 'yz' },
    { id: '4fxyz', short: '4fxyz', plane: 'xz' },
    { id: '4fz(x2-y2)', short: '4fz(x²−y²)', plane: 'xz' },
    { id: '4fx(x2-3y2)', short: '4fx(x²−3y²)', plane: 'xy' },
    { id: '4fy(3x2-y2)', short: '4fy(3x²−y²)', plane: 'xy' },
  ],
};

export const AtomicOrbitalExplorer: React.FC = () => {
  const st = useLabStyles();
  const [subshell, setSubshell] = useState<'s' | 'p' | 'd' | 'f'>('d');
  const [orbitalId, setOrbitalId] = useState<OrbitalId>('3dz2');
  const [viewKind, setViewKind] = useState<'slice' | 'cloud'>('slice');
  const [rotDeg, setRotDeg] = useState(25);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const meta = getOrbitalMeta(orbitalId);
  const groupItem = SUBSHELL_ORBITAL_GROUPS[subshell].find((g) => g.id === orbitalId) ?? SUBSHELL_ORBITAL_GROUPS[subshell][0];

  // Render exact hydrogenic psi(x,y,z) 2D cross-section directly onto lightweight canvas
  useEffect(() => {
    if (viewKind !== 'slice') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const N = canvas.width;
    const img = ctx.createImageData(N, N);
    const data = img.data;
    const extent = meta.rMaxPlotA0 * 0.92;
    const grid = new Float64Array(N * N);
    let maxAbs = 0;

    for (let py = 0; py < N; py++) {
      const v = (1 - (2 * py) / (N - 1)) * extent; // top = +extent
      for (let px = 0; px < N; px++) {
        const u = ((2 * px) / (N - 1) - 1) * extent;
        let psi = 0;
        if (orbitalId === '4fxyz') {
          // 4f_xyz vanishes cleanly on x=0, y=0, z=0; slice diagonal y = x plane to reveal 4 alternating lobes!
          const diag = u / Math.SQRT2;
          psi = evaluateOrbitalPsi(orbitalId, diag, diag, v, 1);
        } else if (groupItem.plane === 'xy') {
          psi = evaluateOrbitalPsi(orbitalId, u, v, 0, 1);
        } else if (groupItem.plane === 'yz') {
          psi = evaluateOrbitalPsi(orbitalId, 0, u, v, 1);
        } else {
          psi = evaluateOrbitalPsi(orbitalId, u, 0, v, 1);
        }
        grid[py * N + px] = psi;
        if (Math.abs(psi) > maxAbs) maxAbs = Math.abs(psi);
      }
    }

    const scaleMax = Math.max(1e-8, maxAbs);
    const bgR = st.isLight ? 248 : 5;
    const bgG = st.isLight ? 250 : 8;
    const bgB = st.isLight ? 252 : 20;

    for (let i = 0; i < N * N; i++) {
      const psi = grid[i];
      const norm = Math.pow(Math.min(1, Math.abs(psi) / scaleMax), 0.55); // sqrt stretch reveals outer nodal shells cleanly
      const idx = i * 4;
      if (psi >= 0) {
        data[idx] = Math.round(bgR + (34 - bgR) * norm);
        data[idx + 1] = Math.round(bgG + (211 - bgG) * norm);
        data[idx + 2] = Math.round(bgB + (238 - bgB) * norm);
      } else {
        data[idx] = Math.round(bgR + (251 - bgR) * norm);
        data[idx + 1] = Math.round(bgG + (113 - bgG) * norm);
        data[idx + 2] = Math.round(bgB + (133 - bgB) * norm);
      }
      data[idx + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, [orbitalId, viewKind, meta.rMaxPlotA0, groupItem.plane, st.isLight]);

  const cloudPoints = useMemo(
    () => (viewKind === 'cloud' ? generateProbabilityCloud(orbitalId, 1, 450).points : []),
    [orbitalId, viewKind]
  );

  const axisLabels =
    orbitalId === '4fxyz'
      ? ['(x=y)', 'z']
      : groupItem.plane === 'xy'
      ? ['x', 'y']
      : groupItem.plane === 'yz'
      ? ['y', 'z']
      : ['x', 'z'];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 15 · Real Hydrogenic Wavefunctions Rₙₗ · Yₗₘ
          </span>
          <h4 className="text-base font-bold font-heading">Atomic Orbital Explorer</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setViewKind('slice')}
            className={`min-h-[34px] px-2.5 rounded-lg border cursor-pointer ${
              viewKind === 'slice' ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral
            }`}
          >
            2D Wave Slice
          </button>
          <button
            type="button"
            onClick={() => setViewKind('cloud')}
            className={`min-h-[34px] px-2.5 rounded-lg border cursor-pointer ${
              viewKind === 'cloud' ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral
            }`}
          >
            3D Cloud View
          </button>
        </div>
      </div>

      {/* Compact Mobile-First Subshell Selector */}
      <div className="space-y-2">
        <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
          {(['s', 'p', 'd', 'f'] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => {
                setSubshell(sub);
                setOrbitalId(SUBSHELL_ORBITAL_GROUPS[sub][0].id);
              }}
              className={`min-h-[38px] rounded-xl border font-bold cursor-pointer transition ${
                subshell === sub ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
              }`}
            >
              {sub} (l={{ s: 0, p: 1, d: 2, f: 3 }[sub]})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {SUBSHELL_ORBITAL_GROUPS[subshell].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOrbitalId(item.id)}
              className={`min-h-[34px] px-2.5 rounded-lg border cursor-pointer ${
                orbitalId === item.id ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral
              }`}
            >
              {item.short}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-sm">
        {/* Main Large Visualization */}
        <div className="lg:col-span-6 order-1 flex flex-col items-center space-y-2">
          {viewKind === 'slice' ? (
            <div className="relative w-full max-w-[300px] aspect-square rounded-xl overflow-hidden border border-white/15">
              <canvas ref={canvasRef} width={116} height={116} className="w-full h-full block" aria-label={`2D hydrogenic wavefunction slice for ${meta.label}`} />
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 2" strokeWidth="0.6" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.22)" strokeDasharray="2 2" strokeWidth="0.6" />
                <text x="94" y="47" textAnchor="end" fontSize="5" fontWeight="bold" fill="#cbd5e1">{axisLabels[0]}</text>
                <text x="53" y="8" fontSize="5" fontWeight="bold" fill="#cbd5e1">{axisLabels[1]}</text>
              </svg>
            </div>
          ) : (
            <div className="w-full max-w-[300px] space-y-2">
              <svg viewBox="0 0 200 200" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/15'}`} role="img" aria-label={`3D probability cloud projection for ${meta.label}`}>
                <rect x="0" y="0" width="200" height="200" fill={st.svgBg} />
                <line x1="15" y1="100" x2="185" y2="100" stroke={st.gridLine} />
                <line x1="100" y1="15" x2="100" y2="185" stroke={st.gridLine} />
                {cloudPoints.map((pt, i) => {
                  const rad = (rotDeg * Math.PI) / 180;
                  const rx = pt.x * Math.cos(rad) - pt.y * Math.sin(rad);
                  const rz = pt.z;
                  const sx = 100 + (rx / meta.rMaxPlotA0) * 105;
                  const sy = 100 - (rz / meta.rMaxPlotA0) * 105;
                  return (
                    <circle
                      key={i}
                      cx={sx.toFixed(1)}
                      cy={sy.toFixed(1)}
                      r="1.7"
                      fill={pt.sign > 0 ? '#22d3ee' : '#fb7185'}
                      opacity={0.45 + 0.5 * pt.weight}
                    />
                  );
                })}
              </svg>
              <input
                type="range"
                min={0}
                max={360}
                step={5}
                value={rotDeg}
                onChange={(e) => setRotDeg(Number(e.target.value))}
                className="w-full accent-amber-400"
                aria-label="Rotate 3D probability cloud azimuth angle"
              />
            </div>
          )}

          <div className="flex items-center justify-center gap-4 text-[11px] font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-cyan-400 inline-block" /> +ψ Phase
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-400 inline-block" /> −ψ Phase
            </span>
            <span className="opacity-70">(Sign ≠ electric charge)</span>
          </div>
        </div>

        {/* Metadata Panel */}
        <div className="lg:col-span-6 order-2 space-y-2.5 text-xs font-mono">
          <div className={`p-3 space-y-1.5 ${st.inset}`}>
            <div className="text-base font-extrabold text-amber-400">{meta.label} Orbital</div>
            <div>Quantum Numbers: n = {meta.n}, l = {meta.l} ({meta.mlNote})</div>
            <div>Form: <span className="text-cyan-400">{meta.formulaLabel}</span></div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className={`p-2 ${st.inset}`}>
              <div className="text-[10px] opacity-70">Radial Nodes</div>
              <div className="text-base font-bold text-cyan-400">{meta.radialNodes}</div>
            </div>
            <div className={`p-2 ${st.inset}`}>
              <div className="text-[10px] opacity-70">Angular Nodes</div>
              <div className="text-base font-bold text-amber-400">{meta.angularNodes}</div>
            </div>
            <div className={`p-2 ${st.inset}`}>
              <div className="text-[10px] opacity-70">Total (n−1)</div>
              <div className="text-base font-bold text-emerald-400">{meta.totalNodes}</div>
            </div>
          </div>
          <div className={`p-2.5 text-[11.5px] font-sans ${st.inset}`}>
            <strong>Nodal Surfaces:</strong> {meta.angularNodeDesc}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 16. RADIAL PROBABILITY GRAPH EXPLORER (Topic 6 · Mod 6.8)
// ============================================================================
const RADIAL_OPTIONS: OrbitalId[] = ['1s', '2s', '2pz', '3s', '3pz', '3dz2'];

export const RadialProbabilityExplorer: React.FC = () => {
  const st = useLabStyles();
  const [orbId, setOrbId] = useState<OrbitalId>('2s');
  const [metric, setMetric] = useState<'radialProb' | 'R2' | 'R'>('radialProb');

  const meta = getOrbitalMeta(orbId);
  const curve = useMemo(() => generateRadialCurves(orbId, 1, 100), [orbId]);
  const vals = curve.rows.map((r) => (metric === 'radialProb' ? r.radialProb : metric === 'R2' ? r.R2 : r.R));
  const maxAbs = Math.max(1e-6, ...vals.map((v) => Math.abs(v)));
  const zeroY = metric === 'R' ? 88 : 138;
  const ampH = metric === 'R' ? 56 : 112;

  const polyline = curve.rows
    .map((row, idx) => {
      const x = 32 + (row.r / curve.rMax) * 318;
      const y = zeroY - (vals[idx] / maxAbs) * ampH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 16 · Analytic Hydrogenic Radial Functions
          </span>
          <h4 className="text-base font-bold font-heading">Radial Probability &amp; Node Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs font-mono">
          {[
            { id: 'radialProb' as const, lbl: 'P(r) = r²|R|²' },
            { id: 'R2' as const, lbl: '|R(r)|²' },
            { id: 'R' as const, lbl: 'R(r)' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMetric(m.id)}
              className={`px-2 py-1 rounded-lg border cursor-pointer ${
                metric === m.id ? 'bg-emerald-500 text-black font-bold border-emerald-400' : st.btnNeutral
              }`}
            >
              {m.lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-8 order-1 lg:order-2 space-y-2">
          <svg viewBox="0 0 364 162" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label={`Hydrogenic radial function plot for ${meta.label}`}>
            <rect x="0" y="0" width="364" height="162" fill={st.svgBg} />
            <line x1="32" y1={zeroY} x2="352" y2={zeroY} stroke={st.textMuted} strokeWidth="1.4" />
            <line x1="32" y1="16" x2="32" y2="144" stroke={st.textMuted} strokeWidth="1.4" />
            <polyline points={polyline} fill="none" stroke="#22d3ee" strokeWidth="2.6" />
            {curve.radialNodesZ.map((rNode, idx) => {
              const nx = 32 + (rNode / curve.rMax) * 318;
              return (
                <g key={idx}>
                  <circle cx={nx} cy={zeroY} r="4.2" fill="#f59e0b" />
                  <text x={nx} y={zeroY - 8} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#f59e0b">
                    Node {rNode.toFixed(1)}a₀
                  </text>
                </g>
              );
            })}
            <text x="192" y="155" textAnchor="middle" fontSize="9.5" fill={st.textMuted}>
              Distance r (0 → {curve.rMax} a₀) · {meta.label.replace('z', '')} (n={meta.n}, l={meta.l})
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 order-2 lg:order-1 space-y-2 text-xs font-mono">
          <div className="grid grid-cols-3 gap-1.5">
            {RADIAL_OPTIONS.map((oid) => (
              <button
                key={oid}
                type="button"
                onClick={() => setOrbId(oid)}
                className={`min-h-[38px] rounded-lg border cursor-pointer ${
                  orbId === oid ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral
                }`}
              >
                {oid.replace('pz', 'p').replace('dz2', 'd')}
              </button>
            ))}
          </div>
          <div className={`p-2.5 space-y-1 font-sans text-[12px] ${st.inset}`}>
            <div>
              <strong>Radial nodes (n − l − 1):</strong> {meta.radialNodes}
            </div>
            <div>
              <strong>Note:</strong> For <strong>1s</strong>, probability density <InlineMath math="|\psi|^2" /> peaks at <InlineMath math="r=0" />, while radial probability <InlineMath math="4\pi r^2|\psi|^2" /> vanishes at <InlineMath math="r=0" /> and peaks at <InlineMath math="r=a_0" />.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 17. ORBITAL FILLING-ORDER (n+l) EXPLORER (Topic 6 · Mod 6.10)
// ============================================================================
export const OrbitalFillingOrderExplorer: React.FC = () => {
  const st = useLabStyles();
  const [selectedLabel, setSelectedLabel] = useState('3d');
  const active = AUFBAU_SUBSHELL_ORDER.find((s) => s.label === selectedLabel) ?? AUFBAU_SUBSHELL_ORDER[6];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 17 · Approximate (n + l) Madelung Guideline
          </span>
          <h4 className="text-base font-bold font-heading">Aufbau Orbital Filling-Order Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs font-mono">
          {['4s', '3d', '4d', '5p', '4f', '5d'].map((lbl) => (
            <button key={lbl} type="button" onClick={() => setSelectedLabel(lbl)} className={`px-2 py-1 rounded-lg border cursor-pointer ${selectedLabel === lbl ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral}`}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-1.5 font-mono text-xs">
          {AUFBAU_SUBSHELL_ORDER.map((sub) => {
            const isSel = sub.label === selectedLabel;
            return (
              <button
                key={sub.label}
                type="button"
                onClick={() => setSelectedLabel(sub.label)}
                className={`p-2 rounded-xl border text-center cursor-pointer transition ${
                  isSel
                    ? 'bg-amber-500 text-black border-amber-400 font-bold shadow'
                    : st.btnNeutral
                }`}
              >
                <div className="font-bold text-sm">{sub.label}</div>
                <div className="text-[10px] opacity-75">n+l={sub.nPlusL}</div>
                <div className="text-[9.5px] opacity-60">#{sub.order}</div>
              </button>
            );
          })}
        </div>

        <div className={`p-3 grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs ${st.inset}`}>
          <div><span className="opacity-65 block text-[10px]">Subshell</span><strong className="text-amber-400 text-sm">{active.label}</strong></div>
          <div><span className="opacity-65 block text-[10px]">n, l</span><strong>n={active.n}, l={active.l}</strong></div>
          <div><span className="opacity-65 block text-[10px]">n + l Sum</span><strong className="text-cyan-400">{active.nPlusL}</strong></div>
          <div><span className="opacity-65 block text-[10px]">Max e⁻ Capacity</span><strong>{active.maxElectrons} ({active.orbitals} orb)</strong></div>
          <div><span className="opacity-65 block text-[10px]">Diagonal Rank</span><strong className="text-emerald-400">#{active.order} of 19</strong></div>
        </div>
        <p className="text-[12px] opacity-75">
          Ties in <InlineMath math="n + l" /> (e.g., <strong>3d</strong> vs <strong>4p</strong> vs <strong>5s</strong>, all <InlineMath math="n+l=5" />) fill lower <InlineMath math="n" /> first. Real neutral-atom/ion orbital energies shift with Z and occupancy.
        </p>
      </div>
    </div>
  );
};

// ============================================================================
// 18. ELECTRONIC CONFIGURATION BUILDER (Topic 6 · Mod 6.11 & 6.12)
// ============================================================================
export const ElectronicConfigBuilder: React.FC = () => {
  const st = useLabStyles();
  const [zVal, setZVal] = useState(26); // Iron default
  const [charge, setCharge] = useState(0);

  const cfg = useMemo(() => getElectronicConfiguration({ Z: zVal, charge }), [zVal, charge]);
  const spinMoment = cfg.valid ? computeSpinOnlyMagneticMoment(cfg.unpairedElectrons) : 0;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 18 · Observed Ground States (Cr, Cu &amp; ns-First Ionization)
          </span>
          <h4 className="text-base font-bold font-heading">Electronic Configuration &amp; Orbital Box Builder</h4>
        </div>
        <div className="flex flex-wrap gap-1 text-xs font-mono">
          {[
            { lbl: 'N (7)', z: 7, q: 0 },
            { lbl: 'Cr (24)', z: 24, q: 0 },
            { lbl: 'Fe³⁺', z: 26, q: 3 },
            { lbl: 'Cu (29)', z: 29, q: 0 },
            { lbl: 'Cu²⁺', z: 29, q: 2 },
            { lbl: 'Zn²⁺', z: 30, q: 2 },
          ].map((p) => (
            <button
              key={p.lbl}
              type="button"
              onClick={() => {
                setZVal(p.z);
                setCharge(p.q);
              }}
              className={`px-2 py-1 rounded-lg border cursor-pointer ${
                zVal === p.z && charge === p.q ? 'bg-amber-500 text-black font-bold border-amber-400' : st.btnNeutral
              }`}
            >
              {p.lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        {/* Visual Box Diagram & Results First */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          {!cfg.valid ? (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs">{cfg.error}</div>
          ) : (
            <>
              <div className={`p-3 space-y-1.5 ${st.inset}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base font-extrabold text-amber-400">
                    {cfg.element.name} ({cfg.element.symbol}
                    {charge === 0 ? '' : charge > 0 ? `${charge === 1 ? '⁺' : `${charge}+`}` : `${Math.abs(charge) === 1 ? '⁻' : `${Math.abs(charge)}−`}`})
                  </span>
                  <span className="font-mono text-xs text-cyan-400">Total e⁻: {cfg.electronCount}</span>
                </div>
                <div className="font-mono text-sm font-bold text-white/95">
                  <span className={st.isLight ? 'text-slate-900' : 'text-white'}>{cfg.shorthandConfig}</span>
                </div>
                <div className="font-mono text-[11px] opacity-75 break-words">{cfg.fullConfig}</div>
              </div>

              {/* Orbital Boxes with Hund Spins */}
              <div className={`p-2.5 flex flex-wrap gap-2.5 ${st.inset}`}>
                {cfg.subshells.slice(-4).map((sub) => (
                  <div key={sub.label} className="space-y-1">
                    <div className="text-[10.5px] font-mono font-bold text-center opacity-80">{sub.label}</div>
                    <div className="flex gap-1">
                      {sub.boxes.map((b, i) => (
                        <div
                          key={i}
                          className={`w-7 h-7 rounded border flex items-center justify-center font-mono text-xs font-bold ${
                            st.isLight ? 'border-slate-300 bg-white' : 'border-white/25 bg-[#080d22]'
                          }`}
                        >
                          <span className="text-cyan-400">{b.up ? '↑' : ''}</span>
                          <span className="text-rose-400">{b.down ? '↓' : ''}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2 font-mono text-xs">
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-70 uppercase">Magnetism &amp; Unpaired u</div>
                  <div className="font-bold text-emerald-400">{cfg.magneticHint}</div>
                </div>
                <div className={`p-2.5 ${st.inset}`}>
                  <div className="text-[10px] opacity-70 uppercase">Spin-Only μ = √[u(u+2)]</div>
                  <div className="font-bold text-amber-400">{spinMoment.toFixed(2)} BM</div>
                </div>
              </div>

              {(cfg.exceptionNote || cfg.ionizationNote) && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs leading-relaxed">
                  {cfg.exceptionNote || cfg.ionizationNote}
                </div>
              )}
            </>
          )}
        </div>

        {/* Controls */}
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs font-mono">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between">
              <span>Element Z (1–36)</span>
              <span className="font-bold text-amber-400">
                Z = {zVal} ({ATOMIC_ELEMENTS_1_TO_36[zVal - 1]?.symbol})
              </span>
            </div>
            <input type="range" min={1} max={36} step={1} value={zVal} onChange={(e) => setZVal(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>

          <div className={`p-2.5 space-y-1.5 ${st.inset}`}>
            <span className="font-bold block">Ionic Charge q</span>
            <div className="flex flex-wrap gap-1">
              {[-2, -1, 0, 1, 2, 3].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setCharge(q)}
                  className={`min-h-[34px] px-2.5 rounded border cursor-pointer ${
                    charge === q ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral
                  }`}
                >
                  {q > 0 ? `+${q}` : q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
