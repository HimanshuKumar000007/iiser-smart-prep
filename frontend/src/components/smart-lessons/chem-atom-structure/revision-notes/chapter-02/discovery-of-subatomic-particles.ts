import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_SUBATOMIC: ChemTopicData = {
  id: 'ch2-t1-subatomic',
  number: 1,
  title: 'Discovery of Subatomic Particles',
  shortTitle: 'Subatomic Particles',
  priority: 'High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '6 Structured Modules',
  syllabusCoverage: [
    'Cathode-ray discharge tube experiments & electron discovery',
    'Thomson determination of electron specific charge e/m_e',
    'Millikan oil-drop charge quantization & electron mass m_e',
    'Goldstein canal rays, protons & Chadwick neutron discovery',
    'Properties comparison of electron, proton & neutron',
    'Atomic number Z, mass number A, ions, isotopes, isobars, isotones & isoelectronic species',
  ],
  overviewSummary:
    'Experimental breakdown of Dalton’s indivisible-atom hypothesis into negatively charged electrons ($e^-$), positive nuclear protons ($p^+$), and neutral neutrons ($n^0$), establishing atomic number ($Z$), mass number ($A$), charge quantization ($q = ne$), and nuclidic classifications.',
  modules: [
    {
      id: 'ch2-mod-1-1',
      code: '1.1',
      title: 'Discovery of the Electron (Cathode Rays)',
      shortTitle: 'Cathode Rays & Electron',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Applying a high voltage (~10 kV) across electrodes sealed in a very low-pressure (~0.01 mm Hg) gas discharge tube produces invisible rays moving from the negative cathode toward the positive anode, made visible by green fluorescence on a ZnS screen.',
      definitions: [
        {
          term: 'Cathode Rays',
          definition:
            'Streams of fast-moving negatively charged particles (electrons) emitted from the cathode and accelerated toward the anode in an evacuated discharge tube.',
        },
        {
          term: 'Fluorescence',
          definition:
            'Prompt emission of visible light (e.g., yellow-green glow from ZnS) when high-energy cathode rays strike a phosphor coating.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-1-1-1',
          text: 'In the absence of external electric or magnetic fields, cathode rays travel approximately in straight lines and cast sharp shadows of solid objects placed in their path.',
        },
        {
          id: 'kp-1-1-2',
          text: 'Cathode rays are deflected toward the positive plate in an electric field and bent by a magnetic field in directions matching negative charge carriers.',
        },
        {
          id: 'kp-1-1-3',
          text: 'Crucial universal proof: the charge-to-mass ratio and behavior of cathode rays remain completely independent of the cathode material and residual gas in the tube, establishing electrons as universal constituents of matter.',
        },
      ],
      diagrams: ['cathode-ray-tube'],
      diagramCaptions: {
        'cathode-ray-tube':
          'High-voltage low-pressure discharge tube: electrons move cathode → anode → ZnS screen, opposite to conventional circuit current (+ → −).',
      },
      interactiveTool: 'cathode-ray-deflection-sim',
      traps: [
        {
          id: 'trap-1-1',
          trap: 'Assuming cathode-ray properties vary when replacing the aluminium cathode with iron or swapping residual gas.',
          correction:
            'Electrons emitted from every cathode or ionized gas are identical, so $e/m_e$ is constant across all materials and gases.',
        },
        {
          id: 'trap-1-2',
          trap: 'Confusing conventional current direction with electron drift direction.',
          correction:
            'Electrons travel cathode ($-$) $\\to$ anode ($+$), whereas conventional current flows anode ($+$) $\\to$ cathode ($-$).',
        },
      ],
      rapidSummary: [
        'Low gas pressure + high PD (~10 kV) initiates glow & cathode-ray beam.',
        'Straight-line motion (zero field), ZnS fluorescence, negative deflection in E/B fields.',
        'Independent of electrode metal and gas identity → universal electron.',
      ],
    },
    {
      id: 'ch2-mod-1-2',
      code: '1.2',
      title: "Thomson's Charge-to-Mass Ratio (e/mₑ) Experiment",
      shortTitle: "Thomson's e/mₑ Experiment",
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'J. J. Thomson applied mutually perpendicular electric ($\\vec{E}$) and magnetic ($\\vec{B}$) fields to a narrow cathode-ray beam so that opposite forces balance ($eE = evB$) to select speed $v = E/B$, then measured circular curvature $r$ in the magnetic field alone.',
      formulas: [
        {
          id: 'form-1-2-1',
          title: 'Velocity Selector Balance',
          latex: String.raw`eE = evB \implies v = \frac{E}{B}`,
          symbols: 'E: electric field, B: magnetic flux density perpendicular to v and E',
          units: 'm s⁻¹ (SI)',
          condition: 'Valid when E ⊥ B ⊥ v and electric force opposes magnetic Lorentz force',
        },
        {
          id: 'form-1-2-2',
          title: 'Specific Charge Magnitude (Thomson Result)',
          latex: String.raw`\frac{e}{m_e} = \frac{v}{Br} = \frac{E}{B^2 r} \approx 1.759 \times 10^{11}\text{ C kg}^{-1}`,
          symbols: 'r: circular trajectory radius in uniform perpendicular B',
          units: 'C kg⁻¹',
          condition: 'Magnitude (q_e/m_e itself is negative: −1.759 × 10¹¹ C kg⁻¹)',
        },
      ],
      derivations: [
        {
          id: 'deriv-1-2',
          title: 'Derivation of Electron Charge-to-Mass Ratio from Crossed Fields',
          steps: [
            String.raw`\text{Apply electric field } E \text{ giving magnitude } F_E = eE \text{ and perpendicular } B \text{ giving } F_B = evB \text{ in the opposite direction.}`,
            String.raw`\text{Tune } E \text{ or } B \text{ until zero net deflection occurs on the screen: } F_E = F_B \implies eE = evB \implies v = \frac{E}{B}.`,
            String.raw`\text{Switch off } E \text{ so } B \text{ alone provides centripetal acceleration in circular motion of radius } r: evB = \frac{m_e v^2}{r}.`,
            String.raw`\text{Rearranging gives } \frac{e}{m_e} = \frac{v}{Br}. \text{ Substituting } v = \frac{E}{B} \text{ yields } \frac{e}{m_e} = \frac{E}{B^2 r}.`,
          ],
          conclusionLatex: String.raw`\frac{e}{m_e} = \frac{E}{B^2 r} \approx 1.75882 \times 10^{11}\text{ C kg}^{-1}`,
          condition: 'Assumes uniform perpendicular fields, nonrelativistic electron speeds, and negligible gravity.',
        },
      ],
      diagrams: ['thomson-crossed-fields'],
      diagramCaptions: {
        'thomson-crossed-fields':
          'Crossed-field velocity filter balancing F_E = −eE downward against F_B = evB upward (⊙ B out of page).',
      },
      workedExamples: [
        {
          id: 'ex-1-2-1',
          title: 'Determining e/m from Velocity Filter & Circular Radius',
          prompt:
            'In a Thomson apparatus, cathode rays pass undeflected when $E = 3.0 \\times 10^4\\text{ V m}^{-1}$ and $B = 2.0 \\times 10^{-3}\\text{ T}$ (mutually perpendicular). With $E$ switched off, the electrons follow an arc of radius $r = 4.26\\text{ cm}$. Calculate $v$ and $e/m$.',
          assumptions: [
            'Uniform perpendicular fields; negligible gravitational force and edge fringing.',
            'Nonrelativistic regime check: v ≪ c.',
          ],
          steps: [
            String.raw`v = \frac{E}{B} = \frac{3.0 \times 10^4}{2.0 \times 10^{-3}} = 1.50 \times 10^7\text{ m s}^{-1}\ (\approx 0.05c).`,
            String.raw`r = 4.26\text{ cm} = 0.0426\text{ m}.`,
            String.raw`\frac{e}{m} = \frac{v}{Br} = \frac{1.50 \times 10^7}{(2.0 \times 10^{-3})(0.0426)} \approx 1.76 \times 10^{11}\text{ C kg}^{-1}.`,
          ],
          finalAnswerLatex: String.raw`v = 1.50 \times 10^7\text{ m s}^{-1}, \quad \frac{e}{m_e} \approx 1.76 \times 10^{11}\text{ C kg}^{-1}`,
          takeaway: 'Keep all distances in metres and magnetic fields in Tesla so C/kg emerges directly.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-1-2-sign',
          trap: 'Writing the electron charge-to-mass ratio as positive when signed charge q/m is asked.',
          whyWrong: 'Electrons carry −e, whereas +1.759 × 10¹¹ C/kg is the magnitude e/m.',
          correction:
            'Magnitude $e/m_e \\approx 1.759 \\times 10^{11}\\text{ C kg}^{-1}$; signed specific charge is $q_e/m_e \\approx -1.759 \\times 10^{11}\\text{ C kg}^{-1}$.',
        },
      ],
      rapidSummary: [
        'Balanced crossed fields give $v = E/B$; magnetic deflection gives $e/m = v/(Br) = E/(B^2r)$.',
        'Thomson proved specific charge magnitude $e/m_e \\approx 1.759 \\times 10^{11}\\text{ C kg}^{-1}$.',
      ],
    },
    {
      id: 'ch2-mod-1-3',
      code: '1.3',
      title: "Millikan's Oil-Drop Experiment & Electron Mass",
      shortTitle: "Millikan Oil-Drop & mₑ",
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Robert Millikan suspended X-ray-ionized oil droplets in an electric field between horizontal capacitor plates and observed that every measured droplet charge $q$ is an exact integer multiple of a fundamental quantum $e \\approx 1.602 \\times 10^{-19}\\text{ C}$.',
      definitions: [
        {
          term: 'Quantization of Charge',
          symbol: 'q = ne',
          definition:
            'Free electric charge exists only in discrete integer multiples $n \\in \\mathbb{Z}$ of the elementary charge magnitude $e = 1.602176634 \\times 10^{-19}\\text{ C}$.',
        },
      ],
      formulas: [
        {
          id: 'form-1-3-1',
          title: 'Idealized Stationary Droplet Balance',
          latex: String.raw`qE = mg \implies q = \frac{mg}{E}`,
          symbols: 'm: droplet mass, g: gravitational acceleration, E: plate electric field',
          units: 'C (SI)',
          condition: 'Simplified stationary balance neglecting air buoyancy and viscous Stokes drag.',
        },
        {
          id: 'form-1-3-2',
          title: 'Electron Rest Mass from e and e/mₑ',
          latex: String.raw`m_e = \frac{e}{e / m_e} = \frac{1.602176634 \times 10^{-19}}{1.75882 \times 10^{11}} \approx 9.109 \times 10^{-31}\text{ kg}`,
          symbols: 'e: elementary charge, e/m_e: Thomson specific charge magnitude',
          units: 'kg',
          condition: 'Standard rest mass of an electron',
        },
      ],
      keyPoints: [
        {
          id: 'kp-1-3-1',
          text: 'Complete experimental Millikan analysis accounts for air buoyancy on the droplet and measures terminal falling/rising speeds with Stokes viscous drag ($F_{\\text{drag}} = 6\\pi\\eta r v$) to determine droplet radius $r$ and mass $m$.',
        },
      ],
      interactiveTool: 'oil-drop-equilibrium-sim',
      workedExamples: [
        {
          id: 'ex-1-3-1',
          title: 'Balanced Droplet & Number of Excess Electrons',
          prompt:
            'An oil droplet of effective mass $m = 4.9 \\times 10^{-15}\\text{ kg}$ remains stationary in a downward electric field $E = 1.0 \\times 10^5\\text{ V m}^{-1}$ (neglecting air buoyancy; take $g = 9.8\\text{ m s}^{-2}$). Find $q$ and the number of excess electrons $n$.',
          steps: [
            String.raw`q = \frac{mg}{E} = \frac{(4.9 \times 10^{-15})(9.8)}{1.0 \times 10^5} = 4.802 \times 10^{-19}\text{ C}.`,
            String.raw`n = \frac{q}{e} = \frac{4.802 \times 10^{-19}}{1.602 \times 10^{-19}} \approx 3.00 \text{ excess electrons (signed charge } -3e).`,
          ],
          finalAnswerLatex: String.raw`q = -4.80 \times 10^{-19}\text{ C}, \quad n = 3\text{ electrons}`,
          takeaway: 'Any experimentally reported oil-drop charge that is NOT an integer multiple of 1.602 × 10⁻¹⁹ C is unphysical.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-1-3',
          trap: 'Assuming Millikan literally weighed each oil droplet on a balance or ignored air viscosity.',
          correction:
            'In practice, droplet radius and mass were deduced from terminal fall velocity using Stokes law plus buoyancy correction.',
        },
      ],
      rapidSummary: [
        'Idealized static balance: $qE = mg \\implies q = ne$ with $e = 1.602176634 \\times 10^{-19}\\text{ C}$.',
        'Combining Millikan $e$ with Thomson $e/m_e$ determined $m_e \\approx 9.109 \\times 10^{-31}\\text{ kg}$.',
      ],
    },
    {
      id: 'ch2-mod-1-4',
      code: '1.4',
      title: 'Discovery of Proton & Neutron',
      shortTitle: 'Proton & Neutron',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Goldstein observed positively charged canal rays moving opposite to cathode rays and dependent on the fill gas (lightest for H₂, identified by Rutherford as protons), whereas Chadwick (1932) bombarded beryllium with α-particles to discover the electrically neutral neutron.',
      chemicalEquations: [
        {
          id: 'eq-1-4-chadwick',
          title: 'Chadwick Neutron Discovery Nuclear Reaction',
          ce: String.raw`{}^9_4\text{Be} + {}^4_2\text{He}\ (\alpha) \longrightarrow {}^{12}_6\text{C} + {}^1_0\text{n}`,
          note: 'Neutral penetrating particles knocked energetic protons out of paraffin wax (H-rich hydrocarbon).',
        },
      ],
      keyPoints: [
        {
          id: 'kp-1-4-1',
          text: 'Canal rays (anode rays / positive rays) originate in the ionized gas between anode and cathode (not emitted from the anode metal itself) and pass through perforations in the cathode.',
        },
        {
          id: 'kp-1-4-2',
          text: 'CRITICAL DISTINCTION: Canal rays are positive gaseous ions ($\\text{He}^+$, $\\text{Ne}^+$, $\\text{N}_2^+$, etc.); only hydrogen discharge tubes yield bare protons ($\\text{H}^+$) with the highest positive specific charge $e/m_p$.',
        },
        {
          id: 'kp-1-4-3',
          text: 'Because neutrons have zero charge, electric and magnetic fields do not deflect them, explaining why they escaped earlier discharge-tube detection until Chadwick measured proton recoil momentum from paraffin.',
        },
      ],
      diagrams: ['canal-ray-and-neutron'],
      diagramCaptions: {
        'canal-ray-and-neutron':
          'Goldstein canal rays (gas-dependent M⁺ ions) and Chadwick α + ⁹Be → ¹²C + ¹n neutron experiment.',
      },
      workedExamples: [
        {
          id: 'ex-1-4-1',
          title: 'Comparing Specific Charge (q/m) of Canal Rays Across Gases',
          prompt:
            'A discharge tube filled separately with $\\text{H}_2$ and $\\text{He}$ produces singly ionized canal rays $\\text{H}^+$ ($m \\approx 1\\text{ u}$) and $\\text{He}^+$ ($m \\approx 4\\text{ u}$). Find the ratio $(q/m)_{\\text{H}^+} : (q/m)_{\\text{He}^+}$.',
          steps: [
            String.raw`\text{Both ions carry charge } +1e, \text{ so specific charge scales inversely with ion mass } m.`,
            String.raw`\frac{(q/m)_{\text{H}^+}}{(q/m)_{\text{He}^+}} = \frac{e/1}{e/4} = 4 : 1.`,
          ],
          finalAnswerLatex: String.raw`4 : 1`,
          takeaway: 'Smaller ion mass gives larger e/m and stronger deflection; H⁺ gives the maximum positive specific charge among atoms/ions.',
          isQuickCore: false,
        },
      ],
      traps: [
        {
          id: 'trap-1-4',
          trap: 'Stating that all canal rays consist strictly of protons.',
          correction:
            'Canal rays are ionized gas atoms/molecules ($M^+$); their $q/m$ changes with the fill gas, equaling $e/m_p$ only for $\\text{H}^+$.',
        },
      ],
      rapidSummary: [
        'Canal rays depend on fill gas ($q/m$ largest for $\\text{H}^+ \\equiv$ proton).',
        'Chadwick (1932): $\\alpha + \\text{Be} \\to {}^{12}\\text{C} + n^0$ proved neutral nucleons slightly heavier than protons.',
      ],
    },
    {
      id: 'ch2-mod-1-5',
      code: '1.5',
      title: 'Fundamental Subatomic Particle Properties',
      shortTitle: 'Particle Properties Table',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A proton is ~1836 times more massive than an electron ($m_p \\approx m_n \\approx 1\\text{ u}$ while $m_e \\approx 0.000549\\text{ u}$), so virtually the entire mass of an atom resides in its dense central nucleus while electrons occupy the much larger peripheral volume.',
      tables: [
        {
          title: 'Comparison of Fundamental Subatomic Particles',
          headers: ['Particle', 'Symbol', 'Absolute Charge', 'Relative Charge', 'Mass (kg)', 'Mass (u)', 'Location'],
          rows: [
            {
              cells: ['Electron', 'e⁻', '−1.602 × 10⁻¹⁹ C', '−1', '9.109 × 10⁻³¹ kg', '0.000549 u', 'Outside nucleus (orbitals)'],
            },
            {
              cells: ['Proton', 'p⁺', '+1.602 × 10⁻¹⁹ C', '+1', '1.673 × 10⁻²⁷ kg', '1.00728 u', 'Nucleus'],
            },
            {
              cells: ['Neutron', 'n⁰', '0 C', '0', '1.675 × 10⁻²⁷ kg', '1.00867 u', 'Nucleus'],
            },
          ],
        },
      ],
      formulas: [
        {
          id: 'form-1-5-1',
          title: 'Proton-to-Electron Mass Ratio',
          latex: String.raw`\frac{m_p}{m_e} \approx \frac{1.6726 \times 10^{-27}}{9.1094 \times 10^{-31}} \approx 1836`,
          symbols: 'm_p: proton rest mass, m_e: electron rest mass',
          units: 'Dimensionless ratio',
          condition: 'Explains why losing/gaining valence electrons changes atomic mass negligibly (~0.05% or less).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-1-5-1',
          title: 'Nuclear Mass Fraction of Carbon-12',
          prompt: 'Estimate the fraction of a neutral ${}^{12}_6\\text{C}$ atom’s mass contributed by its 6 electrons.',
          steps: [
            String.raw`\text{Total nucleon mass (6p + 6n)} \approx 12 \times 1836\,m_e \approx 22032\,m_e.`,
            String.raw`\text{Electron mass fraction } \approx \frac{6}{22032} \approx 2.7 \times 10^{-4}\ (\approx 0.027\%).`,
          ],
          finalAnswerLatex: String.raw`\approx 0.027\% \text{ in electrons; } >99.97\% \text{ in nucleus}`,
          takeaway: 'Chemically counting atomic mass by A = Z + N ignores electron mass without appreciable error.',
        },
      ],
      traps: [
        {
          id: 'trap-1-5',
          trap: 'Ordering particle masses as m_p > m_n > m_e.',
          correction: 'The free neutron is slightly HEAVIER than a proton: $m_n \\approx 1.675 \\times 10^{-27}\\text{ kg} > m_p \\approx 1.673 \\times 10^{-27}\\text{ kg} \\gg m_e$.',
        },
      ],
      rapidSummary: [
        'Mass order: $m_n \\gtrsim m_p \\approx 1836\\,m_e$.',
        'Specific charge magnitudes ($|q|/m$): $e^- \\gg p^+ \\gg \\alpha > n^0 (= 0)$.',
      ],
    },
    {
      id: 'ch2-mod-1-6',
      code: '1.6',
      title: 'Atomic Number, Mass Number & Atomic Species',
      shortTitle: 'Z, A & Atomic Species',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Atomic number $Z$ (proton count) uniquely defines the chemical element; mass number $A = Z + N$ counts total nucleons; ion electron count is $Z - q$ (signed ionic charge); nuclides are classified as isotopes (same $Z$), isobars (same $A$), isotones (same $N$), or isoelectronic (same total $e^-$).',
      definitions: [
        {
          term: 'Isotopes',
          definition: 'Atoms of the same element having identical atomic number Z but different neutron number N and mass number A (e.g., ¹²₆C, ¹³₆C, ¹⁴₆C).',
        },
        {
          term: 'Isobars',
          definition: 'Atoms of different elements having different Z but identical mass number A (e.g., ⁴⁰₁₈Ar and ⁴⁰₂₀Ca).',
        },
        {
          term: 'Isotones',
          definition: 'Nuclides having the same neutron number N = A − Z (e.g., ¹⁴₆C and ¹⁶₈O both have N = 8).',
        },
        {
          term: 'Isoelectronic Species',
          definition: 'Atoms, ions, or molecules possessing identical total electron count (e.g., 10 e⁻: O²⁻, F⁻, Ne, Na⁺, Mg²⁺, Al³⁺).',
        },
      ],
      formulas: [
        {
          id: 'form-1-6-1',
          title: 'Nucleon & Electron Counting Laws',
          latex: String.raw`A = Z + N \implies N = A - Z, \qquad n_{e^-} = Z - q`,
          symbols: 'Z: atomic number (protons), A: mass number, N: neutrons, q: signed ionic charge number',
          units: 'Integer particle counts',
          condition: 'For Na⁺, q = +1 ⇒ e⁻ = 11 − 1 = 10; for O²⁻, q = −2 ⇒ e⁻ = 8 − (−2) = 10.',
        },
      ],
      interactiveTool: 'atomic-species-explorer',
      workedExamples: [
        {
          id: 'ex-1-6-1',
          title: 'Counting e⁻, p⁺, n⁰ in Ions & Identifying Isoelectronic Series',
          prompt:
            'Determine $p^+$, $n^0$, and $e^-$ counts for ${}^{23}_{11}\\text{Na}^+$, ${}^{24}_{12}\\text{Mg}^{2+}$, ${}^{27}_{13}\\text{Al}^{3+}$, ${}^{16}_{8}\\text{O}^{2-}$, and ${}^{35}_{17}\\text{Cl}^-$, and identify which form an isoelectronic set.',
          steps: [
            String.raw`\text{Na}^+: p=11,\ n=23-11=12,\ e^-=11-1=10.`,
            String.raw`\text{Mg}^{2+}: p=12,\ n=12,\ e^-=12-2=10;\qquad \text{Al}^{3+}: p=13,\ n=14,\ e^-=13-3=10.`,
            String.raw`\text{O}^{2-}: p=8,\ n=8,\ e^-=8-(-2)=10;\qquad \text{Cl}^-: p=17,\ n=18,\ e^-=17-(-1)=18.`,
          ],
          finalAnswerLatex: String.raw`\text{Na}^+, \text{Mg}^{2+}, \text{Al}^{3+}, \text{O}^{2-} \text{ all have } 10\,e^- \text{ (isoelectronic); } \text{Cl}^- \text{ has } 18\,e^-`,
          takeaway: 'Among isoelectronic ions, higher nuclear charge Z pulls the same electron cloud closer, shrinking ionic radius: O²⁻ > Na⁺ > Mg²⁺ > Al³⁺.',
          isQuickCore: true,
        },
        {
          id: 'ex-1-6-2',
          title: 'Carbon Isotopes vs. Ar-40 and Ca-40 Isobars',
          prompt: 'Classify the relationships within (${}^{12}_6\\text{C}, {}^{13}_6\\text{C}, {}^{14}_6\\text{C}$) and (${}^{40}_{18}\\text{Ar}, {}^{40}_{20}\\text{Ca}$).',
          steps: [
            String.raw`\text{C isotopes have } Z=6 \text{ with } N = 6, 7, 8 \implies \text{identical chemical behavior, different nuclear mass}.`,
            String.raw`{}^{40}_{18}\text{Ar} \text{ has } (p=18, n=22) \text{ while } {}^{40}_{20}\text{Ca} \text{ has } (p=20, n=20) \implies \text{same } A=40,\text{ different } Z \implies \text{isobars}.`,
          ],
          finalAnswerLatex: String.raw`{}^{12,13,14}\text{C}: \text{Isotopes}; \quad {}^{40}\text{Ar}, {}^{40}\text{Ca}: \text{Isobars}`,
          takeaway: 'Average atomic mass (like Cl = 35.45 u) need not be an integer, whereas mass number A for any single nuclide is strictly an integer.',
        },
      ],
      traps: [
        {
          id: 'trap-1-6-identity',
          trap: 'Thinking two isotopes have different atomic numbers or belong to different elements.',
          correction: 'Atomic number $Z$ alone determines elemental identity; isotopes share $Z$ and differ only in $N$.',
        },
        {
          id: 'trap-1-6-isoelectronic',
          trap: 'Assuming isoelectronic species must have equal Z or identical radii.',
          correction: 'Isoelectronic species share $e^-$ count, NOT $Z$ (e.g., $\\text{O}^{2-}$, $\\text{F}^-$, $\\text{Na}^+$, $\\text{Mg}^{2+}$ all have $10\\,e^-$ with $Z = 8, 9, 11, 12$).',
        },
      ],
      rapidSummary: [
        'Protons = Z; Neutrons = A − Z; Electrons = Z − q (signed ionic charge).',
        'Isotopes: same Z; Isobars: same A; Isotones: same N; Isoelectronic: same e⁻.',
      ],
    },
  ],
  masterSummary: [
    'Electrons (cathode rays) are universal negative constituents ($e = 1.602\\times 10^{-19}\\text{ C}$, $m_e \\approx 9.109\\times 10^{-31}\\text{ kg}$, $e/m_e \\approx 1.759\\times 10^{11}\\text{ C kg}^{-1}$).',
    'Canal rays depend on fill gas ($\\text{H}^+ =$ proton); neutrons discovered via $\\alpha + {}^9\\text{Be} \\to {}^{12}\\text{C} + {}^1\\text{n}$.',
    'Subatomic mass order: $m_n \\gtrsim m_p \\approx 1836\\,m_e$; >99.95% of atomic mass lies inside the nucleus.',
    'Nuclide formula: ${}^A_Z X^q$ encodes $p = Z$, $n = A - Z$, $e^- = Z - q$.',
  ],
  revisionChecklist: [
    'Sketch cathode-ray tube showing e⁻ direction vs conventional current.',
    'Derive e/m = E/(B²r) from balanced E and B fields.',
    'Relate Millikan q = ne and e/m_e to determine m_e.',
    'Distinguish gas-dependent canal rays from universal cathode rays.',
    'Count p⁺, n⁰, e⁻ cleanly for isotopes, isobars, isotones, and isoelectronic ions.',
  ],
};
