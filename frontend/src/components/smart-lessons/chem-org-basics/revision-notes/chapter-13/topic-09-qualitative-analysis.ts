import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_09_QUALITATIVE_ANALYSIS: ChemTopicData = {
  id: 'ch13-topic-09',
  number: 9,
  title: 'Qualitative Analysis of Organic Compounds',
  shortTitle: 'Qualitative Tests',
  priority: 'Very High',
  estimatedMinutes: 14,
  recommendedModulesLabel: '3 Modules (9.1–9.3)',
  syllabusCoverage: [
    'Detection of Carbon & Hydrogen with Dry $\\ce{CuO}$ (Lime Water & Anhydrous $\\ce{CuSO4}$)',
    'Lassaigne’s Sodium Fusion Extract: Why Covalent Bonds Must Convert to Ionic $\\ce{NaCN, Na2S, NaX}$',
    'Tests for Nitrogen (Prussian Blue), Sulfur (Nitroprusside/PbS), Simultaneous N+S ($\\ce{NaSCN}$ Blood Red Trap), Halogens ($\\ce{HNO3}$ Boil Rule) & Phosphorus',
  ],
  overviewSummary:
    'Covers dry cupric-oxide oxidation for C/H alongside complete Lassaigne sodium-fusion test chemistry, exact coordination colours, blood-red thiocyanate interference, and the mandatory HNO₃ boil for halogens.',
  modules: [
    {
      id: 'mod-13-9-1',
      code: '9.1',
      title: 'Detection of Carbon & Hydrogen Using Dry Cupric Oxide ($\\ce{CuO}$)',
      shortTitle: 'C & H CuO Test',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating dry organic matter mixed with pure dry **copper(II) oxide ($\\ce{CuO}$)** oxidises organic carbon completely into **$\\ce{CO2}$** (turning clear lime water milky via $\\ce{CaCO3}$) and organic hydrogen into **$\\ce{H2O}$** droplets (turning white **anhydrous $\\ce{CuSO4}$ blue** via $\\ce{CuSO4.5H2O}$).',
      chemicalEquations: [
        {
          id: 'eq-13-9-1',
          title: 'Cupric Oxide Combustion & Product Traps',
          ce: 'C + 2CuO ->[\\Delta] 2Cu + CO2; \\qquad 2H + CuO ->[\\Delta] Cu + H2O',
          note: 'CO2 + Ca(OH)2 -> CaCO3(white milky) + H2O; H2O + CuSO4(white) -> CuSO4.5H2O(blue).',
        },
      ],
      rapidSummary: [
        'Prolonged excess $\\ce{CO2}$ dissolves milky $\\ce{CaCO3}$ back into soluble calcium bicarbonate $\\ce{Ca(HCO3)2}$!',
      ],
    },
    {
      id: 'mod-13-9-2',
      code: '9.2',
      title: 'Lassaigne’s Test: Nitrogen, Sulfur & the N + S Blood-Red Trap',
      shortTitle: 'Lassaigne N, S & N+S',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Covalent $\\ce{C-N}$, $\\ce{C-S}$, and $\\ce{C-X}$ bonds fail aqueous precipitation directly. Fusing with clean metallic **sodium** converts them into water-soluble **ionic sodium salts ($\\ce{NaCN, Na2S, NaX}$)** so standard inorganic spot reagents work! If **both N and S** inhabit the same molecule, sodium fusion produces **$NaSCN$**, which stains **$\\ce{Fe^{3+}}$ blood-red**!',
      diagrams: ['org-lassaigne-qualitative-flow'],
      diagramCaptions: {
        'org-lassaigne-qualitative-flow': 'Sodium fusion extract branching into Prussian blue (N), nitroprusside violet (S), blood-red (N+S), AgX (Cl/Br/I), and yellow molybdate (P).',
      },
      interactiveTool: 'lassaigne-qualitative-lab',
      chemicalEquations: [
        {
          id: 'eq-13-9-2a',
          title: 'Prussian Blue (N Only) vs Blood-Red Thiocyanate (N + S)',
          ce: '6CN- + Fe^{2+} -> [Fe(CN)6]^{4-} ->[Fe^{3+}/H+] Fe4[Fe(CN)6]3\\text{ (Prussian Blue)}',
          note: 'When N + S co-exist: Na + C + N + S -> NaSCN ->[Fe3+] [Fe(SCN)]^{2+} (Blood red). Fuse with EXCESS Na to split NaSCN + 2Na -> NaCN + Na2S!',
        },
        {
          id: 'eq-13-9-2b',
          title: 'Sulfur Extract Tests: Violet Nitroprusside & Black Lead Sulfide',
          ce: 'S^{2-} + [Fe(CN)5NO]^{2-} -> [Fe(CN)5NOS]^{4-}\\text{ (Violet)}',
          note: 'Notice iron sits as Fe(+II) inside nitroprusside + S(2-) forming violet thionitroprusside; with acetic acid + Pb(OAc)2 it gives black PbS.',
        },
      ],
      traps: [
        {
          id: 'trap-13-9-2',
          trap: 'Expecting hydrazine ($\\ce{NH2NH2}$) or hydroxylamine ($\\ce{NH2OH}$) to pass Lassaigne’s test for nitrogen!',
          correction: 'Lassaigne’s test forms cyanide ($\\ce{CN-}$) which **strictly requires CARBON** inside the compound! Carbon-free $\\ce{N2H4}$, $\\ce{NH2OH}$, or $\\ce{NH4Cl}$ fail Lassaigne unless spiked with carbon! Diazonium salts also lose $\\ce{N2}$ gas on gentle warming before fusion finishes.',
        },
      ],
      rapidSummary: [
        'N only $\\to$ **$\\ce{Fe4[Fe(CN)6]3}$** Prussian blue (or ferriferrocyanide); N + S $\\to$ **$\\ce{[Fe(SCN)]^{2+}}$** Blood-red; Hydrazine fails (no C)!',
      ],
    },
    {
      id: 'mod-13-9-3',
      code: '9.3',
      title: 'Lassaigne Halogen Test ($\\ce{HNO3}$ Boil Rule) & Phosphorus Detection',
      shortTitle: 'Halogens & Phosphorus',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Before dripping $\\ce{AgNO3}$ to precipitate silver halides ($\\ce{AgCl/AgBr/AgI}$), ALWAYS **acidify and boil the extract thoroughly with conc. $\\ce{HNO3}$**! Otherwise remaining $\\ce{CN-}$ forms a misleading **white $\\ce{AgCN}$** precipitate and $\\ce{S^{2-}}$ forms **black $\\ce{Ag2S}$**.',
      tables: [
        {
          title: 'AgNO₃ Halide Colours, Solubility & Phosphorus Reagent',
          headers: ['Ion', 'Precipitate', 'Colour', 'Behaviour in NH₄OH / Detection Reagent'],
          rows: [
            { cells: ['$\\ce{Cl-}$', '$\\ce{AgCl}$', 'Curdy white', 'Readily **soluble** in $\\ce{NH4OH}$'] },
            { cells: ['$\\ce{Br-}$', '$\\ce{AgBr}$', 'Pale yellow', '**Sparingly soluble** in $\\ce{NH4OH}$'] },
            { cells: ['$\\ce{I-}$', '$\\ce{AgI}$', 'Bright yellow', '**Insoluble** in $\\ce{NH4OH}$'] },
            { cells: ['$\\ce{PO4^{3-}}$', '$\\ce{(NH4)3PO4.12MoO3}$', 'Canary yellow', 'Fuse w/ **$\\ce{Na2O2}$**, boil w/ **conc. $\\ce{HNO3}$** + ammonium molybdate!'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-13-9-3a',
          text: 'Boil off toxic volatile gases: $\\ce{NaCN + HNO3 -> NaNO3 + HCN(g) ^}$ and $\\ce{Na2S + 2HNO3 -> 2NaNO3 + H2S(g) ^}$ before adding $\\ce{AgNO3}$!',
        },
        {
          id: 'kp-13-9-3b',
          text: '**Copper Beilstein Flame Trap:** Heating $\\ce{R-X}$ on copper wire glows green for $\\ce{Cl/Br/I}$, **fails for fluorine ($\\ce{CuF2}$ non-volatile!)**, and falsely turns green for fluorine-free urea/thiourea (forming volatile $\\ce{Cu(CN)2}$)!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Never add $\\ce{AgNO3}$ before boiling away $\\ce{HCN}$ & $\\ce{H2S}$ with conc. $\\ce{HNO3}$! Fluorine cannot precipitate $\\ce{AgF}$ (water-soluble).',
      ],
    },
  ],
  masterSummary: [
    'Prussian blue = $\\ce{Fe4[Fe(CN)6]3}$; Sodium nitroprusside complex = $\\ce{[Fe(CN)5NOS]^{4-}}$ (violet); Mixed N+S = $\\ce{[Fe(SCN)]^{2+}}$ (blood-red).',
    'Carbon-less N compounds (hydrazine) and thermally fragile diazonium salts fail standard Lassaigne’s test.',
    'Boiling sodium extract with conc. HNO₃ prevents white AgCN & black Ag₂S false positives.',
  ],
  revisionChecklist: [
    'Memorise why excess metallic Na cleaves NaSCN back into NaCN + Na₂S.',
    'Recall NH₄OH solubility gradation across AgCl (soluble), AgBr (sparing), AgI (insoluble), and AgF (soluble in H₂O).',
  ],
};
