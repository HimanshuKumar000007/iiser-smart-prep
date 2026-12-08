import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_NOMENCLATURE: ChemTopicData = {
  id: 'ch16-topic-02',
  number: 2,
  title: 'IUPAC & Common Nomenclature of Alcohols, Phenols and Ethers',
  shortTitle: 'Nomenclature',
  priority: 'Medium',
  estimatedMinutes: 9,
  recommendedModulesLabel: '2 Modules (2.1–2.2)',
  syllabusCoverage: [
    'Alcohol Suffix (`-ol`), Lowest Hydroxyl Locant & Polyhydric Retention of Terminal `-e` (`ethane-1,2-diol`)',
    'Common vs IUPAC Phenol Benchmarks: *o/m/p*-Cresols, Catechol, Resorcinol & Hydroquinone',
    'Ether IUPAC **Alkoxyalkane** Rule (Shorter Alkyl = `-oxy` Prefix) & Special Aromatic Anisole / Phenetole Names',
  ],
  overviewSummary:
    'Covers every high-yield IUPAC naming trap across cyclic/polyhydric alcohols, benzene-diols (catechol, resorcinol, quinol), and alkoxyalkane ether locants.',
  modules: [
    {
      id: 'mod-16-2-1',
      code: '2.1',
      title: 'IUPAC & Common Naming: Cyclic/Polyhydric Alcohols & Dihydric Phenols',
      shortTitle: 'Alcohols & Benzenediols',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For alcohols, choose the longest chain carrying the $\\ce{-OH}$ carbon, assign **lowest locant to $\\ce{-OH}$** (beating double/triple bonds and halogens: $\\ce{CH2=CH-CH2OH}$ = **prop-2-en-1-ol**!), drop `-e` before `-ol`, YET **retain `-e`** before consonant suffixes (`ethane-1,2-diol`, `propane-1,2,3-triol`). In cyclic alcohols the $\\ce{-OH}$ carbon is ALWAYS C-1! For phenols, memorise NCERT’s iconic common names strictly tested on IAT: **cresol** (methylphenol), **catechol** (1,2-diol), **resorcinol** (1,3-diol), and **hydroquinone/quinol** (1,4-diol).',
      tables: [
        {
          title: 'NCERT Common vs IUPAC Reference Dictionary',
          headers: ['Formula', 'Common / Trivial Name', 'Strict IUPAC Name'],
          rows: [
            { cells: ['$\\ce{HOCH2CH2OH}$', 'Ethylene glycol', '**Ethane-1,2-diol**'] },
            { cells: ['$\\ce{HOCH2CH(OH)CH2OH}$', 'Glycerol / Glycerine', '**Propane-1,2,3-triol**'] },
            { cells: ['$\\ce{1,2-C6H4(OH)2}$', '**Catechol**', 'Benzene-1,2-diol'] },
            { cells: ['$\\ce{1,3-C6H4(OH)2}$', '**Resorcinol**', 'Benzene-1,3-diol'] },
            { cells: ['$\\ce{1,4-C6H4(OH)2}$', '**Hydroquinone** (Quinol)', 'Benzene-1,4-diol'] },
          ],
        },
      ],
      rapidSummary: [
        'Alphabetical memory cue for benzene-diols ($1,2 / 1,3 / 1,4$): **C-R-H** (**C**atechol, **R**esorcinol, **H**ydroquinone) goes smoothly down $2 \\to 3 \\to 4$!',
      ],
    },
    {
      id: 'mod-16-2-2',
      code: '2.2',
      title: 'Ether Nomenclature: Alkoxyalkane Parents, Anisole & Phenetole',
      shortTitle: 'Ether Alkoxyalkanes',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In IUPAC nomenclature, ethers are NOT primary suffix functional groups; instead, they name strictly as **alkoxyalkanes**, attaching **-oxy onto the SHORTER (or simpler) alkyl group** while treating the longer chain as parent alkane ($\\ce{CH3OC3H7} =$ **1-methoxypropane**, NEVER propoxymethane!). Common names list alkyl groups alphabetically + `ether` (ethyl methyl ether). Aromatic **$\\ce{C6H5OCH3}$** is universally accepted in IUPAC as **Anisole** (methoxybenzene), and $\\ce{C6H5OC2H5}$ as **Phenetole** (ethoxybenzene).',
      traps: [
        {
          id: 'trap-16-2-2',
          trap: 'Naming $\\ce{(CH3)2CH-O-CH2CH3}$ as 2-ethoxypropane or calling $\\ce{CH3-O-C6H13}$ hexyloxymethane.',
          correction: 'Wait—check parent length carefully! In $\\ce{(CH3)2CH-O-CH2CH3}$, propane ($3\\text{ C}$) IS longer than ethyl ($2\\text{ C}$), so **2-ethoxypropane** IS right! Whereas $\\ce{CH3-O-C6H13}$ pairs methoxy ($1\\text{ C}$) on hexane ($6\\text{ C}$) $\\implies$ **1-methoxyhexane**!',
        },
      ],
      rapidSummary: [
        'Keep the **longest carbon chain as alkane parent** and attach the smaller alkyl chain cleanly as **$R\\text{O}-$ alkoxy substituent**.',
      ],
    },
  ],
  masterSummary: [
    'Drop terminal -e only before vowels (-ol), NEVER before di/tri consonants (ethane-1,2-diol, propane-1,2,3-triol).',
    'Memorise 1,2 Catechol, 1,3 Resorcinol, 1,4 Quinol, and always assign alkoxy prefix to the shorter alkyl chain.',
  ],
  revisionChecklist: [
    'Name glycerol, catechol, resorcinol, anisole, phenetole, and 2-ethoxy-1,1-dimethylcyclohexane cleanly.',
  ],
};
