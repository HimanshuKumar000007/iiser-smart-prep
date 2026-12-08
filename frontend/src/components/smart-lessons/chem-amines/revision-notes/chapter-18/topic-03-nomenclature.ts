import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_NOMENCLATURE: ChemTopicData = {
  id: 'ch18-topic-03',
  number: 3,
  title: 'Nomenclature of Amines (Common & IUPAC)',
  shortTitle: 'Nomenclature',
  priority: 'Medium',
  estimatedMinutes: 7,
  recommendedModulesLabel: '2 Modules (3.1–3.2)',
  syllabusCoverage: [
    'IUPAC Alkanamine Rules (`-amine`, `N-alkyl`, Retained `-e` in `hexane-1,6-diamine`) & Common `alkylamine` Names',
    'Arylamines: **Aniline / Benzenamine**, *o/m/p*-Toluidines & *N,N*-Dimethylbenzenamine',
  ],
  overviewSummary:
    'Covers every IUPAC alkanamine, N-substituted secondary/tertiary prefix, diamine -e retention rule, and aromatic toluidine/aniline benchmark.',
  modules: [
    {
      id: 'mod-18-3-1',
      code: '3.1',
      title: 'IUPAC Alkanamine Suffix, `N-` Prefixes & Diamine `-e` Retention',
      shortTitle: 'Alkanamine & N-Alkyl Rules',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In IUPAC naming, aliphatic amines drop terminal `-e` and append **`-amine`** (`ethanamine`), whereas **diamines RETAIN `-e`** (`ethane-1,2-diamine`, `hexane-1,6-diamine` — Nylon-6,6 monomer!). For $2^\\circ$ and $3^\\circ$ amines, treat the **longest carbon chain as parent alkanamine** and attach shorter chains onto Nitrogen using **`N-`** locants (`CH3NHC2H5` = **N-methylethanamine**; `(CH3)3N` = **N,N-dimethylmethanamine**). Under senior groups ($\\ce{-COOH, -CHO}$), `-NH2` drops to prefix **`amino-`**.',
      rapidSummary: [
        '`H2N-(CH2)6-NH2` retains `-e`: **Hexane-1,6-diamine**; $2^\\circ/3^\\circ$ shorter alkyls take **`N-`** locant on the longest chain!',
      ],
    },
    {
      id: 'mod-18-3-2',
      code: '3.2',
      title: 'Aromatic Amines: Aniline (Benzenamine), Toluidines & $N$-Substituted Aryls',
      shortTitle: 'Aniline & Toluidines',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**$\\ce{C6H5NH2}$** is named **aniline** (accepted cleanly in IUPAC alongside **benzenamine**!). Replacing benzene ring hydrogens builds **4-methylbenzenamine (*p*-toluidine)** and **4-bromoaniline**; replacing Nitrogen’s own hydrogens adds **`N-`** locants cleanly generating **$N$-methylaniline** ($N$-methylbenzenamine) and **$N,N$-dimethylbenzenamine**.',
      tables: [
        {
          title: 'NCERT Amine Common vs IUPAC Benchmarks',
          headers: ['Formula', 'Common Name', 'IUPAC Name'],
          rows: [
            { cells: ['$\\ce{CH3-NH-CH2CH3}$', 'Ethylmethylamine', '**$N$-Methylethanamine**'] },
            { cells: ['$\\ce{H2N-(CH2)6-NH2}$', 'Hexamethylenediamine', '**Hexane-1,6-diamine**'] },
            { cells: ['$\\ce{CH2=CH-CH2NH2}$', 'Allylamine', '**Prop-2-en-1-amine**'] },
            { cells: ['$\\ce{p-CH3C6H4NH2}$', '*p*-Toluidine', '4-Methylaniline (4-Methylbenzenamine)'] },
            { cells: ['$\\ce{C6H5N(CH3)2}$', '$N,N$-Dimethylaniline', '**$N,N$-Dimethylbenzenamine**'] },
          ],
        },
      ],
      rapidSummary: [
        'Memorise **Prop-2-en-1-amine** ($\\ce{-NH2}$ beats $\\ce{C=C}$ for C-1 locant!) and **Hexane-1,6-diamine**.',
      ],
    },
  ],
  masterSummary: [
    'Keep terminal -e before di/tri-amine (ethane-1,2-diamine) and assign longest chain as parent alkanamine with N- prefixes.',
    'Aniline is IUPAC-accepted alongside benzenamine; N-substituents precede parent name alphabetically.',
  ],
  revisionChecklist: [
    'Name N-ethyl-N-methylbutan-1-amine, prop-2-en-1-amine, and 4-aminobenzoic acid accurately.',
  ],
};
