import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_IMPORTANT_COMPOUNDS: ChemTopicData = {
  id: 'ch5-topic-04',
  number: 4,
  title: 'Some Important Compounds of Transition Elements',
  shortTitle: 'K₂Cr₂O₇ & KMnO₄',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '5 Modules (4.1–4.5)',
  syllabusCoverage: [
    'Potassium Dichromate (K₂Cr₂O₇): Industrial manufacture from Chromite ore (FeCr₂O₄)',
    'Chromate (yellow) ⇌ Dichromate (orange) pH equilibrium, Cr–O–Cr geometry (126°) & Chromyl Chloride test',
    'Dichromate acidic oxidizing half-reaction (n = 6, E = M/6) & reactions with Fe²⁺, I⁻, H₂S, Sn²⁺, SO₂',
    'Potassium Permanganate (KMnO₄): Manufacture from Pyrolusite (MnO₂), manganate disproportionation & Δ decomposition',
    'Permanganate oxidizing reactions & equivalent mass across acidic (n = 5), neutral (n = 3) & strong alkaline (n = 1) media',
  ],
  overviewSummary:
    'Covers every industrial step, crystal-structure detail, pH equilibrium switch, equivalent-weight calculation, and conserved redox stoichiometry of the two NCERT benchmark oxidants: K₂Cr₂O₇ and KMnO₄.',
  modules: [
    {
      id: 'mod-5-4-1',
      code: '4.1',
      title: 'Potassium Dichromate ($\\ce{K2Cr2O7}$): Preparation from Chromite Ore',
      shortTitle: 'K₂Cr₂O₇ Preparation',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Commercial $\\ce{K2Cr2O7}$ is extracted from **chromite ore ($\\ce{FeCr2O4}$)** in three classical stages: alkaline aerial roasting to soluble sodium chromate, acidification to sodium dichromate, and double decomposition with $\\ce{KCl}$ exploiting lower $\\ce{K2Cr2O7}$ solubility.',
      formulas: [
        {
          id: 'f-5-4-1',
          title: 'Three-Stage Industrial Manufacture of $\\ce{K2Cr2O7}$',
          latex: '\\begin{aligned} 4\\ce{FeCr2O4} + 8\\ce{Na2CO3} + 7\\ce{O2} &\\longrightarrow 8\\ce{Na2CrO4}\\;(\\text{yellow}) + 2\\ce{Fe2O3} + 8\\ce{CO2} \\\\ 2\\ce{Na2CrO4} + \\ce{H2SO4} &\\longrightarrow \\ce{Na2Cr2O7}\\;(\\text{orange}) + \\ce{Na2SO4}\\downarrow + \\ce{H2O} \\\\ \\ce{Na2Cr2O7} + 2\\ce{KCl} &\\longrightarrow \\ce{K2Cr2O7}\\downarrow\\;(\\text{orange crystals}) + 2\\ce{NaCl} \\end{aligned}',
          symbols: 'Step 1 separates soluble $\\ce{Na2CrO4}$ from insoluble $\\ce{Fe2O3}$; Step 3 crystallizes $\\ce{K2Cr2O7}$ on cooling because it is far less soluble in water than $\\ce{Na2Cr2O7}$',
          units: 'stoichiometric industrial sequence',
          condition: '$\\ce{KCl}$ is added directly to concentrated $\\ce{Na2Cr2O7}$ (never reverse!)',
        },
      ],
      traps: [
        {
          id: 't-5-4-1',
          trap: 'Adding $\\ce{KOH}$ or using $\\ce{K2CO3}$ initially instead of $\\ce{Na2CO3} + \\ce{KCl}$, or thinking $\\ce{Na2Cr2O7}$ is used directly as a primary standard.',
          correction: '$\\ce{Na2Cr2O7}$ is hygroscopic/more soluble, so **$\\ce{KCl}$ metathesis** crystallizes non-deliquescent **$\\ce{K2Cr2O7}$** (a reliable volumetric primary standard)!',
        },
      ],
      rapidSummary: [
        'Chromite (FeCr₂O₄) + Na₂CO₃ + O₂ → Na₂CrO₄ (yellow) → Na₂Cr₂O₇ (acidified) → + KCl → orange K₂Cr₂O₇ crystals.',
        'Orange K₂Cr₂O₇ precipitates because its water solubility is much lower than Na₂Cr₂O₇.',
      ],
    },
    {
      id: 'mod-5-4-2',
      code: '4.2',
      title: 'Chromate $\\rightleftharpoons$ Dichromate pH Equilibrium, Bond Lengths & Chromyl Chloride',
      shortTitle: 'CrO₄²⁻ ⇌ Cr₂O₇²⁻',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chromate ($\\ce{CrO4^2-}$, **yellow, alkaline**) and Dichromate ($\\ce{Cr2O7^2-}$, **orange, acidic**) interconvert purely with $\\text{pH}$ **without any redox change** (both remain **$\\text{Cr}(+6),\\; d^0$**), sharing vertex-linked $CrO_4$ tetrahedra.',
      diagrams: ['chromate-dichromate-eq'],
      interactiveTool: 'chromate-ph-3d-studio',
      formulas: [
        {
          id: 'f-5-4-2',
          title: 'Reversible Non-Redox pH Equilibrium & Bond Parameters',
          latex: '2\\ce{CrO4^2-}\\;(\\text{Yellow}) + 2\\ce{H+} \\;\\xrightleftharpoons[\\text{Base } (\\ce{OH-}),\\;\\text{pH} > 8]{\\text{Acid } (\\ce{H+}),\\;\\text{pH} < 4}\\; \\ce{Cr2O7^2-}\\;(\\text{Orange}) + \\ce{H2O}',
          symbols: 'Chromate: 4 equal $\\text{Cr–O} = 166\\text{ pm}$; Dichromate: 6 equal terminal $\\text{Cr–O} = 163\\text{ pm}$ + 2 longer bridged $\\text{Cr–O} = 179\\text{ pm}$ at $\\angle\\text{Cr–O–Cr} = 126^\\circ$',
          units: 'Oxidation state unchanged at $\\text{Cr}(+6)$ throughout',
          condition: 'In acidic peroxide test, $\\ce{Cr2O7^2-}$ forms deep blue **$\\ce{CrO5}$** (butterfly peroxo complex containing $\\text{Cr}(+6)$ with TWO $-\\text{O–O}-$ bonds and one $=\\text{O}$)!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-4-2',
          title: 'Terminal vs Bridged Cr–O Bonds in $\\ce{Cr2O7^2-}$ & Chromyl Chloride Test',
          prompt:
            'How many equivalent Cr–O bonds exist in $\\ce{Cr2O7^2-}$, and write the confirmatory red-vapour Chromyl Chloride test for chloride ions.',
          steps: [
            'Resonance delocalizes negative charge evenly over the **6 terminal** Cr–O links ($163\\text{ pm}$, $BO = 1.67$), leaving **2 bridged** Cr–O links ($179\\text{ pm}$, $BO = 1$, $\\angle = 126^\\circ$).',
            'Heating solid $\\text{Cl}^-$ salt with $\\ce{K2Cr2O7}$ + conc. $\\ce{H2SO4}$ releases deep-red fumes of volatile tetrahedral **$\\ce{CrO2Cl2}$**: $4\\ce{NaCl} + \\ce{K2Cr2O7} + 6\\ce{H2SO4} \\to 2\\ce{CrO2Cl2}\\uparrow + 2\\ce{KHSO4} + 4\\ce{NaHSO4} + 3\\ce{H2O}$.',
            'Passing red $\\ce{CrO2Cl2}$ into $\\ce{NaOH}$ gives yellow $\\ce{Na2CrO4}$ ($\\to$ yellow $\\ce{PbCrO4}$ ppt with acetic acid + lead acetate). *Note: Covalent $\\ce{HgCl2, AgCl, PbCl2, SnCl4}$ fail this test!*',
          ],
          finalAnswerLatex: '\\ce{Cr2O7^2-}: 6\\text{ eq. terminal } (163\\text{ pm}) + 2\\text{ bridge } (179\\text{ pm});\\quad \\text{Red gas} = \\ce{CrO2Cl2}',
          takeaway: 'Notice BOTH classic IAT qualitative ions: **$\\ce{CrO2Cl2}$** (red vapour, $\\text{Cl}^-$ only — $\\text{Br}^-/\\text{I}^-$ give free $\\text{Br}_2/\\text{I}_2$ instead!) and **$\\ce{CrO5}$** ($\\text{Cr} = +6$ butterfly peroxide).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Acidify yellow CrO₄²⁻ → orange Cr₂O₇²⁻; alkalize orange Cr₂O₇²⁻ → yellow CrO₄²⁻ (pure acid-base condensation, no redox!).',
        'Dichromate geometry: 6 identical terminal bonds (163 pm) + 2 longer Cr–O–Cr bridge bonds (179 pm, 126°).',
      ],
    },
    {
      id: 'mod-5-4-3',
      code: '4.3',
      title: 'Oxidizing Power & Stoichiometry of Dichromate in Acidic Solution',
      shortTitle: 'Dichromate Redox (n=6)',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'In acidic medium, **1 mole of $\\ce{Cr2O7^2-}$ gains 6 electrons** ($\\ce{Cr}(+6) \\to \\ce{Cr}(+3)$, green $\\ce{Cr^3+}$, $E^\\circ = +1.33\\text{ V}$, equivalent weight $E = M/6 = 294.18/6 = 49.03\\text{ g/eq}$), oxidizing $\\ce{Fe^2+}$, $\\ce{I-}$, $\\ce{H2S}$, $\\ce{Sn^2+}$, and $\\ce{SO2}$ cleanly.',
      tables: [
        {
          title: 'Essential Acidic $\\ce{Cr2O7^2-}$ Redox Reactions ($\\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$)',
          headers: ['Reductant', 'Oxidation Product', 'Balanced Net Ionic Ratio (Cr₂O₇²⁻ : Reductant)', 'Visual Change'],
          rows: [
            { cells: ['$\\ce{Fe^2+}$', '$\\ce{Fe^3+}$ ($1e^-$)', '$\\mathbf{1 : 6}$ ($+ 14\\ce{H+} + 6\\ce{Fe^2+} \\to 2\\ce{Cr^3+} + 6\\ce{Fe^3+} + 7\\ce{H2O}$)', 'Orange → Green / Yellow'] },
            { cells: ['$\\ce{I-}$', '$\\ce{I2}$ ($2e^-$ per $\\text{I}_2$)', '$\\mathbf{1 : 6\\;\\ce{I-}}$ ($\\to 3\\ce{I2}$ liberated!)', 'Orange → Brown $\\ce{I2}$'] },
            { cells: ['$\\ce{Sn^2+}$', '$\\ce{Sn^4+}$ ($2e^-$)', '$\\mathbf{1 : 3}$ ($+ 14\\ce{H+} + 3\\ce{Sn^2+} \\to 2\\ce{Cr^3+} + 3\\ce{Sn^4+} + 7\\ce{H2O}$)', 'Orange → Emerald Green'] },
            { cells: ['$\\ce{H2S}$', '$\\ce{S}\\downarrow$ ($2e^-$)', '$\\mathbf{1 : 3}$ ($+ 8\\ce{H+} + 3\\ce{H2S} \\to 2\\ce{Cr^3+} + 3\\ce{S}\\downarrow + 7\\ce{H2O}$)', 'Orange → Green + Yellow S ppt'] },
            { cells: ['$\\ce{SO2}$', '$\\ce{SO4^2-}$ ($2e^-$)', '$\\mathbf{1 : 3}$ ($+ 2\\ce{H+} + 3\\ce{SO2} \\to 2\\ce{Cr^3+} + 3\\ce{SO4^2-} + \\ce{H2O}$)', 'Orange paper turns green'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-4-3',
          title: 'Moles of $\\ce{Cr2O7^2-}$ Needed to Oxidize $1\\text{ mol}$ $\\ce{FeC2O4}$',
          prompt:
            'Calculate the exact moles of $\\ce{K2Cr2O7}$ required to completely oxidize $1\\text{ mol}$ of ferrous oxalate ($\\ce{FeC2O4}$) in dilute acid.',
          steps: [
            'BOTH $\\ce{Fe^2+}$ ($+2 \\to +3$, $1e^-$) AND $\\ce{C2O4^2-}$ ($2\\text{C}(+3) \\to 2\\text{CO}_2(+4)$, $2e^-$) get oxidized!',
            'Total electrons donated by $1\\text{ mol } \\ce{FeC2O4} = 1 + 2 = \\mathbf{3\\text{ equivalents}}$ (total $n = 3$).',
            'Equivalents balance ($n_1 \\cdot N_1 = n_2 \\cdot N_2$): $6 \\times n_{\\ce{K2Cr2O7}} = 3 \\times 1 \\implies n_{\\ce{K2Cr2O7}} = \\mathbf{0.5\\text{ mol}}$.',
          ],
          finalAnswerLatex: 'n(\\ce{K2Cr2O7}) = \\frac{3}{6} = 0.50\\text{ mol per mol } \\ce{FeC2O4}',
          takeaway: 'With $\\ce{K2Cr2O7}$ vs $\\ce{FeC2O4}$ (a HUGE IAT favorite!), remember **$n(\\ce{FeC2O4}) = 3$** so $n_{\\ce{K2Cr2O7}} = 3/6 = 0.5$ and $n_{\\ce{KMnO4}} = 3/5 = 0.6\\text{ mol}$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Acidic dichromate ALWAYS drops Cr(+6) → Cr(+3) across two Cr atoms (n-factor = 6; E = M/6 = 49.03 g/eq).',
        '1 mol Cr₂O₇²⁻ oxidizes 6 mol Fe²⁺, 6 mol I⁻ (gives 3 I₂), 3 mol Sn²⁺, 3 mol H₂S, or 2 mol FeC₂O₄.',
      ],
    },
    {
      id: 'mod-5-4-4',
      code: '4.4',
      title: 'Potassium Permanganate ($\\ce{KMnO4}$): Manufacture, Disproportionation & Heating',
      shortTitle: 'KMnO₄ Synthesis',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Prepared in two stages from **pyrolusite ($\\ce{MnO2}$)**: alkaline oxidative fusion to dark green **potassium manganate ($\\ce{K2MnO4}$)**, followed by electrolytic (or acidic disproportionation) oxidation into deep purple **$\\ce{KMnO4}$**.',
      formulas: [
        {
          id: 'f-5-4-4',
          title: 'Pyrolusite Conversion, Acidic Disproportionation & Thermal Decomposition',
          latex: '\\begin{aligned} 2\\ce{MnO2} + 4\\ce{KOH} + \\ce{O2} &\\xrightarrow{\\Delta} 2\\ce{K2MnO4}\\;(\\text{dark green}) + 2\\ce{H2O} \\\\ 3\\ce{MnO4^2-} + 4\\ce{H+} &\\longrightarrow 2\\ce{MnO4-}\\;(\\text{purple}) + \\ce{MnO2}\\downarrow + 2\\ce{H2O} \\\\ 2\\ce{KMnO4} &\\xrightarrow{513\\text{ K}} \\ce{K2MnO4} + \\ce{MnO2} + \\ce{O2}\\uparrow \\end{aligned}',
          symbols: 'Commercial route uses **alkaline electrolytic oxidation** of $\\ce{MnO4^2-} \\to \\ce{MnO4-}$ (giving 100\\% yield without $\\ce{MnO2}$ sludge!)',
          units: 'balanced redox sequence',
          condition: '$\\ce{MnO4^2-}$ ($d^1$, $\\mu \\approx 1.73\\text{ BM}$) is ONLY stable in strong alkali; any acid / $\\ce{CO2}$ disproportionates it ($2:1$ $\\ce{MnO4-} : \\ce{MnO2}$)',
        },
      ],
      traps: [
        {
          id: 't-5-4-4',
          trap: 'Saying BOTH $\\ce{MnO4-}$ and $\\ce{MnO4^2-}$ are paramagnetic (or both diamagnetic) and have unequal Mn–O bond lengths.',
          correction: 'Both are tetrahedral ($sp^3/d^3s$, all 4 Mn–O bonds equal); **$\\ce{MnO4-}$ ($d^0$, purple) is DIAMAGNETIC**, whereas **$\\ce{MnO4^2-}$ ($d^1$, dark green) is PARAMAGNETIC ($\\mu = 1.73\\text{ BM}$)** with slightly longer $\\text{Mn–O}$ ($165.9$ vs $162.9\\text{ pm}$)!',
        },
      ],
      rapidSummary: [
        'MnO₂ + KOH + O₂ → dark green K₂MnO₄ (d¹, paramag) → electrolytic oxidation (or acid/CO₂ disproportionation) → KMnO₄ (d⁰, diamag, purple).',
        'Heating solid KMnO₄ at 513 K releases pure O₂ alongside K₂MnO₄ + MnO₂.',
      ],
    },
    {
      id: 'mod-5-4-5',
      code: '4.5',
      title: '$\\ce{KMnO4}$ Oxidizing Reactions Across pH & Self-Indicating Oxalate Titration',
      shortTitle: 'KMnO₄ 3-pH Redox',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Permanganate changes reduction product—and hence **$n$-factor & equivalent weight**—sharply with solution pH: **Acidic ($n=5 \\to \\ce{Mn^2+}$)**, **Neutral/Mild Alkali ($n=3 \\to \\ce{MnO2}$)**, and **Strong Alkali ($n=1 \\to \\ce{MnO4^2-}$)**.',
      diagrams: ['kmno4-redox-pathways'],
      interactiveTool: 'kmno4-equivalent-redox-lab',
      tables: [
        {
          title: 'Permanganate Stoichiometry Benchmarks ($M_{\\ce{KMnO4}} = 158.03\\text{ g/mol}$)',
          headers: ['Medium / Substrate', 'Half / Net Balanced Reaction Highlights', '$n$-Factor', 'Equivalent Mass $E$', 'Signature Observation'],
          rows: [
            { cells: ['**Acidic** (dil. $\\ce{H2SO4}$)', '$\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}$', '$n = 5$', '$M/5 = 31.6\\text{ g/eq}$', 'Purple decolorized completely'] },
            { cells: ['$\\text{C}_2\\text{O}_4^{2-}$ (warm acid)', '$2\\ce{MnO4- + 5C2O4^2- + 16H+ -> 2Mn^2+ + 10CO2 + 8H2O}$', '$n = 5$', 'Warm at $60^\\circ\\text{C}$', '**Autocatalyzed by product $\\ce{Mn^2+}$!**'] },
            { cells: ['$\\text{NO}_2^-$, $\\text{SO}_3^{2-}$, $\\text{S}^{2-}$ (acid)', '$2\\ce{MnO4- + 5NO2- + 6H+ -> 2Mn^2+ + 5NO3- + 3H2O}$', '$n = 5$', '$\\text{Fe}^{2+}: 1\\text{:}5$ ratio', 'Fast room-temp self-indicator'] },
            { cells: ['**Neutral / Faint Alkali**', '$\\ce{MnO4- + 2H2O + 3e- -> MnO2\\downarrow + 4OH-}$', '$n = 3$', '$M/3 = 52.7\\text{ g/eq}$', '**Key trap:** $8\\ce{MnO4- + 3S2O3^2- + H2O -> 8MnO2 + 6SO4^2- + 2OH-}$!'] },
            { cells: ['$\\text{I}^-$ in **Neutral/Alkali**', '$2\\ce{MnO4- + H2O + I- -> 2MnO2 + 2OH- + IO3-}$', '$n = 3$', '$1\\text{ I}^- \\to \\text{IO}_3^-$ ($6e^-$)', 'Acidic $\\ce{MnO4-}$ gives **$\\ce{I2}$**, neutral gives **$\\ce{IO3-}$**!'] },
            { cells: ['**Strong Alkali** (conc.)', '$\\ce{MnO4- + e- -> MnO4^2-}$', '$n = 1$', '$M/1 = 158.0\\text{ g/eq}$', 'Purple turns dark green'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-4-5',
          trap: 'Acidifying $\\ce{KMnO4}$ titrations with **HCl** or **HNO₃**, OR assuming neutral $\\ce{KMnO4}$ oxidizes $\\ce{I-}$ only to $\\ce{I2}$.',
          correction: '1) **NEVER use HCl** (dil. or conc.) to acidify $\\ce{KMnO4}$ because $\\ce{MnO4-}$ oxidizes $\\ce{Cl-}$ into toxic $\\ce{Cl2}$ gas! Use dilute **$\\ce{H2SO4}$** cleanly ($\\text{SO}_4^{2-}$ resists oxidation). 2) Neutral/mild alkali $\\ce{KMnO4}$ oxidizes $\\ce{I-}$ all the way to **iodate ($\\ce{IO3-}$)** while itself forming brown $\\ce{MnO2}$!',
        },
      ],
      rapidSummary: [
        'Equivalent weight of KMnO₄: Acidic M/5 (31.6) · Neutral M/3 (52.7) · Strong Alkali M/1 (158.0).',
        'Classic NCERT traps: I⁻ → I₂ (acidic) vs I⁻ → IO₃⁻ (neutral); MnO₄⁻ + S₂O₃²⁻ (neutral) → MnO₂ + SO₄²⁻; Mn²⁺ autocatalyzes oxalate titration; NEVER acidify KMnO₄ with HCl!',
      ],
    },
  ],
  masterSummary: [
    'Chromate (CrO₄²⁻, yellow, alkaline) ⇌ Dichromate (Cr₂O₇²⁻, orange, acidic) is pure acid–base condensation at constant Cr(+6).',
    'Acidic K₂Cr₂O₇ takes 6 e⁻ (Cr+6 → Cr+3); KMnO₄ takes 5 e⁻ (acidic → Mn²⁺), 3 e⁻ (neutral → MnO₂), or 1 e⁻ (strong base → MnO₄²⁻).',
    'Always use dil. H₂SO₄ (not HCl) for KMnO₄ titrations and note I⁻ → IO₃⁻ vs S₂O₃²⁻ → SO₄²⁻ in neutral medium.',
  ],
  revisionChecklist: [
    'Balance all 3 industrial steps from chromite ore to K₂Cr₂O₇ and pyrolusite to KMnO₄.',
    'Solve FeC₂O₄ / Fe²⁺ / C₂O₄²⁻ / I⁻ equivalence problems against both K₂Cr₂O₇ and KMnO₄.',
    'Explain structure differences between CrO₄²⁻, Cr₂O₇²⁻ (126°, 163 vs 179 pm), MnO₄⁻, and MnO₄²⁻.',
  ],
};
