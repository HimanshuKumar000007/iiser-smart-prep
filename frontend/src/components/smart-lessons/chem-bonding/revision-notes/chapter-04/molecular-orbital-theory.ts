import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_MOT: ChemTopicData = {
  id: 'ch4-topic-07',
  number: 7,
  title: 'Molecular Orbital Theory (MOT)',
  shortTitle: 'MO Theory (MOT)',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '5 Modules (7.1–7.5)',
  syllabusCoverage: [
    'LCAO constructive bonding vs destructive antibonding molecular orbitals & symmetry rules',
    'Nodal surfaces in σ, σ*, π, π* and gerade/ungerade inversion symmetry',
    'Energy level sequence & 2s–2p mixing crossover (N₂ vs O₂)',
    'Quantitative MOT formulas: Bond Order, Stability, Bond Length & Spin Magnetism',
    'Heteronuclear & Isoelectronic MO ions: CO, CO⁺, CN⁻, NO, NO⁺, NO⁻',
  ],
  overviewSummary:
    'Develops multicentre delocalized Molecular Orbital Theory via LCAO wave interference, derives the 2s–2p mixing crossover between Z≤7 and Z≥8 diatomics, and solves BO & paramagnetism across neutral and heteronuclear ions.',
  modules: [
    {
      id: 'mod-4-7-1',
      code: '7.1',
      title: 'LCAO Method: Bonding (ψ₊) vs Antibonding (ψ₋) Molecular Orbitals',
      shortTitle: 'LCAO & Conditions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Unlike VBT (localized atomic orbitals), **Molecular Orbital Theory** (Hund & Mulliken, 1932) spreads electrons across **polycentric Molecular Orbitals** built from Linear Combination of Atomic Orbitals ($\\psi_{\\text{MO}} = \\psi_A \\pm \\psi_B$).',
      formulas: [
        {
          id: 'f-4-7-1',
          title: 'LCAO Electron Probability Density',
          latex: '\\psi_{\\pm} = \\psi_A \\pm \\psi_B \\implies |\\psi_+|^2 = \\psi_A^2 + \\psi_B^2 + 2\\psi_A\\psi_B\\;(\\text{BMO}), \\quad |\\psi_-|^2 = \\psi_A^2 + \\psi_B^2 - 2\\psi_A\\psi_B\\;(\\text{ABMO})',
          symbols: '$+2\\psi_A\\psi_B$: constructive buildup between nuclei; $-2\\psi_A\\psi_B$: destructive nodal plane between nuclei',
          units: 'probability density amplitude$^2$',
          condition: '**Three Necessary Conditions:** (1) Comparable AO energies; (2) Same symmetry wrt molecular axis; (3) Significant spatial overlap!',
        },
      ],
      keyPoints: [
        {
          id: 'kp-4-7-1a',
          text: '**Destabilization Asymmetry:** Note $\\Delta E_{\\text{ABMO destabilization}}$ slightly EXCEEDS $\\Delta E_{\\text{BMO stabilization}}$ due to core repulsion — explaining why 4 electrons in $\\sigma_{1s}^2\\,\\sigma_{1s}^{*2}$ ($\\text{He}_2$) are slightly net repulsive ($BO = 0$)!',
        },
        {
          id: 'kp-4-7-1b',
          text: '**Forbidden AO Combinations (Along z-axis):** $1s + 2s$ fails energy match; $2s + 2p_x$ and $2p_z + 2p_x$ fail symmetry match ($S = 0$).',
        },
      ],
      rapidSummary: [
        'Number of MOs formed strictly equals number of combining atomic orbitals (two AOs → 1 BMO + 1 ABMO).',
        'Filling follows Aufbau, Pauli (max 2 e⁻/MO), and Hund (unpaired spins across degenerate π/π* levels).',
      ],
    },
    {
      id: 'mod-4-7-2',
      code: '7.2',
      title: 'Symmetry & Nodal Structure of $\\sigma, \\sigma^*, \\pi, \\pi^*$ Orbitals',
      shortTitle: 'Nodes & MO Symmetry',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Each molecular orbital exhibits characteristic nodal surfaces perpendicular to or containing the internuclear axis, determining inversion parity (*gerade* g vs *ungerade* u) and spectroscopic rules.',
      tables: [
        {
          title: 'Nodal Planes & Parity Labels (for z-Internuclear Axis)',
          headers: ['MO Label', 'Combination', 'Nodal Planes', 'Parity (Inversion Symmetry)'],
          rows: [
            { cells: ['$\\sigma_{1s} / \\sigma_{2s} / \\sigma_{2p_z}$', 'In-phase axial', '0 ($\\sigma_{1s}$); 2 radial ($\\sigma_{2p_z}$)', '**gerade ($g$)** ($\\sigma_{2p_z}$ head-on $+\\text{–}+$ gives $g$!)'] },
            { cells: ['$\\sigma^*_{1s} / \\sigma^*_{2s} / \\sigma^*_{2p_z}$', 'Out-of-phase axial', 'Has perpendicular node bisecting bond', '**ungerade ($u$)**'] },
            { cells: ['$\\pi_{2p_x}, \\pi_{2p_y}$', 'In-phase sideways', '1 nodal plane containing bond axis', '**ungerade ($u$)** (sign flips on inversion!)'] },
            { cells: ['$\\pi^*_{2p_x}, \\pi^*_{2p_y}$', 'Out-of-phase sideways', '2 nodal planes (axial + bisecting)', '**gerade ($g$)**'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-4-7-2',
          trap: 'Assuming ALL bonding orbitals are *gerade (g)* and all antibonding are *ungerade (u)*.',
          correction: 'For **$\\pi$ orbitals**, parity reverses! Sideways in-phase **$\\pi_{2p}$ is $\\pi_u$** (inverting through centre turns top $+$ into bottom $-$), while **$\\pi^*_{2p}$ is $\\pi^*_g$**!',
        },
      ],
      rapidSummary: [
        'σ bonding MOs are gerade (σ_g); π bonding MOs are ungerade (π_u).',
        'Number of nodal planes bisecting the internuclear bond rises: π_2p (0 bisecting) → π*_2p (1 bisecting).',
      ],
    },
    {
      id: 'mod-4-7-3',
      code: '7.3',
      title: 'Energy Level Sequence & The $s\\text{–}p$ Mixing Crossover ($Z \\le 7$ vs $Z \\ge 8$)',
      shortTitle: 's–p Mixing Crossover',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because both $\\sigma_{2s}$ and $\\sigma_{2p_z}$ have identical axial symmetry, when $2s$ and $2p$ energy separation is small (**$\\text{Li}_2$ through $\\text{N}_2$, $Z \\le 7$**), $\\sigma_{2s}$ and $\\sigma_{2p_z}$ mix strongly — pushing $\\sigma_{2p_z}$ **ABOVE** the $\\pi_{2p}$ pair!',
      diagrams: ['mo-energy-crossover'],
      interactiveTool: 'mo-diagram-builder',
      tables: [
        {
          title: 'Two Fundamental MO Filling Sequences for Second-Period Diatomics',
          headers: ['Species Scope', 'Filling Order (above $KK = \\sigma_{1s}^2\\sigma_{1s}^{*2}$)', 'Physical Consequence'],
          rows: [
            { cells: ['$\\text{Li}_2, \\text{Be}_2, \\mathbf{\\text{B}_2, \\text{C}_2, \\text{N}_2}$ ($\\le 14\\;e^-$)', '$\\sigma_{2s} < \\sigma^*_{2s} < \\mathbf{(\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z}} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$', '**$\\text{B}_2$ has $\\pi^1\\pi^1$ (Paramagnetic)**; **$\\text{C}_2$ has $\\pi^2\\pi^2$ (2 $\\pi$ bonds, Diamagnetic!)**'] },
            { cells: ['$\\mathbf{\\text{O}_2, \\text{F}_2, \\text{Ne}_2}$ ($\\ge 16\\;e^-$)', '$\\sigma_{2s} < \\sigma^*_{2s} < \\mathbf{\\sigma_{2p_z} < (\\pi_{2p_x} = \\pi_{2p_y})} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$', 'Large $2s\\text{–}2p$ gap suppresses mixing → normal lower $\\sigma_{2p_z}$ order; $\\text{O}_2$ is paramagnetic via $\\pi^*$'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-7-3',
          title: 'Why $s\\text{–}p$ Mixing Determines $\\text{N}_2^+$ vs $\\text{B}_2$ Magnetism',
          prompt: 'How would $\\text{B}_2$ ($6\\text{ valence }e^-$) and $\\text{N}_2^+$ ($9\\text{ valence }e^-$) differ if $s\\text{–}p$ mixing did NOT occur?',
          steps: [
            'Without $s\\text{–}p$ mixing ($\\sigma_{2p_z}$ below $\\pi_{2p}$): $\\text{B}_2$ would put both $2p$ electrons paired into $\\sigma_{2p_z}^2$ (falsely predicting diamagnetism!). Observed $\\text{B}_2$ is **paramagnetic** ($2$ unpaired $e^-$ in $\\pi_{2p_x}^1\\pi_{2p_y}^1$) — direct experimental proof of $\\pi_{2p} < \\sigma_{2p_z}$!',
            'With mixing, removing $1\\;e^-$ from $\\text{N}_2$ removes from $\\sigma_{2p_z}$ ($\\text{HOMO}$) rather than $\\pi_{2p}$.',
          ],
          finalAnswerLatex: '\\text{B}_2: \\pi_{2p_x}^1\\,\\pi_{2p_y}^1 \\;(\\text{Paramagnetic proof of } \\pi_{2p} < \\sigma_{2p_z})',
          takeaway: 'Never overlook **$\\text{B}_2$** and **$\\text{C}_2$**: BOTH directly depend on the $\\pi_{2p} < \\sigma_{2p_z}$ inversion ($s\\text{–}p$ mixing)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'For Z ≤ 7 (total ≤ 14 e⁻ like Li₂, B₂, C₂, N₂, CO, CN⁻): π₂p fills BEFORE σ₂p.',
        'For Z ≥ 8 (O₂, F₂, Ne₂, NO): σ₂p fills BEFORE π₂p.',
      ],
    },
    {
      id: 'mod-4-7-4',
      code: '7.4',
      title: 'Quantitative MOT Metrics: Bond Order, Stability & Spin Magnetism',
      shortTitle: 'BO & Magnetism Formulas',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'MOT provides three clean numerical outputs from any orbital configuration: Bond Order (stability & length gauge), survival criteria, and spin-only magnetic moment.',
      formulas: [
        {
          id: 'f-4-7-4',
          title: 'MOT Bond Order & Magnetic Moment',
          latex: '\\text{Bond Order (BO)} = \\frac{N_b - N_a}{2}, \\qquad \\mu_{\\text{spin}} = \\sqrt{n(n+2)}\\;\\text{BM}',
          symbols: '$N_b$: total bonding MO $e^-$; $N_a$: total antibonding MO $e^-$; $n$: count of unpaired $e^-$',
          units: 'BO dimensionless ($0, 0.5, 1, 1.5, 2, 2.5, 3$); $\\mu$ in Bohr Magnetons ($\\text{BM}$)',
          condition: '$N_b > N_a \\;(BO > 0) \\implies$ bound stable species; $BO \\le 0 \\;(\\text{He}_2, \\text{Be}_2, \\text{Ne}_2) \\implies$ unstable!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-7-4',
          title: 'Breaking Equal-BO Ties: $N_a$ Destabilization Rule ($\\ce{He2+}$ vs $\\ce{H2+}$, $\\ce{N2+}$ vs $\\ce{N2-}$)',
          prompt:
            'Both $\\ce{H2+}$ and $\\ce{He2+}$ have $BO = 0.5$, and both $\\ce{N2+}$ and $\\ce{N2-}$ have $BO = 2.5$. Which ion in each pair is MORE stable, and why?',
          steps: [
            'Between equal-BO pairs, the species with **FEWER antibonding electrons ($N_a$)** is always more stable because antibonding elevation exceeds bonding stabilization!',
            '$\\ce{H2+} \\;(\\sigma_{1s}^1,\\; N_a=0)$ beats $\\ce{He2+} \\;(\\sigma_{1s}^2\\sigma_{1s}^{*1},\\; N_a=1) \\implies \\text{BDE } 255 > 237\\text{ kJ/mol}$.',
            'Wait on $\\ce{N2+}$ vs $\\ce{N2-}$: $\\ce{N2+}$ ($N_a=2$ valence) vs $\\ce{N2-}$ ($N_a=3$ valence, extra $\\pi^*$) $\\implies$ **$N_2^+ > N_2^-$** in bond energy/stability!',
          ],
          finalAnswerLatex: 'BO\\text{ equal} \\implies \\text{Fewer } N_a \\text{ wins}:\\; \\ce{H2+ > He2+},\\quad \\ce{N2+ > N2-}',
          takeaway: 'CRITICAL TIE-BREAKER: **Greater $BO$ wins first; at equal $BO$, LOWER $N_a$ (fewer antibonding $e^-$) wins second!** (Remember $\\text{H}_2^+ > \\text{H}_2^-$ too!)',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'BO > 0 predicts thermodynamic bond existence; higher BO = higher dissociation enthalpy and shorter bond length.',
        'Equal-BO tie-breaker: smaller N_a (fewer electrons in * antibonding MOs) is strictly stronger & shorter!',
      ],
    },
    {
      id: 'mod-4-7-5',
      code: '7.5',
      title: 'Heteronuclear & Isoelectronic MO Species ($\\ce{CO}, \\ce{CO+}, \\ce{NO}, \\ce{NO+}, \\ce{CN-}$)',
      shortTitle: 'Hetero-MO (CO/NO)',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Heteronuclear diatomics mirror $s\\text{–}p$ mixed 14–16 $e^-$ diagrams with AO levels shifted lower on the more electronegative atom — resolving the classic **$14e^-$ CO / CN⁻ / NO⁺** series and the famous **$\\ce{CO+}$ bond-order surge**!',
      tables: [
        {
          title: 'High-Yield Heteronuclear Diatomics & Ions',
          headers: ['Species', 'Total $e^-$', 'Bond Order', 'Unpaired / Mag.', 'Exam Insight / Anomaly'],
          rows: [
            { cells: ['$\\ce{CO}, \\ce{CN-}, \\ce{NO+}$', '14', '**3.0**', '0 (Diamagnetic)', 'Isoelectronic to $\\ce{N2}$; CO has strongest neutral bond ($1072 > 945\\text{ kJ/mol}$!)'] },
            { cells: ['$\\mathbf{\\ce{CO+}}$', '13', '**~3.5** (Wait!)', '1 (Paramagnetic)', 'HOMO of CO is slightly antibonding C-side $\\sigma^*_{2s}\\to$ losing $1\\;e^-$ **INCREASES BO to 3.5** & **SHORTENS C–O** ($112.8 \\to 111.5\\text{ pm}$)!'] },
            { cells: ['$\\ce{NO}$', '15', '**2.5**', '1 in $\\pi^*$ (Paramag.)', 'Monomer paramagnetic; $\\ce{NO -> NO+ + e-}$ easy ($IE_1$ low) raising BO to $3.0$!'] },
            { cells: ['$\\ce{NO-}$', '16', '**2.0**', '2 in $\\pi^*$ (Paramag.)', 'Isoelectronic with $\\ce{O2}$; 2 unpaired in degenerate $\\pi^*$!'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-7-5',
          title: 'Predicting Bond Length Changes on Ionization: $\\ce{NO \\to NO+}$ vs $\\ce{CO \\to CO+}$',
          prompt: 'How do bond order and bond length change during $\\ce{NO -> NO+ + e-}$ and $\\ce{CO -> CO+ + e-}$?',
          steps: [
            'In $\\ce{NO \\to NO+}$: removes an electron from antibonding $\\pi^*_{2p}$ $\\implies BO$ jumps $2.5 \\to 3.0$, bond **shortens** ($115 \\to 106\\text{ pm}$), and magnetism switches Paramagnetic $\\to$ Diamagnetic!',
            'In $\\ce{CO \\to CO+}$: unlike $\\ce{N2 \\to N2+}$ (which loses a bonding $\\sigma_{2p}$ electron dropping BO $3.0 \\to 2.5$), asymmetric EN shifts CO’s HOMO slightly antibonding on C $\\implies$ losing $1\\;e^-$ raises BO ($3.0 \\to 3.5$) and slightly **shortens** $\\text{C–O}$!',
          ],
          finalAnswerLatex: '\\ce{NO -> NO+}: BO\\;2.5 \\to 3.0; \\qquad \\ce{CO -> CO+}: BO\\;3.0 \\to 3.5 \\;(\\text{both shorten!})',
          takeaway: 'Notice the sharp contrast: **$N_2 \\to N_2^+$ LENGTHENS ($3.0 \\to 2.5$)**, whereas **$CO \\to CO^+$ SHORTENS ($3.0 \\to 3.5$)** and **$NO \\to NO^+$ SHORTENS ($2.5 \\to 3.0$)**!',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      rapidSummary: [
        'NO⁺, CN⁻, CO, and N₂ share 14 electrons and BO = 3.0 (all diamagnetic).',
        'CO → CO⁺ removes an electron from slightly antibonding C-HOMO: CO⁺ bond is shorter than CO!',
      ],
    },
  ],
  masterSummary: [
    'LCAO builds Nb/Na MOs preserving total AO count; s–p mixing shifts π₂p < σ₂p for Z ≤ 7 (Li₂..N₂).',
    'BO = (Nb − Na)/2 predicts existence, strength & reciprocal length; tie-breaker favors fewer antibonding electrons.',
    'CO⁺ (3.5) & NO⁺ (3.0) shorten on ionization; π_2p is ungerade (u) while σ_2p is gerade (g).',
  ],
  revisionChecklist: [
    'Sketch both MO energy diagrams (≤14 e⁻ vs ≥16 e⁻) from memory without mixing up σ_2pz & π_2p.',
    'Explain B₂ paramagnetism and C₂ pure-π double bond cleanly via π₂p < σ₂p.',
    'Contrast N₂ → N₂⁺ vs O₂ → O₂⁺ vs NO → NO⁺ vs CO → CO⁺ bond length shifts.',
  ],
};
