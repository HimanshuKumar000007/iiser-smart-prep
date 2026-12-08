import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_LAWS: ChemTopicData = {
  id: 'chem-ch1-topic-03',
  number: 3,
  title: 'Laws of Chemical Combination',
  shortTitle: 'Chemical Laws',
  priority: 'High',
  estimatedMinutes: 24,
  syllabusCoverage: [
    'Law of Conservation of Mass (closed systems)',
    'Law of Definite Proportions (vs. mixtures & non-stoichiometry)',
    'Law of Multiple Proportions (mass normalization method)',
    "Gay-Lussac's Law of Gaseous Volumes (state conditions)",
    "Avogadro's Law (V ∝ n, equal N vs. unequal mass)",
    'Law comparison + Reciprocal Proportions extension',
    'Multi-type IISER numerical applications',
  ],
  overviewSummary:
    'Five classical empirical laws govern mass and gas-volume invariance during chemical transformations. Mass laws preserve total nuclear mass and fix pure stoichiometric elemental ratios, while Gay-Lussac and Avogadro connect gas volumes directly to mole coefficients at identical temperature and pressure.',
  modules: [
    {
      id: 'c1-t3-m1',
      code: '3.1',
      title: 'Law of Conservation of Mass',
      shortTitle: 'Conservation of Mass',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Established by Antoine Lavoisier (1789), total mass in an isolated closed vessel remains invariant during ordinary chemical reactions because atoms are merely rearranged, neither created nor destroyed: $\sum m_{\text{reactants}} = \sum m_{\text{products}}$ (including unreacted excess species).`,
      formulas: [
        {
          id: 't3-m1-mass-cons',
          title: 'Total Mass Invariance (Closed Vessel)',
          latex: String.raw`\sum m_{\text{initial}} = \sum m_{\text{final}} \implies m_{\text{reactants, consumed}} = m_{\text{products, formed}}`,
          condition: String.raw`Closed system (no gas escape); ordinary chemical reaction ($\Delta E \ll mc^2$)`,
          commonMistake: 'Testing an open beaker where $\\ce{CO2(g)}$ escapes and claiming mass was destroyed.',
        },
      ],
      chemicalEquations: [
        {
          id: 't3-m1-eq1',
          title: 'Complete Carbon Combustion',
          ce: String.raw`\ce{C(s) + O2(g) -> CO2(g)}`,
          note: String.raw`Total atom count (1 C, 2 O) and total mass ($12 + 32 = 44\text{ g}$) are strictly identical before and after.`,
        },
      ],
      diagrams: ['law-conservation-proportions'],
      interactiveTool: 'conservation-mass-simulator',
      workedExamples: [
        {
          id: 't3-ex-1',
          title: 'Combustion Product Mass',
          prompt: String.raw`$12\text{ g}$ carbon reacts completely with $32\text{ g}$ oxygen in a sealed flask to form carbon dioxide. Calculate the mass of $\ce{CO2}$ formed.`,
          formulaUsed: String.raw`m_{\text{products}} = m_{\text{reactants}}`,
          steps: [
            String.raw`Balanced reaction: $\ce{C(s) + O2(g) -> CO2(g)}$.`,
            String.raw`Both reactants are consumed completely: $m(\ce{CO2}) = m(\ce{C}) + m(\ce{O2}) = 12\text{ g} + 32\text{ g}$.`,
          ],
          finalAnswerLatex: String.raw`m(\ce{CO2}) = \boxed{44\text{ g}}`,
          takeaway: 'When all reactants convert fully without loss, product mass equals total reactant mass.',
          isQuickCore: true,
        },
        {
          id: 't3-ex-2',
          title: 'Unknown Reactant Mass via Silver Nitrate Precipitation',
          prompt: String.raw`In a closed vessel, $5.85\text{ g}$ of $\ce{NaCl(aq)}$ reacts completely with $x\text{ g}$ of $\ce{AgNO3(aq)}$ to produce $14.35\text{ g}$ of $\ce{AgCl(s)}$ precipitate and $8.50\text{ g}$ of $\ce{NaNO3(aq)}$. Find $x$.`,
          steps: [
            String.raw`Apply closed-vessel conservation of mass: $m(\ce{NaCl}) + m(\ce{AgNO3}) = m(\ce{AgCl}) + m(\ce{NaNO3})$.`,
            String.raw`$5.85 + x = 14.35 + 8.50 = 22.85\text{ g} \implies x = 22.85 - 5.85$.`,
          ],
          finalAnswerLatex: String.raw`m(\ce{AgNO3}) = x = \boxed{17.00\text{ g}}`,
          takeaway: 'Sum of all product masses minus known reactant masses isolates any missing mass.',
        },
      ],
    },
    {
      id: 'c1-t3-m2',
      code: '3.2',
      title: 'Law of Definite (Constant) Proportions',
      shortTitle: 'Definite Proportions',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Formulated by Joseph Proust (1799): any pure stoichiometric chemical compound always contains its constituent elements combined together in the exact same fixed proportion by mass, completely independent of its geographic origin or synthesis route.`,
      keyPoints: [
        { id: 't3-m2-k1', text: String.raw`Water ($\ce{H2O}$): Always contains Hydrogen and Oxygen in the exact mass ratio $2 : 16 = \mathbf{1 : 8}$ (11.11% H and 88.89% O), whether from glacial ice, river water, or laboratory combustion.` },
        { id: 't3-m2-k2', text: 'Mixtures vs. Compounds: Saltwater can contain 5% or 25% NaCl by mass (variable composition); pure $\\ce{NaCl}$ crystal always has fixed $23 : 35.5$ Na:Cl mass ratio.' },
        { id: 't3-m2-k3', text: String.raw`**Advanced Exception (Extension):** Isotopic variation (heavy water $\ce{D2O}$ has D:O mass ratio $4:16 = 1:4$) and non-stoichiometric berthollide crystals (like $\ce{Fe_{0.94}O}$) deviate from exact constant natural mass ratio.`, isExtension: true },
      ],
      workedExamples: [
        {
          id: 't3-ex-3',
          title: 'Scaling Different Sample Sizes of Water',
          prompt: String.raw`A $9.0\text{ g}$ sample of pure water yields $1.0\text{ g}$ H and $8.0\text{ g}$ O. How much O and H are present in $72\text{ g}$ of pure water?`,
          steps: [
            String.raw`Definite ratio in $\ce{H2O}$ is $m_{\mathrm{H}} : m_{\mathrm{O}} = 1 : 8$ (total 9 parts).`,
            String.raw`In $72\text{ g}$ water: $m_{\mathrm{H}} = \frac{1}{9} \times 72 = 8.0\text{ g}$; $m_{\mathrm{O}} = \frac{8}{9} \times 72 = 64.0\text{ g}$.`,
          ],
          finalAnswerLatex: String.raw`m_{\mathrm{H}} = \boxed{8.0\text{ g}}, \quad m_{\mathrm{O}} = \boxed{64.0\text{ g}} \quad (\text{Ratio } 1:8\text{ invariant})`,
          takeaway: 'Changing sample size scales each element identically, holding mass fraction strictly fixed.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t3-m3',
      code: '3.3',
      title: 'Law of Multiple Proportions',
      shortTitle: 'Multiple Proportions',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Proposed by John Dalton (1803): when two elements combine to form two or more distinct compounds, the different masses of one element that combine with a fixed mass of the other bear a simple whole-number ratio to one another.`,
      keyPoints: [
        { id: 't3-m3-k1', text: String.raw`Oxides of Carbon: In $\ce{CO}$, $12\text{ g}$ C binds $16\text{ g}$ O; in $\ce{CO2}$, $12\text{ g}$ C binds $32\text{ g}$ O $\implies$ O ratio $= 16:32 = \mathbf{1:2}$.` },
        { id: 't3-m3-k2', text: String.raw`Oxides of Sulfur: Per $32\text{ g}$ S, $\ce{SO2}$ binds $32\text{ g}$ O and $\ce{SO3}$ binds $48\text{ g}$ O $\implies$ O ratio $= 32:48 = \mathbf{2:3}$.` },
        { id: 't3-m3-k3', text: String.raw`Nitrogen Oxides ($\ce{N2O, NO, N2O3, NO2, N2O5}$): Normalized per fixed $28\text{ g}$ N, oxygen masses are $16, 32, 48, 64, 80\text{ g} \implies \mathbf{1:2:3:4:5}$.` },
      ],
      workedExamples: [
        {
          id: 't3-ex-4',
          title: 'Normalizing Percentage Data for Two Copper Oxides',
          prompt: String.raw`Black copper oxide contains $80\%$ Cu and $20\%$ O; red copper oxide contains $88.89\%$ Cu and $11.11\%$ O. Show that these verify the Law of Multiple Proportions.`,
          steps: [
            String.raw`Normalize oxygen mass per fixed $100\text{ g}$ of copper in both compounds.`,
            String.raw`Black oxide ($\ce{CuO}$): $\frac{20}{80} \times 100 = 25.0\text{ g O per } 100\text{ g Cu}$.`,
            String.raw`Red oxide ($\ce{Cu2O}$): $\frac{11.11}{88.89} \times 100 = 12.5\text{ g O per } 100\text{ g Cu}$.`,
            String.raw`Ratio of O masses per fixed Cu mass $= 25.0 : 12.5 = 2 : 1$.`,
          ],
          finalAnswerLatex: String.raw`\text{Oxygen mass ratio} = 25.0 : 12.5 = \boxed{2 : 1}`,
          takeaway: 'Never compare raw percentages directly — ALWAYS scale one element to a single common fixed mass first!',
          isQuickCore: true,
        },
        {
          id: 't3-ex-5',
          title: 'Two Tin Chlorides from Direct Mass Samples',
          prompt: String.raw`Compound A forms when $5.935\text{ g}$ Sn combines with $3.55\text{ g}$ Cl. Compound B forms when $2.9675\text{ g}$ Sn combines with $3.55\text{ g}$ Cl. Find the simple Sn ratio.`,
          steps: [
            String.raw`Notice Cl mass is already fixed at $3.55\text{ g}$ in both experiments!`,
            String.raw`Compare Sn masses reacting with $3.55\text{ g}$ Cl: $\frac{5.935}{2.9675} = 2$.`,
          ],
          finalAnswerLatex: String.raw`\text{Tin mass ratio (A : B)} = \boxed{2 : 1}\; (\ce{SnCl2}\text{ vs. }\ce{SnCl4})`,
          takeaway: 'You can fix EITHER element (Sn or Cl) depending on whichever makes arithmetic cleaner.',
        },
      ],
      traps: [
        {
          id: 't3-m3-trap1',
          trap: 'Testing Multiple Proportions using compounds containing three or more different elements (like CO vs. H₂CO₃).',
          correction: 'Law of Multiple Proportions compares ONLY binary compounds formed by the same pair of two elements.',
        },
      ],
    },
    {
      id: 'c1-t3-m4',
      code: '3.4',
      title: "Gay-Lussac's Law of Gaseous Volumes",
      shortTitle: "Gay-Lussac's Volumes",
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Observed by Joseph Louis Gay-Lussac (1808): when gases combine or are produced in a chemical reaction, they do so in a simple ratio by volume provided all volumes are measured at the exact same temperature and pressure.`,
      chemicalEquations: [
        {
          id: 't3-m4-eq1',
          title: 'Hydrogen + Oxygen Steam Formation (Crucial State Condition!)',
          ce: String.raw`\ce{2H2(g) + O2(g) -> 2H2O(g)} \qquad (\text{Volume ratio} = 2 : 1 : 2)`,
          note: String.raw`Strictly valid for product volume $= 2$ ONLY when temperature is high enough that $\ce{H2O}$ stays in the **gaseous (steam)** state! Condensed liquid $\ce{H2O(l)}$ occupies negligible gas volume.`,
        },
        {
          id: 't3-m4-eq2',
          title: 'Hydrogen + Chlorine & Haber Ammonia Synthesis',
          ce: String.raw`\ce{H2(g) + Cl2(g) -> 2HCl(g)}\; (1:1:2), \qquad \ce{N2(g) + 3H2(g) -> 2NH3(g)}\; (1:3:2)`,
        },
        {
          id: 't3-m4-eq3',
          title: 'Hydrocarbon Combustion (Constant T, P, Gaseous Water vs. Condensed Water)',
          ce: String.raw`\ce{C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(g)}`,
          note: String.raw`At $> 100\,^\circ\mathrm{C}$ (1 atm): 1 vol propane + 5 vol O₂ → 3 vol CO₂ + 4 vol H₂O(g) (expansion 6 → 7). At $25\,^\circ\mathrm{C}$ (condensed liquid water): 6 vol gas → 3 vol CO₂(g) (contraction!).`,
        },
      ],
      interactiveTool: 'gas-volume-explorer',
      workedExamples: [
        {
          id: 't3-ex-6',
          title: 'Eudiometry / Hydrocarbon Gas Volume Contraction',
          prompt: String.raw`$20\text{ mL}$ of $\ce{CH4(g)}$ is exploded with $60\text{ mL}$ of $\ce{O2(g)}$ at constant $T, P$. Find the final total gas volume after cooling back to $25\,^\circ\mathrm{C}$ (where water condenses to liquid).`,
          steps: [
            String.raw`Balanced combustion: $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$.`,
            String.raw`$20\text{ mL}$ $\ce{CH4}$ needs $2 \times 20 = 40\text{ mL}$ $\ce{O2}$. Excess $\ce{O2}$ left $= 60 - 40 = 20\text{ mL}$.`,
            String.raw`$\ce{CO2(g)}$ produced $= 1 \times 20 = 20\text{ mL}$. Liquid $\ce{H2O(l)}$ contributes $0\text{ mL}$ gas volume.`,
            String.raw`Total final gas volume $= V_{\ce{O2},\,\text{left}} + V_{\ce{CO2}} = 20 + 20$.`,
          ],
          finalAnswerLatex: String.raw`V_{\text{final gas}} = \boxed{40\text{ mL}} \quad (\text{Contraction} = 80 - 40 = 40\text{ mL})`,
          takeaway: 'Always check product physical state at final T and P before adding product volumes.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t3-m5',
      code: '3.5',
      title: "Avogadro's Law",
      shortTitle: "Avogadro's Law",
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`Proposed by Amedeo Avogadro (1811): within the ideal-gas approximation, equal volumes of all gases under identical temperature and pressure contain equal numbers of molecules — directly implying $V \propto n$ and explaining why polyatomic gases ($\ce{H2, Cl2, O2}$) split cleanly during gaseous reactions.`,
      formulas: [
        {
          id: 't3-m5-avogadro',
          title: "Avogadro's Gas Volume–Mole Proportionality",
          latex: String.raw`V \propto n \implies \frac{V_1}{n_1} = \frac{V_2}{n_2} \quad (\text{at constant } T, P)`,
          symbols: String.raw`$V$: gas volume; $n$: moles of gas molecules`,
          condition: String.raw`Constant $T, P$; ideal-gas behavior`,
          commonMistake: 'Assuming equal gas volumes contain equal numbers of *atoms* — 1 L O₂ has 2× atoms/molecule vs. 1 L O₃ has 3× atoms/molecule!',
        },
      ],
      keyPoints: [
        { id: 't3-m5-k1', text: 'Equal volumes of $\\ce{H2}$ and $\\ce{O2}$ at identical $T, P$ contain equal numbers of **molecules** ($N$), but vastly unequal **masses** ($m(\\ce{O2}) = 16 \\times m(\\ce{H2})$ because molar mass $M(\\ce{O2}) = 32$ vs $2\\text{ g/mol}$).' },
      ],
      workedExamples: [
        {
          id: 't3-ex-7',
          title: 'Atom Count vs. Molecule Count at Identical T, P',
          prompt: String.raw`Compare the number of molecules and total atoms present in $2\text{ L}$ of $\ce{He(g)}$, $2\text{ L}$ of $\ce{O2(g)}$, and $2\text{ L}$ of $\ce{O3(g)}$ at identical $T$ and $P$.`,
          steps: [
            String.raw`By Avogadro's Law, identical $V, T, P \implies$ equal moles $n$ and equal number of molecules $N$ in all three flasks ($1:1:1$).`,
            String.raw`Total atoms $= N \times \text{atomicity} \implies \ce{He}(1N) : \ce{O2}(2N) : \ce{O3}(3N) = 1 : 2 : 3$.`,
          ],
          finalAnswerLatex: String.raw`\text{Molecules ratio} = \boxed{1:1:1}; \qquad \text{Atoms ratio} = \boxed{1:2:3}`,
          takeaway: "Avogadro's Law equates molecule (entity) counts across equal gas volumes, never total atom counts or masses.",
        },
      ],
    },
    {
      id: 'c1-t3-m6',
      code: '3.6',
      title: 'Law Comparison & Reciprocal Proportions Extension',
      shortTitle: 'Laws Comparison Sheet',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A unified matrix contrasts all five syllabus laws plus Richter’s supplementary Law of Reciprocal Proportions by discoverer, applicability constraints, canonical example, and high-frequency exam trap.',
      tables: [
        {
          title: 'Master Comparison Matrix — Laws of Chemical Combination',
          headers: ['Law', 'Scientist', 'Condition', 'Canonical Example', 'Critical Exam Trap'],
          rows: [
            { cells: ['Conservation of Mass', 'Lavoisier (1789)', 'Closed vessel; no mass escape', String.raw`$12\text{ g C}+32\text{ g O}_2 \to 44\text{ g CO}_2$`, 'Open-beaker gas escape violates balance'] },
            { cells: ['Definite Proportions', 'Proust (1799)', 'Pure stoichiometric compound', String.raw`Pure $\ce{H2O}$ is always $1:8$ mass`, String.raw`Fails for mixtures & heavy-isotope $\ce{D2O}$`] },
            { cells: ['Multiple Proportions', 'Dalton (1803)', '2 elements forming ≥ 2 compounds', String.raw`$\ce{CO}$ ($12:16$) vs. $\ce{CO2}$ ($12:32$) → $1:2$`, 'Must fix mass of 1 element before ratio'] },
            { cells: ['Gaseous Volumes', 'Gay-Lussac (1808)', 'Gases only, constant $T, P$', String.raw`$\ce{2H2(g)+O2(g)->2H2O(g)}$ ($2:1:2$)`, 'Liquids/solids do NOT obey volume ratios'] },
            { cells: ["Avogadro's Law", 'Avogadro (1811)', 'Ideal gas, constant $T, P$', String.raw`$22.41\text{ L}$ STP $= N_A$ molecules`, 'Equal volumes = equal molecules, NOT atoms/mass'] },
            { cells: ['Reciprocal Proportions (Extension)', 'Richter (1792)', 'Masses combining with fixed 3rd element', String.raw`$\ce{CH4}$ ($12:4$), $\ce{CO2}$ ($12:32$) → H:O $4:32=1:8$ matching $\ce{H2O}$`, 'Supplementary classical verification'] },
          ],
        },
      ],
    },
    {
      id: 'c1-t3-m7',
      code: '3.7',
      title: 'Advanced IISER Numerical Law Applications',
      shortTitle: 'IISER Numericals',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Rapid law identification and quantitative cross-checking for unknown compositions, multiple-oxide series, and multi-gas equilibrium/eudiometry systems.',
      workedExamples: [
        {
          id: 't3-ex-8',
          title: 'Identifying the Governing Chemical Law from Data',
          prompt: String.raw`Carbon burns with hydrogen to give $\ce{CH4}$ ($12\text{ g}$ C : $4\text{ g}$ H) and with oxygen to give $\ce{CO2}$ ($12\text{ g}$ C : $32\text{ g}$ O). In water, $4\text{ g}$ H combines with $32\text{ g}$ O ($1:8$). Which supplementary law does this illustrate?`,
          steps: [
            String.raw`Two elements (H and O) separately combine with fixed mass ($12\text{ g}$) of a third element (C) in masses $4\text{ g}$ and $32\text{ g}$ ($1:8$).`,
            String.raw`When H and O combine with each other in $\ce{H2O}$, their combining mass ratio is also $1:8$ (identical simple ratio multiple).`,
          ],
          finalAnswerLatex: String.raw`\text{Law of Reciprocal Proportions (Richter)}`,
          takeaway: 'Three-element pairwise mass consistency is the hallmark signature of Reciprocal Proportions.',
          isExtension: true,
        },
        {
          id: 't3-ex-9',
          title: 'Deducing Gas Formula via Gay-Lussac Volume Ratios',
          prompt: String.raw`$1\text{ volume}$ of gaseous element $A_2$ combines completely with $3\text{ volumes}$ of gaseous element $B_2$ at the same $T$ and $P$ to give $2\text{ volumes}$ of gaseous product $X$. Find the formula of $X$.`,
          steps: [
            String.raw`By Gay-Lussac & Avogadro, volume ratios equal molecular coefficient ratios: $1\,A_2(g) + 3\,B_2(g) \to 2\,X(g)$.`,
            String.raw`Conserve atoms: $2$ atoms of $A$ and $6$ atoms of $B$ go into $2$ molecules of $X$.`,
            String.raw`Atoms per molecule $X$: $A = 2/2 = 1$, $B = 6/2 = 3 \implies X = AB_3$.`,
          ],
          finalAnswerLatex: String.raw`X = \boxed{AB_3} \quad (\text{analogous to } \ce{N2 + 3H2 -> 2NH3})`,
          takeaway: 'Combining Avogadro molecules with atom conservation immediately resolves unknown gas formulas.',
        },
      ],
    },
  ],
  masterSummary: [
    'Conservation of Mass holds strictly across closed systems ($\\sum m_{\\text{in}} = \\sum m_{\\text{out}}$ including excess unreacted mass).',
    'Definite vs. Multiple Proportions: single pure compound (fixed mass %) vs. series of binary compounds (fix 1 element mass to see small integer ratio).',
    'Gay-Lussac applies strictly to GASES measured at the same $T, P$ — verify whether product $\\ce{H2O}$ is steam $(g)$ or condensed liquid $(l)$!',
    'Avogadro: $V \\propto n$ equates **molecule count**, whereas atom count $= N \\times \\text{atomicity}$ and mass $= n M$.',
  ],
  revisionChecklist: [
    'Can verify mass conservation when a reactant is in excess.',
    'Can normalize percentage data to test Multiple Proportions.',
    'Can solve Gay-Lussac combustion volume contraction problems both above and below water condensation temperature.',
  ],
};
