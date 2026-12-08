import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type DiffCase = 'tracheid' | 'interfascicular' | 'cork' | 'callus';

const DIFF_CASES: Record<
  DiffCase,
  { title: string; pathway: string; structuralChange: string; keyCaveat: string }
> = {
  tracheid: {
    title: 'Differentiation → Xylem Tracheary Elements',
    pathway: 'Procambial Meristem → Differentiated Dead Water-Conducting Tracheids/Vessels',
    structuralChange: 'Cells lose protoplasm & develop strong, elastic lignocellulosic secondary wall thickenings capable of carrying tension-filled water columns without collapsing.',
    keyCaveat: 'Dead mature tracheids/vessels CANNOT dedifferentiate later!',
  },
  interfascicular: {
    title: 'Dedifferentiation → Interfascicular Vascular Cambium',
    pathway: 'Fully Differentiated Living Medullary Ray Parenchyma → Dividing Cambial Ring',
    structuralChange: 'Under secondary growth cues, living parenchymatous cells between vascular bundles regain mitotic division capacity to close the vascular cambium ring.',
    keyCaveat: 'ONLY appropriate LIVING differentiated cells retain dedifferentiation competence.',
  },
  cork: {
    title: 'Dedifferentiation & Redifferentiation → Periderm (Cork Cambium)',
    pathway: 'Living Hypodermal Parenchyma → Phellogen (Dediff.) → Suberized Cork + Phelloderm (Rediff.)',
    structuralChange: 'Cork cambium divides radially to produce new protective suberized phellem externally and living secondary cortex internally—cells maturing once more into specialized functions!',
    keyCaveat: 'Illustrates sequential progression: Meristem → Diff. → Dediff. → Redifferentiation.',
  },
  callus: {
    title: 'Tissue-Culture Regeneration & Cellular Totipotency (Enrichment)',
    pathway: 'Living Explant Parenchyma → Unorganized Proliferative Callus → Regenerated Roots/Shoots',
    structuralChange: 'Under suitable auxin–cytokinin media and sterile sucrose/minerals, competent living cells dedifferentiate into callus and redifferentiate into whole plantlets.',
    keyCaveat: 'Theoretical totipotency does NOT mean every mature cell regenerates effortlessly regardless of species or tissue competence.',
  },
};

export const Module19Differentiation: React.FC = () => {
  const [selected, setSelected] = useState<DiffCase>('tracheid');
  const active = DIFF_CASES[selected];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Differentiation, Dedifferentiation, Redifferentiation &amp; Open Plant Plasticity
        </h3>
        <p>
          Plant development displays remarkable cellular flexibility compared with most animal tissues:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>Differentiation:</strong> Meristematic cells undergo programmed biochemical, protoplasmic, and cell-wall maturation to perform specialized roles (e.g., protoplasm loss + secondary lignification forming xylem <strong>tracheary elements</strong>; enucleate <strong>sieve tubes</strong>; kidney-shaped <strong>guard cells</strong>; absorptive <strong>root hairs</strong>). Importantly, differentiation in plants is ALSO <em>open</em>—final fate often tracks cellular position inside the meristem!</li>
          <li><strong>Dedifferentiation:</strong> Previously differentiated <strong>living</strong> cells (like medullary ray parenchyma or cortical parenchyma) regain mitotic division capacity under defined cues—forming <strong>interfascicular cambium</strong> and <strong>cork cambium (phellogen)</strong>.</li>
          <li><strong>Redifferentiation:</strong> Daughter cells produced by dedifferentiated cambia mature once again into permanently specialized tissues—losing division ability to become <strong>secondary xylem, secondary phloem, cork (phellem), and secondary cortex (phelloderm)</strong>.</li>
        </ul>
      </section>

      {/* Interactive Lab 19 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 19
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Plant Cell Differentiation &amp; Regeneration Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['tracheid', 'Tracheary Differentiation'],
            ['interfascicular', 'Interfascicular Cambium'],
            ['cork', 'Cork Cambium → Secondary Tissues'],
            ['callus', 'Totipotency / Callus (Enrichment)'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                selected === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
          <div className="text-amber-300 font-bold">{active.title}</div>
          <div className="rounded-lg bg-black/40 px-3 py-2 font-mono text-sky-300 border border-white/10">{active.pathway}</div>
          <p className="text-slate-200">{active.structuralChange}</p>
          <p className="text-rose-300 text-xs"><strong>Biological Constraint:</strong> {active.keyCaveat}</p>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Differentiation vs Dedifferentiation vs Redifferentiation"
        headers={['Process', 'Starting Cell State', 'Resulting Cell State & Examples']}
        rows={[
          ['Differentiation', 'Unspecialized dividing meristem cell', 'Specialized non-dividing cell (tracheids, sieve elements, guard cells, chlorenchyma)'],
          ['Dedifferentiation', 'Mature LIVING differentiated cell', 'Mitotically re-activated cambium/callus (interfascicular cambium, cork cambium)'],
          ['Redifferentiation', 'Dedifferentiated secondary meristem', 'Newly specialized secondary tissues (secondary xylem/phloem, suberized cork)'],
        ]}
      />

      <ConceptualTrapCard title="Dead Mature Xylem Vessels Cannot Dedifferentiate; Position Also Governs Fate">
        <strong>Common Trap:</strong> Assuming every mature cell can dedifferentiate on demand, or equating differentiation simply with getting larger.
        <br />
        <strong>Correction:</strong> Dedifferentiation requires intact LIVING cells with retained nuclei/cytoplasm (e.g., parenchyma, NEVER dead lignified sclereids or xylem tracheids).
      </ConceptualTrapCard>
    </div>
  );
};
