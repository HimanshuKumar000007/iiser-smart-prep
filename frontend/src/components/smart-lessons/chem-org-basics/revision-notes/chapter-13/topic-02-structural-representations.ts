import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_STRUCTURAL_REPRESENTATIONS: ChemTopicData = {
  id: 'ch13-topic-02',
  number: 2,
  title: 'Structural Representations & Degree of Unsaturation',
  shortTitle: 'Formulas & IHD',
  priority: 'High',
  estimatedMinutes: 12,
  recommendedModulesLabel: '3 Modules (2.1–2.3)',
  syllabusCoverage: [
    'Complete, Condensed ($(\\ce{CH2})_n$) & Bond-Line Structural Formulas',
    '3D Representations: Solid-Wedge, Dashed-Wedge, Fischer, Sawhorse & Newman Projections',
    'Degree of Unsaturation / Index of Hydrogen Deficiency (IHD / DBE) with Heteroatoms',
  ],
  overviewSummary:
    'Translates rapidly between complete, condensed, bond-line, and 3D structural projections while mastering Index of Hydrogen Deficiency (IHD) calculations to deduce rings and π bonds.',
  modules: [
    {
      id: 'mod-13-2-1',
      code: '2.1',
      title: 'Complete, Condensed & Bond-Line Structural Formulas',
      shortTitle: '2D Structural Notations',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **complete structure** shows every covalent dash (`–`, `=`, `≡`) explicitly. **Condensed formulas** omit single dashes and pack identical repeat chains into subscripts like $\\ce{CH3(CH2)4CH3}$, while **bond-line notation** strips out carbon symbols and all C–H hydrogens, showing zig-zag carbon junctions.',
      keyPoints: [
        {
          id: 'kp-13-2-1a',
          text: 'Every terminal tip, sharp bend, or vertex in a bond-line drawing stands for a carbon bearing enough implicit hydrogens to satisfy tetravalence ($4 - \\text{explicit lines}$).',
        },
        {
          id: 'kp-13-2-1b',
          text: '**Crucial exception:** Hydrogens bonded to **heteroatoms** ($\\ce{-OH, -NH2, -SH, -COOH, -CHO}$) are **never** omitted in bond-line formulas!',
        },
      ],
      traps: [
        {
          id: 'trap-13-2-1',
          trap: 'Misreading a vertex carrying a functional group (e.g., $\\ce{-Br}$ at the end of a zig-zag stick) as having a CH₂ carbon at the bromine tip.',
          correction: 'The bond terminates ON the hetero-atom symbol Br, so only carbon bends/unlabelled ends carry C atoms.',
        },
      ],
      rapidSummary: [
        'Zig-zag vertices = C atoms; heteroatoms ($\\ce{O, N, S, X}$) & attached H stay explicitly written.',
      ],
    },
    {
      id: 'mod-13-2-2',
      code: '2.2',
      title: '3D Wedge–Dash, Newman, Sawhorse & Fischer Conventions',
      shortTitle: '3D Projections',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Tetrahedral carbon lies in three dimensions: **solid wedges** jut toward the viewer, **dashed wedges** recede away from the viewer, and **normal lines** lie inside the paper plane. Staggered vs eclipsed conformations appear cleanly in **Newman** and **Sawhorse** views.',
      diagrams: ['org-structural-wedge-projections'],
      diagramCaptions: {
        'org-structural-wedge-projections': 'Comparison across condensed, bond-line, 3D wedge-dash, and circular Newman conformational views.',
      },
      keyPoints: [
        {
          id: 'kp-13-2-2a',
          text: '**Fischer Projection Rule:** Horizontal bonds point **towards** the observer (wedges); vertical bonds point **away** into the plane (dashes). Rotating $90^\\circ$ flips configuration; $180^\\circ$ in-plane preserves it.',
          isExtension: true,
        },
        {
          id: 'kp-13-2-2b',
          text: '**Newman Projection:** Views straight down a $\\ce{C-C}$ axis; front C = dot vertex, rear C = large circle.',
        },
      ],
      rapidSummary: [
        'Solid wedge = out toward eye; dashed wedge = behind plane; vertical Fischer bonds point away.',
      ],
    },
    {
      id: 'mod-13-2-3',
      code: '2.3',
      title: 'Index of Hydrogen Deficiency (IHD / Degree of Unsaturation)',
      shortTitle: 'Degree of Unsaturation',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An acyclic saturated alkane needs $2C + 2$ hydrogens. Each **ring** or **$\\pi$ bond** strips away 2 hydrogens ($\\text{IHD} = 1$); every triple bond adds $2$ IHD units ($2\\pi$). Divalent oxygen or sulfur leaves saturation unchanged.',
      interactiveTool: 'ihd-structure-calculator-lab',
      formulas: [
        {
          id: 'f-13-2-3',
          title: 'General Molecular Formula IHD / DBE Identity',
          latex: '\\text{IHD} = (C + 1) - \\frac{H + X - N}{2} = \\text{Number of Rings} + \\text{Number of }\\pi\\text{ Bonds}',
          symbols: '$X = \\ce{F, Cl, Br, I}$ (monovalent, counted with $H$); $N, P$ (trivalent, subtracted); $O, S$ (divalent) $= 0$',
          units: 'Integer ($\\ge 0$) for any neutral closed-shell covalent organic molecule',
          commonMistake: 'Subtracting oxygen atoms instead of ignoring divalent $O/S$, or forgetting to add trivalent nitrogen ($+N$) inside $-(H+X-N)/2$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-13-2-3',
          title: 'Computing IHD for Polycyclic & Heterocyclic Biomolecules',
          prompt: 'Find the total Rings + $\\pi$ bonds in Cubane ($\\ce{C8H8}$), Pyridine ($\\ce{C5H5N}$), and Aspirin ($\\ce{C9H8O4}$).',
          steps: [
            'Cubane ($\\ce{C8H8}$): $\\text{IHD} = 8 + 1 - 8/2 = 5$ (Cubane has 5 independent faces + $0\\,\\pi$!).',
            'Pyridine ($\\ce{C5H5N}$): $\\text{IHD} = 5 + 1 - (5 - 1)/2 = 4$ (1 ring + $3\\,\\pi$).',
            'Aspirin ($\\ce{C9H8O4}$, ignore $O$): $\\text{IHD} = 9 + 1 - 8/2 = 6$ (1 benzene ring + $3\\,\\pi_{\\text{ring}}$ + $2\\,\\pi_{\\ce{C=O}}$).',
          ],
          finalAnswerLatex: '\\text{IHD}(\\ce{C8H8}) = 5, \\quad \\text{IHD}(\\ce{C5H5N}) = 4, \\quad \\text{IHD}(\\ce{C9H8O4}) = 6',
          takeaway: 'Knowing IHD immediately bounds allowed isomer families before drawing a single bond!',
        },
      ],
      rapidSummary: [
        '$\\text{IHD} = C + 1 - \\frac{H + X - N}{2}$; benzene = 4, cyclohexane = 1, alkyne = 2, cubane = 5.',
      ],
    },
  ],
  masterSummary: [
    'Bond-line structures keep heteroatom hydrogens explicit while inferring carbon hydrogens from valence 4.',
    'Divalent O and S contribute zero to IHD; halogens act like H, and trivalent N increases max H capacity by 1.',
  ],
  revisionChecklist: [
    'Count all vertices and terminal groups correctly when deriving molecular formula from complex bond-line drawings.',
    'Verify $\\text{IHD}$ parity check before proposing a structure.',
  ],
};
