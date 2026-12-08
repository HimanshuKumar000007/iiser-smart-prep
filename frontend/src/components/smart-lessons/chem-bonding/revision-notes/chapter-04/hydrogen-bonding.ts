import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_09_HYDROGEN_BONDING: ChemTopicData = {
  id: 'ch4-topic-09',
  number: 9,
  title: 'Hydrogen Bonding',
  shortTitle: 'Hydrogen Bonding',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '4 Modules (9.1–9.4)',
  syllabusCoverage: [
    'Electrostatic + directional nature, conditions (F, O, N & activated CH), strength (8–42 kJ/mol)',
    'Intermolecular vs Intramolecular H-bonding (o- vs p-nitrophenol, maleic/fumaric acids, chloral hydrate)',
    'Anomalous hydride boiling points (H₂O > HF > NH₃) & Ice hexagonal open cage density (0.917 g/cm³)',
    'Special exam H-bond motifs: KHF₂ ([F–H–F]⁻), carboxylic acid vapour dimers & viscosity rankings',
  ],
  overviewSummary:
    'Covers the electrostatic and directional physics of hydrogen bridges, contrasts intermolecular association vs intramolecular chelation across boiling point/volatility/acidity, and explains anomalous hydride trends and ice density.',
  modules: [
    {
      id: 'mod-4-9-1',
      code: '9.1',
      title: 'Physical Nature, Magnitude & Requirements of Hydrogen Bonding',
      shortTitle: 'Nature & Conditions',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **hydrogen bond** ($\\text{D–H} \\cdots :\\text{A}$) forms when Hydrogen bonded covalently to a tiny strongly electronegative donor ($\\text{F, O, N}$) bears strong $\\delta^+$ and attracts a lone pair on another electronegative atom ($\\text{F, O, N}$ — or rarely Cl/activated $\\text{C–H}$).',
      keyPoints: [
        {
          id: 'kp-4-9-1a',
          text: '**Two Joint Requirements:** (1) High EN difference ($\\text{F } 4.0, \\text{O } 3.44, \\text{N } 3.04$) making $\\text{H}$ strongly protonic ($\\delta^+$); (2) Small donor/acceptor radius concentrating negative lone-pair charge density (explaining why **$\\text{Cl}$** [$\\chi = 3.16 > \\text{N } 3.04$] usually **does NOT form strong ordinary H-bonds**, EXCEPT in special polarized cases like **Chloral hydrate $\\ce{CCl3CH(OH)2}$** & **$o$-chlorophenol**!).',
        },
        {
          id: 'kp-4-9-1b',
          text: '**Activated Carbon Donor Exception:** Chloroform ($\\ce{Cl3C–H}$) forms a weak intermolecular H-bond with Acetone ($\\ce{CH3–CO–CH3}$) because three $-I$ Chlorines pull electron density from C–H — creating a **negative azeotrope** ($\\Delta H_{\\text{mix}} < 0$)!',
        },
        {
          id: 'kp-4-9-1c',
          text: '**Energy Scale Comparison:** Single covalent $\\sim 200\\text{–}500\\text{ kJ/mol}$ $\\gg$ Ordinary H-bond **$10\\text{–}40\\text{ kJ/mol}$** $\\gg$ van der Waals dispersion **$1\\text{–}5\\text{ kJ/mol}$**. Directionality is nearly linear ($\\sim 180^\\circ$).',
        },
      ],
      rapidSummary: [
        'Main-group H-bond power follows EN & compactness: H–F···F (~40) > H–O···O (~25) > H–N···N (~10 kJ/mol).',
        'Chloroform + acetone shows classic activated C–H···O=C hydrogen bonding (negative Raoult deviation).',
      ],
    },
    {
      id: 'mod-4-9-2',
      code: '9.2',
      title: 'Intermolecular vs Intramolecular Hydrogen Bonding',
      shortTitle: 'Inter vs Intra H-Bond',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Intermolecular** H-bonds link neighbouring molecules into polymers/clusters (spiking boiling point, viscosity & water solubility), whereas **Intramolecular** H-bonding closes a 5- or 6-membered internal ring within ONE molecule — suppressing outer association and boosting volatility!',
      diagrams: ['hydrogen-bond-networks'],
      tables: [
        {
          title: 'Intermolecular vs Intramolecular H-Bonding Contrasts (Top IAT Questions)',
          headers: ['Comparison Pair', 'Dominant H-Bond Type', 'Observed Physical / Chemical Separation'],
          rows: [
            { cells: ['**$p$-Nitrophenol** vs **$o$-Nitrophenol**', 'Inter (para) vs Intra 6-ring (ortho)', '$o$-Nitrophenol has MUCH LOWER b.p., is less soluble in $\\text{H}_2\\text{O}$, and is **steam volatile** (separated cleanly by steam distillation!)'] },
            { cells: ['**Chloral hydrate $\\ce{CCl3CH(OH)2}$**', 'Intramolecular $\\text{Cl}\\cdots\\text{H–O}$ 5-rings', 'Violates Erlenmeyer gem-diol instability rule — **isolable crystalline solid!**'] },
            { cells: ['**Salicylic acid** vs $p$-hydroxybenzoic', 'Intramolecular stabilizes salicylate anion', '**$o$-Hydroxybenzoic acid is $\\sim 15\\times$ stronger acid** ($K_{a1}$!) because H-bonding stabilizes conjugate base!'] },
            { cells: ['**Maleic acid (cis)** vs **Fumaric acid (trans)**', 'Intramolecular in Maleate mono-anion', 'Maleic has higher $K_{a1}$ yet LOWER $K_{a2}$ than Fumaric (hard to remove 2nd $\\text{H}^+$ trapped inside chelate ring!)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-9-2',
          title: 'Maleic ($\\text{cis}$) vs Fumaric ($\\text{trans}$) Acid $K_{a1}$ / $K_{a2}$ Inversion',
          prompt: 'Why is Maleic acid stronger than Fumaric acid in $K_{a1}$, yet WEAKER in $K_{a2}$?',
          steps: [
            'Losing the first $\\text{H}^+$ from cis-Maleic acid generates a stable **7-membered intramolecular H-bonded hydrogen maleate anion**, driving $K_{a1}(\\text{maleic}) > K_{a1}(\\text{fumaric})$.',
            'Losing the SECOND $\\text{H}^+$ from hydrogen maleate requires breaking that stabilizing internal H-bond ring and creating close cis $\\ce{COO- / COO-}$ repulsion $\\implies K_{a2}(\\text{maleic}) < K_{a2}(\\text{fumaric})$!',
          ],
          finalAnswerLatex: 'K_{a1}: \\text{Maleic} > \\text{Fumaric}, \\qquad K_{a2}: \\text{Fumaric} > \\text{Maleic}',
          takeaway: 'Intramolecular H-bonding in a neutral molecule lowers b.p. ($o$-nitrophenol); intramolecular H-bonding in a **conjugate base** increases acidity ($o$-salicylic acid, $K_{a1}$ maleic)!',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Intramolecular H-bond (chelation) needs cis/ortho alignment forming a flat 5- or 6-membered ring.',
        'Steam distillation separates steam-volatile o-nitrophenol cleanly from high-boiling p-nitrophenol.',
      ],
    },
    {
      id: 'mod-4-9-3',
      code: '9.3',
      title: 'Hydride Boiling Points ($\\ce{H2O > HF > NH3}$) & Open Cage Structure of Ice',
      shortTitle: 'Water & Ice Cage',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each single $\\text{H–F}$ bond is stronger than an $\\text{O–H}$ H-bond, yet liquid water boils **$80\\text{ K}$ HIGHER** ($373.15\\text{ K}$) than $\\text{HF}$ ($292.7\\text{ K}$) because each $\\ce{H2O}$ has **2 H donors + 2 lone-pair acceptors = FOUR H-bonds per molecule** forming a 3D tetrahedral network!',
      interactiveTool: 'hydrogen-bond-boiling-lab',
      keyPoints: [
        {
          id: 'kp-4-9-3a',
          text: '**Hydride Boiling Orders Across Groups:**\n- Grp 14 (non-H-bonded): $\\ce{CH4 < SiH4 < GeH4 < SnH4}$\n- Grp 15: $\\ce{PH3 < AsH3 < \\mathbf{NH3} < SbH3}$ (watch $\\ce{SbH3 > NH3}$!)\n- Grp 16: $\\ce{H2S < H2Se < H2Te < \\mathbf{H2O}}$ ($\\ce{H2O}$ $373.2\\text{ K}$ tops all!)\n- Grp 17: $\\ce{HCl < HBr < HI < \\mathbf{HF}}$ ($\\ce{HF}$ $292.7\\text{ K}$ tops Grp 17!)\n- **Period 2 Cross-Comparison:** **$\\ce{H2O} \\;(373\\text{ K}) > \\ce{HF} \\;(293\\text{ K}) > \\ce{NH3} \\;(240\\text{ K}) \\gg \\ce{CH4}$**!',
        },
        {
          id: 'kp-4-9-3b',
          text: '**Ice Density Anomaly & 4 °C Maximum:** In solid ice, each O bonds covalently to 2 H atoms and H-bonds to 2 others in an open tetrahedral cage with wide vacant hexagonal channels ($\\rho_{\\text{ice}} = 0.917 < \\rho_{\\text{water}} = 1.000\\text{ g/cm}^3$). On melting at $0^\\circ\\text{C}$, cage collapse densifies liquid water up to **$4^\\circ\\text{C}$** before thermal expansion dominates!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-9-3',
          title: 'Explaining Why $\\text{H}_2\\text{O}$ Beats $\\text{HF}$ in Boiling Point Despite Weaker Individual H-Bonds',
          prompt: 'Individual $\\text{F–H}\\cdots\\text{F}$ bonds ($\\sim 29\\text{–}40\\text{ kJ/mol}$) exceed $\\text{O–H}\\cdots\\text{O}$ ($\\sim 20\\text{ kJ/mol}$). Why is b.p. $\\ce{H2O} \\;(100^\\circ\\text{C}) > \\ce{HF} \\;(19.5^\\circ\\text{C})$?',
          steps: [
            'Hydrogen fluoride has 1 acidic H and 3 lone pairs $\\implies$ forms only **1D zig-zag chains** (~2 H-bonds/molecule on average; even HF vapour retains hexamer/oligomer fragments!).',
            'Water has **2 H donors and 2 lone pairs** in an exact **1:1 match** $\\implies$ forms an infinite **3D network averaging ~4 H-bonds per $\\ce{H2O}$ molecule** $\\implies$ much higher total cohesive enthalpy needed for vaporization!',
          ],
          finalAnswerLatex: '\\text{B.P.}: \\ce{H2O}\\;(373.2\\text{ K, 3D } 4\\text{ H-bonds}) > \\ce{HF}\\;(292.7\\text{ K, 1D zig-zag}) > \\ce{NH3}\\;(239.8\\text{ K})',
          takeaway: 'Notice the subtle Group 15 trap: **$\\ce{SbH3}\\;(256\\text{ K}) > \\ce{NH3}\\;(240\\text{ K})$**! NH₃ beats PH₃ and AsH₃, NOT giant SbH₃!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Hydride boiling winners: H₂O > HF > NH₃ (all liquid/higher than expected), yet watch SbH₃ > NH₃!',
        'Each water molecule in ice forms 4 tetrahedral H-bonds creating vacant hexagonal voids → ice floats.',
      ],
    },
    {
      id: 'mod-4-9-4',
      code: '9.4',
      title: 'Special H-Bond Systems: $\\ce{KHF2}$, Carboxylic Dimers & Viscosity',
      shortTitle: 'KHF₂ & Dimers',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Hydrogen bonding explains ionic bifluoride stability ($\\ce{KHF2}$ exists whereas $\\ce{KHCl2}$ does not!), doubled molecular weights in organic vapours, and alcohol/polyol viscosity jumps.',
      keyPoints: [
        {
          id: 'kp-4-9-4a',
          text: '**Strongest Symmetrical H-Bond ($[\\text{F–H–F}]^-$, $\\approx 163\\text{ kJ/mol}$):** Explains why **$\\ce{KHF2}$** ($\\ce{K+ [HF2]-}$) forms stable crystals while **$\\ce{KHCl2, KHBr2, KHI2}$** do NOT exist!',
        },
        {
          id: 'kp-4-9-4b',
          text: '**Acetic Acid Benzene/Vapour Dimer:** Carboxylic acids ($\\ce{RCOOH}$) pair via **two strong cyclic H-bonds** in benzene or vapour phase near boiling point, giving **double apparent molar mass ($M_{\\text{obs}} = 120$ for $\\ce{CH3COOH}$, $i_{\\text{van\'t Hoff}} = 0.5$)**!',
        },
        {
          id: 'kp-4-9-4c',
          text: '**Viscosity & Boiling Rank by OH Site Count:** More $-\\text{OH}$ groups per molecule increase 3D H-bond cross-linking: **Glycerol ($3\\text{ OH}$) > Ethylene glycol ($2\\text{ OH}$) > Ethanol ($1\\text{ OH}$) > Diethyl ether ($0\\text{ OH}$)**.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-9-4',
          title: 'Ranking Vapour Pressure, Viscosity & Stability via H-Bond Count',
          prompt:
            'Explain why (a) $\\ce{KHF2}$ exists whereas $\\ce{KHCl2}$ does not, and (b) Glycerol has far higher viscosity and lower vapour pressure than Ethanol.',
          steps: [
            '(a) $\\text{F}^-$ strongly H-bonds to HF to create stable linear symmetric $[\\text{F}\\cdots\\text{H}\\cdots\\text{F}]^-$ ($\\sim 163\\text{ kJ/mol}$); larger $\\text{Cl}^-$ cannot form a stable $[\\text{HCl}_2]^-$ anion.',
            '(b) Glycerol ($\\ce{HOCH2–CH(OH)–CH2OH}$) carries 3 H-bonding hydroxyl sites per molecule creating a dense entangled network, spiking viscosity and suppressing escaping tendency (vapour pressure).',
          ],
          finalAnswerLatex: '\\text{Viscosity}: \\text{Glycerol} > \\text{Glycol} > \\text{Ethanol} > \\text{Ether}; \\qquad \\ce{KHF2}\\text{ stable vs }\\ce{KHCl2}\\text{ unstable}',
          takeaway: 'Remember **Boric acid $\\ce{H3BO3}$** also owes its slippery layered-sheet crystal structure and soapy feel to planar hexagonal H-bonded $\\text{B(OH)}_3$ sheets!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'KHF₂ forms via ultra-strong symmetric [F–H–F]⁻ H-bond (does not occur for Cl, Br, I).',
        '3-OH Glycerol > 2-OH Glycol > 1-OH Alcohol in viscosity & boiling point (opposite in vapour pressure!).',
      ],
    },
  ],
  masterSummary: [
    'Strong H-bonding requires H bonded to tiny electronegative F, O, or N (plus special polarized CHCl₃/chloral cases).',
    'Intermolecular H-bonds elevate b.p./viscosity; intramolecular chelation makes o-nitrophenol steam-volatile & elevates o-salicylic/maleic K_a1.',
    'H₂O (373 K, 4 H-bonds) > HF (293 K, zig-zag chains) > NH₃ (240 K); ice floats due to open tetrahedral voids; KHF₂ contains [F–H–F]⁻.',
  ],
  revisionChecklist: [
    'Compare boiling orders cleanly across Groups 14, 15 (SbH₃ > NH₃!), 16 (H₂O max), and 17 (HF max).',
    'Predict steam volatility, water solubility, and K_a1 / K_a2 gaps in ortho vs para and cis vs trans isomers.',
    'Explain ice density < water density, 4 °C density peak, KHF₂ stability, and CH₃COOH cyclic vapour dimer.',
  ],
};
