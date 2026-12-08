import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_VBT: ChemTopicData = {
  id: 'ch4-topic-05',
  number: 5,
  title: 'Valence Bond Theory (VBT)',
  shortTitle: 'Valence Bond Theory',
  priority: 'High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (5.1–5.4)',
  syllabusCoverage: [
    'Heitler–London orbital overlap concept & H₂ potential energy curve',
    'Wavefunction sign phase criteria: positive, negative & zero orthogonal overlap',
    'Directional overlap & Sigma (σ) vs Pi (π) bond structure and strength',
    'pπ–pπ vs pπ–dπ back-bonding & structural limitations of VBT',
  ],
  overviewSummary:
    'Introduces the quantum-mechanical overlap foundation of covalent bonds: spin-paired in-phase orbital interpenetration, axial σ vs sideways π bonding, dπ–pπ resonance in oxoanions, and why VBT needs Hybridization and MOT.',
  modules: [
    {
      id: 'mod-4-5-1',
      code: '5.1',
      title: 'Heitler–London Quantum Picture & $\\text{H}_2$ Potential Curve',
      shortTitle: 'H₂ Potential & VBT',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Lewis dots gave no clue *why* atoms pair electrons. **Valence Bond Theory** (Heitler & London 1927; Pauling & Slater) explains covalent bonding as spin-antiparallel overlap of singly occupied valence atomic orbitals forming a potential energy minimum.',
      keyPoints: [
        {
          id: 'kp-4-5-1a',
          text: '**Force Balance in $\\ce{H2}$:** Bringing two H atoms ($1s^1$) together introduces **4 new interactions**: two attractive (electron A–nucleus B, electron B–nucleus A) and two repulsive (nucleus–nucleus, electron–electron). Net attraction lowers potential energy to **$-435.8\\text{ kJ/mol}$** at equilibrium bond length **$r_0 = 74\\text{ pm}$**!',
        },
        {
          id: 'kp-4-5-1b',
          text: '**Spin Restriction:** If the two approaching $1s$ electrons have **parallel spins** ($\\uparrow\\uparrow$), the Pauli principle forces a repulsive curve with NO energy minimum ($\\text{H}_2$ triplet is unbound!).',
        },
      ],
      rapidSummary: [
        'Covalent bond forms via overlap of half-filled atomic orbitals containing opposite-spin electrons.',
        'At r₀ = 74 pm for H₂, net stability releases 435.8 kJ/mol; compressing further causes steep internuclear repulsion.',
      ],
    },
    {
      id: 'mod-4-5-2',
      code: '5.2',
      title: 'Orbital Phase Orientation: Positive, Negative & Zero Overlap',
      shortTitle: 'Phase Overlap Signs',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chemical bonding requires NOT just proximity, but **correct wavefunction phase ($+ / -$) alignment**: in-phase lobes reinforce electron density between nuclei, whereas symmetric orthogonal $+$/$-$ overlap sums to zero.',
      diagrams: ['vbt-h2-and-phase-overlap'],
      interactiveTool: 'vbt-overlap-checker',
      tables: [
        {
          title: 'Phase Overlap Matrix (z Taken as Internuclear Axis)',
          headers: ['Orbital Pair (z-axis)', 'Overlap Type', 'Result & NCERT Visual Signature'],
          rows: [
            { cells: ['$s(+) + s(+)$ or $s(+) + p_z(+)$', 'Positive Axial ($\\sigma$)', 'Constructive interference between nuclei → bond forms'] },
            { cells: ['$p_z(+) + p_z(+)$', 'Positive Axial ($\\sigma$)', 'Head-on same-sign lobe overlap along axis'] },
            { cells: ['$p_x(\\pm) + p_x(\\pm)$ or $p_y + p_y$', 'Positive Lateral ($\\pi$)', 'Matching upper ($+$) & lower ($-$) lobes overlap sideways'] },
            { cells: ['$s(+) + p_z(-)$', 'Negative Out-of-Phase', 'Destructive node between nuclei → net repulsion / antibonding'] },
            { cells: ['$s + p_x$, $p_z + p_x$, $p_x + p_y$', '**Zero Overlap ($S = 0$)**', 'Exact symmetry cancellation of $+$ and $-$ overlap → NO bond'] },
          ],
        },
      ],
      rapidSummary: [
        'Greater spatial overlap between two in-phase lobes produces a stronger covalent bond.',
        'Remember: + and − orbital lobe labels represent wavefunction phase signs, NOT electric charges!',
      ],
    },
    {
      id: 'mod-4-5-3',
      code: '5.3',
      title: 'Directional Overlap, Sigma ($\\sigma$) vs Pi ($\\pi$) Bonds',
      shortTitle: 'Sigma vs Pi Bonds',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Directionality of $p/d$ orbitals determines molecular shape, while axial head-on overlap (**$\\sigma$**) is cylindrically symmetric and substantially stronger than sideways **$\\pi$** overlap.',
      tables: [
        {
          title: 'Sigma ($\\sigma$) vs Pi ($\\pi$) Bond Comparison',
          headers: ['Property', 'Sigma ($\\sigma$) Bond', 'Pi ($\\pi$) Bond'],
          rows: [
            { cells: ['Overlap Geometry', 'Head-on / axial along internuclear axis ($s\\text{–}s, s\\text{–}p, p_z\\text{–}p_z$)', 'Sideways / lateral parallel axes ($p_x\\text{–}p_x, p_y\\text{–}p_y, p\\text{–}d$)'] },
            { cells: ['Electron Density', 'Peaks directly along internuclear axis (cylindrical)', 'Zero on axis (nodal plane!), split in two lobes above/below'] },
            { cells: ['Bond Strength', '**Stronger** (large axial overlap); can exist independently', '**Weaker** (smaller lateral overlap); ONLY forms alongside a $\\sigma$ bond'] },
            { cells: ['Bond Rotation', '**Free rotation** around single $\\sigma$ axis', '**Rotation strictly restricted** (twisting $90^\\circ$ breaks $\\pi$!)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-5-3',
          title: 'Counting $\\sigma$ and $\\pi$ Bonds + Comparing Pure-Orbital Overlap Strength',
          prompt:
            '(a) Count total $\\sigma$ and $\\pi$ bonds in Tetracyanoethylene, $\\ce{(CN)2C=C(CN)2}$. (b) At identical $n$, rank axial $\\sigma$ overlap strength among $p\\text{–}p$, $s\\text{–}p$, and $s\\text{–}s$.',
          steps: [
            '(a) $\\text{C=C}$ contributes $1\\sigma + 1\\pi$. Four $\\text{C–CN}$ single bonds give $4\\sigma$. Four terminal $-\\text{C}\\equiv\\text{N}$ triples contribute $4 \\times (1\\sigma + 2\\pi) = 4\\sigma + 8\\pi$. Total $= (1 + 4 + 4)\\sigma + (1 + 8)\\pi = 9\\sigma, 9\\pi$!',
            '(b) At fixed shell $n$, directional extension increases $s\\text{–}s < s\\text{–}p < p\\text{–}p$ along the axis ($s$ spreads spherically while directional $p$ concentrates electron density along the bonding axis)!',
          ],
          finalAnswerLatex: '\\ce{(CN)2C=C(CN)2}: 9\\sigma + 9\\pi, \\qquad \\text{Same shell } \\sigma: p\\text{–}p > s\\text{–}p > s\\text{–}s',
          takeaway: 'CRITICAL CONTRAST: At **same $n$**, directional overlap follows **$p\\text{–}p > s\\text{–}p > s\\text{–}s$**; EXCEPT across **different $n$**, tiny $1s\\text{–}1s$ ($\\ce{H2}$ $436\\text{ kJ/mol}$) beats diffuse $2p\\text{–}2p$ ($\\ce{F2}$ $158\\text{ kJ/mol}$)! Also $sp > sp^2 > sp^3$ among hybrids.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-4-5-3',
          trap: 'Ranking $\\text{C}_{\\text{arom}}$ $\\pi$ bonds in benzene incorrectly or forgetting every double bond has 1$\\sigma$+1$\\pi$ and triple has 1$\\sigma$+2$\\pi$.',
          correction: 'Count $\\sigma$ bonds by single-skeleton connections (1 per pair of bonded atoms in open chains; ring = atom count + branches) and add $1\\pi$ per double, $2\\pi$ per triple!',
        },
      ],
      rapidSummary: [
        'Single = 1σ; Double = 1σ + 1π; Triple = 1σ + 2π. All covalent bonds start with a σ framework.',
        'At fixed principal shell n, directional axial σ strength goes p–p > s–p > s–s.',
      ],
    },
    {
      id: 'mod-4-5-4',
      code: '5.4',
      title: '$p\\pi\\text{–}p\\pi$ vs $p\\pi\\text{–}d\\pi$ Bonding & Limitations of Classical VBT',
      shortTitle: 'pπ–dπ & VBT Limits',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two-lobe $p$ orbitals overlap sideways with four-lobe $d$ orbitals ($p\\pi\\text{–}d\\pi$) in oxoanions/halides of Period 3+ elements, yet classical VBT still fails to explain $\\text{CH}_4$ equivalence or $\\text{O}_2$ paramagnetism.',
      keyPoints: [
        {
          id: 'kp-4-5-4a',
          text: '**$p\\pi\\text{–}p\\pi$ vs $p\\pi\\text{–}d\\pi$ Bonds:** Period 2 atoms use **$2p\\pi\\text{–}2p\\pi$** strongly ($\\ce{CO2, N2, SO2/CO3^2-}$); Period 3+ atoms (like $\\text{S}$ in $\\ce{SO3, SO4^2-}$ or $\\text{P}$ in $\\ce{PO4^3-}$ or $\\text{Cl}$ in $\\ce{ClO4-}$) form textbook $d\\pi\\text{–}p\\pi$ bonds (e.g. **$\\ce{SO2}$** has one $p\\pi\\text{–}p\\pi$ and one $p\\pi\\text{–}d\\pi$ bond; $\\ce{SO3}$ has one $p\\pi\\text{–}p\\pi$ and two $p\\pi\\text{–}d\\pi$!).',
        },
        {
          id: 'kp-4-5-4b',
          text: '**Classic $p\\pi\\text{–}d\\pi$ Structural Consequence:** Trisilylamine **$\\ce{N(SiH3)3}$** is **Trigonal Planar ($sp^2$)** with poor basicity — unlike pyramidal $\\ce{N(CH3)3}$ ($sp^3$) — because Nitrogen’s lone pair back-donates into vacant $3d$ orbitals on Si!',
        },
        {
          id: 'kp-4-5-4c',
          text: '**Four Failures of Pure VBT:** (1) Predicts wrong $90^\\circ$ angles & unequal C–H strengths in $\\text{CH}_4$ (fixed by **Hybridization**); (2) Wrongly predicts **$\\text{O}_2$ is diamagnetic** ($2\\sigma+\\pi$ paired — fixed ONLY by **MOT**!); (3) Cannot explain fractional-electron ions like $\\text{H}_2^+$ or electron-deficient bonding without coordinate helpers; (4) Ignores resonance/delocalization across a molecule unless added manually.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-5-4',
          title: 'Comparing $\\ce{N(CH3)3}$ vs $\\ce{N(SiH3)3}$ Shape & Basicity',
          prompt: 'Why is $\\ce{N(CH3)3}$ pyramidal and strongly basic whereas $\\ce{N(SiH3)3}$ is trigonal planar and weakly basic?',
          steps: [
            'Carbon lacks accessible $2d$ orbitals $\\implies$ N lone pair stays localized in $sp^3$ orbital $\\implies$ $\\ce{N(CH3)3}$ is pyramidal ($108^\\circ$) and strong Lewis base.',
            'Silicon possesses empty $3d$ orbitals of matching symmetry; N’s filled $2p$ lone pair undergoes **$2p\\pi\\text{–}3d\\pi$ back-bonding** into Si, planarizing N to $sp^2$ ($\\sim 120^\\circ$) and lowering lone-pair availability!',
          ],
          finalAnswerLatex: '\\ce{N(CH3)3}: \\text{Pyramidal } (sp^3),\\qquad \\ce{N(SiH3)3}: \\text{Planar } (sp^2,\\; 2p\\pi\\text{–}3d\\pi)',
          takeaway: 'Remember exact $p\\pi\\text{–}d\\pi$ classic count: $\\ce{SO2}$ ($1\\;p\\pi\\text{–}p\\pi + 1\\;p\\pi\\text{–}d\\pi$); $\\ce{SO3}$ ($1\\;p\\pi\\text{–}p\\pi + 2\\;p\\pi\\text{–}d\\pi$).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'SO₂ has 1 pπ–pπ + 1 pπ–dπ; SO₃ has 1 pπ–pπ + 2 pπ–dπ; ClO₄⁻ has three pπ–dπ links.',
        'Pure VBT fails badly on O₂ paramagnetism and H₂⁺ fractional bonds → requires MOT.',
      ],
    },
  ],
  masterSummary: [
    'Bonding occurs only when half-filled opposite-spin orbitals overlap with matching wavefunction phase.',
    'σ overlap lies along the internuclear axis (stronger, allows rotation); π overlap lies sideways (weaker, blocks rotation).',
    'Same-shell pure orbital axial overlap: p–p > s–p > s–s; N(SiH₃)₃ planarizes via 2pπ–3dπ back-donation.',
  ],
  revisionChecklist: [
    'Identify zero-overlap orbital pairs along z-axis (s+pₓ, p_z+pₓ, pₓ+p_y) immediately.',
    'Count total σ, π, and pπ–dπ bonds in C₂H₂, C₆H₆, (CN)₂C=C(CN)₂, SO₂, SO₃, and SO₄²⁻.',
    'List why VBT alone cannot account for O₂ paramagnetism or CH₄ tetrahedral equivalence.',
  ],
};
