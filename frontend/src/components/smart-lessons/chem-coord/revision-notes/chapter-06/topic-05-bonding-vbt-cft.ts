import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_BONDING_VBT_CFT: ChemTopicData = {
  id: 'ch6-topic-05',
  number: 5,
  title: 'Bonding in Coordination Compounds (VBT & Crystal Field Theory)',
  shortTitle: 'VBT & Crystal Field Theory',
  priority: 'Very High',
  estimatedMinutes: 45,
  recommendedModulesLabel: '7 Modules (5.1–5.7)',
  syllabusCoverage: [
    'Valence Bond Theory (Pauling): inner-orbital d²sp³ vs outer-orbital sp³d², dsp² vs sp³ & magnetic correlation',
    'Limitations of VBT (no quantitative Δ/colour, temperature dependence, magnetic anomalies)',
    'Crystal Field Theory (CFT): octahedral splitting Δₒ (t₂g −0.4Δₒ, eg +0.6Δₒ) & barycentre conservation',
    'Tetrahedral (Δₜ = 4/9 Δₒ, always high-spin) vs Square Planar splitting (d_x²−y² highest)',
    'Spectrochemical series, Δₒ vs Pairing Energy P, Co³⁺(H₂O)₆ exception & CFSE / Jahn–Teller distortion',
    'Origin of d–d colour, complementarity & progressive en-substitution colour shifts in [Ni(H₂O)₆]²⁺',
    'Stepwise vs overall stability constants (βₙ = K₁···Kₙ), chelate thermodynamics & CFT covalent limitations',
  ],
  overviewSummary:
    'Traces coordination bonding from Pauling’s Valence Bond orbital hybridizations through Crystal Field d-orbital splitting across octahedral, tetrahedral, and square-planar symmetries—unlocking exact spin states, CFSE, Jahn–Teller distortions, colour spectra, and chelate stability.',
  modules: [
    {
      id: 'mod-6-5-1',
      code: '5.1',
      title: 'Valence Bond Theory (Pauling): Inner- vs Outer-Orbital Hybrids & Limits',
      shortTitle: 'VBT Hybrids & Limits',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Under Pauling’s VBT, empty metal $d, s, p$ orbitals hybridize to accept ligand lone pairs: strong ligands force spin pairing freeing **inner $(n-1)d$** orbitals (**$d^2sp^3$**, $dsp^2$), whereas weak ligands leave unpaired $d$ electrons intact and expand into **outer $nd$** orbitals (**$sp^3d^2$**).',
      diagrams: ['vbt-inner-outer-hybrid'],
      tables: [
        {
          title: 'VBT Benchmarks Required for Instant Hybridization & Magnetic Recall',
          headers: ['Complex Ion', '$d$-Count & Pairing', 'Hybridization', 'Shape & Orbitals', '$n$ & $\\mu_{\\text{so}}$ (BM)'],
          rows: [
            { cells: ['$[\\ce{Co(NH3)6}]^{3+}$ / $[\\ce{Fe(CN)6}]^{4-}$', '$d^6$ (paired by ligand)', '**$d^2sp^3$** (Inner $3d$)', 'Octahedral ($d_{x^2-y^2}, d_{z^2}$)', '$n=0$ (Diamag, $0$)'] },
            { cells: ['$[\\ce{CoF6}]^{3-}$ / $[\\ce{Fe(H2O)6}]^{2+}$', '$d^6$ (no pairing)', '**$sp^3d^2$** (Outer $4d$)', 'Octahedral ($4s4p^34d^2$)', '$n=4$ ($4.90\\text{ BM}$)'] },
            { cells: ['$[\\ce{Cr(NH3)6}]^{3+}$ / $[\\ce{Fe(CN)6}]^{3-}$', '$d^3$ / $d^5$ LS', '**$d^2sp^3$** (Inner $3d$)', 'Octahedral', '$3\\;(3.87)$ / $1\\;(1.73\\text{ BM})$'] },
            { cells: ['$[\\ce{Ni(CN)4}]^{2-}$', '$d^8$ paired into $4\\;3d$', '**$dsp^2$** ($d_{x^2-y^2}$)', 'Square Planar', '$n=0$ (Diamag, $0$)'] },
            { cells: ['$[\\ce{NiCl4}]^{2-}$ / $\\ce{Ni(CO)4}$', '$d^8$ unp. / $d^{10}$', '**$sp^3$** (Outer)', 'Tetrahedral', '$2\\;(2.83\\text{ BM})$ / $0$'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-6-5-1',
          trap: 'Saying $d^9$ $[\\ce{Cu(NH3)4}]^{2+}$ stays tetrahedral because pairing leaves NO empty $3d$ orbital, OR ignoring VBT limitations.',
          correction: 'VBT famously struggled to justify square planar **$[\\ce{Cu(NH3)4}]^{2+}$** without inventing an unphysical promotion of the 9th $3d$ electron to $4p$ — plus VBT **cannot predict absorption colours, exact $\\Delta$, or weak vs strong ligands without $P$**, motivating Crystal Field Theory!',
        },
      ],
      rapidSummary: [
        'Inner-orbital (d²sp³) uses (n−1)d_x²−y² and (n−1)d_z²; outer-orbital (sp³d²) uses nd_x²−y² and nd_z².',
        'Watch Ni trio trap: [Ni(CN)₄]²⁻ (dsp², sq. planar, 0 BM); [NiCl₄]²⁻ (sp³, tetrahedral, 2.83 BM); Ni(CO)₄ (sp³, tetrahedral, 0 BM)!',
      ],
    },
    {
      id: 'mod-6-5-2',
      code: '5.2',
      title: 'Crystal Field Theory (CFT): Octahedral Splitting ($\\Delta_o$) & Barycentre',
      shortTitle: 'Octahedral Splitting',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'CFT treats ligands as **point negative charges/dipoles**: in an octahedron ($\\pm x, \\pm y, \\pm z$), ligands strike **axial $e_g$ ($d_{x^2-y^2}, d_{z^2}$) lobes head-on** raising them by **$+0.6\\,\\Delta_o$**, while inter-axial **$t_{2g}$ ($d_{xy}, d_{xz}, d_{yz}$) drop by $-0.4\\,\\Delta_o$**, preserving zero **barycentre** sum!',
      diagrams: ['cft-oct-tet-sqplanar'],
      keyPoints: [
        {
          id: 'kp-6-5-2a',
          text: '**Why $3(-0.4) + 2(+0.6) = 0$:** Shifting $5$ degenerate spherical-field orbitals preserves total orbital energy center of gravity (barycentre $= 0$). Each individual $e_g$ level sits at $+\\frac{3}{5}\\Delta_o\\,(+6\\,Dq)$ and each $t_{2g}$ sits at $-\\frac{2}{5}\\Delta_o\\,(-4\\,Dq)$.',
        },
        {
          id: 'kp-6-5-2b',
          text: '**Three Factors Boosting $\\Delta_o$:** (1) Higher metal charge ($+3 > +2$: $\\text{Co}^{3+} \\gg \\text{Co}^{2+}$); (2) Heavier transition row (**$5d > 4d > 3d$** — almost $+40\\%$ per row, making **nearly ALL $4d/5d$ complexes low-spin!**); (3) Strong-field ligand rank.',
        },
      ],
      rapidSummary: [
        'Octahedral: eg (+0.6 Δₒ, axial lobes) sits ABOVE t₂g (−0.4 Δₒ, between-axis lobes); total separation = 10 Dq = Δₒ.',
        'Because Δₒ increases ~40–50% from 3d → 4d → 5d, almost all 4d and 5d octahedral complexes are LOW-SPIN regardless of ligand!',
      ],
    },
    {
      id: 'mod-6-5-3',
      code: '5.3',
      title: 'Tetrahedral Splitting ($\\Delta_t = \\frac{4}{9}\\Delta_o$, Always High-Spin) & Square Planar ($D_{4h}$)',
      shortTitle: 'Td & Sq. Planar CFT',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'In a tetrahedron, ligands sit in opposite cube corners (never striking ANY $d$-axis cleanly, lying nearer inter-axial $t_2$ than axial $e$), **inverting the splitting ($t_2$ at $+0.4\\Delta_t > e$ at $-0.6\\Delta_t$)** and shrinking magnitude to **$\\Delta_t \\approx \\frac{4}{9}\\Delta_o$** — always keeping tetrahedral complexes **High-Spin**!',
      formulas: [
        {
          id: 'f-6-5-3',
          title: 'Exact Relation Between Tetrahedral & Octahedral Splitting',
          latex: '\\Delta_t = \\frac{4}{9}\\Delta_o \\qquad (e\\text{ at }-0.6\\Delta_t,\\;\\;t_2\\text{ at }+0.4\\Delta_t)',
          symbols: '$2/3$ reduction from fewer ligands ($4$ vs $6$) $\\times$ $2/3$ geometric cube-corner mismatch $\\implies \\frac{4}{9}\\Delta_o \\approx 0.44\\Delta_o$',
          units: 'Energy splitting in $\\text{cm}^{-1}$ or $\\text{kJ mol}^{-1}$',
          condition: 'Because $\\Delta_t$ is under half $\\Delta_o$, $\\Delta_t < P$ holds for virtually all ligands $\\implies$ low-spin tetrahedral is unknown in standard coordination chemistry!',
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-5-3a',
          text: '**Square Planar ($D_{4h}$) Formation from $O_h$ ($\\Delta_{\\text{sp}} \\approx 1.3\\Delta_o$):** Pulling $z$-axis ligands completely away lowers $d_{z^2}, d_{xz}, d_{yz}$ dramatically while raising **$d_{x^2-y^2}$ highest** — making **$d^8$ ions ($\\ce{Ni^2+, Pd^2+, Pt^2+, Au^3+}$) with strong ligands** completely empty $d_{x^2-y^2}$ into diamagnetic square planar complexes!',
        },
      ],
      rapidSummary: [
        'Tetrahedral inverts octahedral splitting: e (−0.6 Δₜ, d_z²/d_x²−y²) sits BELOW t₂ (+0.4 Δₜ, d_xy/xz/yz), with Δₜ ≈ 4/9 Δₒ.',
        'Because Δₜ < P always, tetrahedral complexes never undergo low-spin pairing.',
      ],
    },
    {
      id: 'mod-6-5-4',
      code: '5.4',
      title: 'Spectrochemical Series & $\\Delta_o$ vs Pairing Energy ($P$) Spin Crossover',
      shortTitle: 'Spectrochemical & P',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For $d^4, d^5, d^6, d^7$ octahedral ions, the 4th electron faces an energetic fork between entering $e_g$ (**high spin**, weak field $\\mathbf{\\Delta_o < P}$) or pairing inside $t_{2g}$ (**low spin**, strong field $\\mathbf{\\Delta_o > P}$).',
      interactiveTool: 'spectrochemical-vbt-lab',
      formulas: [
        {
          id: 'f-6-5-4',
          title: 'Experimentally Ordered Spectrochemical Series',
          latex: '\\ce{I-} < \\ce{Br-} < \\ce{SCN-} < \\ce{Cl-} < \\ce{S^2-} < \\ce{F-} < \\ce{OH-} < \\ce{C2O4^2-} < \\ce{H2O} < \\ce{NCS-} < \\ce{edta^4-} < \\ce{NH3} < \\ce{en} < \\ce{CN-} < \\ce{CO}',
          symbols: 'Halides & $\\text{OH}^-$ act as $\\pi$-donors (lowering $\\Delta_o$); $\\ce{NH3}/\\ce{en}$ pure $\\sigma$-donors; $\\ce{CN-}/\\ce{CO}$ strong $\\pi$-acceptors (maximizing $\\Delta_o$!)',
          units: 'ligand field order',
          condition: 'Remember the dual crossover for $\\ce{H2O/C2O4^2-}$: **$[\\ce{Fe(H2O)6}]^{2+}$ & $[\\ce{Fe(ox)3}]^{3-}$ are HIGH-SPIN**, whereas **$[\\ce{Co(H2O)6}]^{3+}$ & $[\\ce{Co(ox)3}]^{3-}$ are LOW-SPIN ($t_{2g}^6$, diamagnetic!)** due to high $\\text{Co}^{3+}$ charge!',
        },
      ],
      traps: [
        {
          id: 't-6-5-4',
          trap: 'Labeling $[\\ce{Co(H2O)6}]^{3+}$ or $[\\ce{Co(C2O4)3}]^{3-}$ paramagnetic high-spin like $[\\ce{Fe(H2O)6}]^{3+}$, OR assuming $\\ce{SCN-}$ and $\\ce{NCS-}$ share equal field strength.',
          correction: '1) **$\\ce{Co^3+}$** has unusually low $P$ / high $\\Delta_o$, so **$\\ce{H2O}$ and $\\ce{C2O4^2-}$ ARE strong enough to make $[\\ce{Co(H2O)6}]^{3+}$ & $[\\ce{Co(C2O4)3}]^{3-}$ low-spin diamagnetic ($t_{2g}^6$)** — ONLY $\\ce{F-}$ keeps $\\text{Co}^{3+}$ high-spin ($[\\ce{CoF6}]^{3-}$)! 2) N-bound **$-\\text{NCS}$ lies ABOVE $\\text{H}_2\\text{O}$**, whereas S-bound $-\\text{SCN}$ sits below $\\text{Cl}^-$!',
        },
      ],
      rapidSummary: [
        'Compare Δₒ against P for d⁴–d⁷ ONLY: d¹–d³ & d⁸–d¹⁰ have the exact same orbital counts regardless of weak or strong ligands!',
        'Watch the Cobalt(III) cutoff: ONLY [CoF₆]³⁻ / halide-rich Co³⁺ stays high-spin; [Co(H₂O)₆]³⁺, [Co(ox)₃]³⁻, and [Co(NH₃)₆]³⁺ are ALL low-spin diamagnetic!',
      ],
    },
    {
      id: 'mod-6-5-5',
      code: '5.5',
      title: 'CFSE Computation ($\\Delta_o,\\;\\Delta_t,\\;P$), OSSE Lock & Jahn–Teller Distortion',
      shortTitle: 'CFSE & Jahn–Teller',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Total Crystal Field Stabilization Energy measures net electronic drop relative to the unsplit barycentre: $\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + \\Delta n_{\\text{pair}} P$, while unsymmetrical **$e_g$ occupation** (**$d^9\\;\\ce{Cu^2+}$**, high-spin **$d^4\\;\\ce{Cr^2+}$**) triggers strong **Jahn–Teller axial elongation**.',
      interactiveTool: 'cft-splitting-cfse-lab',
      formulas: [
        {
          id: 'f-6-5-5',
          title: 'Octahedral & Tetrahedral CFSE Formulas',
          latex: '\\text{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p\\,P, \\qquad \\text{CFSE}_{\\text{tet}} = (-0.6\\,n_e + 0.4\\,n_{t_2})\\Delta_t',
          symbols: '$n_p$: **extra** electron pairs forced by strong-field splitting relative to the free gaseous ion ($0$ for high-spin; $+1$ HS vs $+3$ LS difference carefully: $d^6$ HS has $1$ pair in $t_{2g}$, $d^6$ LS has $3$ pairs $\\implies$ **net $\\Delta n_p = +2P$**!)',
          units: '$\\Delta_o$ / $\\Delta_t$ units + pairing $P$',
          condition: 'Notice strong **Octahedral Site Stabilization Energy (OSSE)** peaks sharply at **$d^3$ ($-1.2\\Delta_o$, $\\ce{Cr^3+}$)**, low-spin **$d^6$ ($-2.4\\Delta_o$, $\\ce{Co^3+}$)**, and **$d^8$ ($-1.2\\Delta_o$, $\\ce{Ni^2+}$)** — explaining why they resist tetrahedral geometry!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-6-5-5',
          title: 'Exact CFSE Including $P$ for Low-Spin $d^5$, $d^6$, $d^7$ Octahedral Ions & Jahn–Teller $d^9$',
          prompt:
            'Compute CFSE (in terms of $\\Delta_o$ and extra $P$) for low-spin $d^6$ $[\\ce{Fe(CN)6}]^{4-}$ and high-spin $d^7$ $[\\ce{Co(H2O)6}]^{2+}$, and explain why $[\\ce{Cu(H2O)6}]^{2+}$ is distorted.',
          steps: [
            'Low-spin $d^6$ ($t_{2g}^6 e_g^0$): orbital term $= 6(-0.4) = \\mathbf{-2.4\\Delta_o}$; free ion $d^6$ already has $1$ pair ($\\uparrow\\downarrow\\,\\uparrow\\,\\uparrow\\,\\uparrow\\,\\uparrow$), while $t_{2g}^6$ has $3$ pairs $\\implies +2P$ pairing penalty $\\implies \\mathbf{-2.4\\Delta_o + 2P}$.',
            'High-spin $d^7$ ($t_{2g}^5 e_g^2$): orbital term $= 5(-0.4) + 2(0.6) = -2.0 + 1.2 = \\mathbf{-0.8\\Delta_o}$ (zero extra $P$ since HS!).',
            'In $d^9$ $[\\ce{Cu(H2O)6}]^{2+}$ ($t_{2g}^6 e_g^3$), the 3rd $e_g$ electron occupies either $d_{z^2}$ ($2$ $e^-$ on $z$, $1$ on $x^2-y^2$) — strongly repelling axial waters and **lengthening 2 axial bonds** ($z$-out Jahn–Teller distortion)!',
          ],
          finalAnswerLatex: '\\text{CFSE}(d^6\\text{ LS}) = -2.4\\Delta_o + 2P,\\qquad \\text{CFSE}(d^7\\text{ HS}) = -0.8\\Delta_o',
          takeaway: 'Check the $P$ trap! Free $d^4$ has $0$ pairs, LS $d^4$ ($t_{2g}^4$) has $1 \\implies +1P$; free $d^5$ has $0$ pairs, LS $d^5$ has $2 \\implies +2P$; free $d^6$ has $1$ pair, LS $d^6$ has $3 \\implies +2P$; free $d^7$ has $2$ pairs, LS $d^7$ has $3 \\implies +1P$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Low-spin extra pairing penalty ΔnₚP: d⁴ (+1P), d⁵ (+2P), d⁶ (+2P), d⁷ (+1P)!',
        'Strong Jahn–Teller distortion hits degenerate eg occupations: d⁹ (Cu²⁺), HS d⁴ (Cr²⁺/Mn³⁺), LS d⁷.',
      ],
    },
    {
      id: 'mod-6-5-6',
      code: '5.6',
      title: 'Origin of Colour ($t_{2g}\\to e_g$), Complementary Wheel & Ligand Colour Shifts',
      shortTitle: 'd–d Colour Shifts',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When visible light ($h\\nu = \\Delta_o = hc/\\lambda$) promotes an electron from $t_{2g} \\to e_g$, the complex transmits the **complementary hue**; stronger spectrochemical ligands push $\\Delta_o$ up (shorter absorbed $\\lambda$!), shifting transmitted colour progressively.',
      keyPoints: [
        {
          id: 'kp-6-5-6a',
          text: '**NCERT Benchmark Progression on $[\\ce{Ni(H2O)6}]^{2+}$ ($\\text{Green}$):** Stepping ligand strength from $\\text{H}_2\\text{O} \\to \\text{en}$ increases $\\Delta_o$ (shifting absorption from red toward yellow/blue!): **$[\\ce{Ni(H2O)6}]^{2+}$ (Green)** $\\xrightarrow{+en} [\\ce{Ni(H2O)4(en)}]^{2+}$ (**Pale Blue**) $\\xrightarrow{+2en}$ (**Blue/Purple**) $\\xrightarrow{+3en} [\\ce{Ni(en)3}]^{2+}$ (**Violet**)!',
        },
        {
          id: 'kp-6-5-6b',
          text: '**Dehydration & Gemstones:** Heating purple $[\\ce{Ti(H2O)6}]\\ce{Cl3}$ ($t_{2g}^1\\to e_g^1$, absorbs $498\\text{ nm}$ blue-green) drives off water collapsing $\\Delta_o \\to 0$ (**turning anhydrous $\\text{TiCl}_3$ colourless**); Ruby’s crimson glow comes from trace $\\text{Cr}^{3+}$ sitting inside $\\text{Al}_2\\text{O}_3$ octahedral oxide holes, whereas Emerald puts $\\text{Cr}^{3+}$ in beryl!',
        },
      ],
      rapidSummary: [
        'Stronger ligand → larger Δₒ → shorter λ_absorbed (blue shift in absorption!): e.g. [Ni(H₂O)₆]²⁺ green → [Ni(en)₃]²⁺ violet.',
        'Removing ligands (anhydrous CuSO₄ white, anhydrous TiCl₃ colourless) destroys d-orbital splitting → colourless.',
      ],
    },
    {
      id: 'mod-6-5-7',
      code: '5.7',
      title: 'Stepwise/Overall Formation Constants ($\\beta_n$), Stability & CFT Limitations',
      shortTitle: 'βₙ Constants & CFT Limits',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Overall formation stability $\\beta_n$ multiplies stepwise replacement constants ($\\beta_4 = K_1 K_2 K_3 K_4 \\implies \\log \\beta_n = \\sum \\log K_i$), while CFT’s pure point-charge electrostatic premise hits **three glaring failures** proving partial **metal–ligand covalent $\\pi$ character**.',
      interactiveTool: 'chelate-beta-stability-lab',
      formulas: [
        {
          id: 'f-6-5-7',
          title: 'Overall Stability Constant ($\\beta_n$) vs Instability Constant',
          latex: '\\beta_n = \\prod_{i=1}^{n} K_i, \\qquad \\log_{10}\\beta_n = \\sum_{i=1}^{n}\\log_{10} K_i, \\qquad K_{\\text{instability}} = \\frac{1}{\\beta_n}',
          symbols: 'Inverse $K_{\\text{dissoc}} = 1/\\beta_n$; larger $\\beta$ signifies greater thermodynamic complex stability',
          units: 'dimensionless equilibrium ratio (on standard molar basis)',
          condition: 'Normally $K_1 > K_2 > K_3 > K_4$ statistically — EXCEPT when geometry flips (e.g., $\\ce{Cd^2+} + 4\\ce{Br-}$ switching $O_h \\to T_d$ lifts $K_4$!) or low-spin crossover hits (e.g. $K_3$ spike in $[\\text{Fe(bipy)}_3]^{2+}$)!',
        },
      ],
      keyPoints: [
        {
          id: 'kp-6-5-7a',
          text: '**Two CFT Paradoxes Proving Covalency (Motivating Ligand Field / MO Theory):** (1) Neutral **$\\text{CO}$** tops the spectrochemical series ahead of anionic $-\\text{F}^-/-\\text{OH}^-$ even though pure electrostatics would rank charged anions highest! (2) High anionic charge density does NOT explain why **$\\ce{I- < Br- < Cl- < F-}$** (halide $\\pi$-donation & $\\pi$-acceptor MO bonding!).',
        },
      ],
      rapidSummary: [
        'β₄ = K₁ · K₂ · K₃ · K₄ (and log β = Σ log Kᵢ); Instability constant K_inst = 1/β.',
        'Pure point-charge CFT fails to explain why neutral CO beats anionic F⁻/OH⁻ or halide π-donor ordering — resolved by Ligand Field / MOT.',
      ],
    },
  ],
  masterSummary: [
    'VBT explains inner-orbital (d²sp³) vs outer-orbital (sp³d²) and Ni(CN)₄²⁻ (dsp²) vs NiCl₄²⁻ (sp³), but lacks quantitative Δ and colour predictions.',
    'CFT: Octahedral t₂g (−0.4Δₒ) < eg (+0.6Δₒ); Tetrahedral inverted e (−0.6Δₜ) < t₂ (+0.4Δₜ) with Δₜ = 4/9 Δₒ (always high-spin).',
    'Match CFSE including net pairing penalty ΔnₚP; CO > CN⁻ > en > NH₃ > H₂O > ox > OH⁻ > F⁻ > Cl⁻ > Br⁻ > I⁻.',
  ],
  revisionChecklist: [
    'Assign hybridization, geometry, unpaired e⁻, and μ_so across [Co(NH₃)₆]³⁺, [CoF₆]³⁻, [Ni(CN)₄]²⁻, [NiCl₄]²⁻, [Ni(CO)₄].',
    'Calculate exact CFSE (including extra P term) for HS and LS d⁴–d⁷ octahedral and d¹–d⁹ tetrahedral ions.',
    'Connect progressive Δₒ shifts ([Ni(H₂O)₆]²⁺ → [Ni(en)₃]²⁺) and βₙ = Π Kᵢ stability calculations.',
  ],
};
