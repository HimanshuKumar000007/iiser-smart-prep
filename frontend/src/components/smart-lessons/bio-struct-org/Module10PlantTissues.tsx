import React, { useState } from 'react';
import { TISSUE_PALETTE } from './bioStructData';
import { BiologicalComparisonTable, ConceptualTrapCard } from './FloralFormulaRenderer';

type TissueKey = 'meristem' | 'parenchyma' | 'collenchyma' | 'sclerenchyma' | 'xylem' | 'phloem';

const TISSUE_PROFILES: Record<
  TissueKey,
  { title: string; state: 'Living' | 'Dead' | 'Mixed (Living + Dead)'; wall: string; notes: string }
> = {
  meristem: {
    title: 'Meristematic Tissue (Apical, Intercalary, Lateral)',
    state: 'Living',
    wall: 'Thin primary cellulosic wall, dense cytoplasm, prominent large nucleus, few/no small vacuoles',
    notes: 'Apical meristems drive primary elongation; Intercalary meristems sit between mature tissues in grasses (regenerating grazed blades); Lateral vascular & cork cambia increase girth (secondary growth).',
  },
  parenchyma: {
    title: 'Parenchyma (Chlorenchyma & Aerenchyma)',
    state: 'Living',
    wall: 'Thin primary cellulosic walls, isodiametric with small intercellular spaces',
    notes: 'Major organ filler performing photosynthesis (chlorenchyma), storage, secretion, and buoyancy gas exchange in aquatics (aerenchyma).',
  },
  collenchyma: {
    title: 'Collenchyma',
    state: 'Living',
    wall: 'UNEVEN primary wall thickening at cell corners (cellulose, hemicellulose & pectin) — NO lignin!',
    notes: 'Provides flexible mechanical tensile support in young dicot stems & petioles without snapping during wind bending.',
  },
  sclerenchyma: {
    title: 'Sclerenchyma (Fibres & Sclereids)',
    state: 'Dead',
    wall: 'Thick, heavily LIGNIFIED secondary cell walls with narrow lumen and pits; usually lacks protoplasts at maturity',
    notes: 'Elongated pointed Fibres vs spherical/oval thick-walled gritty Sclereids (found in guava/pear/sapota pulp and legume seed coats).',
  },
  xylem: {
    title: 'Xylem Complex Tissue (Tracheids, Vessels, Fibres, Xylem Parenchyma)',
    state: 'Mixed (Living + Dead)',
    wall: 'Tracheids, Vessels & Fibres are DEAD lignified; ONLY Xylem Parenchyma is LIVING!',
    notes: 'Tracheids (elongated tapering ends) & Vessel elements (perforated syncytial tubes characteristic of angiosperms) conduct water/minerals upward; xylem parenchyma stores starch/tannins.',
  },
  phloem: {
    title: 'Phloem Complex Tissue (Sieve Tube, Companion Cell, Phloem Parenchyma & Bast Fibres)',
    state: 'Mixed (Living + Dead)',
    wall: 'Sieve tubes, Companion cells & Phloem parenchyma are LIVING; Phloem (bast) fibres (jute, flax, hemp) are DEAD!',
    notes: 'Mature angiosperm Sieve Tube Elements remain LIVING with peripheral cytoplasm and large vacuole despite LOSING their nucleus at maturity—controlled by adjacent nucleated Companion Cells via pit fields!',
  },
};

export const Module10PlantTissues: React.FC = () => {
  const [tissueKey, setTissueKey] = useState<TissueKey>('phloem');
  const current = TISSUE_PROFILES[tissueKey];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Meristematic vs Permanent &amp; Simple vs Complex Plant Tissues
        </h3>
        <p>
          Plant anatomy builds upon dividing <strong>meristematic tissues</strong> (apical, intercalary, and lateral cambia) whose daughter cells differentiate into specialised <strong>permanent tissues</strong>. Simple permanent tissues share one cell type (<strong>parenchyma</strong>, <strong>collenchyma</strong>, <strong>sclerenchyma</strong>), whereas complex conducting tissues combine multiple distinct cell elements (<strong>xylem</strong> &amp; <strong>phloem</strong>).
        </p>
      </section>

      <BiologicalComparisonTable
        title="Comparison: Parenchyma vs Collenchyma vs Sclerenchyma & Xylem vs Phloem"
        headers={['Tissue', 'Living vs Dead at Maturity', 'Cell Wall Chemistry', 'Core Biological Function']}
        rows={[
          ['Parenchyma', 'Living', 'Thin cellulosic primary wall', 'Photosynthesis, storage, secretion, buoyancy (aerenchyma)'],
          ['Collenchyma', 'Living', 'Unevenly thickened corners (pectin + cellulose; unlignified)', 'Flexible mechanical support in young dicot stems & petioles'],
          ['Sclerenchyma (Fibres / Sclereids)', 'Generally DEAD (lacks protoplast)', 'Thick LIGNIFIED secondary wall with pits', 'Rigid mechanical strength & gritty protective coats'],
          ['Xylem', '3 DEAD (Tracheids, Vessels, Fibres) + 1 LIVING (Xylem Parenchyma)', 'Lignified secondary thickenings in conducting/fibre elements', 'Unidirectional water/mineral conduction + mechanical support'],
          ['Phloem', '3 LIVING (Sieve tube [enucleate!], Companion cell, Phloem parenchyma) + 1 DEAD (Bast fibres)', 'Thin primary cellulosic walls (fibres lignified)', 'Bidirectional translocation of organic food (sucrose)'],
        ]}
      />

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 10
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Tissue Schematic Microscopy Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {(
            [
              ['meristem', 'Meristematic'],
              ['parenchyma', 'Parenchyma'],
              ['collenchyma', 'Collenchyma'],
              ['sclerenchyma', 'Sclerenchyma'],
              ['xylem', 'Xylem Elements'],
              ['phloem', 'Phloem Elements'],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTissueKey(k)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                tissueKey === k ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="font-bold text-white">{current.title}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${
                current.state === 'Living'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35'
                  : current.state === 'Dead'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/35'
                  : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/35'
              }`}
            >
              {current.state} · Schematic (Not Micrograph)
            </span>
          </div>

          <svg viewBox="0 0 400 110" className="w-full max-w-md mx-auto block rounded-lg bg-[#050814]" role="img" aria-label={`Schematic diagram of ${current.title}`}>
            {tissueKey === 'parenchyma' &&
              [80, 145, 210, 275].map((cx) => (
                <circle key={cx} cx={cx} cy="55" r="26" fill={TISSUE_PALETTE.epidermis} fillOpacity="0.22" stroke={TISSUE_PALETTE.epidermis} strokeWidth="2" />
              ))}
            {tissueKey === 'collenchyma' &&
              [80, 145, 210, 275].map((cx) => (
                <polygon key={cx} points={`${cx - 24},35 ${cx + 24},35 ${cx + 28},75 ${cx - 28},75`} fill={TISSUE_PALETTE.hypodermis} fillOpacity="0.25" stroke={TISSUE_PALETTE.hypodermis} strokeWidth="5" strokeLinejoin="round" />
              ))}
            {tissueKey === 'sclerenchyma' &&
              [80, 145, 210, 275].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="55" r="26" fill={TISSUE_PALETTE.xylem} fillOpacity="0.35" stroke={TISSUE_PALETTE.xylem} strokeWidth="10" />
                  <circle cx={cx} cy="55" r="6" fill="#050814" />
                </g>
              ))}
            {tissueKey === 'xylem' && (
              <g>
                <rect x="65" y="22" width="46" height="68" fill="none" stroke={TISSUE_PALETTE.xylem} strokeWidth="5" />
                <line x1="65" y1="55" x2="111" y2="55" stroke={TISSUE_PALETTE.xylem} strokeDasharray="4 4" strokeWidth="3" />
                <text x="245" y="59" textAnchor="middle" fill={TISSUE_PALETTE.xylem} fontSize="11">Perforated Vessel + Pitted Tracheid + Living Xylem Parenchyma</text>
              </g>
            )}
            {tissueKey === 'phloem' && (
              <g>
                <rect x="75" y="18" width="52" height="74" fill={TISSUE_PALETTE.phloem} fillOpacity="0.2" stroke={TISSUE_PALETTE.phloem} strokeWidth="3" />
                <line x1="75" y1="54" x2="127" y2="54" stroke="#fde047" strokeDasharray="3 3" strokeWidth="3" />
                <rect x="132" y="25" width="22" height="60" fill="#10b981" fillOpacity="0.35" stroke="#34d399" strokeWidth="2" />
                <circle cx="143" cy="55" r="5" fill="#fbbf24" />
                <text x="275" y="59" textAnchor="middle" fill="#7dd3fc" fontSize="11">Enucleate Sieve Tube + Nucleated Companion Cell</text>
              </g>
            )}
            {tissueKey === 'meristem' &&
              [0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <rect x={60 + i * 56} y="25" width="48" height="58" fill="#a855f7" fillOpacity="0.25" stroke="#c084fc" strokeWidth="2" />
                  <circle cx={84 + i * 56} cy="54" r="14" fill="#e879f9" fillOpacity="0.65" />
                </g>
              ))}
          </svg>

          <div><strong>Cell Wall &amp; Ultrastructure:</strong> {current.wall}</div>
          <p className="text-xs text-slate-300">{current.notes}</p>
        </div>
      </section>

      <ConceptualTrapCard>
        <strong>Three Classic Tissue Exceptions:</strong> (1) All xylem cells are NOT dead—<strong>xylem parenchyma</strong> is living; (2) All phloem cells are NOT living—<strong>phloem (bast) fibres</strong> are dead sclerenchyma; (3) Mature <strong>sieve tube elements ARE living</strong> even though they lose their nucleus at maturity!
      </ConceptualTrapCard>
    </div>
  );
};
