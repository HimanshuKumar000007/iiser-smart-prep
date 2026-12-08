import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_NOMENCLATURE: ChemTopicData = {
  id: 'ch15-topic-02',
  number: 2,
  title: 'Nomenclature of Haloalkanes & Haloarenes',
  shortTitle: 'Nomenclature',
  priority: 'Medium',
  estimatedMinutes: 10,
  recommendedModulesLabel: '3 Modules (2.1–2.3)',
  syllabusCoverage: [
    'Common Names (Alkyl Halide / *sec*, *tert*, *iso*, *neo*) vs IUPAC Prefixes (`halo-`)',
    'Geminal (*Alkylidene Dihalide*) vs Vicinal (*Alkylene Dihalide*) Common Names',
    'Allylic, Vinylic, Benzylic & Poly-Substituted Haloarene IUPAC Numbering',
  ],
  overviewSummary:
    'Contrasts trivial alkyl/alkylidene/alkylene halide names cleanly against strict IUPAC prefix-locant assembly.',
  modules: [
    {
      id: 'mod-15-2-1',
      code: '2.1',
      title: 'Common Alkyl Halide Names vs IUPAC Prefix Numbering',
      shortTitle: 'Alkyl Halide Names',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Halogens **never** take an IUPAC suffix — they strictly enter as **prefixes (`fluoro-`, `chloro-`, `bromo-`, `iodo-`)** ranked equally with alkyl branches under lowest-locant and alphabetical rules! In trivial naming, `(CH₃)₃C–CH₂Br` is **neopentyl bromide** (IUPAC: **1-bromo-2,2-dimethylpropane**).',
      rapidSummary: [
        'Bromo beats chloro and ethyl beats methyl alphabetically; remember `iso-` and `neo-` sort alphabetically (`b` in *tert*-butyl vs `i` in isobutyl)!',
      ],
    },
    {
      id: 'mod-15-2-2',
      code: '2.2',
      title: 'Geminal (Ethylidene) vs Vicinal (Ethylene) Trivial Dihalides',
      shortTitle: 'Dihalide Common Names',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Gem-dihalides carry trivial suffix **"-ylidene dihalide"**, whereas vic-dihalides take **"-ylene dihalide"**! Thus **$\\ce{CH3CHCl2}$** is common **ethylidene chloride** (IUPAC `1,1-dichloroethane`), while **$\\ce{ClCH2CH2Cl}$** is **ethylene dichloride** (IUPAC `1,2-dichloroethane`).',
      tables: [
        {
          title: 'NCERT Common vs IUPAC Haloalkane Pairings',
          headers: ['Formula', 'Common Name', 'IUPAC Name'],
          rows: [
            { cells: ['$\\ce{CH3CHCl2}$', 'Ethylidene chloride (gem)', '1,1-Dichloroethane'] },
            { cells: ['$\\ce{ClCH2CH2Cl}$', 'Ethylene dichloride (vic)', '1,2-Dichloroethane'] },
            { cells: ['$\\ce{(CH3)2CHCH2Br}$', 'Isobutyl bromide', '1-Bromo-2-methylpropane'] },
            { cells: ['$\\ce{CH2=CHCl}$', 'Vinyl chloride', 'Chloroethene'] },
            { cells: ['$\\ce{CH2=CHCH2Br}$', 'Allyl bromide', '3-Bromoprop-1-ene (Double bond gets 1!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Notice in **3-bromoprop-1-ene** (allyl bromide), $\\ce{C=C}$ outranks halo prefix $-\\ce{Br}$ for locant 1!',
      ],
    },
    {
      id: 'mod-15-2-3',
      code: '2.3',
      title: 'Haloarene Locant Vectors & Symmetrical Polyhaloarenes',
      shortTitle: 'Haloarene Naming',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For monohaloarenes, common and IUPAC names coincide (**chlorobenzene**, **bromobenzene**). For disubstituted rings, common uses *o/m/p* while IUPAC prefers **1,2-**, **1,3-**, **1,4-**; trisubstituted rings drop *o/m/p* and follow lowest locant vectors (**1,3,5-tribromobenzene** = common *sym*-tribromobenzene).',
      rapidSummary: [
        'If $-\\ce{CH3}$ co-exists on a benzene ring (e.g. *o*-chlorotoluene), IUPAC name **1-chloro-2-methylbenzene** uses `(1,2)` lowest alphabetical C-1 unless `toluene` retained base (`2-chlorotoluene`) is specified.',
      ],
    },
  ],
  masterSummary: [
    'Halogens are ALWAYS prefixes (`halo-`) equal in numbering weight to alkyl substituents; C=C and functional groups take lower numbers.',
    'Geminal = alkylidene dihalide; Vicinal = alkylene dihalide.',
  ],
  revisionChecklist: [
    'Double-check `allyl bromide` $\\to$ `3-bromoprop-1-ene` (double bond gets position 1, NOT Br!).',
  ],
};
