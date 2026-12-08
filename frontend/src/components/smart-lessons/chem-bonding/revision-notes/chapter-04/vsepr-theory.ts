import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_VSEPR: ChemTopicData = {
  id: 'ch4-topic-04',
  number: 4,
  title: 'Valence Shell Electron Pair Repulsion (VSEPR) Theory',
  shortTitle: 'VSEPR Theory',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '5 Modules (4.1–4.5)',
  syllabusCoverage: [
    'Sidgwick–Powell & Gillespie–Nyholm postulates; lp–lp > lp–bp > bp–bp repulsion order',
    'Steric Number algorithm SN = 1/2 (V + M - C + A) for SN = 2..4 shapes',
    'Trigonal bipyramidal (SN = 5) axial vs equatorial sites (SF₄, ClF₃, XeF₂, I₃⁻)',
    'Octahedral & Pentagonal Bipyramidal (SN = 6, 7) geometries (BrF₅, XeF₄, IF₇, XeF₆)',
    "Bent's Rule & complete 13-geometry VSEPR master reference",
  ],
  overviewSummary:
    'Provides the fast Steric Number formula and physical repulsion mechanics to predict electron-domain arrangement, true 3D molecular shape, and compressed bond angles across every NCERT and IAT species.',
  modules: [
    {
      id: 'mod-4-4-1',
      code: '4.1',
      title: 'Core VSEPR Postulates & Domain Repulsion Hierarchy',
      shortTitle: 'VSEPR Repulsions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Valence electron pairs surrounding a central atom localize onto spherical coordinates minimizing electrostatic + Pauli exclusion repulsions, with localized lone pairs occupying greater angular volume than shared bond pairs.',
      keyPoints: [
        {
          id: 'kp-4-4-1a',
          text: '**Strict Repulsion Hierarchy:** $\\mathbf{\\text{Lone pair–Lone pair} > \\text{Lone pair–Bond pair} > \\text{Bond pair–Bond pair}}$ (because a lone pair is held by ONE nucleus instead of two, spreading wider near the central atom!).',
        },
        {
          id: 'kp-4-4-1b',
          text: '**Multiple Bonds in VSEPR:** A double ($= $) or triple ($\\equiv$) bond counts as **ONE single steric electron domain** for geometry, though its thicker electron density exerts slightly stronger repulsion than a single bond (e.g., in $\\ce{H2C=O}$, $\\angle\\text{H–C=O} \\approx 122^\\circ > \\angle\\text{H–C–H} \\approx 116^\\circ$).',
        },
      ],
      diagrams: ['vsepr-repulsion-and-tbp'],
      rapidSummary: [
        'Electron Geometry counts ALL steric domains (bp + lp); Molecular Shape names ONLY the positions of bonded atoms!',
        'Multiple bonds count as 1 steric domain but repel slightly harder than single bonds.',
      ],
    },
    {
      id: 'mod-4-4-2',
      code: '4.2',
      title: 'Steric Number Shortcut & Geometries for SN = 2, 3, 4',
      shortTitle: 'SN Formula & Shapes',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Calculating **Steric Number ($SN = \\sigma\\text{-bonds} + \\text{lone pairs}$)** avoids writing long Lewis dots under time pressure, instantly sorting molecules into Linear (2), Trigonal Planar (3), and Tetrahedral (4) families.',
      formulas: [
        {
          id: 'f-4-4-2',
          title: 'Universal Steric Number Formula (Main-Group Central Atom)',
          latex: 'SN = \\frac{1}{2}(V + M - C + A), \\qquad \\text{lp} = SN - N_{\\text{attached atoms}}',
          symbols: '$V$: central group valence $e^-$; $M$: count of **monovalent** ligands ($\\text{H, F, Cl, Br, I, OH}$); $C$: cation $+$ charge; $A$: anion $-$ charge',
          units: 'integer domain count ($2..7$)',
          condition: 'Divalent $\\text{O}, \\text{S}$ contribute **$M = 0$** in the sum (their bond pairs balance cleanly)!',
        },
      ],
      interactiveTool: 'steric-vsepr-3d-studio',
      tables: [
        {
          title: 'SN = 2, 3, 4 VSEPR Geometries & Benchmark Species',
          headers: ['SN (bp + lp)', 'Electron Geometry', 'Molecular Shape', 'Typical Angles', 'Canonical Examples'],
          rows: [
            { cells: ['2 (2 + 0)', 'Linear', 'Linear', '$180^\\circ$', '$\\ce{BeCl2(g), CO2, HgCl2, NO2+, N3-}$'], isLatexCell: [false, false, false, true, true] },
            { cells: ['3 (3 + 0)', 'Trigonal planar', 'Trigonal planar', '$120^\\circ$', '$\\ce{BF3, BCl3, CO3^2-, NO3-, SO3}$'], isLatexCell: [false, false, false, true, true] },
            { cells: ['3 (2 + 1)', 'Trigonal planar', 'Bent / V-shape', '$< 120^\\circ$', '$\\ce{SO2 (119.5°), O3 (116.8°), SnCl2(g), NO2- (115°)}$'], isLatexCell: [false, false, false, true, false] },
            { cells: ['4 (4 + 0)', 'Tetrahedral', 'Tetrahedral', '$109.5^\\circ$', '$\\ce{CH4, NH4+, SO4^2-, ClO4-, XeO4}$'], isLatexCell: [false, false, false, true, true] },
            { cells: ['4 (3 + 1)', 'Tetrahedral', 'Trigonal pyramidal', '$\\sim 107^\\circ$', '$\\ce{NH3, NF3, PCl3, H3O+, XeO3}$'], isLatexCell: [false, false, false, true, true] },
            { cells: ['4 (2 + 2)', 'Tetrahedral', 'Bent / Angular', '$\\sim 104.5^\\circ$', '$\\ce{H2O, OF2, SCl2, NH2-, ClO2-}$'], isLatexCell: [false, false, false, true, true] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-4-2',
          title: 'Applying SN Formula to $\\ce{SO2}$, $\\ce{SO4^2-}$, and $\\ce{XeO3}$',
          prompt: 'Determine $SN$, lone pairs, hybridization, and molecular shape for $\\ce{SO2}$, $\\ce{SO4^2-}$, and $\\ce{XeO3}$.',
          steps: [
            '$\\ce{SO2}$: $V(\\text{S})=6$, divalent O $\\implies M=0 \\implies SN = \\frac{1}{2}(6+0) = 3$. Attached O atoms $=2 \\implies \\text{lp} = 3 - 2 = 1 \\implies sp^2$, **Bent**!',
            '$\\ce{SO4^2-}$: $V=6, M=0, A=2 \\implies SN = \\frac{1}{2}(6+2) = 4$; 4 O atoms $\\implies \\text{lp} = 0 \\implies sp^3$, **Tetrahedral**!',
            '$\\ce{XeO3}$: $V(\\text{Xe})=8, M=0 \\implies SN = 4$; 3 O atoms $\\implies \\text{lp} = 1 \\implies sp^3$, **Trigonal pyramidal**!',
          ],
          finalAnswerLatex: '\\ce{SO2}: \\text{Bent } (sp^2),\\quad \\ce{SO4^2-}: T_d\\;(sp^3),\\quad \\ce{XeO3}: \\text{Trig. Pyramidal } (sp^3)',
          takeaway: 'Remember: oxygen contributes $M=0$ in $SN = \\frac{1}{2}(V+M-C+A)$ because O forms 2-electron divalent bonds; ONLY monovalent H/X/OH contribute $+1$ each!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Use SN = ½(V + M − C + A) where divalent O/S/Se = 0, and H/F/Cl/Br/I = +1 each.',
        'At fixed SN=4: angles drop from 109.5° (CH₄) → 107° (NH₃) → 104.5° (H₂O) as lone pairs increase.',
      ],
    },
    {
      id: 'mod-4-4-3',
      code: '4.3',
      title: 'SN = 5 Trigonal Bipyramidal: Axial vs Equatorial Sites',
      shortTitle: 'TBP & SN = 5 Shapes',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Unlike symmetric tetrahedra or octahedra, a Trigonal Bipyramid has TWO non-equivalent positions: 3 planar **Equatorial** ($120^\\circ$ belt, only TWO $90^\\circ$ neighbours) and 2 perpendicular **Axial** ($180^\\circ$ line, THREE $90^\\circ$ neighbours!), forcing ALL lone pairs into equatorial slots.',
      interactiveTool: 'tbp-apical-equatorial-lab',
      tables: [
        {
          title: 'All Four SN = 5 (sp³d) Molecular Shapes & Angles',
          headers: ['bp + lp', 'Shape Name', '90° Repulsion Logic', 'Observed Angles & Classic Examples'],
          rows: [
            { cells: ['5 + 0', 'Trigonal bipyramidal (TBP)', '3 eq, 2 ax (ax > eq bond length)', '$\\ce{PCl5}$ ($d_{\\text{ax}}=219\\text{ pm} > d_{\\text{eq}}=204\\text{ pm}$), $\\ce{PF5}$'] },
            { cells: ['4 + 1', 'Seesaw / Folded square', '1 lp equatorial (only $2\\times 90^\\circ$ vs $3$ if axial)', '$\\ce{SF4}$ ($\\angle\\text{ax}\\approx 173^\\circ, \\angle\\text{eq}\\approx 101.6^\\circ$), $\\ce{TeCl4}$, $\\ce{XeO2F2}$'] },
            { cells: ['3 + 2', 'Bent T-shape', '2 lp equatorial ($120^\\circ$ apart!)', '$\\ce{ClF3}$ ($\\angle\\text{ax–Cl–eq} \\approx 87.5^\\circ < 90^\\circ$!), $\\ce{BrF3, XeOF2}$'] },
            { cells: ['2 + 3', 'Linear', '3 lp equatorial belt ($120^\\circ$ triangle)', '$\\ce{XeF2}, \\ce{I3-}, \\ce{ICl2-}, \\ce{Br3-}$ ($180^\\circ$ exactly!)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-4-3',
          title: 'Determining Shape & Dipole Moment of $\\ce{XeO2F2}$, $\\ce{ClF3}$, and $\\ce{I3-}$',
          prompt: 'Find shape and whether dipole moment $\\mu$ is zero or non-zero for $\\ce{ClF3}$, $\\ce{XeO2F2}$, and $\\ce{I3-}$.',
          steps: [
            '$\\ce{ClF3}$: $SN = \\frac{1}{2}(7+3) = 5 \\implies 3\\text{ bp} + 2\\text{ lp}$ (both equatorial) $\\implies$ **Bent T-shape**, $\\mu \\neq 0$ (asymmetric).',
            '$\\ce{XeO2F2}$: $V=8, M=2\\;(\\text{F only!}) \\implies SN = \\frac{1}{2}(8+2) = 5$; 4 attached ligands $\\implies 4\\text{ bp} + 1\\text{ lp}$ $\\implies$ **Seesaw** (two O + 1 lp equatorial, two F axial!), $\\mu \\neq 0$.',
            '$\\ce{I3-}$: $V=7, M=2, A=1 \\implies SN = 5 \\implies 2\\text{ bp} + 3\\text{ lp} \\implies$ **Linear** ($180^\\circ$), zero dipole!',
          ],
          finalAnswerLatex: '\\ce{ClF3}: \\text{T-shape } (\\mu\\ne 0), \\quad \\ce{XeO2F2}: \\text{Seesaw } (\\mu\\ne 0), \\quad \\ce{I3-}: \\text{Linear}',
          takeaway: 'Remember: why is $\\ce{ClF3}$ bond angle $87.5^\\circ$ instead of $90^\\circ$? The two equatorial lone pairs bend BOTH axial $\\text{Cl–F}$ bonds away toward the single equatorial $\\text{Cl–F}$ bond!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'In SN=5 TBP: lone pairs ALWAYS occupy equatorial slots; electronegative atoms ALWAYS prefer axial slots.',
        'Watch the trio SF₄ (Seesaw), ClF₃ (Bent T), and XeF₂/I₃⁻ (Linear) — asked nearly every exam year.',
      ],
    },
    {
      id: 'mod-4-4-4',
      code: '4.4',
      title: 'SN = 6 (Octahedral) & SN = 7 (Pentagonal Bipyramidal) Geometries',
      shortTitle: 'SN = 6 & 7 Shapes',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At $SN = 6$ ($sp^3d^2$), all 6 octahedral positions are initially equivalent ($90^\\circ$), while two lone pairs sit strictly **$180^\\circ$ trans** to minimize lp–lp repulsion — yielding Square Planar $\\ce{XeF4}$.',
      tables: [
        {
          title: 'SN = 6 & SN = 7 VSEPR Geometries (Including XeF₆ Stereochemical Controversy)',
          headers: ['SN (bp + lp)', 'Electron Geometry', 'Molecular Shape', 'Canonical Examples & Notes'],
          rows: [
            { cells: ['6 (6 + 0)', 'Octahedral ($sp^3d^2$)', 'Octahedral', '$\\ce{SF6, PF6-, SiF6^2-, PCl6-, [AlF6]^3-}$ ($90^\\circ$)'] },
            { cells: ['6 (5 + 1)', 'Octahedral ($sp^3d^2$)', 'Square pyramidal', '$\\ce{BrF5, IF5, XeOF4, SbF5^2-}$ (4 basal bonds pushed slightly up $\\sim 84.8^\\circ$!)'] },
            { cells: ['6 (4 + 2)', 'Octahedral ($sp^3d^2$)', 'Square planar', '$\\ce{XeF4, ICl4-, BrF4-}$ (lone pairs trans at $180^\\circ \\implies \\mu = 0$!)'] },
            { cells: ['7 (7 + 0)', 'Pentagonal bipyramidal', 'Pentagonal bipyramidal ($sp^3d^3$)', '$\\ce{IF7, ReF7}$ ($72^\\circ$ equatorial, $90^\\circ$ axial!)'] },
            { cells: ['7 (6 + 1)', 'Pentagonal bipyramidal', 'Distorted / Capped octahedral ($sp^3d^3$)', '$\\mathbf{\\ce{XeF6}}$ (fluxional distorted $O_h$!); contrast **$\\ce{TeCl6^2- / SbCl6^3-}$** ($O_h$ stereochemically inactive lp!)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-4-4-4',
          trap: 'Calling $\\ce{XeF6}$ purely "Octahedral" or $\\ce{SF4}$ "Tetrahedral" from 4 ligands.',
          correction: '$\\ce{XeF6}$ has $SN = \\frac{1}{2}(8+6) = 7 \\; (6\\text{ bp} + 1\\text{ lp}) \\implies$ **Distorted octahedral** ($\\mu > 0$ gas phase), NOT $O_h$! Meanwhile $\\ce{TeCl6^2-}$ is symmetric $O_h$ because its lone pair sits in a deep spherical $5s$ orbital.',
        },
      ],
      rapidSummary: [
        'In SN=6: 1 lp → Square pyramidal (BrF₅, XeOF₄); 2 lp → Square planar trans-lp (XeF₄, ICl₄⁻).',
        'In IF₇: 72° pentagonal equator (5 bonds, slightly longer? Actually axial bonds in PBP are SHORTER than congested equatorial 5-ring!).',
      ],
    },
    {
      id: 'mod-4-4-5',
      code: '4.5',
      title: "Bent's Rule & Iso-Structural Pair Identification",
      shortTitle: "Bent's Rule & Pairs",
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        "**Bent's Rule** explains subtle bond length & angle differences across non-equivalent bonds (like $\\text{PCl}_3\\text{F}_2$ and $\\text{CH}_2\\text{F}_2$) by tracking how a central atom distributes $s$-character unevenly.",
      definitions: [
        {
          term: "Bent's Rule (Henry Bent, 1961)",
          definition:
            'Atomic **$s$-character concentrates in orbitals directed toward electropositive substituents** (and lone pairs!), while more electronegative substituents prefer orbitals with **higher $p$-character**.',
          isExtension: true,
        },
      ],
      diagrams: ['bents-rule-and-self-ionization'],
      workedExamples: [
        {
          id: 'ex-4-4-5',
          title: 'Explaining $\\ce{PCl3F2}$, $\\ce{PCl2F3}$ Dipole & $\\angle\\text{H–C–H}$ in $\\ce{CH2F2}$',
          prompt:
            'Predict (a) axial vs equatorial positions in $\\ce{PCl3F2}$ and its net dipole moment, and (b) whether $\\angle\\text{H–C–H}$ in $\\ce{CH2F2}$ is $> 109.5^\\circ$ or $< 109.5^\\circ$.',
          steps: [
            '(a) More electronegative F prefers pure-$p$ axial bonds ($p_z + d_{z^2}$), pushing both F axial ($180^\\circ$) and all three Cl equatorial ($120^\\circ$) $\\implies$ symmetric cancelling $\\mu(\\ce{PCl3F2}) = 0$! (Compare $\\ce{PCl2F3}$: 2 F axial + 1 F eq + 2 Cl eq $\\implies \\mu \\neq 0$!)',
            '(b) Two electronegative F draw MORE $p$-character into $\\text{C–F}$ bonds ($\\angle\\text{F–C–F} \\approx 108.3^\\circ < 109.5^\\circ$), forcing extra $s$-character into $\\text{C–H}$ bonds $\\implies \\angle\\text{H–C–H} \\approx 113.7^\\circ > 109.5^\\circ$!',
          ],
          finalAnswerLatex: '\\mu(\\ce{PCl3F2}) = 0,\\; \\mu(\\ce{PCl2F3}) \\ne 0; \\qquad \\angle\\text{H–C–H}(\\ce{CH2F2}) > 109.5^\\circ',
          takeaway: 'Remember **Isostructural = Identical molecular shape** (often same $SN$ and same $bp+lp$: e.g., $\\ce{BF3, CO3^2-, NO3-}$; $\\ce{NH3, H3O+, CH3-}$; $\\ce{XeF2, I3-, CO2}$ all Linear!).',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      rapidSummary: [
        "Bent's rule: More EN ligand → Axial / higher %p / longer bond; Lone pair or less EN → Equatorial / higher %s / wider angle.",
        'Wait for PCl₃F₂ (μ = 0, both F axial) vs PCl₂F₃ (μ ≠ 0, third F sits equatorial!).',
      ],
    },
  ],
  masterSummary: [
    'SN = ½(V + M − C + A) cleanly derives bp, lp, hybridization, and VSEPR shape.',
    'Repulsion order lp–lp > lp–bp > bp–bp compresses bond angles whenever lone pairs enter.',
    'TBP lone pairs take equatorial sites; Octahedral 2 lone pairs sit trans (180°); Bent rule puts high-EN atoms axial.',
  ],
  revisionChecklist: [
    'Draw and name all 13 VSEPR geometries from AB₂ (Linear) through IF₇ (PBP) and XeF₆ (Distorted Oh).',
    'Spot isostructural sets across neutral and ionic pairs (e.g., SO₄²⁻ / ClO₄⁻ / PO₄³⁻ / XeO₄; XeF₂ / ICl₂⁻).',
    'Predict dipole zero vs non-zero cleanly for SF₄, ClF₃, XeF₂, XeF₄, PCl₃F₂, PCl₂F₃.',
  ],
};
