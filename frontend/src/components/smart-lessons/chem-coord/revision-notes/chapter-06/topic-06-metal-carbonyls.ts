import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_METAL_CARBONYLS: ChemTopicData = {
  id: 'ch6-topic-06',
  number: 6,
  title: 'Bonding in Metal Carbonyls',
  shortTitle: 'Metal Carbonyls',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '4 Modules (6.1–6.4)',
  syllabusCoverage: [
    'Homoleptic mononuclear carbonyls (Ni(CO)₄ Td, Fe(CO)₅ TBP, Cr(CO)₆ Oh) & dimeric structures (Mn₂(CO)₁₀, Co₂(CO)₈, Fe₂(CO)₉)',
    'Synergic bonding mechanism: C → M σ-donation + M(dπ) → CO(π*) back-donation',
    'Bond-order & IR stretching frequency (ν_CO) shifts across isoelectronic [Mn(CO)₆]⁺, Cr(CO)₆, [V(CO)₆]⁻',
    'Effective Atomic Number (EAN) & 18-electron stability rule (including V(CO)₆ 17e⁻ paramagnetic anomaly)',
  ],
  overviewSummary:
    'Unpacks the classic organometallic paradigm—how carbon monoxide behaves as a zero-valent σ-donor/π-acceptor stabilizing low oxidation states through synergic backbonding, directly shifting C–O stretching frequencies and M–C lengths.',
  modules: [
    {
      id: 'mod-6-6-1',
      code: '6.1',
      title: 'Homoleptic Mononuclear ($\\ce{Ni(CO)4, Fe(CO)5, Cr(CO)6}$) & Polynuclear Structures',
      shortTitle: 'Carbonyl Geometries',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Neutral zero-valent $d$-block metals combine with neutral $\\ce{CO}$ forming discrete **mononuclear ($\\text{Ni, Fe, Cr/Mo/W}$)** or **metal–metal bonded dinuclear** structures (**$\\text{Mn}_2(\\text{CO})_{10}$, $\\text{Co}_2(\\text{CO})_8$, $\\text{Fe}_2(\\text{CO})_9$**) so every metal atom attains **$18$ valence electrons**.',
      tables: [
        {
          title: 'Essential Metal Carbonyl Benchmark Structures (IAT Direct Check)',
          headers: ['Carbonyl Formula', 'Polyhedron / Symmetry', 'Terminal CO', 'Bridging $\\mu$-CO', 'M–M Bonds & Physical State'],
          rows: [
            { cells: ['$\\ce{Ni(CO)4}$', 'Tetrahedral ($sp^3$)', '$4$', '$0$', '$0$; colourless volatile toxic liquid'] },
            { cells: ['$\\ce{Fe(CO)5}$', 'Trigonal Bipyramidal ($dsp^3$)', '$5$', '$0$', '$0$; pale yellow liquid (ax Fe–C $180 <$ eq $183\\text{ pm}$)'] },
            { cells: ['$\\ce{Cr(CO)6}$', 'Octahedral ($d^2sp^3$)', '$6$', '$0$', '$0$; white sublimable crystals'] },
            { cells: ['$\\mathbf{Mn_2(CO)_{10}}$', 'Two $O_h$ sq. pyramids linked ($D_{4d}$)', '**$10$**', '**$0$ (ZERO!)**', '**$1\\;\\text{Mn–Mn}$ bond**; golden yellow diamagnetic'] },
            { cells: ['$\\mathbf{Co_2(CO)_8}$ (solid)', 'Two fused octahedra', '**$6$**', '**$2\\;(\\mu_2\\text{-CO})$**', '**$1\\;\\text{Co–Co}$ bond**; dark orange solid'] },
            { cells: ['$\\mathbf{Fe_2(CO)_9}$', 'Confacial bi-octahedron', '**$6$**', '**$3\\;(\\mu_2\\text{-CO})$**', '**$1\\;\\text{Fe–Fe}$ bond**; golden flakes'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-6-1',
          trap: 'Putting bridging $\\mu$-CO groups into $\\text{Mn}_2(\\text{CO})_{10}$ by analogy with $\\text{Co}_2(\\text{CO})_8$.',
          correction: '$\\mathbf{Mn_2(CO)_{10}}$ has **ZERO bridging CO** groups! Each $\\text{Mn}(d^7)$ joins 5 terminal COs ($10\\;e^-$) $+ 1\\;e^-$ shared via one direct **$\\text{Mn–Mn}$ single bond** ($7+10+1=18\\,e^-$)! Contrast $\\ce{Co2(CO)8}$ ($2$ bridging CO $+ 1\\;\\text{Co–Co}$) and $\\ce{Fe2(CO)9}$ ($3$ bridging CO $+ 1\\;\\text{Fe–Fe}$)!',
        },
      ],
      rapidSummary: [
        'Ni(CO)₄ = Tetrahedral; Fe(CO)₅ = Trigonal Bipyramidal; Cr(CO)₆ = Octahedral (all diamagnetic).',
        'Dinuclear bridging count trap: Mn₂(CO)₁₀ (0 bridge) · Co₂(CO)₈ (2 bridges) · Fe₂(CO)₉ (3 bridges).',
      ],
    },
    {
      id: 'mod-6-6-2',
      code: '6.2',
      title: 'Synergic Bonding Mechanism: $\\sigma$-Donation $+\\;\\pi^*$-Backbonding',
      shortTitle: 'Synergic σ + π*',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **synergic metal–carbonyl bond** comprises two mutually reinforcing loops: (1) filled Carbon $sp$ lone pair **$\\sigma$-donates** into an empty metal hybrid orbital, building electron charge on the metal; (2) filled metal **$d_{xy}/d_{xz}/d_{yz}$** electrons **$\\pi$-backdonate** into empty antibonding **$\\text{CO}\\;\\pi^*$** orbitals!',
      diagrams: ['carbonyl-synergic-pi'],
      keyPoints: [
        {
          id: 'kp-6-6-2a',
          text: '**Why It Is Called "Synergic":** Greater $\\text{M}\\to\\text{CO}\\;(\\pi^*)$ backbonding removes excess negative charge accumulated on the zero-valent metal, pulling Carbon closer and enhancing $\\text{CO}\\to\\text{M}$ $\\sigma$-donation even more — a positive feedback loop!',
        },
        {
          id: 'kp-6-6-2b',
          text: '**Exact Consequences on Bond Orders & Lengths:** Backbonding populates **$\\pi^*$ antibonding MO of $\\text{CO}$** while creating double-bond character in **$\\text{M=C}$** $\\implies$ **M–C bond order INCREASES** ($>1$, shorter stronger M–C), while **C–O bond order DECREASES** ($<3$, longer weaker C–O than free CO)!',
        },
      ],
      rapidSummary: [
        'Synergic M–C bond = (CO HOMO → empty M orbital σ-bond) + (filled M d-orbital → empty CO π* LUMO π-bond).',
        'Crucial consequence: Backbonding makes M–C STRONGER/shorter and C–O WEAKER/longer relative to free CO (BO < 3)!',
      ],
    },
    {
      id: 'mod-6-6-3',
      code: '6.3',
      title: 'Inverse Correlation: Metal Charge Effects on IR $\\nu_{\\text{CO}}$ & Bond Lengths',
      shortTitle: 'ν(CO) & Bond Trends',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Adding **negative charge** onto an isoelectronic hexacarbonyl raises metal $d$-electron energy and pushes MORE $\\pi^*$-backbonding into $\\text{CO}$ — **shortening $\\text{M–C}$ while steadily dropping C–O stretching frequency ($\\nu_{\\text{CO}}$)**.',
      interactiveTool: 'carbonyl-synergic-lab',
      workedExamples: [
        {
          id: 'ex-6-6-3',
          title: 'Ordering $\\text{C–O}$ Strength, $\\nu_{\\text{CO}}$ & $\\text{M–C}$ Strength in $[\\ce{Mn(CO)6}]^+,\\;\\ce{Cr(CO)6},\\;[\\ce{V(CO)6}]^-$',
          prompt:
            'Rank the isoelectronic $18e^-$ hexacarbonyls $[\\ce{Mn(CO)6}]^+$, $\\ce{Cr(CO)6}$, and $[\\ce{V(CO)6}]^-$ in order of increasing (a) C–O bond length and (b) C–O IR stretching frequency $\\nu_{\\text{CO}}$.',
          steps: [
            'All three share $6$ $\\text{CO}$ + $6$ metal $d$-electrons ($18e^-$ total), differing only in net ionic charge ($+1,\\;0,\\;-1$).',
            'Electron-rich anionic **$[\\ce{V(CO)6}]^-$** has highest $\\text{M}\\to\\text{CO}\\;(\\pi^*)$ backbonding $\\implies$ **strongest M–C**, **weakest/longest C–O**, and **lowest $\\nu_{\\text{CO}}$** ($\\sim 1860\\text{ cm}^{-1}$)!',
            'Cationic **$[\\ce{Mn(CO)6}]^+$** holds $d$ electrons tightly ($+1$ charge) $\\implies$ minimal backbonding $\\implies$ **strongest/shortest C–O** and **highest $\\nu_{\\text{CO}}$** ($\\sim 2090\\text{ cm}^{-1}$)!',
          ],
          finalAnswerLatex: '\\nu_{\\text{CO}},\\;\\text{C–O Strength}: [\\ce{V(CO)6}]^- < \\ce{Cr(CO)6} < [\\ce{Mn(CO)6}]^+ < \\ce{CO}_{\\text{free}}',
          takeaway: 'Keep direction **100% locked**: more negative charge on metal = **more $\\pi^*$ filling = weaker C–O ($\\downarrow \\nu_{\\text{CO}}$) AND stronger M–C**!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'C–O bond order & ν_CO trend: [Ti(CO)₆]²⁻ < [V(CO)₆]⁻ < Cr(CO)₆ < [Mn(CO)₆]⁺ < [Fe(CO)₆]²⁺ < Free CO.',
        'Terminal CO stretches near 2140–1900 cm⁻¹, whereas μ₂-bridging CO (ketone-like BO ~ 2) drops lower to ~1850–1750 cm⁻¹!',
      ],
    },
    {
      id: 'mod-6-6-4',
      code: '6.4',
      title: 'Effective Atomic Number (EAN) & The 18-Electron Rule (Including $\\ce{V(CO)6}$)',
      shortTitle: '18e⁻ & EAN Rule',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Organometallic carbonyls maximize stability when the central metal’s **Effective Atomic Number** equals the next noble gas (**$\\text{EAN} = Z - \\text{Ox} + 2n_L = 36\\,(\\text{Kr}),\\; 54\\,(\\text{Xe}),\\; 86\\,(\\text{Rn})$**), corresponding to **$18$ valence electrons** ($ns^2\\,(n-1)d^{10}\\,np^6$).',
      formulas: [
        {
          id: 'f-6-6-4',
          title: 'Sidgwick Effective Atomic Number (EAN) & Dimeric M–M Count',
          latex: '\\text{EAN} = Z - \\text{Ox}(\\text{M}) + 2\\times(\\text{ligand donor pairs}) + \\text{M–M bonds per metal}',
          symbols: 'Each monodentate $\\ce{CO}$ donates **$2\\,e^-$**; each shared $\\text{M–M}$ single bond contributes **$+1\\,e^-$** per metal atom',
          units: 'electron count ($36$ for $3d$ noble core)',
          condition: '$\\ce{Mn2(CO)10}$: per Mn, $Z=25 + 5(2) + 1(\\text{Mn–Mn}) = 36$! Watch exception **$\\ce{V(CO)6}$**: $23 + 12 = 35\\;(\\mathbf{17e^-}$ **paramagnetic radical** — doesn’t dimerize into $\\text{V}_2(\\text{CO})_{12}$ due to 7-coordinate steric crowding; eagerly reduces to $18e^-$ $[\\ce{V(CO)6}]^-$!)',
        },
      ],
      traps: [
        {
          id: 't-6-6-4',
          trap: 'Assuming ALL complexes obey EAN = noble gas, OR forcing $\\ce{V(CO)6}$ to dimerize into $\\text{V}_2(\\text{CO})_{12}$.',
          correction: '1) Standard Werner ions like $[\\ce{Ni(NH3)6}]^{2+}$ ($38\\,e^-$) or $[\\ce{Fe(CN)6}]^{3-}$ ($35\\,e^-$) violate EAN routinely — the 18-$e^-$ / EAN rule shines strictly in low-valent **$\\pi$-acid carbonyls/organometallics**! 2) Neutral **$\\ce{V(CO)6}$** is **paramagnetic ($17\\,e^-$, $n=1$)** because CN=7 sterically forbids $\\text{V–V}$ dimerization!',
        },
      ],
      rapidSummary: [
        'EAN for 3d metal carbonyls = 36 (Kr): Cr(CO)₆ (24+12), Fe(CO)₅ (26+10), Ni(CO)₄ (28+8), Mn₂(CO)₁₀ (25+10+1).',
        'V(CO)₆ is a famous 17e⁻ (EAN = 35, paramagnetic) monomeric radical stabilized by CN=7 steric crowding against dimerization.',
      ],
    },
  ],
  masterSummary: [
    'Structures: Ni(CO)₄ (Td), Fe(CO)₅ (TBP), Cr(CO)₆ (Oh), Mn₂(CO)₁₀ (1 Mn–Mn, 0 bridge), Co₂(CO)₈ (2 μ-CO + 1 Co–Co).',
    'Synergic bonding combines C→M σ donation + M(dπ)→CO(π*) backbonding, strengthening M–C while weakening C–O.',
    'More negative charge on isoelectronic carbonyls lowers ν_CO: [V(CO)₆]⁻ < Cr(CO)₆ < [Mn(CO)₆]⁺.',
  ],
  revisionChecklist: [
    'Recall bridging vs terminal CO counts and M–M bonds in Mn₂(CO)₁₀, Co₂(CO)₈, and Fe₂(CO)₉.',
    'Trace how synergic π* backbonding raises M–C BO while decreasing C–O BO and IR ν_CO.',
    'Compute EAN & valence electron count across mononuclear, dimeric, and ionic carbonyls including V(CO)₆.',
  ],
};
