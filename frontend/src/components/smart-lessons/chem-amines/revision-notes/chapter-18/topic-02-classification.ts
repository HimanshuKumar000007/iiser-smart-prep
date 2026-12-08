import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_CLASSIFICATION: ChemTopicData = {
  id: 'ch18-topic-02',
  number: 2,
  title: 'Classification of Amines: $1^\\circ, 2^\\circ, 3^\\circ$, Simple vs Mixed & Aryl vs Alkyl',
  shortTitle: 'Classification',
  priority: 'Medium',
  estimatedMinutes: 5,
  recommendedModulesLabel: '1 Module (2.1)',
  syllabusCoverage: [
    'Degree Definition by Replaced Ammonia Hydrogens ($1^\\circ\\;\\ce{RNH2}$, $2^\\circ\\;\\ce{R2NH}$, $3^\\circ\\;\\ce{R3N}$)',
    'Simple vs Mixed ($R \\ne R\\prime$) Secondary/Tertiary Amines',
    'Aliphatic Alkylamines vs Aromatic Arylamines ($\\ce{ArNH2}$ vs $\\ce{ArCH2NH2}$ Benzylamine Trap!)',
  ],
  overviewSummary:
    'Separates amine degree strictly by carbon count bonded directly to nitrogen—never on carbon like alcohols/halides—and distinguishes aromatic arylamines from aliphatic benzylamines.',
  modules: [
    {
      id: 'mod-18-2-1',
      code: '2.1',
      title: 'Amine Degree ($1^\\circ, 2^\\circ, 3^\\circ$), Simple/Mixed & Alkyl vs Aryl Traps',
      shortTitle: 'Degree & Alkyl vs Aryl',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Unlike alcohols or haloalkanes (which count carbons attached to $\\ce{C-X}$), **amine degree counts alkyl/aryl groups attached directly to NITROGEN**: $1^\\circ$ replaces one $\\ce{H}$ ($\\ce{R-NH2}$), $2^\\circ$ replaces two ($\\ce{R2NH}$), and $3^\\circ$ replaces three ($\\ce{R3N}$). Thus ***tert*-butylamine ($\\ce{(CH3)3C-NH2}$) is STRICTLY a $1^\\circ$ AMINE**! Secondary and tertiary amines subdivide into **simple** (identical groups) or **mixed** (unlike groups). Likewise, **arylamines** bond $\\ce{-NH2}$ straight onto benzene ($\\ce{PhNH2}$), whereas **benzylamine ($\\ce{PhCH2NH2}$)** holds an $sp^3$ carbon linker and reacts chemically as an aliphatic amine!',
      traps: [
        {
          id: 'trap-18-2-1',
          trap: 'Calling **$(\\ce{CH3})_3\\ce{C-NH2}$** a $3^\\circ$ amine OR calling **benzylamine ($\\ce{PhCH2NH2}$)** an arylamine.',
          correction: '$\\ce{(CH3)3C-NH2}$ attaches Nitrogen to ONE carbon $\\implies$ **$1^\\circ$ amine** (passes Carbylamine!). $\\ce{PhCH2NH2}$ isolates N on $sp^3$ $\\ce{CH2}$ $\\implies$ basicity ($9.33$) behaves **aliphatic**, not like aniline!',
        },
      ],
      rapidSummary: [
        'Count bonds straight to **N atom** ($t\\text{-BuNH}_2 = 1^\\circ$!); keep **$\\ce{Ar-NH2}$ (aryl)** distinct from **$\\ce{Ar-CH2-NH2}$ (benzyl aliphatic)**.',
      ],
    },
  ],
  masterSummary: [
    'Amine degree equals the number of carbon substituents directly bonded to Nitrogen.',
    '(CH3)3CNH2 is 1° amine and Benzylamine is an aliphatic-like 1° amine.',
  ],
  revisionChecklist: [
    'Classify tert-butylamine, N-methylaniline, diphenylamine, and benzylamine strictly into 1°/2°/3° & alkyl/aryl.',
  ],
};
