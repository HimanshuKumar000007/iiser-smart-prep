import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_DIAZONIUM_PREP: ChemTopicData = {
  id: 'ch18-topic-07',
  number: 7,
  title: 'Method of Preparation & Stability of Diazonium Salts',
  shortTitle: 'Diazonium Prep',
  priority: 'High',
  estimatedMinutes: 8,
  recommendedModulesLabel: '2 Modules (7.1–7.2)',
  syllabusCoverage: [
    'Cold Ice-Bath **Diazotisation**: $\\ce{ArNH2 + NaNO2 + 2 HCl}$ at **$273–278\\text{ K}$** & Excess Mineral Acid Role',
    'Resonance Stabilisation of Arenediazonium Ion ($\\ce{C6H5-N2+}$) vs Instant Decomposition of Alkyl Diazonium ($\\ce{R-N2+}$)',
  ],
  overviewSummary:
    'Details cold 273–278 K diazotisation stoichiometry, why excess acid stops unwanted self-coupling, and why aryl diazonium salts survive while alkyl diazonium ions collapse immediately.',
  modules: [
    {
      id: 'mod-18-7-1',
      code: '7.1',
      title: 'Diazotisation at $273–278\\text{ K}$ & Stoichiometric Role of Excess Acid',
      shortTitle: 'Cold Diazotisation',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dissolving **primary aromatic amine (aniline)** in excess aqueous mineral acid and adding ice-cold **aqueous sodium nitrite ($\\ce{NaNO2}$) strictly at $273–278\\text{ K}$ ($0–5^\\circ\\text{C}$)** generates **benzenediazonium chloride ($\\ce{C6H5N2+Cl-}$)** (**Diazotisation**, Peter Griess). Notice **2+ moles of HCl per mole of aniline**: 1 mol forms anilinium salt, a 2nd mol liberates $\\ce{HNO2}$ from $\\ce{NaNO2}$, and excess free acid keeps unprotonated free aniline low preventing premature **diazoamino coupling** ($\\ce{Ar-N=N-NH-Ar}$). Warm above $283\\text{ K}$ and it hydrolyses straight into phenol + $\\ce{N2}$!',
      diagrams: ['amn-diazonium-prep-reactions'],
      diagramCaptions: {
        'amn-diazonium-prep-reactions': 'Cold diazotisation conditions contrasted with complete N2-loss displacement pathways on ArN2+Cl−.',
      },
      chemicalEquations: [
        {
          id: 'eq-18-7-1',
          title: 'Balanced Ice-Cold Diazotisation of Aniline',
          ce: 'C6H5NH2 + NaNO2 + 2 HCl ->[\\text{273-278 K}] C6H5N2+Cl- + NaCl + 2 H2O',
        },
      ],
      rapidSummary: [
        'Because benzenediazonium chloride breaks down briskly on storage, it is **prepared fresh and used immediately** in situ!',
      ],
    },
    {
      id: 'mod-18-7-2',
      code: '7.2',
      title: 'Why Arenediazonium Salts Survive Cold While Alkyl Diazonium Ions Explode to $\\ce{N2}$',
      shortTitle: 'ArN2+ vs RN2+ Stability',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alkyl diazonium ions ($\\ce{R-N2+}$) are vanishingly unstable even at $273\\text{ K}$, collapsing immediately into carbocations + $\\ce{N2 \\uparrow} \\to \\ce{R-OH}$ / alkenes. In contrast, **arenediazonium ions ($\\ce{C6H5-N+}\\equiv\\ce{N:}$) disperse positive charge across the ortho & para benzene ring carbons via $+\\pi$ resonance**, shortening/strengthening the $\\ce{C-N}$ link enough to survive reliably at $0–5^\\circ\\text{C}$ in aqueous solution!',
      rapidSummary: [
        'Resonance spread of positive charge into benzene ring keeps **$\\ce{Ar-N2+}$ stable at $273–278\\text{ K}$** where $\\ce{R-N2+}$ instantly loses $\\ce{N2}$!',
      ],
    },
  ],
  masterSummary: [
    'Keep ArNH2 + NaNO2 + excess HCl strictly between 273–278 K to avoid phenol hydrolysis or unwanted self-coupling.',
    'Ring π-resonance stabilises ArN2+ ions cleanly relative to transient R–N2+.',
  ],
  revisionChecklist: [
    'Explain both reasons why temperature > 283 K and insufficient HCl spoil diazonium salt yield.',
  ],
};
