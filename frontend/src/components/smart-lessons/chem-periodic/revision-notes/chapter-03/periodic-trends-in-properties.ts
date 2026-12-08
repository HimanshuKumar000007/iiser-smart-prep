import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_PERIODIC_TRENDS: ChemTopicData = {
  id: 'ch3-topic-05',
  number: 5,
  title: 'Periodic Trends in Properties of Elements',
  shortTitle: 'Periodic Trends',
  priority: 'Very High',
  estimatedMinutes: 75,
  recommendedModulesLabel: '14 Modules (5.1–5.14)',
  syllabusCoverage: [
    'Shielding (σ), penetration (s > p > d > f) & Effective Nuclear Charge (Z_eff)',
    'Atomic radius definitions (covalent, metallic, van der Waals) & noble gas jump',
    'Period/Group radii + d-block (Ga < Al) & Lanthanoid contraction (Zr ≈ Hf)',
    'Ionic radius & Isoelectronic species (r ∝ 1/Z, H⁻ size anomaly)',
    'Ionization Enthalpy (Δ_iH₁..₃), successive jumps & sawtooth exceptions (Be > B, N > O)',
    'Electron Gain Enthalpy (Δ_egH) vs EA, Δ_egH₂ > 0 & Cl > F / S > O anomalies',
    'Electronegativity scales (Pauling, Mulliken, Allred-Rochow), hybridization & % ionic',
    'Valency, oxidation states & Inert Pair Effect (Tl⁺, Pb²⁺, Bi³⁺)',
    'Chemical reactivity, redox (Li vs Cs hydration), diagonal & oxide acid-base nature',
  ],
  overviewSummary:
    'The highest-weightage unit of the chapter: links screening constant σ and Z_eff to quantitative/qualitative periodic trends and every classic IISER IAT anomaly in radii, IE, Δ_egH, EN, valency, and oxides.',
  modules: [
    {
      id: 'mod-3-5-1',
      code: '5.1',
      title: 'Shielding Effect (σ), Orbital Penetration & Effective Nuclear Charge',
      shortTitle: 'Shielding & Z_eff',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Outer electrons never feel the full nuclear charge $+Ze$ because intervening electrons repel them outward; the net attraction felt is $Z_{\\text{eff}} = Z - \\sigma$, rising across periods ($+0.65$/step in Period 2) and changing gradually down groups.',
      formulas: [
        {
          id: 'f-3-5-1',
          title: 'Effective Nuclear Charge & Slater Grouping',
          latex: 'Z_{\\text{eff}} = Z - \\sigma, \\qquad \\sigma = 0.35\\,n_{\\text{same }(s,p)} + 0.85\\,n_{(n-1)} + 1.00\\,n_{\\le(n-2)}',
          symbols: '$\\sigma$ ($S$): Slater screening constant for valence $ns/np$; $n_{\\text{same}}$ excludes the test electron itself',
          units: 'dimensionless charge number ($e$)',
          condition: 'For $1s$ orbital, other $1s$ electron shields by $0.30$; for $nd/nf$, ALL lower electrons shield by $1.00$',
          isExtension: true,
        },
      ],
      diagrams: ['shielding-and-zeff'],
      interactiveTool: 'slater-zeff-calculator',
      workedExamples: [
        {
          id: 'ex-3-5-1',
          title: 'Slater Screening Calculation for Nitrogen (Z=7) vs Scandium 3d (Z=21)',
          prompt:
            'Compute $Z_{\\text{eff}}$ on a valence $2p$ electron of Nitrogen ($Z=7$) and on the $3d$ electron of Scandium ($Z=21$).',
          steps: [
            'For Nitrogen ($1s^2\\; [2s^2\\, 2p^3]$): $n_{\\text{same}} = 4$, inner $1s = 2 \\implies \\sigma = 4(0.35) + 2(0.85) = 1.40 + 1.70 = 3.10 \\implies Z_{\\text{eff}} = 7 - 3.10 = 3.90$.',
            'For Sc $3d^1$ ($[1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6]\\; [3d^1]\\; [4s^2]$): Slater drops $4s^2$ outside $3d$ ($0$ screening), leaving 18 inner $e^- \\implies \\sigma = 18(1.00) = 18 \\implies Z_{\\text{eff}}(3d) = 21 - 18 = 3.00$.',
          ],
          finalAnswerLatex: 'Z_{\\text{eff}}(\\text{N } 2p) = 3.90,\\qquad Z_{\\text{eff}}(\\text{Sc } 3d) = 3.00',
          takeaway: 'Shielding efficiency follows orbital penetration order **$s > p > d > f$**: diffuse $d$ & $f$ electrons fail to screen nuclear charge!',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Screening power: s > p > d > f (opposite of diffuseness).',
        'Across a period Z increases +1 while same-shell screening increases only +0.35 → Z_eff increases rapidly.',
      ],
    },
    {
      id: 'mod-3-5-2',
      code: '5.2',
      title: 'Atomic Radius Conventions: Covalent, Metallic & van der Waals',
      shortTitle: 'Atomic Radii Types',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An atom has no rigid boundary because $|\\psi|^2$ decays smoothly to $\\infty$. Chemists measure internuclear distances instead, giving three distinct empirical radius definitions.',
      formulas: [
        {
          id: 'f-3-5-2',
          title: 'Single-Bond Covalent vs Heteronuclear Schomaker–Stevenson Concept',
          latex: 'r_{\\text{cov}}(\\text{A}) = \\frac{d_{\\text{A–A}}}{2}, \\qquad r_{\\text{vdW}} > r_{\\text{metallic}} > r_{\\text{covalent}}',
          symbols: '$d_{\\text{A–A}}$: homonuclear single-bond internuclear separation',
          units: '$\\text{pm}$ ($1\\text{ Å} = 100\\text{ pm}$)',
          condition: 'Noble gases lack covalent bonds in Period 2–3, so IUPAC plots their much larger van der Waals radius',
        },
      ],
      diagrams: ['radius-types-comparison'],
      tables: [
        {
          title: 'Comparing Empirical Atomic Radius Conventions',
          headers: ['Radius Type', 'Measurement Physical Basis', 'Relative Magnitude'],
          rows: [
            { cells: ['Covalent Radius ($r_{\\text{cov}}$)', 'Half single-bond length in overlapped homonuclear molecule ($\\ce{Cl2}: 198\\text{ pm} \\to 99\\text{ pm}$)', 'Smallest (electron clouds interpenetrate)'] },
            { cells: ['Metallic Radius ($r_{\\text{met}}$)', 'Half nearest-neighbour distance in metallic crystal lattice ($\\ce{Cu}: 256\\text{ pm} \\to 128\\text{ pm}$)', 'Intermediate'] },
            { cells: ['van der Waals ($r_{\\text{vdW}}$)', 'Half distance between touching non-bonded atoms in solid ($\\ce{Cl2}$ lattice or noble gas)', 'Largest (nearly double $r_{\\text{cov}}$)'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-3-5-2',
          trap: 'Saying F > Ne in atomic size because size decreases left to right in Period 2.',
          correction: 'Halogen size is measured as $r_{\\text{cov}}$ ($72\\text{ pm}$ / $64\\text{ pm}$), whereas inert gas size is measured as $r_{\\text{vdW}}$ (**Ne ≈ 154–160 pm**!), causing a huge jump at Group 18!',
        },
      ],
      rapidSummary: [
        'For any atom where both exist: r_vdW > r_metallic > r_covalent.',
        'Within Period 2 or 3, Nobel Gas has the LARGEST reported radius solely because only r_vdW can be measured!',
      ],
    },
    {
      id: 'mod-3-5-3',
      code: '5.3',
      title: 'Atomic Radius Trends + d-Block & Lanthanoid Contractions',
      shortTitle: 'Size Anomalies',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Atomic radius shrinks left-to-right across a period ($Z_{\\text{eff}} \\uparrow$, same $n$) and expands down a group ($n \\uparrow$). Poor $3d$ and $4f$ shielding triggers two critical contractions: Ga $\\approx/$ $<$ Al and $4d\\text{–}5d$ twins ($\\text{Zr} \\approx \\text{Hf}$).',
      keyPoints: [
        {
          id: 'kp-3-5-3a',
          text: '**3d Transition Contraction (Group 13 Anomaly):** Passing from Al ($Z=13$, $r_{\\text{met}} = 143\\text{ pm}$) to Ga ($Z=31$, $r_{\\text{met}} = 135\\text{ pm}$; or covalent $121$ vs $122\\text{ pm}$) inserts 10 poorly shielding $3d$ electrons ($+18$ protons!). Atomic radius stops growing or contracts: **$B < Ga \\lesssim Al < In < Tl$** (metallic/standard atomic radius: $r_{\\text{Ga}} = 135\\text{ pm} < r_{\\text{Al}} = 143\\text{ pm}$!).',
        },
        {
          id: 'kp-3-5-3b',
          text: '**Lanthanoid Contraction ($4f^{14}$ Effect):** Before $5d$ metals ($\\text{Hf}$ to $\\text{Hg}$), 14 protons + 14 very poorly shielding $4f$ electrons shrink radii so strongly that **$4d$ and $5d$ congeners match almost identically**: $\\text{Zr} \\;(160\\text{ pm}) \\approx \\text{Hf} \\;(159\\text{ pm})$, $\\text{Nb} \\approx \\text{Ta}$, $\\text{Mo} \\approx \\text{W}$, making $5d$ metals ultra-dense (Os/Ir $\\approx 22.6\\text{ g/cm}^3$)!',
        },
        {
          id: 'kp-3-5-3c',
          text: '**d-Series Horizontal Profile:** Shrinks Sc → Cr/Mn (stronger $Z_{\\text{eff}}$), plateaus Mn → Fe → Co → Ni ($Z_{\\text{eff}}$ balanced by $d\\text{–}d$ pairing repulsion), and **expands slightly Cu → Zn** ($d^{10}$ inter-electronic repulsion dominates!).',
        },
      ],
      interactiveTool: 'atomic-isoelectronic-radii-lab',
      workedExamples: [
        {
          id: 'ex-3-5-3',
          title: 'Ranking Group 13 Atomic Radii & d-Series Twins',
          prompt:
            'Explain why (a) Gallium has smaller atomic/metallic radius than Aluminium ($135\\text{ pm}$ vs $143\\text{ pm}$), and (b) $\\text{Zr}$ and $\\text{Hf}$ show almost identical chemistry and difficult separation.',
          steps: [
            '(a) Ten $3d$ electrons before Ga provide weak shielding compared to $+18$ nuclear charge gain, pulling $4s/4p$ inward: $B (85) < Ga (135) < Al (143) < In (167) < Tl (170)\\text{ pm}$ (metallic/atomic NCERT order).',
            '(b) Insertion of $4f^{14}$ lanthanoids between La ($57$) and Hf ($72$) shrinks Hf back down to match Period 5 Zr (~160 vs 159 pm atomic / ~175 vs 175 pm covalent).',
          ],
          finalAnswerLatex: 'r_{\\text{atomic}}: B < Ga < Al < In < Tl, \\qquad r_{\\text{Zr}} \\approx r_{\\text{Hf}}',
          takeaway: 'Memorize exact Group 13 radius order ($B < Ga < Al < In < Tl$) and $4d\\approx 5d$ twin pairs ($\\text{Zr–Hf, Nb–Ta, Mo–W, Ag–Au}$).',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-5-3',
          trap: 'Writing monotonic d-series shrinkage all the way to Zn: Sc > Ti > ... > Cu > Zn.',
          correction: 'At the end of the $3d$ series, $3d^{10}$ electron-electron repulsion causes **Cu < Zn** (and metallic radius Cu 128 pm < Zn 134 pm).',
        },
      ],
      rapidSummary: [
        'Atomic radius ↓ left-to-right across a period (except Ne/Ar vdW jump) and ↑ down a group.',
        'Anomalies: Ga < Al (3d shielding), Zr ≈ Hf (Lanthanoid 4f shielding), Zn > Cu (d¹⁰ repulsion).',
      ],
    },
    {
      id: 'mod-3-5-4',
      code: '5.4',
      title: 'Ionic Radius & Isoelectronic Species Ordering',
      shortTitle: 'Ionic & Iso-Radii',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A cation is ALWAYS smaller than its neutral parent atom ($Z_{\\text{eff}}$ per $e^-$ increases + outer shell often lost), whereas an anion is ALWAYS larger (same nuclear charge pulls more electrons with greater repulsion).',
      formulas: [
        {
          id: 'f-3-5-4',
          title: 'Isoelectronic Radius Scaling Law',
          latex: '\\text{Isoelectronic }(N_e = \\text{const}): \\quad r \\propto \\frac{1}{Z_{\\text{eff}}} \\propto \\frac{1}{Z}, \\qquad r(\\text{X}^-) > r(\\text{X}) > r(\\text{X}^+) > r(\\text{X}^{2+})',
          symbols: '$N_e$: total electron count; $Z$: nuclear proton number',
          units: '$\\text{pm}$',
          condition: 'Higher positive nuclear charge pulls the identical electron cloud tighter',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-4a',
          title: 'NCERT Classic: 10e⁻ Isoelectronic Order + Hydride Ion Trap',
          prompt:
            'Rank $\\ce{N^3-}, \\ce{O^2-}, \\ce{F-}, \\ce{Na+}, \\ce{Mg^2+}, \\ce{Al^3+}$ in decreasing ionic radius, AND compare ionic radius of hydride $\\ce{H-}$ ($208\\text{ pm}$) against halide ions.',
          steps: [
            'All six $10e^-$ ions share configuration $1s^2\\, 2s^2\\, 2p^6$; nuclear charge rises $Z = 7 \\to 8 \\to 9 \\to 11 \\to 12 \\to 13$.',
            'Smaller $Z$ gives looser hold $\\implies \\ce{N^3-} > \\ce{O^2-} > \\ce{F-} > \\ce{Na+} > \\ce{Mg^2+} > \\ce{Al^3+}$.',
            'Special NCERT/JEE Trap for $\\ce{H-}$: one single proton ($Z=1$) holding TWO $1s$ electrons causes huge expansion ($r_{\\ce{H-}} \\approx 208\\text{ pm}$), sitting between $\\ce{Br-}$ ($196\\text{ pm}$) and $\\ce{I-}$ ($216\\text{ pm}$): $\\ce{F-} < \\ce{Cl-} < \\ce{Br-} < \\ce{H-} < \\ce{I-}$!',
          ],
          finalAnswerLatex: '\\ce{N^3- > O^2- > F- > Na+ > Mg^2+ > Al^3+}, \\qquad \\ce{F- < Cl- < Br- < H- < I-}',
          takeaway: 'Never overlook **$\\ce{H-}$** in $2e^-$ isoelectronic tests ($\\ce{H-} > \\text{He} > \\ce{Li+} > \\ce{Be^2+}$) OR against halides ($\\ce{Br- < H- < I-}$)!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-5-4',
          trap: 'Assuming $\\ce{H-}$ is tiny because Hydrogen is the smallest neutral atom.',
          correction: 'In $\\ce{H-}$, $Z/e = 1/2 = 0.5$ — the lowest proton-to-electron ratio in chemistry, puffing $\\ce{H-}$ larger than $\\ce{F-}$, $\\ce{Cl-}$, and $\\ce{Br-}$!',
        },
      ],
      rapidSummary: [
        'Same element: anion > atom > M⁺ > M²⁺ > M³⁺.',
        'Same electron count (isoelectronic): radius strictly decreases as Z increases.',
      ],
    },
    {
      id: 'mod-3-5-5',
      code: '5.5',
      title: 'Ionization Enthalpy (Δ_iH) & Successive Ionization Jumps',
      shortTitle: 'Ionization Enthalpy',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ionization enthalpy $\\Delta_i H$ is the minimum energy required to remove the most loosely bound electron from an isolated gaseous atom in its ground state — ALWAYS **endothermic ($\\Delta_i H > 0$)**.',
      formulas: [
        {
          id: 'f-3-5-5',
          title: 'First & Second Ionization Processes',
          latex: '\\ce{X(g) -> X+(g) + e-}\\;(\\Delta_i H_1 > 0), \\qquad \\Delta_i H_1 < \\Delta_i H_2 < \\Delta_i H_3 < \\cdots',
          symbols: 'Defined exclusively for isolated **gaseous** atoms at $0\\text{ K}$ / standard state convention',
          units: '$\\text{kJ mol}^{-1}$ or $\\text{eV atom}^{-1}$ ($1\\text{ eV/atom} \\approx 96.485\\text{ kJ mol}^{-1}$)',
          condition: 'Removing an electron from positively charged $\\ce{X+}$ requires strictly more energy than neutral $\\ce{X}$',
        },
      ],
      diagrams: ['ie-and-egh-anomalies'],
      interactiveTool: 'ionization-enthalpy-plotter',
      workedExamples: [
        {
          id: 'ex-3-5-5',
          title: 'Determining Valence Electrons from Successive IE Surge',
          prompt:
            'An element $M$ shows $\\Delta_i H_{1,2,3,4} = 738,\\; 1451,\\; 7733,\\; 10543\\text{ kJ/mol}$. Predict its group, formula of chloride, and why $\\Delta_i H_3$ jumps $> 5\\times$.',
          steps: [
            '$\\Delta_i H_2 / \\Delta_i H_1 \\approx 2.0$, whereas $\\Delta_i H_3 / \\Delta_i H_2 = 7733 / 1451 = 5.33$ — a massive inner-core jump!',
            'Thus 2 valence $ns^2$ electrons sit outside a noble-gas core $\\implies$ Group 2 alkaline earth metal (Mg), chloride $\\ce{MCl2}$.',
          ],
          finalAnswerLatex: '\\text{Jump after } \\Delta_i H_2 \\implies 2\\text{ valence } e^-\\; (\\text{Group 2},\\; \\ce{MCl2})',
          takeaway: 'Locate the LARGEST ratio jump between $\\Delta_i H_k$ and $\\Delta_i H_{k+1}$: number of valence electrons $= k$.',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Δ_iH is ALWAYS positive (energy supplied against Coulomb attraction) and increases sequentially IE₁ < IE₂ < IE₃.',
        'Huge jump between IE_k and IE_{k+1} means breaking into a stable noble-gas inner core after k valence electrons.',
      ],
    },
    {
      id: 'mod-3-5-6',
      code: '5.6',
      title: 'Ionization Enthalpy Anomalies: Period Sawtooth & Group 13–14 Reversals',
      shortTitle: 'IE₁ Anomalies',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Four governing factors control $\\Delta_i H_1$: nuclear charge, atomic size, screening/penetration ($s > p > d > f$), and half/full-filled subshell symmetry — creating celebrated inversions across periods and down heavy $p/d$ groups.',
      tables: [
        {
          title: 'Must-Memorize Ionization Enthalpy Anomalies (IAT High Frequency)',
          headers: ['Anomaly / Order', 'Values / Observation', 'Microscopic Cause'],
          rows: [
            { cells: ['Period 2: $\\text{Li} < \\mathbf{B} < \\mathbf{Be} < \\text{C} < \\mathbf{O} < \\mathbf{N} < \\text{F} < \\text{Ne}$', '$\\text{Be}(899) > \\text{B}(801)$;$\\;\\text{N}(1402) > \\text{O}(1314)$', '$2s$ penetrates closer than $2p$ + shielding; N has half-filled $2p^3$ vs paired repulsion in O $2p^4$'], isLatexCell: [true, true, false] },
            { cells: ['Period 3: $\\text{Na} < \\mathbf{Al} < \\mathbf{Mg} < \\text{Si} < \\mathbf{S} < \\mathbf{P} < \\text{Cl} < \\text{Ar}$', '$\\text{Mg}(738) > \\text{Al}(578)$;$\\;\\text{P}(1012) > \\text{S}(1000)$', 'Identical $3s^2 > 3p^1$ penetration & $3p^3 > 3p^4$ exchange/pairing rules'], isLatexCell: [true, true, false] },
            { cells: ['Group 13 $IE_1$: $\\mathbf{B > Tl > Ga > Al > In}$', '$801 > 589 > 579 > 578 > 558\\text{ kJ}$', 'Poor $3d^{10}$ shielding keeps Ga slightly above Al; poor $4f^{14}$ shielding boosts Tl above Al/Ga/In!'], isLatexCell: [true, true, false] },
            { cells: ['Group 14 $IE_1$: $\\text{C} > \\text{Si} > \\text{Ge} > \\mathbf{Pb > Sn}$', '$\\text{Pb}(716) > \\text{Sn}(709)\\text{ kJ}$', 'Lanthanoid contraction ($4f^{14}$) raises nuclear pull on Pb $6p^2$'], isLatexCell: [true, true, false] },
            { cells: ['Second $IE_2$ Period 2: $\\text{O}^+ > \\text{F}^+$? Check!', '$\\text{O}^+(2p^3)$ vs $\\text{F}^+(2p^4)$', '$IE_2(\\text{O}) = 3388 > IE_2(\\text{F}) = 3374$, and $IE_2(\\text{Li}) = 7298$ beats $IE_2(\\text{Be})$!'], isLatexCell: [true, true, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-6',
          title: 'Comparing Both IE₁ AND IE₂ of Period 2 Elements (Li–O)',
          prompt: 'Which element has higher **second** ionization enthalpy: Nitrogen ($Z=7$) or Oxygen ($Z=8$)? What about Carbon vs Boron?',
          steps: [
            'Compare the configs AFTER removing 1 electron ($\\text{M}^+ \\to \\text{M}^{2+}$):',
            '$\\ce{O+}$ is $1s^2\\, 2s^2\\, 2p^3$ (half-filled!) while $\\ce{N+}$ is $1s^2\\, 2s^2\\, 2p^2$. Removing a second $e^-$ from stable half-filled $\\ce{O+}$ costs MORE: $IE_2(\\text{O}) > IE_2(\\text{N})$!',
            'Similarly, $\\ce{B+}$ is $2s^2$ (penetrating filled subshell!) vs $\\ce{C+}$ $2s^2\\, 2p^1 \\implies IE_2(\\text{B}) = 2427 > IE_2(\\text{C}) = 2353\\text{ kJ/mol}$!',
          ],
          finalAnswerLatex: 'IE_1: \\text{N} > \\text{O}, \\qquad IE_2: \\mathbf{\\text{O} > \\text{N}}, \\quad \\mathbf{\\text{B} > \\text{C}}, \\quad \\mathbf{\\text{Li} > \\text{Ne}}',
          takeaway: 'NEVER guess $IE_2$ using neutral configs — ALWAYS write the $\\text{M}^+$ ion configuration first!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-5-6',
          trap: 'Assuming Group 13 IE₁ decreases smoothly down the group: B > Al > Ga > In > Tl.',
          correction: 'Memorize exact Group 13 "W-shape" $IE_1$ order: **B > Tl > Ga > Al > In** (remember: *B-TeL-Ga-Al-In*!).',
        },
      ],
      rapidSummary: [
        'Period 2 IE₁: Li < B < Be < C < O < N < F < Ne; Period 3: Na < Al < Mg < Si < S < P < Cl < Ar.',
        'Group 13 IE₁: B > Tl > Ga > Al > In; Group 14: C > Si > Ge > Pb > Sn; Pd & 5d>4d (Ir/Pt/Au > Rh/Pd/Ag).',
      ],
    },
    {
      id: 'mod-3-5-7',
      code: '5.7',
      title: 'Electron Gain Enthalpy (Δ_egH) vs Electron Affinity Sign Rules',
      shortTitle: 'Δ_egH vs EA Signs',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electron gain enthalpy ($\\Delta_{eg}H$) measures the enthalpy change when a neutral gaseous atom accepts an electron: negative ($< 0$) when energy is **released** (exothermic), positive ($> 0$) when energy must be **forced in** (endothermic).',
      definitions: [
        {
          term: 'Electron Gain Enthalpy vs Electron Affinity ($EA$)',
          definition:
            'In IUPAC thermochemistry, $\\Delta_{eg}H = -\\text{EA} - \\frac{5}{2}RT \\approx -\\text{EA}$: more **negative** $\\Delta_{eg}H$ equals **larger positive Electron Affinity**.',
        },
      ],
      formulas: [
        {
          id: 'f-3-5-7',
          title: 'First vs Successive Electron Addition Signs',
          latex: '\\ce{O(g) + e- -> O-(g)}\\;(\\Delta_{eg}H_1 = -141\\text{ kJ/mol}), \\qquad \\ce{O-(g) + e- -> O^2-(g)}\\;(\\Delta_{eg}H_2 = +780\\text{ kJ/mol})',
          symbols: 'Adding a second electron to an already negative ion ALWAYS faces net electrostatic repulsion',
          units: '$\\text{kJ mol}^{-1}$',
          condition: '$\\Delta_{eg}H_2, \\Delta_{eg}H_3 > 0$ **ALWAYS ENDOTHERMIC** for every element in the periodic table!',
        },
      ],
      traps: [
        {
          id: 't-3-5-7',
          trap: 'Thinking $\\ce{O(g) + 2e- -> O^2-(g)}$ is overall exothermic because oxide ions like MgO are stable.',
          correction: 'Gas-phase formation of $\\ce{O^2-}$ is strongly endothermic ($-141 + 780 = +639\\text{ kJ/mol}$)! Ionic oxides form ONLY because crystal **lattice enthalpy** compensates.',
        },
      ],
      rapidSummary: [
        'Δ_egH < 0 means energy released (favourable); "more negative Δ_egH" = "higher electron affinity".',
        'Successive Δ_egH₂ (O⁻ → O²⁻, S⁻ → S²⁻, N → N³⁻) is ALWAYS positive (endothermic).',
      ],
    },
    {
      id: 'mod-3-5-8',
      code: '5.8',
      title: 'Electron Gain Enthalpy Anomalies: Cl > F, S > O & Positive Δ_egH₁',
      shortTitle: 'Cl>F & S>O Trends',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Halogens possess the most negative $\\Delta_{eg}H_1$ overall, yet Period 2 elements (F, O, N, C) have LESS negative $\\Delta_{eg}H_1$ than their Period 3 counterparts (Cl, S, P, Si) because tiny $n=2$ orbitals suffer strong inter-electronic repulsion.',
      tables: [
        {
          title: 'Verified NCERT Electron Gain Enthalpy Orders & Positive-Value Families',
          headers: ['Group / Comparison', 'Observed Exothermic Order ($|\\Delta_{eg}H_1|$)', 'Verified Values / Explanation'],
          rows: [
            { cells: ['Group 17 Halogens', '$\\mathbf{\\text{Cl} > \\text{F} > \\text{Br} > \\text{I} > \\text{At}}$', '$-349, -328, -325, -295, -270\\text{ kJ/mol}$ (Cl holds highest negative $\\Delta_{eg}H_1$ in entire table!)'], isLatexCell: [false, true, false] },
            { cells: ['Group 16 Chalcogens', '$\\mathbf{\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}}$', '$-200, -195, -190, -183, \\mathbf{-141}\\text{ kJ/mol}$ (**O is LEAST negative** in Group 16!)'], isLatexCell: [false, true, false] },
            { cells: ['Group 15 / 14 P3 vs P2', '$\\text{P} > \\text{N}$ and $\\text{Si} > \\text{C}$', '$\\text{N } (+31\\text{ or }\\sim 0\\text{ positive!})$ vs $\\text{P } (-72)$; $\\text{Si } (-134)$ vs $\\text{C } (-122)$'], isLatexCell: [false, true, false] },
            { cells: ['Endothermic ($\\Delta_{eg}H_1 > 0$)', 'Noble gases ($\\text{He..Rn}$), $\\text{Be, Mg, Mn, Zn, Cd, Hg, N}$', 'Full $ns^2 / np^6 / d^{10}$ or half-filled $2p^3$ resists entering electron ($\\text{Ne} +116 > \\text{Ar/Kr} +96 > \\text{Xe} +77 > \\text{Rn} +68 > \\text{He} +48$)'], isLatexCell: [false, false, false] },
          ],
        },
      ],
      interactiveTool: 'egh-sign-and-en-lab',
      workedExamples: [
        {
          id: 'ex-3-5-8',
          title: 'NCERT Must-Know: Why Cl Releases More Energy Than F, and O Is Least in Group 16',
          prompt: 'Which element has (i) most negative $\\Delta_{eg}H_1$, (ii) most positive $\\Delta_{eg}H_1$ among Period 2, and (iii) how do O vs S compare?',
          steps: [
            '(i) Chlorine ($-349\\text{ kJ/mol}$) beats Fluorine ($-328\\text{ kJ/mol}$) because incoming $e^-$ enters compact $2p$ subshell in F experiencing fierce e⁻–e⁻ repulsion vs roomier $3p$ in Cl.',
            '(ii) Among Period 2, Neon ($+116\\text{ kJ/mol}$) has the most positive $\\Delta_{eg}H_1$ (even beating He $+48$!).',
            '(iii) Similarly in Group 16, tiny Oxygen ($-141$) suffers strong $2p$ repulsion, dropping BELOW S ($-200$), Se ($-195$), Te ($-190$), Po ($-183$)!',
          ],
          finalAnswerLatex: '\\text{Most negative: Cl } (-349), \\quad \\text{Most positive: Ne } (+116), \\quad \\text{G16: S > Se > Te > Po > O}',
          takeaway: 'Remember: **EVERY Period 3 $p$-block nonmetal (Al?, Si, P, S, Cl)** has more negative $\\Delta_{eg}H$ than its Period 2 head (B?, C, N, O, F)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Cl (−349 kJ/mol) is the most exothermic electron acceptor; Ne (+116 kJ/mol) is the most endothermic.',
        'Oxygen (−141 kJ/mol) has the LEAST negative Δ_egH among all chalcogens (S > Se > Te > Po > O).',
      ],
    },
    {
      id: 'mod-3-5-9',
      code: '5.9',
      title: 'Electronegativity Scales (Pauling, Mulliken, Allred–Rochow) & Polarity',
      shortTitle: 'Electronegativity',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Unlike isolated gas-atom $IE$ and $\\Delta_{eg}H$, **electronegativity ($\chi$)** is NOT directly measurable: it represents the relative tendency of a *bonded* atom inside a molecule to attract the shared pair of electrons.',
      formulas: [
        {
          id: 'f-3-5-9a',
          title: 'Pauling, Mulliken & Allred–Rochow Equations',
          latex: '\\chi_P = \\frac{IE + EA}{5.6}\\;(\\text{eV}) = \\frac{IE + EA}{540}\\;(\\text{kJ/mol}), \\qquad \\chi_{AR} = \\frac{0.359\\, Z_{\\text{eff}}}{r_{\\text{cov}}^2\\;(\\text{Å}^2)} + 0.744',
          symbols: 'Pauling assigned $\\chi_F = 4.0$ ($3.98$ modern); Mulliken $\\chi_M = (IE+EA)/2$ is $\\approx 2.8\\,\\chi_P$',
          units: 'Pauling & Allred–Rochow are dimensionless; Mulliken is in eV',
          condition: 'Electronegativity increases with smaller size, higher $Z_{\\text{eff}}$, higher oxidation state, and higher % $s$-character',
        },
        {
          id: 'f-3-5-9b',
          title: 'Hannay–Smyth % Ionic Character Formula',
          latex: '\\% \\text{ Ionic Character} = 16\\,|\\chi_A - \\chi_B| + 3.5\\,|\\chi_A - \\chi_B|^2',
          symbols: '$|\\Delta\\chi| = |\\chi_A - \\chi_B|$: Pauling electronegativity difference between bonded atoms',
          units: 'percentage ($0\\%$ to $100\\%$)',
          condition: '$|\\Delta\\chi| = 2.1$ marks roughly $50\\%$ ionic character boundary ($1.7$–$1.9$ in Pauling older exponential curve)',
          isExtension: true,
        },
      ],
      diagrams: ['electronegativity-and-inert-pair'],
      keyPoints: [
        {
          id: 'kp-3-5-9a',
          text: '**Pauling EN Benchmarks:** $\\text{F } (4.0) > \\text{O } (3.44) > \\text{Cl } (3.16) \\approx \\text{N } (3.04) > \\text{Br } (2.96) > \\text{I } (2.66) \\approx \\text{S } (2.58) \\approx \\text{C } (2.55) > \\text{P } (2.19) \\approx \\text{H } (2.20)$. (**FONCl-BrISCH**)',
        },
        {
          id: 'kp-3-5-9b',
          text: '**Factors Shifting EN of the SAME Atom:** (1) Hybridization: $\\mathbf{sp\\;(3.25) > sp^2\\;(2.75) > sp^3\\;(2.50)}$ (higher $s$-character pulls electrons closer — why terminal alkynes $\\ce{HC#CH}$ are acidic!); (2) Higher oxidation state: $\\chi(\\ce{Fe^3+}) > \\chi(\\ce{Fe^2+}) > \\chi(\\text{Fe})$.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-9',
          title: 'Computing Mulliken EN & HCl % Ionic Character',
          prompt:
            'Using $\\chi_H = 2.20$ and $\\chi_{Cl} = 3.16$, estimate the percentage ionic character of the $\\ce{H–Cl}$ bond by Hannay–Smyth equation.',
          steps: [
            '$|\\Delta\\chi| = 3.16 - 2.20 = 0.96$.',
            '$\\%\\text{ Ionic} = 16(0.96) + 3.5(0.96)^2 = 15.36 + 3.23 = 18.6\\%$ (predominantly polar covalent!).',
          ],
          finalAnswerLatex: '\\%\\text{ Ionic}(\\ce{HCl}) \\approx 18.6\\%',
          takeaway: 'Notice $sp$-carbon ($\\chi \\approx 3.25$) is MORE electronegative than N in $sp^3$ ($3.04$), explaining $\\ce{HC#C-}$ formation!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'EN increases left → right and bottom → top (opposite of metallic radius).',
        'EN depends on bond state: grows with positive oxidation state and % s-character (sp > sp² > sp³).',
      ],
    },
    {
      id: 'mod-3-5-10',
      code: '5.10',
      title: 'Periodicity of Valency, Oxidation States & Covalency Limits',
      shortTitle: 'Valency & Covalency',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Valency of representative elements matches either the number of valence electrons ($1..4$) or $8 - \\text{valence electrons}$ ($4 \\to 0$ across a period), whereas oxidation state reflects effective formal charge assigned by electronegativity.',
      tables: [
        {
          title: 'Period 2/3 Valency, Hydrides & Highest Oxide Formula Patterns',
          headers: ['Group', '1', '2', '13', '14', '15', '16', '17'],
          rows: [
            { cells: ['Valency', '1', '2', '3', '4', '3 (or 5)', '2 (or 6)', '1 (or 7)'] },
            { cells: ['Hydride', '$\\ce{LiH}, \\ce{NaH}$', '$\\ce{BeH2}, \\ce{MgH2}$', '$\\ce{B2H6}, \\ce{AlH3}$', '$\\ce{CH4}, \\ce{SiH4}$', '$\\ce{NH3}, \\ce{PH3}$', '$\\ce{H2O}, \\ce{H2S}$', '$\\ce{HF}, \\ce{HCl}$'], isLatexCell: [false, true, true, true, true, true, true, true] },
            { cells: ['Highest Oxide', '$\\ce{Na2O}$', '$\\ce{MgO}$', '$\\ce{B2O3}, \\ce{Al2O3}$', '$\\ce{CO2}, \\ce{SiO2}$', '$\\ce{N2O5}, \\ce{P4O10}$', '$\\ce{SO3}$', '$\\ce{Cl2O7}$'], isLatexCell: [false, true, true, true, true, true, true, true] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-3-5-10a',
          text: '**Covalency Cap in Period 2 (Max = 4):** Period 2 elements ($\\text{B, C, N, O, F}$) possess ONLY four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$), limiting maximum covalency strictly to **4** (forming $\\ce{[BF4]-}$, NEVER $\\ce{[BF6]^3-}$ or $\\ce{NF5}$!). Period 3+ elements utilize $3d$ orbitals to expand covalency to 6 ($\\ce{[AlF6]^3-}$, $\\ce{SF6}$, $\\ce{PCl5}$).',
        },
        {
          id: 'kp-3-5-10b',
          text: '**Oxidation State Trap ($\\ce{OF2}$ vs $\\ce{Na2O2}$):** Oxygen takes $-2$ in most compounds, $+2$ when bonded to more electronegative Fluorine ($\\ce{OF2}$), $+1$ in $\\ce{O2F2}$, and $-1$ in peroxides ($\\ce{H2O2}$).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-10',
          title: 'NCERT Exercise: Why Does $[\\text{AlF}_6]^{3-}$ Exist While $[\\text{BF}_6]^{3-}$ Does Not?',
          prompt: 'Account for Boron forming only $\\ce{BF4-}$ while Aluminium forms $\\ce{[AlF6]^3-}$.',
          steps: [
            'Boron ($1s^2\\, 2s^2\\, 2p^1$) belongs to Period 2 ($n=2$ has only $2s$ + three $2p = 4$ orbitals, zero $2d$ orbitals) $\\implies$ max covalency $= 4$.',
            'Aluminium ($3s^2\\, 3p^1$, Period 3) has accessible vacant $3d$ orbitals and larger radius $\\implies$ expands octet to octahedral $\\ce{[AlF6]^3-}$.',
          ],
          finalAnswerLatex: '\\text{Period 2 max covalency} = 4\\;(\\text{no } 2d), \\qquad \\text{Period 3+} \\ge 6',
          takeaway: 'Notice **valency vs oxidation state** in $\\text{N}_2\\text{O}_5$ vs $\\text{NH}_4^+$: Nitrogen shows covalency 4 (4 bonds) in both $\\ce{NH4+}$ and $\\ce{N2O5}$, while its oxidation state is $-3$ and $+5$ respectively!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Period 2 elements have maximum covalency 4 (only 2s + three 2p orbitals); Period 3+ expand octet.',
        'Valency across a period rises 1 → 4 then falls 3 → 2 → 1 → 0 (for normal hydrides/lower halides).',
      ],
    },
    {
      id: 'mod-3-5-11',
      code: '5.11',
      title: 'Inert Pair Effect & Heavy p-Block Oxidation State Stability',
      shortTitle: 'Inert Pair Effect',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Down Groups 13, 14, and 15, poor screening by filled $(n-1)d^{10}$ and $(n-2)f^{14}$ cores holds the $6s^2$ electron pair tightly near the nucleus, causing the oxidation state **(Group Valency − 2)** to become MORE stable than the full group state.',
      interactiveTool: 'inert-pair-valency-checker',
      tables: [
        {
          title: 'Heavy p-Block Oxidation State Stability & Redox Consequences',
          headers: ['Group', 'Higher State Stability', 'Lower (Inert Pair) State Stability', 'Strong Oxidant Consequence'],
          rows: [
            { cells: ['Group 13 ($ns^2\\,np^1$)', '$\\text{Al}^{3+} > \\text{Ga}^{3+} > \\text{In}^{3+} > \\text{Tl}^{3+}$', '$\\mathbf{\\text{Tl}^+ > \\text{Tl}^{3+}}$ ($\\ce{TlI}$ is $\\ce{Tl+ I3-}$!)', '$\\ce{Tl^3+}$ rapidly oxidizes to $\\ce{Tl+}$'], isLatexCell: [false, true, true, false] },
            { cells: ['Group 14 ($ns^2\\,np^2$)', '$\\text{Ge}^{4+} > \\text{Sn}^{4+} > \\text{Pb}^{4+}$', '$\\mathbf{\\text{Pb}^{2+} > \\text{Pb}^{4+}}$ ($\\ce{SnCl2}$ strong reducer)', '$\\ce{PbO2}$ strong oxidizer; $\\ce{Sn^2+ -> Sn^4+}$ reducer'], isLatexCell: [false, true, true, false] },
            { cells: ['Group 15 ($ns^2\\,np^3$)', '$\\text{As}^{5+} > \\text{Sb}^{5+} > \\text{Bi}^{5+}$', '$\\mathbf{\\text{Bi}^{3+} > \\text{Bi}^{5+}}$', '$\\ce{NaBiO3} / \\ce{BiF5}$ among strongest oxidants!'], isLatexCell: [false, true, true, false] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-11',
          title: 'Reducing vs Oxidizing Power in Group 14 Halides',
          prompt: 'Why is $\\ce{SnCl2}$ a good reducing agent whereas $\\ce{PbCl4}$ / $\\ce{PbO2}$ acts as a strong oxidizing agent?',
          steps: [
            'In Tin (Period 5), $+4$ stays more stable than $+2$, so $\\ce{Sn^2+}$ willingly loses $2e^-$ to become $\\ce{Sn^4+}$ (reducing partner).',
            'In Lead (Period 6), relativistic stabilization + poor $4f/5d$ shielding make $6s^2$ inert $\\implies \\ce{Pb^2+}$ is much more stable than $\\ce{Pb^4+}$, so $\\ce{PbO2}$ eagerly gains $2e^-$ to drop to $\\ce{Pb^2+}$ (oxidizing partner).',
          ],
          finalAnswerLatex: '\\ce{Sn^2+} \\xrightarrow{\\text{reduces others}} \\ce{Sn^4+}, \\qquad \\ce{Pb^4+} \\xrightarrow{\\text{oxidizes others}} \\ce{Pb^2+}',
          takeaway: 'Memorize the classic compound trap: **$\\ce{TlI3}$ does NOT contain $\\text{Tl}^{3+}$** — it is Thallium(I) triiodide, $\\ce{Tl+ (I3)^-}$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Inert pair effect grows sharply at Period 6 (Tl⁺, Pb²⁺, Bi³⁺) due to weak 4f & 5d shielding + relativistic 6s contraction.',
        'Order: Tl⁺ > Ga⁺ > Al⁺ stability; Pb²⁺ > Pb⁴⁺ stability; Bi³⁺ > Bi⁵⁺ stability.',
      ],
    },
    {
      id: 'mod-3-5-12',
      code: '5.12',
      title: 'Periodic Chemical Reactivity, Hydration Anomaly & Redox Power',
      shortTitle: 'Reactivity & Hydration',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chemical reactivity reaches maxima at the extreme left (easiest electron loss, reactive alkali metals) and extreme right excl. Group 18 (strongest electron gain, reactive halogens) — with a famous **aqueous vs gas-phase inversion for Lithium**!',
      keyPoints: [
        {
          id: 'kp-3-5-12a',
          text: '**Gas-Phase Ionization vs Aqueous Reducing Power:** In vacuum, $IE_1$: $\\text{Li} > \\text{Na} > \\text{K} > \\text{Rb} > \\text{Cs}$ (so Cs loses electrons easiest in gas phase). Yet in **aqueous solution**, tiny $\\ce{Li+}$ has an enormous negative **hydration enthalpy ($\\Delta_{hyd} H \\approx -520\\text{ kJ/mol}$)**, yielding $E^\\circ(\\ce{Li+/Li}) = -3.04\\text{ V}$ — making **Li the strongest reducing agent in water**!',
        },
        {
          id: 'kp-3-5-12b',
          text: '**Halogen Oxidizing Power ($\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$):** Even though Cl beats F in gas-phase $\\Delta_{eg}H$, Fluorine wins easily in water ($E^\\circ = +2.87\\text{ V}$) because of **low $\\text{F–F}$ bond dissociation energy** ($158.8\\text{ kJ/mol}$) and **very large hydration energy of tiny $\\ce{F-}$**!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-12',
          title: 'Why Fluorine Is a Stronger Oxidizing Agent Than Chlorine Despite Lower |Δ_egH₁|',
          prompt: 'Using a Born–Haber thermochemical cycle for $\\frac{1}{2}\\ce{X2(g/l/s) -> X-(aq)}$, explain why $\\text{F}_2$ oxidizes $\\ce{Cl-}$ to $\\ce{Cl2}$ even though Cl has more negative $\\Delta_{eg}H_1$.',
          steps: [
            'Total $\\Delta H_{\\text{redox}} = \\frac{1}{2}\\Delta_{\\text{atom}}H(\\ce{X2}) + \\Delta_{eg}H_1(\\ce{X}) + \\Delta_{\\text{hyd}}H(\\ce{X-})$.',
            'Comparing F vs Cl: Cl beats F by only $21\\text{ kJ/mol}$ in $\\Delta_{eg}H_1$, whereas F beats Cl by LOWER bond dissociation energy ($\\frac{1}{2}(159)$ vs $\\frac{1}{2}(243)$) AND much MORE negative hydration enthalpy of tiny $\\ce{F-}$ ($-515$ vs $-381\\text{ kJ/mol}$)!',
          ],
          finalAnswerLatex: '\\ce{F2 + 2Cl- -> 2F- + Cl2}\\;(\\text{spontaneous: } E^\\circ_{\\ce{F2/F-}} = +2.87\\text{ V} > +1.36\\text{ V})',
          takeaway: 'Never equate $\\Delta_{eg}H$ (gas atom) with $E^\\circ$ (aqueous redox): always include $\\Delta_{\\text{atom}}H$ and $\\Delta_{\\text{hyd}}H$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Reactivity of metals increases down a group (Na < K < Rb < Cs with water); non-metals decrease down Group 17 (F₂ > Cl₂ > Br₂ > I₂).',
        'Aqueous reducing power: Li > Cs > Rb > K > Na (hydration wins for Li!). Oxidizing: F₂ > Cl₂ > Br₂ > I₂.',
      ],
    },
    {
      id: 'mod-3-5-13',
      code: '5.13',
      title: 'Acidic, Basic, Amphoteric & Neutral Nature of Oxides & Hydroxides',
      shortTitle: 'Oxide Acid-Base',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'As element electronegativity increases across a period or with oxidation state, the $\\text{E–O–H}$ bond polarity shifts from releasing $\\text{OH}^-$ (basic) to releasing $\\text{H}^+$ (acidic).',
      diagrams: ['oxide-acid-base-spectrum'],
      interactiveTool: 'oxide-character-classifier',
      tables: [
        {
          title: 'Complete Exam Classification of Oxides & Key Rules',
          headers: ['Oxide Category', 'Periodic / Oxidation Rule', 'Memorized Exam Examples'],
          rows: [
            { cells: ['Strongly Basic', 'Group 1 & heavier Group 2 ($\\text{MgO}.. \\text{BaO}$)', '$\\ce{Na2O, K2O, CaO, BaO}$ ($\\ce{Na2O + H2O -> 2NaOH}$)'] },
            { cells: ['Amphoteric (Dual)', 'Borderline metalloids/metals + intermediate $d$-states', '$\\mathbf{\\ce{BeO, Al2O3, Ga2O3, ZnO, SnO, SnO2, PbO, PbO2, Cr2O3, MnO2, As2O3, Sb2O3}}$'] },
            { cells: ['Acidic', 'Non-metals & HIGH oxidation state metals ($+6, +7$)', '$\\ce{B2O3, CO2, SiO2, N2O3, N2O5, P4O10, SO2, SO3, Cl2O7, CrO3, Mn2O7}$'] },
            { cells: ['Neutral', 'Low non-metal oxides unreactive with acid & base', '$\\mathbf{\\ce{CO, NO, N2O}}$ (plus $\\ce{H2O}$ neutral amphi-protic)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-13',
          title: 'Oxidation State Rule & NCERT Classification Drill',
          prompt:
            'Classify $\\ce{Na2O}, \\ce{Cl2O7}, \\ce{NO}, \\ce{Al2O3}, \\ce{MnO}, \\ce{Mn2O7}$ and write two reactions proving $\\ce{Al2O3}$ is amphoteric.',
          steps: [
            'Basic: $\\ce{Na2O}$ (+1 metal), $\\ce{MnO}$ (+2 transition low state).',
            'Neutral: $\\ce{NO}$ (zero reaction with ordinary $\\ce{H+}$ / $\\ce{OH-}$).',
            'Acidic: $\\ce{Cl2O7}$ (+7 nonmetal → $\\ce{HClO4}$), $\\ce{Mn2O7}$ (+7 metal → $\\ce{HMnO4}$!).',
            'Amphoteric $\\ce{Al2O3}$: $\\ce{Al2O3 + 6HCl + 9H2O -> 2[Al(H2O)6]^3+ + 6Cl-}$ AND $\\ce{Al2O3 + 6NaOH + 3H2O -> 2Na3[Al(OH)6]}$ (or $2\\text{Na}[\\text{Al(OH)}_4]$).',
          ],
          finalAnswerLatex: '\\text{Basic: } \\ce{Na2O, MnO} \\;|\\; \\text{Amph: } \\ce{Al2O3} \\;|\\; \\text{Neutral: } \\ce{NO} \\;|\\; \\text{Acidic: } \\ce{Cl2O7, Mn2O7}',
          takeaway: 'Same metal oxidation rule: higher oxidation state = higher covalent polarization = MORE acidic ($\\ce{CrO} < \\ce{Cr2O3} < \\ce{CrO3}$; $\\ce{MnO} < \\ce{MnO2} < \\ce{Mn2O7}$)!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-3-5-13',
          trap: 'Assuming ALL metal oxides are basic (e.g., $\\ce{CrO3}$ and $\\ce{Mn2O7}$).',
          correction: 'High-oxidation transition metal oxides ($\\text{Cr}^{6+}, \\text{Mn}^{7+}, \\text{V}^{5+}$) behave as **acidic covalent oxides** giving chromic and permanganic acids!',
        },
      ],
      rapidSummary: [
        'Neutral trio to lock in: CO, NO, N₂O (don’t confuse N₂O with acidic N₂O₃/N₂O₅!).',
        'Basic strength increases down a group (LiOH < NaOH < KOH < RbOH < CsOH); oxyacid strength increases with central EN & oxidation state.',
      ],
    },
    {
      id: 'mod-3-5-14',
      code: '5.14',
      title: 'Anomalous Properties of Second-Period Elements & Master Integration',
      shortTitle: 'Period 2 Anomalies',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each head element of a main group in Period 2 (**Li, Be, B, C, N, O, F**) differs sharply from its Period 3+ congeners due to four root atomic causes.',
      keyPoints: [
        {
          id: 'kp-3-5-14a',
          text: '**Four Physical Roots of Period 2 Uniqueness:** (1) Unusually small atomic/ionic radius; (2) Very high charge/radius ratio ($q/r$ polarizing power); (3) Maximum electronegativity in the group; (4) Strictly 4 valence orbitals ($2s, 2p$ — NO $d$-orbitals $\\implies$ max covalency 4).',
        },
        {
          id: 'kp-3-5-14b',
          text: '**Strong $p\\pi\\text{–}p\\pi$ Multiple Bonding:** Tiny $2p$ orbitals overlap sideways efficiently: Carbon forms $\\text{C=C, C}\\equiv\\text{C, C=O}$ ($\\ce{CO2}$ gas vs polymeric solid $\\ce{SiO2}$!), Nitrogen forms $\\text{N}\\equiv\\text{N}$ gas ($\\ce{P4}$ solid!), Oxygen forms $\\text{O=O}$ gas ($\\ce{S8}$ puckered ring!).',
        },
        {
          id: 'kp-3-5-14c',
          text: '**Catenation & Single-Bond Repulsion Inversion:** Strong C–C allows vast organic chemistry; conversely tiny N–N, O–O, and F–F single bonds suffer lone-pair repulsion so **$\\text{P–P} > \\text{N–N}$, $\\text{S–S} > \\text{O–O}$, and $\\text{Cl–Cl} > \\text{Br–Br} > \\text{F–F}$** in single-bond dissociation enthalpy!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-5-14',
          title: 'Synthesizing Three Period 2 vs Period 3 Contrasts in One Check',
          prompt: 'Why is $\\ce{CO2}$ a discrete gas at room temperature whereas $\\ce{SiO2}$ is a high-melting network solid, and why is $\\text{F}_2$ bond energy lower than $\\text{Cl}_2$?',
          steps: [
            '$\\text{C}$ forms strong $2p\\pi\\text{–}2p\\pi$ double bonds with $\\text{O}$ ($\\text{O=C=O}$), saturating valency cleanly in monomeric molecules; large $\\text{Si}$ has poor $3p\\pi\\text{–}2p\\pi$ overlap and instead forms four strong $\\text{Si–O}$ $\\sigma$-bonds in a 3D tetrahedral network.',
            'In $\\text{F–F}$ ($142\\text{ pm}$), three non-bonding lone pairs on each tiny atom sit close enough to repel strongly, lowering $BE(\\text{F}_2) \\approx 159 < BE(\\text{Cl}_2) \\approx 243\\text{ kJ/mol}$.',
          ],
          finalAnswerLatex: '2p\\pi\\text{–}2p\\pi \\;(\\ce{CO2,\\,N2,\\,O2}) \\text{ vs } \\sigma\\text{-network } (\\ce{SiO2,\\,P4,\\,S8}), \\quad BE(\\ce{Cl2}) > BE(\\ce{Br2}) > BE(\\ce{F2}) > BE(\\ce{I2})',
          takeaway: 'Memorize halogen single-bond energy order cleanly: **$\\ce{Cl2 > Br2 > F2 > I2}$** (NOT monotonic down the group!).',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Period 2 uniqueness = small size + high charge/radius + high EN + no 2d orbitals (max covalency 4) + strong pπ–pπ.',
        'Bond dissociation energy inversions: Cl₂ > Br₂ > F₂ > I₂; S–S > O–O; P–P > N–N (lone-pair repulsion on tiny Period 2 atoms).',
      ],
    },
  ],
  masterSummary: [
    'Z_eff = Z − σ drives across-period size decrease, IE increase, EN increase, and oxide acidity rise.',
    'Radii: Ga < Al (3d shielding), Zr ≈ Hf (4f lanthanoid contraction), r_vdW > r_met > r_cov (Ne > F), H⁻ > Br⁻.',
    'IE₁: Be > B, N > O, Mg > Al, P > S, and Group 13 B > Tl > Ga > Al > In; Δ_egH₁: Cl > F, S > O, Δ_egH₂ > 0.',
    'Inert pair stabilizes Tl⁺, Pb²⁺, Bi³⁺; Period 2 heads form pπ–pπ multiple bonds with max covalency 4.',
  ],
  revisionChecklist: [
    'Rank any Period 2, Period 3, Group 13, or Isoelectronic set accurately with physical justification.',
    'Classify every oxide (Na₂O..Cl₂O₇, CrO/Cr₂O₃/CrO₃, BeO/ZnO/Al₂O₃/PbO, CO/NO/N₂O) instantly.',
    'Distinguish gas-phase IE₁ / Δ_egH₁ orders from aqueous redox potentials (Li > Cs reducer; F₂ > Cl₂ oxidizer).',
  ],
};
