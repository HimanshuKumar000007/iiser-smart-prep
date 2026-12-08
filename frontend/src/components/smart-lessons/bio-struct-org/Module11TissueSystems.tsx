import React, { useState } from 'react';
import { TISSUE_PALETTE } from './bioStructData';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';
import { StomataComparisonSvg } from './diagrams/PlantAnatomyDiagrams';

export const Module11TissueSystems: React.FC = () => {
  const [stomataType, setStomataType] = useState<'kidney' | 'dumbbell'>('kidney');
  const [bundleType, setBundleType] = useState<'radial' | 'open' | 'closed'>('open');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Epidermal, Ground &amp; Vascular Tissue Systems (+ Exarch vs Endarch Xylem)
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li><strong>Epidermal Tissue System:</strong> Outermost protective epidermis coated in waxy <strong>cuticle</strong> (absent in roots!), carrying <strong>stomata</strong> (two guard cells ± subsidiary cells), unicellular absorbing <strong>root hairs</strong>, and usually multicellular shoot <strong>trichomes</strong> (limiting water loss/secretory defence).</li>
          <li><strong>Ground Tissue System:</strong> All tissues except epidermis and vascular bundles—parenchyma, collenchyma, and sclerenchyma organised into cortex, hypodermis, endodermis, pericycle, medullary rays, pith, or leaf <strong>mesophyll</strong>.</li>
          <li><strong>Vascular Tissue System:</strong> Xylem + Phloem bundled together cleanly: <strong>Radial</strong> (xylem &amp; phloem on alternating radii → roots), <strong>Conjoint Collateral Open</strong> (cambium present → dicot stems), and <strong>Conjoint Collateral Closed</strong> (no cambium → monocot stems &amp; leaves). <em>Supporting note:</em> bicollateral (phloem on both sides of xylem, Cucurbita) &amp; concentric amphivasal/amphicribral bundles exist in specialised axes.</li>
        </ul>
      </section>

      <BiologicalComparisonTable
        title="Exarch vs Endarch Xylem Maturation & Vascular Bundle Arrangements"
        headers={['Feature', 'Radial (Exarch)', 'Conjoint Open (Endarch)', 'Conjoint Closed (Endarch)']}
        rows={[
          ['Relative Xylem/Phloem Axis', 'Separate alternating radii', 'Same radius (Phloem outer, Xylem inner)', 'Same radius (Phloem outer, Xylem inner)'],
          ['Protoxylem Position', 'Toward PERIPHERY (Exarch)', 'Toward CENTRE / pith (Endarch)', 'Toward CENTRE (Endarch)'],
          ['Cambium Strip', 'Absent initially (secondary arises later)', 'PRESENT between xylem & phloem', 'ABSENT'],
          ['Typical Plant Organ', 'Dicot & Monocot Roots', 'Dicotyledonous Stems', 'Monocot Stems & Plant Leaves'],
        ]}
      />

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 11
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Vascular Bundle, Exarch/Endarch &amp; Guard-Cell Studio
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <div className="font-mono text-xs text-amber-300 font-bold">1) Stomatal Apparatus Guard Cells:</div>
            <div className="flex gap-2 text-xs font-mono">
              <button type="button" onClick={() => setStomataType('kidney')} className={`px-2.5 py-1 rounded-lg cursor-pointer border ${stomataType === 'kidney' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                Kidney (Most Dicots)
              </button>
              <button type="button" onClick={() => setStomataType('dumbbell')} className={`px-2.5 py-1 rounded-lg cursor-pointer border ${stomataType === 'dumbbell' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                Dumbbell (Grasses)
              </button>
            </div>
            <StomataComparisonSvg shape={stomataType} />
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3">
            <div className="font-mono text-xs text-cyan-300 font-bold">2) Vascular Bundle Cross-Section:</div>
            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
              {(['radial', 'open', 'closed'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBundleType(b)}
                  className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${
                    bundleType === b ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <svg viewBox="0 0 260 150" className="w-full max-w-[240px] mx-auto block" role="img" aria-label={`${bundleType} vascular bundle`}>
              <rect width="260" height="150" rx="12" fill="#050814" />
              {bundleType === 'radial' && (
                <g>
                  <circle cx="130" cy="70" r="46" fill="#0f172a" stroke="#64748b" />
                  {[0, 90, 180, 270].map((d) => (
                    <circle key={d} cx={130 + 26 * Math.cos((d * Math.PI) / 180)} cy={70 + 26 * Math.sin((d * Math.PI) / 180)} r="7" fill={TISSUE_PALETTE.xylem} />
                  ))}
                  {[45, 135, 225, 315].map((d) => (
                    <circle key={d} cx={130 + 26 * Math.cos((d * Math.PI) / 180)} cy={70 + 26 * Math.sin((d * Math.PI) / 180)} r="6.5" fill={TISSUE_PALETTE.phloem} />
                  ))}
                  <text x="130" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Radial (Roots): Alternating Xylem &amp; Phloem</text>
                </g>
              )}
              {bundleType === 'open' && (
                <g>
                  <path d="M98 30 L162 30 L162 62 L98 62 Z" fill={TISSUE_PALETTE.phloem} />
                  <rect x="98" y="63" width="64" height="8" fill={TISSUE_PALETTE.cambium} />
                  <path d="M98 73 L162 73 L145 112 L115 112 Z" fill={TISSUE_PALETTE.xylem} />
                  <text x="130" y="136" textAnchor="middle" fill="#fde047" fontSize="10.5">Conjoint Open: Cambium Strip Allows Secondary Growth</text>
                </g>
              )}
              {bundleType === 'closed' && (
                <g>
                  <circle cx="130" cy="70" r="42" fill="#0f172a" stroke={TISSUE_PALETTE.hypodermis} strokeWidth="4" />
                  <path d="M104 42 L156 42 L156 66 L104 66 Z" fill={TISSUE_PALETTE.phloem} />
                  <path d="M104 68 L156 68 L142 102 L118 102 Z" fill={TISSUE_PALETTE.xylem} />
                  <text x="130" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Conjoint Closed: No Cambium + Sclerenchyma Sheath</text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </section>

      <ConceptualTrapCard>
        Dumbbell-shaped guard cells are characteristic of <strong>grasses (Poaceae)</strong>—do NOT claim every monocot family has dumbbell guard cells! Remember also that consistent tissue colours here apply across Modules 12–14 (<span className="text-red-400 font-bold">Red = Xylem</span>, <span className="text-sky-400 font-bold">Blue = Phloem</span>, <span className="text-yellow-300 font-bold">Yellow = Cambium</span>).
      </ConceptualTrapCard>
    </div>
  );
};
