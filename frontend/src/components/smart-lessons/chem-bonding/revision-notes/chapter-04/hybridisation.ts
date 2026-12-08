import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_HYBRIDISATION: ChemTopicData = {
  id: 'ch4-topic-06',
  number: 6,
  title: 'Hybridisation',
  shortTitle: 'Hybridisation',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '6 Modules (6.1–6.6)',
  syllabusCoverage: [
    'Salient features, promotion misconception & % s/p/d character + Coulson equation',
    'sp, sp², sp³ hybridisation in hydrocarbons, allene (C₃H₄) & conjugated rings',
    'Hybridisation with lone pairs & delocalized lone pairs (sp² vs sp³ in amides/pyrrole)',
    'Expanded valence sp³d (d_z²) & sp³d² (d_{x²-y²}, d_z²) vs modern 3c–4e model',
    'sp³d³ (IF₇) and dsp² square planar coordination preview',
    'Solid-state self-ionization traps (PCl₅(s), PBr₅(s), N₂O₅(s), I₂Cl₆, XeF₆(s))',
  ],
  overviewSummary:
    'Explains atomic orbital mixing on a single centre, connects % s-character to bond angle/strength/EN, exposes delocalized-lone-pair and hydrocarbon cumulene traps, and demystifies gas-vs-solid self-ionization hybrid shifts.',
  modules: [
    {
      id: 'mod-4-6-1',
      code: '6.1',
      title: 'Principles of Hybridisation & Coulson Fractional Character',
      shortTitle: 'Hybrid Principles',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Hybridisation** (Pauling) is mathematical mixing of atomic orbitals of slightly different energies on the **SAME central atom** to redistribute wavefunctions into directional equivalent **hybrid orbitals** minimizing steric repulsion.',
      formulas: [
        {
          id: 'f-4-6-1',
          title: 'Coulson Bond Angle vs Fractional $s$-Character',
          latex: '\\cos\\theta = -\\frac{s}{1 - s} = -\\frac{1}{n} \\quad (\\text{for } sp^n \\text{ equivalent hybrids}), \\qquad s = \\frac{\\cos\\theta}{\\cos\\theta - 1}',
          symbols: '$s$: fractional $s$-character; $n = p/s$ index ($1, 2, 3$ for ideal $180^\\circ, 120^\\circ, 109.5^\\circ$)',
          units: 'angle $\\theta$ in degrees; $s$ dimensionless ($0 < s \\le 0.5$)',
          condition: 'Valid for two equivalent $sp^n$ bonds on a centre; notice **unequal** lone-pair species divert extra $s\\%$ into lone pairs!',
          isExtension: true,
        },
      ],
      keyPoints: [
        {
          id: 'kp-4-6-1a',
          text: '**4 Golden Rules (NCERT Verbatim):** (1) Orbitals must belong to valence shell (similar energy); (2) Number of hybrids **strictly equals** atomic orbitals mixed; (3) Promotion of an $e^-$ is NOT mandatory before mixing (e.g., $\\text{NH}_3, \\text{H}_2\\text{O}$ hybridize directly without promotion!); (4) Filled orbitals (lone pairs) participate alongside half-filled ones!',
        },
        {
          id: 'kp-4-6-1b',
          text: 'Bigger major lobe concentrates electron density on ONE side, giving hybrid orbitals **stronger $\\sigma$ overlap** than pure $p$ or spherical $s$ orbitals.',
        },
      ],
      traps: [
        {
          id: 't-4-6-1',
          trap: 'Saying electron excitation/promotion MUST precede hybridization or that only half-filled orbitals hybridize.',
          correction: 'Filled lone-pair orbitals (and empty orbitals like $B$ in $\\ce{BH4-}$ or $3d$ in coordination complexes) hybridize freely without prior electron promotion!',
        },
      ],
      rapidSummary: [
        'Number of hybrid orbitals produced = number of AOs mixed.',
        'Hybrids form ONLY σ bonds and hold localized lone pairs; unhybridized p/d orbitals form π bonds!',
      ],
    },
    {
      id: 'mod-4-6-2',
      code: '6.2',
      title: '$sp, sp^2, sp^3$ Hybridisation in Hydrocarbons, Allene & Benzene',
      shortTitle: 'sp, sp², sp³ & Organics',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'As Carbon moves $sp^3 \\to sp^2 \\to sp$, % $s$-character jumps ($25\\% \\to 33.3\\% \\to 50\\%$), shrinking $\\text{C–C}$ length ($154 \\to 134 \\to 120\\text{ pm}$), raising C electronegativity ($2.50 \\to 2.75 \\to 3.25$), and increasing terminal $\\text{C–H}$ acidity.',
      diagrams: ['hybrid-orbitals-sp-sp2-sp3'],
      interactiveTool: 'hybridisation-s-character-lab',
      workedExamples: [
        {
          id: 'ex-4-6-2',
          title: 'Cumulene Stereochemistry: Allene ($\\text{CH}_2\\text{=C=CH}_2$) Orthogonal Planes',
          prompt:
            'State the hybridization of all three Carbons in Allene ($\\ce{H2C=C=CH2}$) and explain why the two terminal $\\ce{CH2}$ planes lie **mutually perpendicular ($90^\\circ$)**.',
          steps: [
            'Terminal carbons $\\text{C}_1, \\text{C}_3$ each have $3\\sigma + 1\\pi \\implies \\mathbf{sp^2}$. Central $\\text{C}_2$ forms $2\\sigma + 2\\pi \\implies \\mathbf{sp}$.',
            'Central $sp$ $\\text{C}_2$ uses $2p_y$ to form $\\pi_1$ with $\\text{C}_1$ (forcing $\\text{C}_1$ hydrogens into $xz$-plane) and orthogonal $2p_x$ to form $\\pi_2$ with $\\text{C}_3$ (forcing $\\text{C}_3$ hydrogens into $yz$-plane)!',
          ],
          finalAnswerLatex: '\\ce{CH2=C=CH2}: sp^2\\text{–}sp\\text{–}sp^2 \\quad (\\text{terminal planes orthogonal: non-planar!})',
          takeaway: 'CRITICAL CONTRAST: Even-cumulenes ($\\text{CH}_2\\text{=C=CH}_2$, 2 consecutive double bonds) are **non-planar ($90^\\circ$)**; odd-cumulenes ($\\text{CH}_2\\text{=C=C=CH}_2$, 3 double bonds) return to **planar**!',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      rapidSummary: [
        'C₂H₆ (sp³, 109.5°, 7σ), C₂H₄ (sp², 120°, 5σ+1π planar), C₂H₂ (sp, 180°, 3σ+2π linear), Benzene (all sp², 12σ+3π).',
        'Graphite is sp² planar hexagonal sheets; Diamond is sp³ 3D tetrahedral network.',
      ],
    },
    {
      id: 'mod-4-6-3',
      code: '6.3',
      title: 'Hybridisation with Localized vs Delocalized Lone Pairs',
      shortTitle: 'Delocalized Lone Pairs',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'A lone pair counts toward steric hybrid domain **ONLY if it stays localized** on the atom; if it participates in **$\\pi$-resonance conjugation**, it sits in an unhybridized $p$ orbital and is **NOT counted in hybridization**!',
      tables: [
        {
          title: 'Localized vs Conjugated Lone-Pair Hybridization Decisions',
          headers: ['Species / Heterocycle Atom', 'Apparent $\\sigma$ + lp', 'Is lp Delocalized?', 'True Hybridization'],
          rows: [
            { cells: ['Ammonia / Trimethylamine ($\\ce{NH3}$)', '3 $\\sigma$ + 1 lp', 'No (localized)', '$\\mathbf{sp^3}$ (pyramidal, basic)'] },
            { cells: ['Amide N ($\\ce{R–CO–NH2}$)', '3 $\\sigma$ + 1 lp', '**YES** (into $\\text{C=O}$)', '$\\mathbf{sp^2}$ (planar C–N partial double!)'] },
            { cells: ['Pyrrole N ($\\ce{C4H4NH}$)', '3 $\\sigma$ + 1 lp', '**YES** ($6\\pi$ aromatic)', '$\\mathbf{sp^2}$ (non-basic aromatic!)'] },
            { cells: ['Pyridine N ($\\ce{C5H5N}$)', '2 $\\sigma$ + 1 $\\pi$ + 1 lp', 'No! ($\\pi$ already uses $p$)', '$\\mathbf{sp^2}$ (lp in equatorial $sp^2$ → BASIC!)'] },
            { cells: ['Carbanion $\\ce{CH3-}$ vs $\\ce{CH2=CH–CH2-}$', '3 $\\sigma$ + 1 lp', 'No vs YES (allylic)', '$\\ce{CH3-}$ is $sp^3$ · Allyl $\\ce{-CH2-}$ is **$sp^2$**!'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-4-6-3',
          trap: 'Calling Nitrogen in Acetamide ($\\ce{CH3CONH2}$) or Aniline ($\\ce{C6H5NH2}$) / Pyrrole $sp^3$ because it has 3 single bonds + 1 lone pair.',
          correction: 'Resonance overlap with $\\pi$-acceptors puts the lone pair into an unhybridized $p$ orbital ($sp^2$ geometry)! Meanwhile in **Pyridine**, N uses its $p$ orbital for the ring $\\pi$-bond so the lone pair stays in an **$sp^2$** hybrid!',
        },
      ],
      rapidSummary: [
        'Rule: Hybridization = σ-bonds + LOCALIZED lone pairs (exclude resonance-delocalized lone pairs!).',
        'Pyrrole (lp in p → sp², weak base) vs Pyridine (lp in sp² → sp², stronger base).',
      ],
    },
    {
      id: 'mod-4-6-4',
      code: '6.4',
      title: 'Expanded Valence Hybridisation: $sp^3d$ & $sp^3d^2$',
      shortTitle: 'sp³d & sp³d² Orbitals',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When central Period 3+ atoms achieve $SN=5$ ($\\text{PCl}_5$) or $SN=6$ ($\\text{SF}_6$), textbook schemes mix **$d_{z^2}$** (creating $sp^3d$) and **$d_{x^2-y^2} + d_{z^2}$** (creating $sp^3d^2$).',
      tables: [
        {
          title: 'Exact $d$-Orbital Components Used in Expanded Hybrids',
          headers: ['Hybrid', 'Atomic Orbitals Combined', 'Geometry & Symmetry', 'Modern $3c\\text{–}4e$ / Quantum Caveat'],
          rows: [
            { cells: ['$sp^3d$', '$s + p_x + p_y + p_z + \\mathbf{d_{z^2}}$', 'TBP (90° ax, 120° eq)', 'Axial $\\text{Cl–P–Cl}$ spans one $3c\\text{–}4e$ $p_z$ orbital + ionic character (explaining why $d_{\\text{ax}} > d_{\\text{eq}}$)'] },
            { cells: ['$sp^3d^2$', '$s + p_x + p_y + p_z + \\mathbf{d_{x^2-y^2} + d_{z^2}}$', 'Octahedral ($90^\\circ, 180^\\circ$)', '$\\text{SF}_6$ bonds via $s/p$ polar + $3c\\text{–}4e$ delocalization rather than heavy $3d$ promotion'] },
            { cells: ['$dsp^2$', '$\\mathbf{d_{x^2-y^2}} + s + p_x + p_y$', 'Square planar ($90^\\circ$)', 'Inner-orbital transition metal complexes ($[\\text{Ni(CN)}_4]^{2-}$, $[\\text{PtCl}_4]^{2-}$)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-6-4',
          title: 'Pinpointing Exact Participating $d$-Orbital in TBP vs Square Planar',
          prompt: 'Which specific $d$-orbital participates in (a) $sp^3d$ TBP ($\\text{PCl}_5$), (b) $sp^3d^2$ Octahedral ($\\text{SF}_6$), and (c) $dsp^2$ Square Planar ($\\text{xy}$ plane)?',
          steps: [
            '(a) TBP aligns its unique 3-fold axial bond line along the **$z$-axis** $\\implies \\mathbf{d_{z^2}}$ (with cylindrical symmetry along $z$).',
            '(b) Octahedral puts all 6 ligands strictly along $\\pm x, \\pm y, \\pm z$ axes $\\implies$ both axial **$e_g$ orbitals: $d_{z^2}$ and $d_{x^2-y^2}$**!',
            '(c) Planar $xy$ square ligands sit on $\\pm x, \\pm y$ $\\implies \\mathbf{d_{x^2-y^2}}$!',
          ],
          finalAnswerLatex: 'sp^3d: \\mathbf{d_{z^2}}, \\quad sp^3d^2: \\mathbf{d_{z^2} + d_{x^2-y^2}}, \\quad dsp^2: \\mathbf{d_{x^2-y^2}}',
          takeaway: 'Never choose $d_{xy}, d_{yz}, d_{xz}$ for $\\sigma$ bonding in $TBP$, $O_h$, or Square Planar — their lobes point BETWEEN axes!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'sp³d uses d_{z²}; sp³d² uses d_{z²} and d_{x²−y²}; dsp² uses d_{x²−y²} (all axial σ-directed!).',
        'In PCl₅, equatorial bonds behave like sp² (120°) and axial bonds like pd_{z²} (longer, weaker, hydrolyzes first!).',
      ],
    },
    {
      id: 'mod-4-6-5',
      code: '6.5',
      title: '$sp^3d^3$ ($\\text{IF}_7$) & Coordination Hybrid Preview ($dsp^2 / d^2sp^3$)',
      shortTitle: 'sp³d³ & Coordination',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Seven steric domains ($SN=7$, e.g. $\\text{IF}_7$ and distorted octahedral $\\text{XeF}_6$) map to Pentagonal Bipyramidal $sp^3d^3$ using $d_{z^2}, d_{xy}, d_{x^2-y^2}$ to span the 5-fold $xy$ pentagon + $z$-axis.',
      keyPoints: [
        {
          id: 'kp-4-6-5a',
          text: '**$\\text{IF}_7$ Bond Length Anomaly vs $\\text{PCl}_5$:** In $\\text{PCl}_5$ (TBP), axial > equatorial ($219 > 204\\text{ pm}$); in **$\\text{IF}_7$ (PBP)**, squeezing 5 fluorines into a $72^\\circ$ equatorial pentagon crowds equatorial bonds so **equatorial ($186\\text{ pm}$) > axial ($179\\text{ pm}$)**!',
          isExtension: true,
        },
        {
          id: 'kp-4-6-5b',
          text: '**$d^2sp^3$ vs $sp^3d^2$:** Both yield Octahedral geometry; **inner** $(n-1)d^2 sp^3$ uses inner $(n-1)d$ (low-spin strong-field $[\\text{Fe(CN)}_6]^{4-}$), whereas **outer** $sp^3 d^2$ uses outer $nd$ (high-spin $[\\text{FeF}_6]^{3-}$ and main-group $\\text{SF}_6$).',
        },
      ],
      rapidSummary: [
        'IF₇ is sp³d³ Pentagonal Bipyramidal (72° equator, 90° axial; axial bonds slightly SHORTER due to 5-ring steric clash!).',
        'Strong-field planar d⁸ complexes like [Ni(CN)₄]²⁻ adopt dsp² (diamagnetic square planar).',
      ],
    },
    {
      id: 'mod-4-6-6',
      code: '6.6',
      title: 'Gas vs Solid-State Self-Ionization Hybridization Traps',
      shortTitle: 'Solid Phase Traps',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Many hypervalent halides and nitrogen oxides look monomeric in gas phase yet **auto-ionize into ionic crystal pairs** with completely different hybridizations when solidified!',
      diagrams: ['bents-rule-and-self-ionization'],
      interactiveTool: 'self-ionization-hybrid-checker',
      workedExamples: [
        {
          id: 'ex-4-6-6',
          title: 'Diagnosing Gas vs Solid Hybridizations of $\\ce{PCl5}$, $\\ce{PBr5}$, and $\\ce{N2O5}$',
          prompt: 'Identify the central-atom hybridizations in solid crystals of $\\ce{PCl5}$, $\\ce{PBr5}$, and $\\ce{N2O5}$.',
          steps: [
            '$\\ce{PCl5(s)}$ crystallizes as $[\\ce{PCl4}]^+\\;[\\ce{PCl6}]^- \\implies$ **$sp^3$ (Tetrahedral cation) + $sp^3d^2$ (Octahedral anion)**!',
            '$\\ce{PBr5(s)}$ is too sterically crowded for $[\\text{PBr}_6]^-$ so it exists as **$[\\ce{PBr4}]^+\\;\\ce{Br}^-$ ($sp^3$ cation + discrete bromide)**!',
            '$\\ce{N2O5(s)}$ forms **$[\\ce{NO2}]^+\\;[\\ce{NO3}]^-$ ($sp$ linear nitronium + $sp^2$ trigonal planar nitrate)**!',
          ],
          finalAnswerLatex: '\\ce{PCl5(s)}: sp^3 + sp^3d^2, \\quad \\ce{PBr5(s)}: sp^3 + \\text{Br}^-, \\quad \\ce{N2O5(s)}: sp + sp^2',
          takeaway: 'Memorize also molten $\\ce{I2Cl6} \\rightleftharpoons [\\ce{ICl2}]^+(sp^3\\text{ bent}) + [\\ce{ICl4}]^-(sp^3d^2\\text{ sq. planar})$ and $\\ce{Cl2O6(s)} = [\\ce{ClO2}]^+(sp^2) + [\\ce{ClO4}]^-(sp^3)$!',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Solid PCl₅ = [PCl₄]⁺(sp³) [PCl₆]⁻(sp³d²); Solid PBr₅ = [PBr₄]⁺(sp³) Br⁻.',
        'Solid N₂O₅ = [NO₂]⁺(sp) [NO₃]⁻(sp²); Solid Cl₂O₆ = [ClO₂]⁺(sp²) [ClO₄]⁻(sp³).',
      ],
    },
  ],
  masterSummary: [
    'Hybridisation mixes orbitals on ONE atom cleanly preserving total count; lone pairs localized count, delocalized do NOT.',
    'Hydrocarbons: sp³ (25%s, 109.5°) → sp² (33.3%s, 120°) → sp (50%s, 180°, strongest/shortest/most acidic CH).',
    'Expanded sp³d uses d_{z²}; sp³d² uses d_{z²} & d_{x²−y²}; solid PCl₅/PBr₅/N₂O₅ transform via ionic lattice stabilization.',
  ],
  revisionChecklist: [
    'Distinguish non-planar Allene (sp²–sp–sp²) from planar Ethene/Benzene.',
    'Handle delocalized lone pairs cleanly in Acetamide, Aniline, Pyrrole (sp²) vs Pyridine (sp²) vs NH₃ (sp³).',
    'Recall solid-state ions & hybridizations of PCl₅, PBr₅, N₂O₅, Cl₂O₆, I₂Cl₆, and XeF₆.',
  ],
};
