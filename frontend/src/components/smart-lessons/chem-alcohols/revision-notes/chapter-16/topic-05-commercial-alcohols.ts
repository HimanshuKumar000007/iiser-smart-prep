import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_COMMERCIAL_ALCOHOLS: ChemTopicData = {
  id: 'ch16-topic-05',
  number: 5,
  title: 'Some Commercially Important Alcohols: Methanol & Ethanol',
  shortTitle: 'Commercial Alcohols',
  priority: 'Medium',
  estimatedMinutes: 8,
  recommendedModulesLabel: '2 Modules (5.1–5.2)',
  syllabusCoverage: [
    'Methanol ("Wood Spirit"): Water Gas Syngas ($\\ce{CO + 2H2}$, $\\ce{ZnO-Cr2O3}$, $573–673\\text{ K}, 200–300\\text{ atm}$) & Blindness Toxicity',
    'Ethanol: Ethene Hydration vs Molasses Fermentation (**Invertase** + **Zymase**, Anaerobic $14\\%$ Ceiling)',
    'Rectified Spirit ($95\\%$ Azeotrope), Absolute Ethanol ($100\\%$) & Denatured Alcohol ($\\ce{CuSO4}$ + Pyridine)',
  ],
  overviewSummary:
    'Covers NCERT industrial routes and biochemical/medical realities of methanol ("wood spirit") and ethanol fermentation, rectified azeotropes, and denaturation.',
  modules: [
    {
      id: 'mod-16-5-1',
      code: '5.1',
      title: 'Methanol ("Wood Spirit"): Syngas Catalysis & Optic Nerve Toxicity',
      shortTitle: 'Methanol & Syngas',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Historically called **wood spirit** (from destructive distillation of wood), **methanol ($\\ce{CH3OH}$)** is today manufactured almost entirely by catalytic hydrogenation of **carbon monoxide (water gas syngas)** over **$\\ce{ZnO-Cr2O3}$ catalyst at $200–300\\text{ atm}$ pressure and $573–673\\text{ K}$**. Colourless, $337\\text{ K}$ boiling liquid completely miscible with water, methanol is **acutely poisonous**: hepatic alcohol dehydrogenase oxidises it into **formaldehyde ($\\ce{HCHO}$) and formic acid ($\\ce{HCOOH}$)**, coagulating cell protoplasm—tiny doses induce **blindness** and larger doses cause death.',
      diagrams: ['alc-methanol-ethanol-industry'],
      diagramCaptions: {
        'alc-methanol-ethanol-industry': 'Industrial CO + 2H2 synthesis of toxic methanol vs enzymatic molasses fermentation to rectified/denatured ethanol.',
      },
      chemicalEquations: [
        {
          id: 'eq-16-5-1',
          title: 'Catalytic Syngas Hydrogenation to Methanol',
          ce: 'CO + 2H2 ->[\\text{ZnO-Cr2O3, 200-300 atm, 573-673 K}] CH3OH',
        },
      ],
      rapidSummary: [
        'Methanol catalyst: **$\\ce{ZnO-Cr2O3}$**; industrial uses include paints/varnishes solvent and **formaldehyde ($\\ce{HCHO}$)** production.',
      ],
    },
    {
      id: 'mod-16-5-2',
      code: '5.2',
      title: 'Ethanol: Fermentation Enzymes (Invertase & Zymase), Azeotrope & Denaturation',
      shortTitle: 'Fermentation & Denaturation',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Industrially obtained by hydration of ethene or anaerobic **yeast fermentation of molasses / starch**: **(1) Invertase** splits sucrose into glucose + fructose; **(2) Zymase** converts hexoses anaerobically to **ethanol + $\\ce{CO2}$**. **Air ($\\ce{O2}$) must be excluded**, else aerobic Acetobacter oxidises ethanol to sour **ethanoic acid (vinegar)**; yeast itself stops fermenting once ethanol hits $\\sim 14\\%$. Simple fractional distillation stops at a constant-boiling **$95\\%$ ethanol / $5\\%$ water azeotrope (rectified spirit)**. Adding **$\\ce{CuSO4}$ (blue colour)** + **pyridine (foul odour)** or methanol renders industrial spirit **denatured** (unfit for drinking).',
      chemicalEquations: [
        {
          id: 'eq-16-5-2',
          title: 'Two-Step Enzymatic Fermentation of Molasses',
          ce: 'C12H22O11 + H2O ->[\\text{Invertase}] C6H12O6 + C6H12O6; \\qquad C6H12O6 ->[\\text{Zymase}] 2C2H5OH + 2CO2 ^',
        },
      ],
      traps: [
        {
          id: 'trap-16-5-2',
          trap: 'Saying yeast ferments sugar into $100\\%$ pure ethanol directly or that fractional distillation breaks the $95\\%$ rectified spirit azeotrope.',
          correction: 'Yeast zymase dies past **$\\sim 14\\%$ ethanol**; ordinary distillation peaks at **$95\\%$ rectified spirit** (needs benzene/CaO drying for $100\\%$ absolute alcohol!).',
        },
      ],
      rapidSummary: [
        '**Invertase** splits sucrose $\\to$ **Zymase** generates EtOH anaerobically; **Denatured spirit** = ethanol + **$\\ce{CuSO4}$** + **pyridine** (and/or $\\ce{CH3OH}$).',
      ],
    },
  ],
  masterSummary: [
    'Methanol (CO + 2H2 over ZnO–Cr2O3 at 573–673 K, 200–300 atm) causes blindness by oxidising to HCHO/HCOOH.',
    'Molasses fermentation employs Invertase then Zymase anaerobically; ethanol forms a 95% water azeotrope (rectified spirit).',
  ],
  revisionChecklist: [
    'Distinguish roles of Invertase vs Zymase, why air ruins fermentation, and which additives denature ethanol.',
  ],
};
