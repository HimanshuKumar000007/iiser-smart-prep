import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_APPLICATIONS: ChemTopicData = {
  id: 'ch6-topic-07',
  number: 7,
  title: 'Importance and Applications of Coordination Compounds',
  shortTitle: 'Importance & Applications',
  priority: 'High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (7.1–7.5)',
  syllabusCoverage: [
    'Qualitative & quantitative analysis: DMG–Ni²⁺ chelate, Brown Ring [Fe(H₂O)₅NO]²⁺, Prussian Blue & EDTA water hardness',
    'Hydrometallurgy & refining: MacArthur–Forrest cyanide leaching ([Ag(CN)₂]⁻/[Au(CN)₂]⁻), Mond Ni(CO)₄ & electroplating',
    'Chemo- & Chelation therapy: Cisplatin cis-[PtCl₂(NH₃)₂], BAL (As/Hg), D-penicillamine (Cu), Desferrioxamine B (Fe), Ca-EDTA (Pb)',
    'Catalysis & photography: Wilkinson’s [RhCl(PPh₃)₃], Ziegler–Natta, Monsanto & photographic fixing [Ag(S₂O₃)₂]³⁻',
    'Biological coordination centres: Chlorophyll (Mg²⁺), Haemoglobin (Fe²⁺), Vitamin B₁₂ (Co³⁺) & Carboxypeptidase A (Zn²⁺)',
  ],
  overviewSummary:
    'Synthesizes all qualitative laboratory reagents, metal extraction & refining cycles, clinical chelates/Cisplatin, industrial catalysts, photographic chemistry, and bio-inorganic active sites.',
  modules: [
    {
      id: 'mod-6-7-1',
      code: '7.1',
      title: 'Qualitative Reagents & EDTA Hardness Titration ($\\text{DMG},\\;\\text{Brown Ring},\\;\\text{Prussian Blue}$)',
      shortTitle: 'Analytical Reagents',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Selective ligand chelation underpins quantitative metal estimation and classic qualitative ion identification via insoluble vivid chelates (**$[\\text{Ni(DMG)}_2]$**, **Prussian Blue**), chromogenic ions (**$\\text{Fe}^+$ Brown Ring**), and $1:1$ **$\\text{EDTA}^{4-}$** hardness complexes.',
      diagrams: ['applications-bio-chelate'],
      tables: [
        {
          title: 'Essential Analytical Coordination Tests (Formulas & Colours)',
          headers: ['Analytical Test / Method', 'Complex Formula Formed', 'Colour & Key IAT Fact'],
          rows: [
            { cells: ['$\\ce{Ni^2+}$ + DMG (ammonia medium)', '**$[\\ce{Ni(DMG)2}]$**', '**Rosy-red ppt**; square planar ($dsp^2$), stabilized by 2 intramolecular O–H$\\cdots$O H-bonds!'] },
            { cells: ['Brown Ring Test ($\\ce{NO3-}$)', '**$[\\ce{Fe(H2O)5(NO)}]^{2+}$**', '**Brown ring** at junction; Iron oxid. state is **$+1$** ($\\text{Fe}^+,\\; 3d^7\\text{ coupled with }\\ce{NO+}$, **$n=3,\\;\\mu=3.87\\text{ BM}$**)!'] },
            { cells: ['Prussian Blue ($\\ce{Fe^3+} + \\ce{K4[Fe(CN)6]}$)', '**$\\ce{Fe4[Fe(CN)6]3}$**', 'Deep **Prussian Blue**; Turnbell’s blue ($\\ce{Fe^2+}+\\ce{K3[Fe(CN)6]}$) forms **same compound**!'] },
            { cells: ['Blood-Red $\\ce{Fe^3+}$ Test', '$[\\ce{Fe(H2O)5(SCN)}]^{2+}$', '**Deep blood-red** solution (NOT ppt!) with $\\ce{SCN-}$'] },
            { cells: ['Hardness of Water (EBT indicator)', '$[\\ce{Ca(EDTA)}]^{2-},\\;[\\ce{Mg(EDTA)}]^{2-}$', '**1:1 stoichiometry** (wine-red $\\ce{M-EBT}$ turns **sky blue** at endpoint!)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-7-1',
          trap: 'Writing Iron’s oxidation state in Brown Ring $[\\ce{Fe(H2O)5NO}]^{2+}$ as $+2$ (assuming neutral NO) and claiming $\\mu = 4.90\\text{ BM}$.',
          correction: 'NO transfers $1e^-$ to $\\text{Fe}^{2+}$ becoming nitrosyl cation **$\\ce{NO+}$**, reducing Iron to **$\\ce{Fe^+}$ ($+1$)** with experimental **$n = 3$ unpaired electrons ($\\mu = 3.87\\text{ BM}$)**! Always treat $\\text{NO}$ as $+1$ inside Brown Ring!',
        },
      ],
      rapidSummary: [
        'DMG + Ni²⁺ in NH₄OH → rosy-red square-planar H-bonded [Ni(DMG)₂]; Hardness titration uses 1:1 hexadentate EDTA⁴⁻.',
        'Watch Brown Ring [Fe(H₂O)₅(NO)]²⁺: Fe is +1 (n = 3, μ = 3.87 BM) because NO acts as NO⁺!',
      ],
    },
    {
      id: 'mod-6-7-2',
      code: '7.2',
      title: 'Extraction & Purification: Cyanide Leaching, Mond Nickel & Van Arkel',
      shortTitle: 'Metallurgy & Refining',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Forming water-soluble cyanido complexes extracts trace noble metals (**Au, Ag**) from crushed ores, while forming volatile zero-valent complexes purifies metals (**$\\text{Ni(CO)}_4$, $\\text{ZrI}_4$**) cleanly by thermal decomposition.',
      workedExamples: [
        {
          id: 'ex-6-7-2',
          title: 'MacArthur–Forrest Gold/Silver Extraction & Mond’s Nickel Purification',
          prompt:
            'Write balanced reactions for (a) cyanide leaching of native Gold followed by Zinc precipitation, and (b) Mond process nickel refining.',
          steps: [
            '(a) Air oxidizes Au in dilute $\\text{NaCN}$ to linear $[\\ce{Au(CN)2}]^-$: $4\\ce{Au} + 8\\ce{CN-} + 2\\ce{H2O} + \\ce{O2} \\to 4[\\ce{Au(CN)2}]^- + 4\\ce{OH-}$.',
            'Zinc dust cleanly reduces gold back (forming tetrahedral $[\\ce{Zn(CN)4}]^{2-}$): $2[\\ce{Au(CN)2}]^- + \\ce{Zn} \\to [\\ce{Zn(CN)4}]^{2-} + 2\\ce{Au}\\downarrow$.',
            '(b) Impure Ni reacts with $\\ce{CO}$ at **$330\\text{–}350\\text{ K}$** to form volatile $\\ce{Ni(CO)4}$, which decomposes cleanly to $99.99\\%$ pure Ni at **$450\\text{–}470\\text{ K}$**!',
          ],
          finalAnswerLatex: '[\\ce{Au(CN)2}]^-\\;(\\text{Linear, }sp) \\xrightarrow{\\ce{Zn}} [\\ce{Zn(CN)4}]^{2-}\\;(\\text{Tetrahedral, }sp^3) + \\ce{Au}',
          takeaway: 'Notice the silver electroplating secret too: smooth shiny coatings require **slow ion release** from $[\\ce{Ag(CN)2}]^-$ or $[\\ce{Au(CN)2}]^-$ baths rather than raw $\\ce{AgNO3}$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Gold/Silver extraction: O₂ + CN⁻ → linear [M(CN)₂]⁻ (sp) → + Zn → [Zn(CN)₄]²⁻ (sp³) + Au/Ag↓.',
        'Mond Process: Ni + 4 CO (330 K) → Ni(CO)₄(g) → ultra-pure Ni + 4 CO (460 K); Van Arkel purifies Ti/Zr via MI₄.',
      ],
    },
    {
      id: 'mod-6-7-3',
      code: '7.3',
      title: 'Medicine & Chelation Therapy: Cisplatin & Toxic Heavy-Metal Antidotes',
      shortTitle: 'Cisplatin & Chelation',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Coordination geometry governs biological selectivity cleanly: ***cis*-[PtCl₂(NH₃)₂] (Cisplatin)** arrests tumour DNA replication whereas *trans*-isomer fails, and multidentate chelators safely purge toxic heavy-metal ions into water-soluble excretable chelates.',
      interactiveTool: 'coord-applications-lab',
      tables: [
        {
          title: 'Clinical Medicines & Chelation Therapy Chelators (Direct NCERT List)',
          headers: ['Therapeutic Agent', 'Target Metal Ion / Illness', 'Key Chemical Mechanism'],
          rows: [
            { cells: ['**Cisplatin** (*cis*-[PtCl₂(NH₃)₂])', 'Solid cancers (testicular, ovarian)', 'Hydrolyzed cis sites crosslink adjacent $N7$ atoms on **same DNA strand guanine pairs** (*trans* cannot!)'] },
            { cells: ['**D-Penicillamine** & Desferrioxamine B', 'Excess **$\\text{Cu}^{2+}$** (Wilson’s) & **$\\text{Fe}^{3+}$** overload', 'Multidentate ligands selectively chelate toxic free Cu/Fe without stripping essential $\\text{Ca}^{2+}$'] },
            { cells: ['**$\\text{CaNa}_2\\text{EDTA}$**', '**Lead ($\\text{Pb}^{2+}$) poisoning**', 'Administered as $\\ce{Ca^2+}$ complex so it does NOT deplete patient blood calcium while capturing $\\ce{Pb^2+}$!'] },
            { cells: ['**BAL** (British Anti-Lewisite)', '**Arsenic, Mercury** poisoning', 'Vicinal dithiol chelates soft $\\text{Hg}^{2+}/\\text{As}^{3+}$ cleanly'] },
          ],
        },
      ],
      rapidSummary: [
        'ONLY cis-[PtCl₂(NH₃)₂] is anticancer active (binds adjacent DNA guanines); trans-[PtCl₂(NH₃)₂] is inactive.',
        'Lead poisoning uses Ca-EDTA; Iron toxicity uses Desferrioxamine B; Copper overload (Wilson’s disease) uses D-penicillamine.',
      ],
    },
    {
      id: 'mod-6-7-4',
      code: '7.4',
      title: 'Industrial Homogeneous Catalysis ($\\text{Wilkinson}$) & Photography Hypo Fixer',
      shortTitle: 'Wilkinson & Hypo Fixer',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Low-valent organometallic complexes catalyze mild homogeneous reactions with pinpoint selectivity—headed by **Wilkinson’s Catalyst $[\\ce{RhCl(PPh3)3}]$** for alkene hydrogenation—while **thiosulfate** fixes exposed photographic silver bromide film.',
      keyPoints: [
        {
          id: 'kp-6-7-4a',
          text: '**Wilkinson’s Catalyst — Chloridotris(triphenylphosphine)rhodium(I):** Square-planar **$d^8$ $\\text{Rh}(+1)$** ($[\\ce{RhCl(PPh3)3}]$) hydrogenates sterically unhindered $\\text{C=C}$ alkenes selectively at $298\\text{ K},\\;1\\text{ atm}$ without reducing $-\\text{CHO},\\;-\\text{COOR},\\;-\\text{NO}_2$, or benzene rings!',
        },
        {
          id: 'kp-6-7-4b',
          text: '**Photographic Film Fixing:** Unreacted $\\ce{AgBr}$ dissolves cleanly in aqueous sodium thiosulfate ("hypo") via linear $sp$-hybridized complexation: $\\ce{AgBr(s)} + 2\\ce{Na2S2O3(aq)} \\to \\ce{Na3[Ag(S2O3)2]} + \\ce{NaBr}$.',
        },
      ],
      rapidSummary: [
        'Wilkinson’s catalyst = [RhCl(PPh₃)₃] (Rh(+1), d⁸ square planar, homogeneous selective C=C hydrogenation).',
        'Hypo photography fixer forms soluble dithiosulfatoargentate(I): [Ag(S₂O₃)₂]³⁻.',
      ],
    },
    {
      id: 'mod-6-7-5',
      code: '7.5',
      title: 'Biological Metalloporphyrins & Vital Metalloenzymes',
      shortTitle: 'Biological Complexes',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Macrocyclic tetrapyrrole rings (**porphyrin, chlorin, corrin**) coordinate central metal ions to execute photosynthesis, oxygen transport, enzymatic hydrolysis, and DNA/metabolic catalysis.',
      tables: [
        {
          title: 'Mandatory Biological Coordination Centres & Macrocycles',
          headers: ['Biomolecule', 'Metal & Ox State', 'Macrocycle / Donor Motif', 'Biological Function'],
          rows: [
            { cells: ['**Chlorophyll**', '**$\\ce{Mg^2+}$** (non-transition!)', 'Chlorin ring ($4\\text{ N}$)', 'Captures red/blue solar photons in photosynthesis'] },
            { cells: ['**Haemoglobin / Myoglobin**', '**$\\ce{Fe^2+}$**', 'Haem porphyrin ($4\\text{ N}$) + proximal His', 'Reversible $\\text{O}_2$ binding (high-spin $\\to$ low-spin shift!)'] },
            { cells: ['**Vitamin $\\text{B}_{12}$** (Cyanocobalamin)', '**$\\ce{Co^3+}$**', 'Corrin ring + benzimidazole + $\\ce{CN-}$', 'Red-blood-cell maturation (prevents pernicious anaemia)'] },
            { cells: ['**Carboxypeptidase A / Carbonic Anhydrase**', '**$\\ce{Zn^2+}$** ($d^{10}$ Lewis acid)', '$\\text{His/Glu}$ $T_d$ coordination', 'Cleaves C-terminal peptide bonds & interconverts $\\ce{CO2 + H2O}$'] },
          ],
        },
      ],
      rapidSummary: [
        'Match cleanly: Chlorophyll = Mg²⁺; Haemoglobin = Fe²⁺; Vitamin B₁₂ = Co³⁺; Carboxypeptidase / Carbonic anhydrase = Zn²⁺.',
        'Notice Oxygen binding in Haemoglobin remains Fe²⁺ throughout (Fe²⁺ → Fe³⁺ oxidizes to non-functional methaemoglobin!).',
      ],
    },
  ],
  masterSummary: [
    'Qualitative tests: [Ni(DMG)₂] rosy-red H-bonded chelate, Brown Ring [Fe(H₂O)₅NO]²⁺ (Fe⁺, 3.87 BM), Prussian blue, and EDTA Ca²⁺/Mg²⁺.',
    'Metallurgy & medicine: MacArthur [Au(CN)₂]⁻ + Zn, Mond Ni(CO)₄, Cisplatin cis-[PtCl₂(NH₃)₂], EDTA/D-penicillamine/Desferrioxamine chelation.',
    'Catalysis & Bio: Wilkinson [RhCl(PPh₃)₃], Hypo [Ag(S₂O₃)₂]³⁻, Chlorophyll (Mg²⁺), Haem (Fe²⁺), Vitamin B₁₂ (Co³⁺), CPA (Zn²⁺).',
  ],
  revisionChecklist: [
    'Verify Brown Ring Fe oxidation state (+1, n = 3) and DMG intermolecular vs intramolecular H-bonding.',
    'Recall cis vs trans Platin anticancer specificity and clinical metal-poisoning chelates.',
    'Match biological complexes (Chlorophyll Mg²⁺, Haem Fe²⁺, B₁₂ Co³⁺, Carboxypeptidase Zn²⁺) and Wilkinson’s catalyst.',
  ],
};
