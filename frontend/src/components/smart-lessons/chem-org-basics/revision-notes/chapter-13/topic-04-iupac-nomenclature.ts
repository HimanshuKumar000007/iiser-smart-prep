import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_IUPAC_NOMENCLATURE: ChemTopicData = {
  id: 'ch13-topic-04',
  number: 4,
  title: 'IUPAC Nomenclature of Organic Compounds',
  shortTitle: 'IUPAC Naming',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '5 Modules (4.1–4.5)',
  syllabusCoverage: [
    'Principal Chain Selection: Principal FG > Multiple Bonds > Longest Chain > Most Substituents',
    'Lowest Set of Locants Rule (First Point of Difference, NOT Minimum Sum!)',
    'Alphabetical Citation Rules: Ignore di-/tri-/sec-/tert-, Keep iso-/neo-/cyclo-',
    'Polyfunctional Compounds Priority Ladder & Cyclic/Aromatic Naming Rules',
    'Special Suffixes (carbaldehyde, carboxylic acid, carbonitrile) for Direct Ring Attachments',
  ],
  overviewSummary:
    'Deconstructs IUPAC systematic naming from carbon-skeleton selection and lowest-locant comparison to polyfunctional suffix priority, alphabetical ties, and substituted benzene/alicyclic systems.',
  modules: [
    {
      id: 'mod-13-4-1',
      code: '4.1',
      title: 'IUPAC Name Assembly & Carbon Chain Selection Hierarchy',
      shortTitle: 'Chain Selection',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Every systematic IUPAC name builds strictly in order: **Secondary Prefix(es) (Substituents) + Primary Prefix (cyclo) + Word Root + Primary Suffix (-an/-en/-yn) + Secondary Suffix (Principal Functional Group)**. Never pick a longer chain if it drops the principal functional group or maximum double/triple bonds!',
      diagrams: ['org-iupac-priority-locants'],
      diagramCaptions: {
        'org-iupac-priority-locants': 'IUPAC 4-part assembly template, NCERT priority stack, and lowest first-difference locant rule.',
      },
      keyPoints: [
        {
          id: 'kp-13-4-1a',
          text: '**Chain Tiebreakers:** (1) Contains principal functional group $\\to$ (2) Maximum multiple bonds ($\\ce{C=C}$/$\\ce{C#C}$) $\\to$ (3) Maximum number of carbons $\\to$ (4) Maximum substituent branches.',
        },
        {
          id: 'kp-13-4-1b',
          text: 'Drop terminal `-e` of primary suffix `-ane`/`-ene`/`-yne` ONLY before vowel suffixes (`-ol`, `-al`, `-oic acid`), keeping it before consonant multipliers (`-diol`, `-dinitrile`).',
        },
      ],
      rapidSummary: [
        'Chain priority order: Principal FG $\\gg$ Max $\\ce{C=C}$/$\\ce{C#C}$ $\\gg$ Longest C chain $\\gg$ Max branches.',
      ],
    },
    {
      id: 'mod-13-4-2',
      code: '4.2',
      title: 'Lowest Set of Locants & Alphabetical Tiebreakers',
      shortTitle: 'Locants & Alphabet',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Compare locant lists term-by-term from lowest to highest: whichever sequence wins at the **first point of difference** is correct — **NEVER use sum of locants** (sum fails on branched heptanes/octanes)! Only when bidirectional locant sets match identically does alphabetical order decide C-1.',
      tables: [
        {
          title: 'Alphabetical Ordering Prefixes Trap Table',
          headers: ['Prefix / Multiplier', 'Counted in Alphabetical Sort?', 'Compare Letter Example'],
          rows: [
            { cells: ['`di-`, `tri-`, `tetra-`', 'NO (simple multipliers)', 'compare **e**thyl before di**m**ethyl (`e < m`)'] },
            { cells: ['`sec-`, `tert-` (hyphenated)', 'NO (ignore italicized prefix)', '**b**utyl in *tert*-butyl (`b`)'] },
            { cells: ['`iso-`, `neo-`, `cyclo-`', 'YES (part of root name)', '**i**sopropyl (`i`), **n**eopentyl (`n`), **c**yclohexyl (`c`)'] },
            { cells: ['`bis-`, `tris-` (complex)', 'First letter of complex unit', 'complex `1-(dimethylamino)ethyl` sorts at `d`'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-13-4-2',
          title: 'First Point of Difference Beat Locant Sum',
          prompt: 'Which numbering wins for a 9-carbon alkane with methyls at `(2, 7, 8)` vs `(2, 3, 8)` or `(2, 7, 8)` vs `(3, 4, 9)`?',
          steps: [
            'Notice $(2 + 7 + 8 = 17)$ vs $(3 + 4 + 9 = 16)$: naive sum would pick $(3, 4, 9)$!',
            'Compare sorted first difference: $2 < 3$, so **2,7,8-trimethylnonane** is the ONLY legal IUPAC name.',
            'Between $(2, 7, 8)$ and $(2, 3, 8)$: first index ties at $2$; second index gives $3 < 7$, so **2,3,8** wins.',
          ],
          finalAnswerLatex: '(2,7,8) < (3,4,9) \\text{ because } 2 < 3 \\text{ at position 1!}',
          takeaway: 'Eliminate "lowest sum rule" from your vocabulary — compare locant vectors index-by-index!',
        },
      ],
      rapidSummary: [
        'Compare locant tuples left-to-right; ignore `di/tri/sec/tert` when alphabetising, keep `iso/neo/cyclo`!',
      ],
    },
    {
      id: 'mod-13-4-3',
      code: '4.3',
      title: 'Unsaturated Ene–Yne Ties & Functional Group Priority Stack',
      shortTitle: 'Priority Hierarchy',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When a molecule holds both $\\ce{C=C}$ and $\\ce{C#C}$ with **identical** lowest locants from either end, the **double bond (`-ene`) beats the triple bond (`-yne`)** strictly alphabetically (`pent-1-en-4-yne`)! Across multiple functional groups, ONLY the **highest-priority group** takes the suffix while all others convert to prefixes.',
      interactiveTool: 'iupac-polyfunctional-builder-lab',
      keyPoints: [
        {
          id: 'kp-13-4-3a',
          text: '**Priority Descent:** $\\ce{-COOH > -SO3H > -COOR > -COCl > -CONH2 > -CN > -CHO > >C=O > -OH > -NH2 > C=C / C#C}$.',
        },
        {
          id: 'kp-13-4-3b',
          text: '**Always Prefix-Only Substituents:** Halogens ($\\ce{-F, -Cl, -Br, -I}$), Nitro ($\\ce{-NO2}$), Alkoxy ($\\ce{-OR}$), Nitroso ($\\ce{-NO}$), Alkyl/Aryl never receive a principal suffix.',
        },
        {
          id: 'kp-13-4-3c',
          text: '**Aldehyde vs Ketone Prefix (`formyl-` vs `oxo-`):** If the $\\ce{-CHO}$ carbon is part of a ring/sidechain outside the main chain, use `formyl-`; if its carbon lies at the end of the principal chain (or ketone `>C=O`), use `oxo-`.',
        },
      ],
      rapidSummary: [
        'Ene vs yne: lowest locants first regardless of type; double bond wins ONLY on exact locant tie!',
      ],
    },
    {
      id: 'mod-13-4-4',
      code: '4.4',
      title: 'Ring vs Chain Tiebreakers & Direct-Ring Suffixes',
      shortTitle: 'Cyclic & Direct-Ring',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For simple alicyclic–alkyl hydrocarbons, the parent is whichever has **more carbons** (or carries a functional group / unsaturation!). When a carbon-containing principal group ($\\ce{-COOH, -CHO, -CN, -CONH2, -COCl}$) attaches **directly** to an alicyclic ring, its carbon stays OUTSIDE the ring root and invokes special suffixes: `-carboxylic acid`, `-carbaldehyde`, `-carbonitrile`.',
      keyPoints: [
        {
          id: 'kp-13-4-4a',
          text: '$\\ce{C6H11-COOH}$ is **cyclohexanecarboxylic acid** (not cyclohexylmethanoic acid); $\\ce{C6H11-CHO}$ is **cyclohexanecarbaldehyde**.',
        },
        {
          id: 'kp-13-4-4b',
          text: 'For symmetrical **1,3,5-tri-acids** ($\\ce{HOOC-CH2-CH(COOH)-CH2-COOH}$), all three $\\ce{-COOH}$ carbons stay uncounted so **propane-1,2,3-tricarboxylic acid** treats all three uniformly!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Direct ring attachment: `-carbaldehyde`, `-carboxylic acid`, `-carbonitrile`; **1-methylpropyl vs 1-propylcyclohexane**: more carbons = parent.',
      ],
    },
    {
      id: 'mod-13-4-5',
      code: '4.5',
      title: 'Substituted Benzene Derivatives & Common Root Precedence',
      shortTitle: 'Aromatic Naming',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Disubstituted benzenes follow lowest locant pairs (`1,2-` ortho, `1,3-` meta, `1,4-` para); trisubstituted benzenes NEVER use `o/m/p` and follow strictly numbered locants. Recognized retained bases (`phenol`, `aniline`, `benzoic acid`, `benzaldehyde`, `anisole`, `toluene`) fix `C-1` **unless** a higher-priority group outranks them.',
      workedExamples: [
        {
          id: 'ex-13-4-5',
          title: 'NCERT Trap: 1-Chloro-2,4-dinitrobenzene vs 2-Chloro-1-methyl-4-nitrobenzene',
          prompt: 'Number a benzene ring bearing `–CH₃`, `–Cl`, and `–NO₂` at positions 1, 2, 4 relative to each other (`2-chloro-1-methyl-4-nitrobenzene` vs `1-chloro...`).',
          steps: [
            'None of `–CH₃`, `–Cl`, `–NO₂` triggers a special IUPAC functional suffix (all are prefixes; wait: NCERT treats `toluene` vs lowest alphabetical `(1,2,4)` cleanly!).',
            'In strict IUPAC systematic numbering for non-retained prefix sets (`Cl, CH3, NO2`), the lowest locant set `(1, 2, 4)` ties two paths (`CH3` at 1 → `1,2,4` as `2-chloro-1-methyl-4-nitrobenzene`, or `Cl` at 1 → `1-chloro-2-methyl-5-nitrobenzene` `(1,2,5)`!).',
            'Since $(1, 2, 4) < (1, 2, 5)$ at the third locant, start at `methyl` (or `nitro` if reversed): Wait — `4-chloro-1-methyl-2-nitro`? Lowest set `(1, 2, 4)` around `1,2,4` beats `(1, 2, 5)` and `(1, 3, 4)`! Alphabetical tie then checks identical locants: in `1-chloro-2,4-dinitrobenzene`, `(1,2,4)` assigns `1` to `Cl` (`c < n`) rather than starting at `nitro` to get `(1,2,4)`.',
          ],
          finalAnswerLatex: '\\text{Always pick lowest locant vector } (1,2,4) \\text{ BEFORE alphabetical choice!}',
          takeaway: 'Even in disubstituted/trisubstituted benzene, never violate lowest locant set for `toluene` or alphabetical precedence.',
        },
      ],
      rapidSummary: [
        'In `2-chloro-4-nitroaniline`, `–NH₂` fixes C-1 because `aniline` carries a higher-priority functional base than `–Cl`/`–NO₂`.',
      ],
    },
  ],
  masterSummary: [
    'Use First Point of Difference for locants, never sum of locants.',
    'Special cyclic suffixes (`-carbaldehyde`, `-carboxylic acid`, `-carbonitrile`) apply whenever the carbon-group bonds directly to a ring.',
    'Ene beats Yne ONLY when locant sets from either chain end are strictly identical.',
  ],
  revisionChecklist: [
    'Drill NCERT priority ladder from `–COOH` down to `–NH₂` plus always-prefix groups (`–X, –OR, –NO₂`).',
    'Verify why `2,3,5-trimethylhexane` beats `2,4,5-trimethylhexane`.',
  ],
};
