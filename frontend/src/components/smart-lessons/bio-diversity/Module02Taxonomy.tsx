import React, { useState } from 'react';
import { TAXONOMY_COMPARE_ROWS } from './bioDiversityData';
import { ConceptualTrapCard, ScientificName } from './bioComponents';

type OrganismKey = 'human' | 'mango' | 'lion' | 'tiger';

const ORGANISM_LABELS: { key: OrganismKey; label: string; common: string }[] = [
  { key: 'human', label: 'Homo sapiens', common: 'Human' },
  { key: 'mango', label: 'Mangifera indica', common: 'Mango' },
  { key: 'lion', label: 'Panthera leo', common: 'Lion' },
  { key: 'tiger', label: 'Panthera tigris', common: 'Tiger' },
];

export const Module02Taxonomy: React.FC = () => {
  const [orgA, setOrgA] = useState<OrganismKey>('lion');
  const [orgB, setOrgB] = useState<OrganismKey>('human');
  const [expandedRank, setExpandedRank] = useState<number>(6);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod02-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Taxonomy vs Systematics, Taxon &amp; Category
        </h3>
        <p>
          <strong>Taxonomy</strong> comprises four pillars: <em>characterisation, identification, classification,</em> and <em>nomenclature</em>. <strong>Systematics</strong> extends taxonomy further by incorporating <strong>evolutionary (phylogenetic) relationships</strong> among organisms (e.g., Linnaeus’ <em>Systema Naturae</em>).
        </p>
        <p className="text-sm text-slate-300">
          Crucially distinguish rank vs group: a <strong>taxonomic category (rank)</strong> is an abstract hierarchical level (such as <em>Order</em> or <em>Family</em>), whereas a <strong>taxon</strong> is an actual biological assemblage placed at a rank (such as <em>Mammalia</em>, <em>Sapindales</em>, or <em>Panthera</em>).
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Binomial Nomenclature Rules (ICBN / ICZN)
        </h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
          <li>Each organism carries a Latinised two-word name: <strong>Generic name</strong> (capitalised, e.g. <em>Mangifera</em>) + <strong>specific epithet</strong> (lowercase, e.g. <em>indica</em>).</li>
          <li>Both components are <strong>italicised when printed</strong> (<ScientificName genus="Mangifera" species="indica" author="Linn." />), or <strong>underlined separately</strong> when handwritten.</li>
          <li>The abbreviated author citation after the species (<em>Linn.</em>) credits the first formal describer (Linnaeus) and is NOT italicised.</li>
          <li><strong>Biological Species Concept Note:</strong> Defining species strictly via interbreeding works well for sexually reproducing animals yet cannot test asexual prokaryotes, apomictic plants, or extinct fossils directly.</li>
        </ul>
        <p className="text-xs text-slate-400">
          <em>Supporting Taxonomic Aids (Enrichment):</em> Reference collections preserve specimens via pressed sheets in a <strong>Herbarium</strong>, living plants in <strong>Botanical Gardens</strong>, preserved specimens in <strong>Museums</strong>, live wild animals in <strong>Zoological Parks</strong>, and contrasting paired statements (couplet/lead) in dichotomous <strong>Taxonomic Keys</strong>.
        </p>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 02
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Taxonomic Hierarchy &amp; Organism Comparator Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-3 text-xs font-mono">
          <label className="text-slate-300">
            Organism A:{' '}
            <select
              value={orgA}
              onChange={(e) => setOrgA(e.target.value as OrganismKey)}
              className="bg-[#060916] border border-cyan-500/40 rounded-lg px-2.5 py-1 text-cyan-300"
            >
              {ORGANISM_LABELS.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.common} ({o.label})
                </option>
              ))}
            </select>
          </label>
          <label className="text-slate-300">
            Organism B:{' '}
            <select
              value={orgB}
              onChange={(e) => setOrgB(e.target.value as OrganismKey)}
              className="bg-[#060916] border border-amber-500/40 rounded-lg px-2.5 py-1 text-amber-300"
            >
              {ORGANISM_LABELS.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.common} ({o.label})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="space-y-1.5">
          {TAXONOMY_COMPARE_ROWS.map((row, idx) => {
            const valA = row[orgA];
            const valB = row[orgB];
            const shared = valA === valB;
            const isOpen = expandedRank === idx;
            return (
              <div
                key={row.rank}
                className={`rounded-xl border transition-all ${
                  shared
                    ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                    : 'border-white/10 bg-[#060916]/80'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedRank(idx)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs sm:text-sm cursor-pointer"
                >
                  <span className="font-mono text-slate-400 w-32 shrink-0">{row.rank}</span>
                  <span className="text-cyan-200 font-medium flex-1 truncate">{valA}</span>
                  <span className="text-amber-200 font-medium flex-1 truncate">{valB}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono shrink-0 ${
                      shared
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {shared ? 'Shared Taxon' : 'Diverged'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-2.5 text-xs text-slate-300 border-t border-white/5 pt-1.5">
                    {row.sharedTraitHint}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <ConceptualTrapCard>
        <strong>Specific epithet ≠ Species name:</strong> <em>tigris</em> or <em>sapiens</em> alone is merely the specific epithet. The complete species name is strictly binomial (<ScientificName genus="Panthera" species="tigris" />, <ScientificName genus="Homo" species="sapiens" />). Also, climbing from <strong>Species → Kingdom</strong> reduces the number of common shared characters!
      </ConceptualTrapCard>
    </div>
  );
};
