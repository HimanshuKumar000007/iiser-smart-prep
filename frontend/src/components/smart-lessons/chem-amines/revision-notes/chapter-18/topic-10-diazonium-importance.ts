import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_10_DIAZONIUM_IMPORTANCE: ChemTopicData = {
  id: 'ch18-topic-10',
  number: 10,
  title: 'Importance of Diazonium Salts in Synthesis of Aromatic Compounds',
  shortTitle: 'Importance in Aromatic Synthesis',
  priority: 'High',
  estimatedMinutes: 10,
  recommendedModulesLabel: '2 Modules (10.1–10.2)',
  syllabusCoverage: [
    'Synthesising Targets Impossible by Direct EAS: **1,3,5-Tribromobenzene**, **m-Bromophenol**, & **1,3-Dibromobenzene**',
    'Unlocking **Aryl Fluorides**, **Iodides**, **Cyanides ($\\ce{ArCN -> ArCOOH}$)** & Isomerically Pure *p*-Halobenzenes',
  ],
  overviewSummary:
    'Demonstrates how diazonium intermediates combine amino +R ortho/para directing power with clean H3PO2/EtOH group erasure to unlock substituted arenes inaccessible via direct electrophilic substitution.',
  modules: [
    {
      id: 'mod-18-10-1',
      code: '10.1',
      title: 'Synthesising "Impossible" Orientations: **1,3,5-Tribromobenzene** & ***m*-Bromophenol**',
      shortTitle: '1,3,5-Tribromo & m-Routes',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Diazonium salts are extraordinary synthetic tools because an amino ($-\\ce{NH2}$) group can direct bromines symmetrically onto **2, 4, and 6** (*o/p*), and THEN be **erased completely to $-\\ce{H}$** via diazotisation + **$\\ce{H3PO2/EtOH}$**! That unlocks **1,3,5-tribromobenzene** (impossible by direct bromination of benzene since Br is $o/p$-directing giving $1,2,4$-!). Likewise, **3-bromophenol (*m*-bromophenol)** cannot arise by brominating phenol ($o/p$)—so route through **$\\ce{PhNO2 ->[\\text{Br2/FeBr3}] m\\text{-}BrC6H4NO2 ->[\\text{Fe/HCl}] m\\text{-}BrC6H4NH2 ->[\\text{NaNO2/HCl}] \\xrightarrow{\\text{warm H2O}} m\\text{-}Bromophenol}$**!',
      diagrams: ['amn-diazonium-aromatic-routes'],
      diagramCaptions: {
        'amn-diazonium-aromatic-routes': 'Step-by-step indirect diazonium syntheses of 1,3,5-tribromobenzene and m-bromophenol impossible via direct EAS.',
      },
      interactiveTool: 'aromatic-retrosynthesis-builder-lab',
      rapidSummary: [
        'Use **$-\\ce{NH2}$** as a temporary **"2,4,6-Directing + Erasable Handle"**: brominate aniline ($\\ce{Br2/H2O}$), diazotise, then erase $-\\ce{N2+}$ cleanly using **$\\ce{H3PO2}$**!',
      ],
    },
    {
      id: 'mod-18-10-2',
      code: '10.2',
      title: 'Unlocking $\\ce{Ar-F}$, $\\ce{Ar-I}$, $\\ce{Ar-CN}$ ($\\to \\ce{ArCOOH}$) & Pure Mono-Halides',
      shortTitle: 'ArF, ArI & Cyanide Conversions',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Direct nucleophilic replacement of aryl $\\ce{C-Cl}$ fails cleanly and direct ring introduction of $-\\ce{F}$, $-\\ce{I}$, or $-\\ce{CN}$ fails or polymerises. Converting aniline ($\\ce{ArNH2} \\leftarrow \\ce{ArNO2}$) into cold $\\ce{ArN2+Cl-}$ serves as a master bridge supplying: **(a) pure $\\ce{Ar-F}$** (Balz–Schiemann $\\ce{HBF4/\\Delta}$), **(b) pure $\\ce{Ar-I}$** (warm $\\ce{KI}$), **(c) $\\ce{Ar-CN}$** (Sandmeyer $\\ce{CuCN} \\xrightarrow{\\text{H3O+}} \\ce{Ar-COOH}$ or $\\xrightarrow{\\text{LiAlH4}} \\ce{Ar-CH2NH2}$), and **(d) *p*-chloroaniline / *m*-chlorotoluene** cleanly separated!',
      traps: [
        {
          id: 'trap-18-10-2',
          trap: 'Attempting to make *m*-dibromobenzene or 1,3,5-tribromobenzene by brominating bromobenzene directly ($\\ce{Br2/FeBr3}$).',
          correction: 'Halogens direct strictly ***ortho/para***; any multi-step *meta*-haloarene or 1,3,5-trihaloarene MUST route through **$-\\ce{NO2} \\to -\\ce{NH2} \\to -\\ce{N2+}$**!',
        },
      ],
      rapidSummary: [
        'Master retrosynthetic hub: **$\\ce{ArNO2 ->[Fe/HCl] ArNH2 ->[NaNO2/HCl] ArN2+Cl- -> ArF / ArI / ArCN / ArOH / ArH}$**!',
      ],
    },
  ],
  masterSummary: [
    'Converting an amine temporarily into N2+ allows direct installation of –F, –I, –CN, –OH, –NO2, or clean removal to –H (H3PO2/EtOH).',
    '1,3,5-Tribromobenzene, 1,3-dibromobenzene, and m-bromophenol exemplify syntheses strictly impossible without diazonium chemistry.',
  ],
  revisionChecklist: [
    'Design 3–4 step syntheses starting from Benzene/Aniline/Nitrobenzene to 1,3,5-tribromobenzene, m-bromophenol, and benzoic acid.',
  ],
};
