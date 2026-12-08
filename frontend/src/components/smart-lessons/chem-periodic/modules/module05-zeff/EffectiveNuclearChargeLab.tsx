import React, { useState, useMemo } from 'react';
import { Shield, RotateCcw } from 'lucide-react';
import { generateRadialCurves } from '../../../chem-atom-structure/orbitalMathEngine';
import { computeConceptualZeff, computeSlaterValenceEstimate } from '../../periodicityEngine';

export const EffectiveNuclearChargeLab: React.FC = () => {
  const [Z, setZ] = useState(11);
  const [S, setS] = useState(8.8);
  const [compareN3, setCompareN3] = useState(true);

  const zeffModel = computeConceptualZeff(Z, S);
  const slater = computeSlaterValenceEstimate(Z);

  // Reuse hydrogenic radial distributions from Chemistry Chapter 2 to illustrate penetration s > p > d
  const curves3s = useMemo(() => generateRadialCurves('3s', 1, 100), []);
  const curves3p = useMemo(() => generateRadialCurves('3pz', 1, 100), []);
  const curves3d = useMemo(() => generateRadialCurves('3dz2', 1, 100), []);

  const maxP = Math.max(
    1e-12,
    ...curves3s.rows.map((r) => r.radialProb),
    ...curves3p.rows.map((r) => r.radialProb),
    ...curves3d.rows.map((r) => r.radialProb)
  );
  const buildPath = (rows: { r: number; radialProb: number }[], rMax: number) =>
    rows
      .map((row, idx) => {
        const x = 25 + (row.r / rMax) * 335;
        const y = 115 - (row.radialProb / maxP) * 95;
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Shield className="w-4 h-4" />
            Interactive Lab 05 · Shielding, Penetration &amp; Effective Nuclear Charge Simulator
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore why incomplete same-shell shielding raises Z_eff ≈ Z − S across a period and why orbital penetration follows s &gt; p &gt; d.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setZ(11);
            setS(8.8);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Adjustable Conceptual Z_eff Model + Optional Slater Readout */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Nuclear Charge Z</span>
                <span className="font-mono text-amber-300">{Z}</span>
              </div>
              <input
                type="range"
                min={2}
                max={36}
                step={1}
                value={Z}
                onChange={(e) => {
                  const newZ = Number(e.target.value);
                  setZ(newZ);
                  const sl = computeSlaterValenceEstimate(newZ);
                  if (sl.valid && sl.S !== undefined) setS(sl.S);
                }}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Adjustable Shielding Parameter S</span>
                <span className="font-mono text-cyan-300">{S.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(1, Z - 0.2)}
                step={0.1}
                value={Math.min(S, Z - 0.2)}
                onChange={(e) => setS(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            {zeffModel.valid && (
              <div className="rounded-lg bg-[#050914] border border-white/10 p-3 font-mono text-xs space-y-1">
                <div className="text-slate-400">Conceptual Model (Adjustable):</div>
                <div className="text-lg font-bold text-white">
                  Z_eff ≈ {Z} − {S.toFixed(2)} = <span className="text-emerald-300">{zeffModel.zeff.toFixed(2)}</span>
                </div>
                {slater.valid && (
                  <div className="text-[11px] text-amber-300 pt-1 border-t border-white/10">
                    Slater Valence Estimate ({slater.targetGroup}): S_est = {slater.S}, Z_eff,est = {slater.zeff}
                  </div>
                )}
                <div className="text-[10.5px] text-slate-400 font-sans pt-1">
                  Note: Adjustable conceptual model &amp; empirical Slater estimates are approximations, not experimentally measured atomic radii.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Radial Penetration Graph from Chapter 2 Engine */}
        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-xl border border-white/10 bg-[#050914] p-3">
            <div className="flex flex-wrap justify-between gap-2 text-[11px] font-mono mb-2">
              <span className="text-cyan-300">n = 3 Penetration Comparison: 3s (inner peaks) &gt; 3p &gt; 3d</span>
              <button
                type="button"
                onClick={() => setCompareN3((v) => !v)}
                className="px-2 py-0.5 rounded bg-white/5 text-slate-300 cursor-pointer"
              >
                {compareN3 ? 'Showing 3s, 3p, 3d' : 'Showing 3s vs 3d'}
              </button>
            </div>
            <svg viewBox="0 0 380 130" className="w-full h-auto block" role="img" aria-label="Radial probability comparison of 3s, 3p, and 3d penetration">
              <line x1="25" y1="115" x2="365" y2="115" stroke="#475569" strokeWidth="1" />
              <path d={buildPath(curves3s.rows, curves3s.rMax)} fill="none" stroke="#22d3ee" strokeWidth="2.2" />
              {compareN3 && <path d={buildPath(curves3p.rows, curves3p.rMax)} fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="4 2" />}
              <path d={buildPath(curves3d.rows, curves3d.rMax)} fill="none" stroke="#f43f5e" strokeWidth="2" />
              <text x="240" y="20" fill="#22d3ee" fontSize="8.5" fontFamily="monospace">— 3s (inner penetration peaks!)</text>
              {compareN3 && <text x="240" y="32" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">-- 3p (moderate penetration)</text>}
              <text x="240" y="44" fill="#f43f5e" fontSize="8.5" fontFamily="monospace">— 3d (poor penetration / shielded)</text>
              <text x="360" y="126" fill="#94a3b8" fontSize="8" textAnchor="end" fontFamily="monospace">r / a₀ →</text>
            </svg>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Although 3d has a smaller average peak radius than 3s’s outermost lobe, 3s possesses two inner radial probability maxima very close to the nucleus. That inner penetration lets 3s electrons experience greater nuclear attraction and feel less inner shielding than 3p or 3d.
          </p>
        </div>
      </div>
    </div>
  );
};
