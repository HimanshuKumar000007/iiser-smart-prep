import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_BOND_PARAMS_DIPOLE: ChemTopicData = {
  id: 'ch4-topic-03',
  number: 3,
  title: 'Bond Parameters & Polarity of Bonds',
  shortTitle: 'Bond Params & Dipole',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '6 Modules (3.1–3.6)',
  syllabusCoverage: [
    'Bond length, covalent radii additivity & bond multiplicity contraction',
    'Bond angle trends: hybridization, lone pairs, EN shifts & Drago Rule',
    'Bond enthalpy vs mean bond enthalpy, reaction ΔH & lone-pair weakening',
    'Bond order correlations across neutral, ionic & resonance species',
    'Dipole moment (μ = q × d), units & percentage ionic character calculations',
    'Symmetry vector cancellation, NH₃ vs NF₃ comparison & cis/trans polarity',
  ],
  overviewSummary:
    'Covers equilibrium geometry and energy metrics of covalent bonds — bond length, angle (plus Drago’s rule), enthalpy, and bond order — alongside quantitative dipole vector cancellation and ionic percentages.',
  modules: [
    {
      id: 'mod-4-3-1',
      code: '3.1',
      title: 'Bond Length, Covalent Radii & Bond Multiplicity',
      shortTitle: 'Bond Length',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Bond length** is the equilibrium internuclear distance between two bonded nuclei ($r_A + r_B$ corrected for polarity), shrinking with rising bond order and rising % $s$-character.',
      formulas: [
        {
          id: 'f-4-3-1',
          title: 'Additive Covalent Distance Rule',
          latex: 'd_{A-B} \\approx r_A + r_B - 0.09\\,|\\chi_A - \\chi_B|\\;(\\text{Å})',
          symbols: '$r_A, r_B$: single-bond covalent radii; $|\\Delta\\chi|$: Pauling EN difference (Schomaker–Stevenson contraction)',
          units: '$\\text{Å}$ or $\\text{pm}$ ($1\\text{ Å} = 100\\text{ pm}$)',
          condition: 'Multiplicity cuts length sharply: $\\text{C–C }(154\\text{ pm}) > \\text{C=C }(134\\text{ pm}) > \\text{C}\\equiv\\text{C }(120\\text{ pm})$',
        },
      ],
      tables: [
        {
          title: 'Key NCERT Reference Bond Lengths & Bond Enthalpies',
          headers: ['Bond', 'Length (pm)', 'Enthalpy (kJ/mol)', 'High-Yield Note'],
          rows: [
            { cells: ['$\\ce{H–H}$', '74', '436', 'Shortest single covalent bond'] },
            { cells: ['$\\ce{C–C} / \\ce{C=C} / \\ce{C#C}$', '154 / 134 / 120', '348 / 614 / 839', 'Higher BO + higher $s\\%$ shrink distance'] },
            { cells: ['$\\ce{N#N} / \\ce{O=O}$', '110 / 121', '945 / 498', '$\\ce{N#N}$ highest homonuclear bond energy'] },
            { cells: ['$\\ce{F–F} / \\ce{Cl–Cl}$', '142 / 199', '158 / 243', '$\\ce{F2}$ abnormally weak (lone-pair clash)'] },
          ],
        },
      ],
      rapidSummary: [
        'Bond length decreases as: atomic size ↓, bond order ↑, bond polarity (|Δχ|) ↑, and % s-character ↑.',
        'Symmetric C–C in benzene is 139 pm (intermediate between 154 single & 134 double).',
      ],
    },
    {
      id: 'mod-4-3-2',
      code: '3.2',
      title: "Bond Angle Controls & Drago's Rule Anomaly",
      shortTitle: "Angles & Drago Rule",
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Bond angles respond predictably to **hybridization**, **lone pairs**, **electronegativity of central vs terminal atoms** — EXCEPT in heavy Period 3+ hydrides ($\\text{PH}_3, \\text{H}_2\\text{S}$) where **Drago’s Rule** gives near-$90^\\circ$ pure-$p$ bonding!',
      keyPoints: [
        {
          id: 'kp-4-3-2a',
          text: '**Step-by-Step Bond Angle Priority:** (1) **Hybridization** ($sp\\;180^\\circ > sp^2\\;120^\\circ > sp^3\\;109.5^\\circ$); (2) **Lone Pairs at fixed SN** ($\\text{CH}_4\\;109.5^\\circ > \\text{NH}_3\\;107^\\circ > \\text{H}_2\\text{O}\\;104.5^\\circ$); (3) **Central EN $\\uparrow \\implies$ Angle $\\uparrow$** ($\\text{NH}_3\\;107^\\circ > \\text{PH}_3\\;93.5^\\circ$; $\\text{H}_2\\text{O}\\;104.5^\\circ > \\text{H}_2\\text{S}\\;92.1^\\circ$); (4) **Terminal EN $\\uparrow \\implies$ Angle $\\downarrow$** ($\\text{NH}_3\\;107^\\circ > \\text{NF}_3\\;102.5^\\circ$, and $\\text{PF}_3\\;97.8^\\circ < \\text{PCl}_3 < \\text{PBr}_3 < \\text{PI}_3\\;102^\\circ$ — PLUS steric size!).',
        },
        {
          id: 'kp-4-3-2b',
          text: "**Drago's Rule (Critical Exception!):** When a central atom lies in Period 3 or heavier, carries $\\ge 1$ lone pair, and bonds with atoms of EN $\\le 2.5$ (like H in $\\ce{PH3, AsH3, SbH3, H2S, H2Se, H2Te}$), the large $ns\\text{–}np$ gap suppresses hybridization: nearly **pure $p$ orbitals overlap ($\\approx 90^\\circ$)**! *(Check: $\\ce{OF2}\\;103^\\circ < \\ce{H2O}\\;104.5^\\circ < \\ce{Cl2O}\\;111^\\circ$ due to Cl $d\\pi$ & steric repulsion!)*",
          isExtension: true,
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-3-2',
          title: 'Comparing $\\ce{OF2}$, $\\ce{H2O}$, and $\\ce{Cl2O}$ Angles (All-Time Favorite Trap!)',
          prompt: 'Rank $\\ce{OF2}$, $\\ce{H2O}$, and $\\ce{Cl2O}$ in increasing H–O–H / X–O–X bond angle.',
          steps: [
            'In $\\ce{OF2}$, very electronegative F pulls bonding density AWAY from O, shrinking bp–bp repulsion $\\implies \\approx 103.2^\\circ < \\text{H}_2\\text{O } (104.5^\\circ)$.',
            'In $\\ce{Cl2O}$, bulky Chlorine atoms clash sterically AND donate lone-pair/back-bond density, forcing the angle WIDE OPEN to $\\approx 110.9^\\circ > 109.5^\\circ$!',
          ],
          finalAnswerLatex: '\\ce{OF2}\\;(103.2^\\circ) < \\ce{H2O}\\;(104.5^\\circ) < \\ce{Cl2O}\\;(110.9^\\circ)',
          takeaway: 'Don’t apply terminal-EN blindly without checking steric bulk of larger Cl/Br/I ligands: **$\\ce{OCl2 > H2O > OF2}$** and **$\\ce{NO2+ (180°) > NO2 (134°) > NO2- (115°)}$**!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Same lone-pair family: Central EN ↓ → angle ↓ (NH₃ 107° > PH₃ 93.5°); Terminal EN ↑ → angle ↓ (NI₃ > NBr₃ > NCl₃ > NF₃).',
        'NO₂⁺ (0 unpaired, sp: 180°) > NO₂ (1 odd e⁻, sp²: 134°) > NO₂⁻ (1 lone pair, sp²: 115°)!',
      ],
    },
    {
      id: 'mod-4-3-3',
      code: '3.3',
      title: 'Bond Enthalpy, Mean Bond Enthalpy & Morse Equilibrium Curve',
      shortTitle: 'Bond Enthalpy',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Bond dissociation enthalpy** is the endothermic energy required to homolytically cleave 1 mole of a specific gaseous bond; in polyatomic molecules like $\\text{H}_2\\text{O}$ or $\\text{CH}_4$, sequential C–H / O–H steps differ, so chemists average them into **Mean Bond Enthalpy**.',
      diagrams: ['morse-and-dipole-vectors'],
      formulas: [
        {
          id: 'f-4-3-3',
          title: 'Reaction Enthalpy from Mean Bond Enthalpies',
          latex: '\\Delta_r H^\\circ \\approx \\sum BE(\\text{bonds broken in reactants}) - \\sum BE(\\text{bonds formed in products})',
          symbols: 'Valid strictly when all species are **gaseous**; note step-by-step $\\ce{H2O(g)}$ cleavages: $502$ then $427\\text{ kJ/mol} \\implies \\text{mean} = 464.5\\text{ kJ/mol}$',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'NEVER subtract products from reactants backwards — breaking bonds costs $+$ energy, making bonds releases $-$ energy!',
        },
      ],
      traps: [
        {
          id: 't-4-3-3',
          trap: 'Assuming both O–H bonds in water have identical individual dissociation enthalpies ($464.5\\text{ kJ/mol}$ each).',
          correction: 'First O–H bond cleavage ($\\text{H–OH} \\to \\text{H} + \\text{OH}$) takes $502\\text{ kJ/mol}$; second ($\\text{O–H} \\to \\text{H} + \\text{O}$) takes $427\\text{ kJ/mol}$ due to changed electronic environment.',
        },
      ],
      rapidSummary: [
        'Bond Dissociation Enthalpy: Cl₂ (243) > Br₂ (193) > F₂ (158) > I₂ (151) kJ/mol.',
        'At the minimum of the potential energy curve (r = r₀), attractive and repulsive forces balance identically.',
      ],
    },
    {
      id: 'mod-4-3-4',
      code: '3.4',
      title: 'Bond Order Correlations Across Covalent & Resonance Species',
      shortTitle: 'Bond Order Links',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Whether defined by Lewis electron pairs, resonance averaging, or MOT half-excess bonding electrons, **Bond Order (BO)** monotonically predicts stability, bond enthalpy, and reciprocal bond length.',
      keyPoints: [
        {
          id: 'kp-4-3-4a',
          text: '**Universal Isoelectronic Rule:** Isoelectronic molecules/ions always share the **same bond order** and often the same geometry: $\\ce{F2}$ & $\\ce{O2^2-}$ ($18\\;e^-$, $BO=1$); $\\ce{N2, CO, CN-, NO+}$ ($14\\;e^-$, $BO=3$).',
        },
        {
          id: 'kp-4-3-4b',
          text: '**Scaling Correlations:** Within comparable atom pairs, $\\text{Bond Order } \\uparrow \\implies \\text{Bond Enthalpy } \\uparrow$ AND $\\text{Bond Length } \\downarrow$.',
        },
      ],
      rapidSummary: [
        'Lewis BO counts shared pairs between two atoms; Resonance averages canonical BO; MOT computes (Nb − Na)/2.',
        'Isoelectronic 14 e⁻ trio (N₂, CO, NO⁺, CN⁻) all have Bond Order 3 and are diamagnetic.',
      ],
    },
    {
      id: 'mod-4-3-5',
      code: '3.5',
      title: 'Dipole Moment (μ = q × d), Units & % Ionic Character',
      shortTitle: 'Dipole Moment',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A polar bond creates an electric **dipole moment vector** $\\vec{\\mu}$ directed by IUPAC from $\\delta^+$ to $\\delta^-$ (crossed arrow $+\\!\\!\\!\\longrightarrow$ drawn on Lewis structures pointing toward the more electronegative end).',
      formulas: [
        {
          id: 'f-4-3-5',
          title: 'Dipole Magnitude, Debye Unit & Experimental % Ionic Character',
          latex: '\\mu = q \\times d, \\quad 1\\text{ D} = 3.33564 \\times 10^{-30}\\text{ C}\\cdot\\text{m}, \\qquad \\%\\text{ Ionic} = \\frac{\\mu_{\\text{observed}}}{\\mu_{100\\%\\text{ ionic}}} \\times 100\\%',
          symbols: '$q$: partial charge ($\\delta e$); $d$: bond separation; $\\mu_{100\\%} = e \\cdot d$',
          units: 'Debye ($\\text{D}$) or SI $\\text{C}\\cdot\\text{m}$',
          condition: '$e = 1.602 \\times 10^{-19}\\text{ C}$, $d = 1\\text{ Å} = 10^{-10}\\text{ m} \\implies \\mu_{100\\%}(1\\text{ Å}) \\approx 4.80\\text{ D}$',
        },
      ],
      interactiveTool: 'dipole-morse-explorer',
      workedExamples: [
        {
          id: 'ex-4-3-5',
          title: 'Quantitative % Ionic Character of $\\ce{HCl}$ from $\\mu_{\\text{obs}}$',
          prompt:
            'The experimental dipole moment of $\\ce{HCl}$ ($d = 1.274\\text{ Å}$) is $1.03\\text{ D}$. Compute its % ionic character and fractional charge $\\delta$ on H and Cl.',
          steps: [
            'If $\\text{H}^+\\text{Cl}^-$ were 100\\% ionic: $\\mu_{100\\%} = (1.602 \\times 10^{-19})(1.274 \\times 10^{-10}) = 2.041 \\times 10^{-29}\\text{ C}\\cdot\\text{m} = 6.12\\text{ D}$.',
            '$\\%\\text{ Ionic} = (1.03 / 6.12) \\times 100\\% = 16.8\\% \\implies \\delta = \\pm 0.168\\,e$!',
          ],
          finalAnswerLatex: '\\%\\text{ Ionic}(\\ce{HCl}) = 16.8\\% \\quad (\\delta \\approx \\pm 0.17\\,e)',
          takeaway: 'Hydrogen halides % ionic drops steeply down Group 17: **HF (~41%) > HCl (~17%) > HBr (~12%) > HI (~5%)**!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        '1 D = 3.33564 × 10⁻³⁰ C·m; 1e across 1 Å yields 4.80 D.',
        'Ratio μ_obs / μ_ionic immediately gives fractional charge separation δ and % ionic character.',
      ],
    },
    {
      id: 'mod-4-3-6',
      code: '3.6',
      title: 'Symmetry Vector Cancellation, NH₃ vs NF₃ & Geometric Isomers',
      shortTitle: 'Dipole Cancellation',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A molecule containing highly polar bonds can still have **ZERO total dipole moment ($\\mu_{\\text{net}} = 0$)** if geometry arranges equal bond dipoles symmetrically so vector sum cancels.',
      formulas: [
        {
          id: 'f-4-3-6',
          title: 'Two-Dipole Vector Resultant',
          latex: '\\mu_{\\text{net}} = \\sqrt{\\mu_1^2 + \\mu_2^2 + 2\\mu_1\\mu_2\\cos\\theta}',
          symbols: 'Apply to bent $AB_2$, ortho/meta/para benzene rings ($\\theta = 60^\\circ, 120^\\circ, 180^\\circ$!), and cis/trans alkenes',
          units: '$\\text{D}$',
          condition: 'At $\\theta = 120^\\circ$, two equal $\\mu$ give resultant $= \\mu$; at $\\theta = 180^\\circ$, resultant $= 0$',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-3-6',
          title: 'NCERT Must-Know: Why $\\ce{NH3}$ ($1.47\\text{ D}$) Exceeds $\\ce{NF3}$ ($0.23\\text{ D}$) + Dichlorobenzenes',
          prompt:
            'Explain why $\\ce{NH3}$ has a far larger dipole moment than $\\ce{NF3}$ even though $\\text{N–F}$ is much more polar than $\\text{N–H}$, AND order ortho/meta/para-dichlorobenzene.',
          steps: [
            'In $\\ce{NH3}$, three $\\text{N–H}$ bond dipoles point toward N (upward) AND **add directly** to the upward orbital lone-pair dipole ($\\mu = 1.47\\text{ D}$).',
            'In $\\ce{NF3}$, very electronegative F pulls electron density DOWNWARD, **opposing** the upward lone-pair dipole $\\implies$ near cancellation ($\\mu = 0.23\\text{ D}$)!',
            'For dichlorobenzene: two equal C–Cl vectors sit at $60^\\circ$ (ortho $\\sqrt{3}\\mu$), $120^\\circ$ (meta $1.0\\mu$), and $180^\\circ$ (para $0$): **ortho > meta > para (= 0)**!',
          ],
          finalAnswerLatex: '\\mu(\\ce{NH3}) = 1.47\\text{ D} \\gg \\mu(\\ce{NF3}) = 0.23\\text{ D}, \\qquad \\text{ortho} > \\text{meta} > \\text{para } (0)',
          takeaway: 'Memorize zero-dipole symmetrical shapes: **$\\ce{CO2, BeF2, BF3, CH4, CCl4, PCl5, SF6, XeF2, XeF4, trans-1,2-C2H2Cl2}$**! Note *cis*-alkenes have $\\mu > 0$ unless groups cancel symmetrically.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-4-3-6',
          trap: 'Calling $\\ce{NH3}$ less polar than $\\ce{NF3}$ because $\\Delta\\chi(\\text{N–F}) > \\Delta\\chi(\\text{N–H})$, OR assuming $\\ce{XeF4}$ is polar due to its 2 lone pairs.',
          correction: 'Orbital lone pair reinforces N–H and opposes N–F ($\\text{NH}_3 > \\text{NF}_3$)! In $\\ce{XeF4}$, the 2 lone pairs sit $180^\\circ$ opposite (trans axial) and the 4 F sit planar square symmetric $\\implies \\mu(\\ce{XeF4}) = 0$!',
        },
      ],
      rapidSummary: [
        'Symmetrical non-zero-lp molecules can STILL have μ = 0: XeF₂ (linear 3 eq lp) & XeF₄ (square planar 2 axial lp)!',
        'Chloromethanes subtle μ order: CH₃Cl (1.87 D) > CH₂Cl₂ (1.60) > CHCl₃ (1.04) > CCl₄ (0) — watch CH₃Cl > CH₂Cl₂!',
      ],
    },
  ],
  masterSummary: [
    'Bond length ↓ & strength ↑ as Bond Order ↑ and % s-character ↑.',
    'Angles depend on hybridization, lone pairs, central EN, terminal EN (watch OF₂ < H₂O < Cl₂O), and Drago near-90° rule for PH₃/H₂S.',
    'Dipole moment requires BOTH polar bonds AND non-cancelling vector geometry (NH₃ ≫ NF₃; XeF₄ = 0; p-dichlorobenzene = 0).',
  ],
  revisionChecklist: [
    'Rank angles across CH₄/NH₃/H₂O, PH₃/NH₃, OF₂/H₂O/Cl₂O, NO₂⁺/NO₂/NO₂⁻ effortlessly.',
    'Compute % ionic character from observed Debye dipole & bond length.',
    'Spot μ = 0 vs μ ≠ 0 molecules including XeF₂, XeF₄, SF₄, PCl₃F₂ (eq Cl, ax F → μ = 0 vs PCl₄F μ ≠ 0!).',
  ],
};
