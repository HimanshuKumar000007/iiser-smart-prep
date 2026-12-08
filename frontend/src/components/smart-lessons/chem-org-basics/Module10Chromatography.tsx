import React, { useState } from 'react';
import { Columns } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { computeRetentionFactorRf } from './chemOrgBasicsEngine';

export const Module10Chromatography: React.FC = () => {
  const [solventDist, setSolventDist] = useState<number>(10.0);
  const [spotADist, setSpotADist] = useState<number>(2.5);
  const [spotBDist, setSpotBDist] = useState<number>(7.2);

  const rfA = computeRetentionFactorRf(Math.min(spotADist, solventDist), solventDist);
  const rfB = computeRetentionFactorRf(Math.min(spotBDist, solventDist), solventDist);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          10.1 Adsorption vs Partition Chromatography &amp; Retention Factor (<InlineMath math="R_f" />)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Adsorption Chromatography (Column &amp; TLC)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Stationary phase is a polar solid adsorbent (<InlineMath math={String.raw`\text{SiO}_2`} /> silica gel or <InlineMath math={String.raw`\text{Al}_2\text{O}_3`} /> alumina). Less polar solutes adsorb weakly and travel rapidly with the non-polar eluent (high <InlineMath math="R_f" />); strongly H-bonding polar solutes stick near the baseline (low <InlineMath math="R_f" />).
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Partition Chromatography (Paper Chromatography)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Special cellulose chromatography paper holds trapped stationary liquid water inside its fibres while an immiscible mobile phase rises by capillary action; separation occurs via differential continuous partitioning between the two liquids.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`R_f = \frac{\text{Distance travelled by solute from baseline } (d_{\text{solute}})}{\text{Distance travelled by solvent front from baseline } (d_{\text{solvent}})}, \qquad 0 \le R_f \le 1`} />
        </div>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Columns className="w-5 h-5 text-amber-400" />
            Interactive TLC Plate &amp; Retention Factor (<InlineMath math="R_f" />) Simulator
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 220 260" className="w-56 h-auto rounded-xl bg-[#040711] border border-white/10">
              {/* TLC Silica Strip */}
              <rect x="35" y="15" width="150" height="230" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              {/* Baseline */}
              <line x1="40" y1="220" x2="180" y2="220" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.5" />
              <text x="110" y="236" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                Origin Baseline
              </text>

              {/* Solvent front line */}
              <line
                x1="40"
                y1={220 - solventDist * 16}
                x2="180"
                y2={220 - solventDist * 16}
                stroke="#22d3ee"
                strokeWidth="2"
              />
              <text x="110" y={213 - solventDist * 16} textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">
                Solvent Front ({solventDist.toFixed(1)} cm)
              </text>

              {/* Polar Spot A (Lane 1) */}
              <circle
                cx="82"
                cy={220 - Math.min(spotADist, solventDist) * 16}
                r="8"
                fill="#fb7185"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
              <text x="82" y={238 - Math.min(spotADist, solventDist) * 16} textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="bold">
                A
              </text>

              {/* Less Polar Spot B (Lane 2) */}
              <circle
                cx="138"
                cy={220 - Math.min(spotBDist, solventDist) * 16}
                r="8"
                fill="#34d399"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
              <text x="138" y={238 - Math.min(spotBDist, solventDist) * 16} textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="bold">
                B
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2.5">
              <div>
                <div className="flex justify-between">
                  <span className="text-cyan-300">Solvent Front Distance (cm)</span>
                  <span className="font-mono font-bold text-white">{solventDist.toFixed(1)} cm</span>
                </div>
                <input type="range" min={5} max={12} step={0.5} value={solventDist} onChange={(e) => setSolventDist(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between">
                  <span className="text-rose-300">Compound A Travel (cm)</span>
                  <span className="font-mono font-bold text-white">{Math.min(spotADist, solventDist).toFixed(1)} cm</span>
                </div>
                <input type="range" min={0.5} max={solventDist} step={0.2} value={Math.min(spotADist, solventDist)} onChange={(e) => setSpotADist(parseFloat(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
              </div>

              <div>
                <div className="flex justify-between">
                  <span className="text-emerald-300">Compound B Travel (cm)</span>
                  <span className="font-mono font-bold text-white">{Math.min(spotBDist, solventDist).toFixed(1)} cm</span>
                </div>
                <input type="range" min={0.5} max={solventDist} step={0.2} value={Math.min(spotBDist, solventDist)} onChange={(e) => setSpotBDist(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#040711] border border-rose-500/25 p-3.5 space-y-1">
                <div className="font-mono font-bold text-rose-300">Spot A: R_f = {rfA.rf.toFixed(2)}</div>
                <p className="text-slate-300">{rfA.adsorptionStrengthNote}</p>
              </div>
              <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5 space-y-1">
                <div className="font-mono font-bold text-emerald-300">Spot B: R_f = {rfB.rf.toFixed(2)}</div>
                <p className="text-slate-300">{rfB.adsorptionStrengthNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
