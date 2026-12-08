import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_BOHR_MODEL: ChemTopicData = {
  id: 'ch2-t4-bohr',
  number: 4,
  title: "Bohr's Model for Hydrogen Atom",
  shortTitle: "Bohr's Atomic Model",
  priority: 'Very High',
  estimatedMinutes: 65,
  recommendedModulesLabel: '10 Structured Modules',
  syllabusCoverage: [
    "Bohr's postulates: stationary states, angular momentum quantization & transitions",
    'Derivation of Bohr radius r_n = a₀ n²/Z and H / He⁺ / Li²⁺ comparisons',
    'Derivation of electron orbital velocity v_n ∝ Z/n and nonrelativistic limit',
    'Kinetic, potential & total energy derivations (E = −KE = PE/2)',
    'Hydrogen energy-level ladder (-13.6/n² eV) & inverse-square convergence',
    'Excitation energy, ionization energy & ionization potential',
    'Electronic transitions, cascades, first/limit lines & N(N−1)/2 line counts',
    'One-electron species scaling matrix, orbital period T & reduced mass μ',
    'Interactive Bohr model & hydrogen-like transition exploration',
    'Model limitations & comprehensive numerical applications',
  ],
  overviewSummary:
    'Complete quantitative treatment of Bohr’s 1913 one-electron model ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$): full derivations of $r_n \\propto n^2/Z$, $v_n \\propto Z/n$, $E_n = -13.6 Z^2/n^2\\text{ eV}$, ionization/excitation energies, $N(N-1)/2$ transition counting, scaling ratios, and classical-trajectory caveats.',
  modules: [
    {
      id: 'ch2-mod-4-1',
      code: '4.1',
      title: "Bohr's Historical Postulates & Stationary States",
      shortTitle: "Bohr's Postulates",
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Niels Bohr (1913) postulated that a single electron moves only in discrete permitted circular "stationary states" where angular momentum equals an integer multiple of $\\hbar = h/(2\\pi)$, emitting or absorbing photons only when jumping between states.',
      formulas: [
        {
          id: 'form-4-1-1',
          title: 'Angular Momentum Quantization & Frequency Condition',
          latex: String.raw`L = mvr = n\frac{h}{2\pi} = n\hbar, \qquad h\nu = |E_i - E_f|`,
          symbols: 'n ∈ {1, 2, 3, ...}, ℏ = h/(2π) ≈ 1.055 × 10⁻³⁴ J s',
          units: 'L in J·s (kg m² s⁻¹); photon energy in J or eV',
          condition: 'Definite circular orbits belong strictly to the historical Bohr model (NOT modern quantum orbitals).',
        },
      ],
      keyPoints: [
        {
          id: 'kp-4-1-1',
          text: 'Postulate 1 (Stationary States): While residing in an allowed orbit $n$, an electron does NOT radiate electromagnetic energy despite classical centripetal acceleration.',
        },
        {
          id: 'kp-4-1-2',
          text: 'Postulate 2 (Angular Momentum Rule): Allowed orbits satisfy $m_e v r = n\\hbar$ ($n = 1, 2, 3, \\dots$), fixing discrete radii and speeds.',
        },
        {
          id: 'kp-4-1-3',
          text: 'Postulate 3 (Bohr Frequency Rule): Radiation occurs ONLY during transitions: $E_i > E_f$ emits a photon ($h\\nu = E_i - E_f$); $E_f > E_i$ requires absorbing a photon of matching $h\\nu = E_f - E_i$.',
        },
      ],
      traps: [
        {
          id: 'trap-4-1',
          trap: 'Equating Bohr circular orbits (L = nℏ) with the true quantum-mechanical orbital angular momentum.',
          correction: 'Modern quantum mechanics finds $L = \\sqrt{l(l+1)}\\hbar$ ($0$ for $1s$!), whereas $mvr = n\\hbar$ is historical to Bohr’s circular model.',
        },
      ],
      rapidSummary: [
        'Allowed orbits satisfy $mvr = n\\hbar$ without radiating; transitions satisfy $h\\nu = |\\Delta E|$.',
      ],
    },
    {
      id: 'ch2-mod-4-2',
      code: '4.2',
      title: 'Derivation of Bohr Orbit Radius (rₙ = a₀ n²/Z)',
      shortTitle: 'Bohr Radius Derivation',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Balancing Coulomb electrostatic attraction against circular centripetal needs while enforcing $mvr = n\\hbar$ yields discrete radii scaling quadratically with shell index $n$ and inversely with nuclear charge $Z$: $r_n = 0.529\\,n^2/Z\\text{ Å}$.',
      formulas: [
        {
          id: 'form-4-2-1',
          title: 'Hydrogen-Like Bohr Radius Formula',
          latex: String.raw`r_n = \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2}\frac{n^2}{Z} = a_0\frac{n^2}{Z} \approx 0.529\,\frac{n^2}{Z}\text{ Å}`,
          symbols: 'a₀ = 5.29 × 10⁻¹¹ m = 0.529 Å = 52.9 pm, n: shell number, Z: nuclear charge number',
          units: 'Å or m',
          condition: 'Assumes stationary infinite-mass nucleus (+Ze) and single bound electron (H, He⁺, Li²⁺, Be³⁺).',
        },
      ],
      derivations: [
        {
          id: 'deriv-4-2',
          title: 'Step-by-Step Derivation of rₙ from Force Balance & mvr = nℏ',
          steps: [
            String.raw`\text{Coulomb force provides centripetal acceleration: } \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{r_n^2} = \frac{m_e v_n^2}{r_n} \implies m_e v_n^2 r_n = \frac{Ze^2}{4\pi\varepsilon_0}.`,
            String.raw`\text{From quantization } m_e v_n r_n = n\hbar \implies v_n = \frac{n\hbar}{m_e r_n}.`,
            String.raw`\text{Substitute } v_n \text{ into the force equation: } m_e \left(\frac{n^2 \hbar^2}{m_e^2 r_n^2}\right) r_n = \frac{Ze^2}{4\pi\varepsilon_0} \implies \frac{n^2 \hbar^2}{m_e r_n} = \frac{Ze^2}{4\pi\varepsilon_0}.`,
            String.raw`\text{Solve for } r_n: r_n = \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2} \frac{n^2}{Z} = a_0 \frac{n^2}{Z}.`,
          ],
          conclusionLatex: String.raw`r_n \approx 0.529\,\frac{n^2}{Z}\text{ Å} = 52.9\,\frac{n^2}{Z}\text{ pm}`,
          condition: 'Valid for 1-electron species assuming a sufficiently heavy stationary nucleus.',
        },
      ],
      diagrams: ['bohr-orbits-and-standing-wave'],
      diagramCaptions: {
        'bohr-orbits-and-standing-wave':
          'Historical Bohr shells expand rapidly (1 : 4 : 9 for n=1,2,3); standing-wave closure requires 2πr = nλ.',
      },
      workedExamples: [
        {
          id: 'ex-4-2-1',
          title: 'Bohr Radii of H (n=1, 3), He⁺ (n=2) & Li²⁺ (n=3)',
          prompt: 'Calculate the Bohr orbit radii in Å for: (a) $\\text{H}$ ($n=1$), (b) $\\text{H}$ ($n=3$), (c) $\\text{He}^+$ ($n=2$), and (d) $\\text{Li}^{2+}$ ($n=3$).',
          steps: [
            String.raw`\text{(a) H (Z=1, n=1): } r_1 = 0.529 \times \frac{1^2}{1} = 0.529\text{ Å}.`,
            String.raw`\text{(b) H (Z=1, n=3): } r_3 = 0.529 \times \frac{3^2}{1} = 4.761\text{ Å}.`,
            String.raw`\text{(c) He}^+\text{ (Z=2, n=2): } r_2(\text{He}^+) = 0.529 \times \frac{4}{2} = 1.058\text{ Å}.`,
            String.raw`\text{(d) Li}^{2+}\text{ (Z=3, n=3): } r_3(\text{Li}^{2+}) = 0.529 \times \frac{9}{3} = 1.587\text{ Å}.`,
          ],
          finalAnswerLatex: String.raw`0.529\text{ Å},\quad 4.761\text{ Å},\quad 1.058\text{ Å},\quad 1.587\text{ Å}`,
          takeaway: 'Note: r_2(He⁺) = 2 a₀ is half of r_2(H) = 4 a₀; Li²⁺ (n=3) has radius 3 a₀.',
          isQuickCore: true,
        },
        {
          id: 'ex-4-2-2',
          title: 'Matching Equal Radii Across Hydrogen-Like Ions',
          prompt: 'Which orbit $n$ of $\\text{Be}^{3+}$ ($Z = 4$) has the exact same Bohr radius as the $n = 1$ ground state of Hydrogen ($Z = 1$)?',
          steps: [
            String.raw`r_n(\text{Be}^{3+}) = r_1(\text{H}) \implies a_0\frac{n^2}{4} = a_0\frac{1^2}{1} \implies n^2 = 4 \implies n = 2.`,
          ],
          finalAnswerLatex: String.raw`n = 2\text{ of Be}^{3+}`,
          takeaway: 'Set n₁²/Z₁ = n₂²/Z₂ whenever matching equal Bohr orbit radii across species.',
        },
      ],
      traps: [
        {
          id: 'trap-4-2',
          trap: 'Assuming Bohr radius grows linearly with n (r_n ∝ n).',
          correction: 'Because velocity decreases as $1/n$ while $mvr = n\\hbar$, radius grows QUADRATICALLY: $r_n \\propto n^2$ ($1 : 4 : 9 : 16$).',
        },
      ],
      rapidSummary: [
        '$r_n = a_0 n^2 / Z \\approx 0.529\\,n^2/Z\\text{ Å}$ ($r_1(\\text{H}) = 0.529\\text{ Å} = 52.9\\text{ pm}$).',
      ],
    },
    {
      id: 'ch2-mod-4-3',
      code: '4.3',
      title: 'Electron Speed in Bohr Orbits (vₙ ∝ Z/n)',
      shortTitle: 'Orbital Speed Derivation',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Substituting Bohr radius $r_n$ back into $v_n = n\\hbar/(m_e r_n)$ eliminates Planck mass and radius dependence to yield $v_n = \\frac{Z e^2}{4\\pi\\varepsilon_0 n \\hbar} = \\frac{Z \\alpha c}{n} \\approx 2.19 \\times 10^6\\,\\frac{Z}{n}\\text{ m s}^{-1}$.',
      formulas: [
        {
          id: 'form-4-3-1',
          title: 'Electron Velocity in n-th Orbit',
          latex: String.raw`v_n = \frac{Ze^2}{4\pi\varepsilon_0 n\hbar} = \frac{Z\alpha c}{n} \approx 2.19 \times 10^6\,\frac{Z}{n}\text{ m s}^{-1}`,
          symbols: 'α = e²/(4πε₀ℏc) ≈ 1/137.036 (fine-structure constant), c: speed of light',
          units: 'm s⁻¹',
          condition: 'Nonrelativistic approximation breaks down for very high Z (when Z/137 is no longer small).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-3-1',
          title: 'Electron Speed & Relativistic Fraction v/c for H vs He⁺',
          prompt: 'Compare $v_1(\\text{H})$ and $v_2(\\text{He}^+)$ using $v_n \\approx 2.19 \\times 10^6\\,(Z/n)\\text{ m s}^{-1}$, and calculate $v_1(\\text{H})/c$.',
          steps: [
            String.raw`v_1(\text{H}) = 2.19 \times 10^6 \times \frac{1}{1} = 2.19 \times 10^6\text{ m s}^{-1}.`,
            String.raw`v_2(\text{He}^+) = 2.19 \times 10^6 \times \frac{2}{2} = 2.19 \times 10^6\text{ m s}^{-1} \ (\text{equal!}).`,
            String.raw`\frac{v_1(\text{H})}{c} = \frac{2.19 \times 10^6}{3.00 \times 10^8} \approx 7.3 \times 10^{-3} \approx \frac{1}{137} = \alpha.`,
          ],
          finalAnswerLatex: String.raw`v_1(\text{H}) = v_2(\text{He}^+) \approx 2.19 \times 10^6\text{ m s}^{-1}\ (\approx c/137)`,
          takeaway: 'Any pair sharing the same Z/n ratio shares both equal orbital velocity AND equal total energy!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        '$v_n \\approx 2.19 \\times 10^6 (Z/n)\\text{ m s}^{-1} \\propto Z/n$; outer electrons move slower.',
      ],
    },
    {
      id: 'ch2-mod-4-4',
      code: '4.4',
      title: 'Kinetic, Potential & Total Energy Relations',
      shortTitle: 'KE, PE & Total Energy',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Using centripetal force ($m_e v^2 = kZe^2/r$), kinetic energy is positive ($KE = +kZe^2/2r$), Coulomb potential energy is negative and twice as large ($PE = -kZe^2/r = -2\\,KE$), making total energy negative and equal in magnitude to $KE$: $E = KE + PE = -KE = PE/2$.',
      formulas: [
        {
          id: 'form-4-4-1',
          title: 'Kinetic, Potential & Total Energy Virial Identity',
          latex: String.raw`KE = +\frac{Ze^2}{8\pi\varepsilon_0 r}, \qquad PE = -\frac{Ze^2}{4\pi\varepsilon_0 r} = -2\,KE, \qquad E = -KE = \frac{PE}{2}`,
          symbols: 'Zero reference PE = 0 chosen at infinite separation (r → ∞)',
          units: 'eV or J',
          condition: 'Negative E signifies a bound electron requiring external work +|E| to free it to r → ∞.',
        },
        {
          id: 'form-4-4-2',
          title: 'Bohr Energy Level Formula',
          latex: String.raw`E_n = -\frac{2\pi^2 m_e e^4}{(4\pi\varepsilon_0)^2 h^2}\frac{Z^2}{n^2} \approx -13.6\,\frac{Z^2}{n^2}\text{ eV} \approx -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\text{ J}`,
          symbols: '−13.6 eV ≡ −2.18 × 10⁻¹⁸ J ≡ −1312 kJ mol⁻¹ for H ground state',
          units: 'eV or J/atom or kJ/mol',
          condition: 'One-electron hydrogen-like species; higher n gives LESS negative (higher) energy.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-4-1',
          title: 'Computing KE, PE & E for n = 2 of He⁺',
          prompt: 'Find the kinetic energy, potential energy, and total energy (in eV) for an electron in the $n = 2$ state of $\\text{He}^+$ ($Z = 2$).',
          steps: [
            String.raw`E_2(\text{He}^+) = -13.6\,\frac{2^2}{2^2} = -13.6\text{ eV}.`,
            String.raw`KE = -E = +13.6\text{ eV}.`,
            String.raw`PE = 2E = -27.2\text{ eV} \quad (\text{Check: } KE + PE = +13.6 - 27.2 = -13.6\text{ eV}).`,
          ],
          finalAnswerLatex: String.raw`E = -13.6\text{ eV},\quad KE = +13.6\text{ eV},\quad PE = -27.2\text{ eV}`,
          takeaway: 'Remember E = −KE = PE/2 instantly yields KE and PE from E in every Bohr energy problem!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-4-4',
          trap: 'Thinking ground state energy E₁ = −13.6 eV is higher than E₂ = −3.4 eV, or that negative energy is physically "less than zero particle energy".',
          correction: 'On the number line, $-3.4 > -13.6$: $n=2$ has HIGHER total energy (and HIGHER PE), whereas KE decreases in outer shells ($+13.6 \\to +3.4\\text{ eV}$). Zero simply marks the separated unbound ion+electron reference!',
        },
      ],
      rapidSummary: [
        '$E_n \\approx -13.6 Z^2/n^2\\text{ eV}$; $KE = -E > 0$; $PE = 2E < 0$.',
        'Moving outward ($n\\uparrow$): $r\\uparrow$, $v\\downarrow$, $KE\\downarrow$, $PE\\uparrow$ (less negative), $E\\uparrow$ (less negative).',
      ],
    },
    {
      id: 'ch2-mod-4-5',
      code: '4.5',
      title: 'Hydrogen Energy Levels & Convergence',
      shortTitle: 'H-Atom Energy Ladder',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Hydrogen energy levels follow $E_n = -13.6/n^2\\text{ eV}$: a huge $10.2\\text{ eV}$ gap separates $n=1$ and $n=2$, followed by progressively tighter spacings converging monotonically toward the $0\\text{ eV}$ ionization continuum as $n \\to \\infty$.',
      tables: [
        {
          title: 'Hydrogen Atom Energy Ladder (Z = 1)',
          headers: ['Principal n', 'Total Energy Eₙ (eV)', 'Energy (×10⁻¹⁸ J)', 'KE (eV)', 'PE (eV)', 'Ionization Needed (eV)'],
          rows: [
            { cells: ['n = 1 (Ground)', '−13.60 eV', '−2.18', '+13.60', '−27.20', '+13.60 eV'] },
            { cells: ['n = 2 (1st Exc.)', '−3.40 eV', '−0.545', '+3.40', '−6.80', '+3.40 eV'] },
            { cells: ['n = 3 (2nd Exc.)', '−1.51 eV', '−0.242', '+1.51', '−3.02', '+1.51 eV'] },
            { cells: ['n = 4 (3rd Exc.)', '−0.85 eV', '−0.136', '+0.85', '−1.70', '+0.85 eV'] },
            { cells: ['n = 5 (4th Exc.)', '−0.544 eV', '−0.087', '+0.544', '−1.088', '+0.544 eV'] },
            { cells: ['n = ∞ (Free e⁻)', '0.00 eV', '0.00', '0.00', '0.00', '0 (Already free)'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-4-5',
          trap: 'Drawing energy rungs equally spaced or confusing "first excited state" with n = 1.',
          correction: 'Ground state is $n=1$; **first excited state is $n=2$**, second excited state is $n=3$, etc. Gaps compress sharply as $1/n^2$.',
        },
      ],
      rapidSummary: [
        'H levels: −13.6, −3.40, −1.51, −0.85, −0.544 → 0 eV.',
        '75% of H’s total binding energy ($10.2\\text{ eV}$ of $13.6\\text{ eV}$) lies just between $n=1$ and $n=2$!',
      ],
    },
    {
      id: 'ch2-mod-4-6',
      code: '4.6',
      title: 'Excitation Energy, Ionization Energy & Potential',
      shortTitle: 'Ionization & Excitation',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Excitation energy lifts a bound electron between discrete bound states ($n_i \\to n_f$), whereas ionization energy removes the electron completely from state $n$ to $n=\\infty$ ($IE_n = |E_n| = +13.6 Z^2/n^2\\text{ eV}$); dividing numeric eV energy by $e$ gives potential in Volts.',
      definitions: [
        {
          term: 'Excitation Energy',
          definition: 'Positive energy required to promote an electron from a lower bound state n_i to a higher bound state n_f (ΔE = E_f − E_i > 0).',
        },
        {
          term: 'Ionization Energy (IE) / Binding Energy',
          definition: 'Minimum positive energy needed to remove an electron completely from state n to ∞ (unbound rest): IE_n = E_∞ − E_n = −E_n > 0.',
        },
        {
          term: 'Ionization Potential',
          definition: 'Accelerating potential difference V (in Volts) giving a single electron enough kinetic energy (eV) to ionize an atom (e.g., 13.6 V for ground H).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-6-1',
          title: 'H, He⁺, Li²⁺ Ionization & First Excitation Energies',
          prompt:
            'Calculate: (a) Ground-state IE of $\\text{H}$, $\\text{He}^+$, and $\\text{Li}^{2+}$; (b) IE of $\\text{H}$ already in $n = 2$; and (c) first excitation energy ($n=1 \\to 2$) of $\\text{He}^+$.',
          steps: [
            String.raw`\text{(a) } IE_1 = 13.6\,Z^2\text{ eV} \implies \text{H}: 13.6\text{ eV};\quad \text{He}^+: 13.6(4) = 54.4\text{ eV};\quad \text{Li}^{2+}: 13.6(9) = 122.4\text{ eV}.`,
            String.raw`\text{(b) } IE_2(\text{H}) = \frac{13.6(1)^2}{2^2} = +3.40\text{ eV}.`,
            String.raw`\text{(c) First excitation of He}^+\ (1\to 2): \Delta E = 13.6(2)^2\left(1 - \frac{1}{4}\right) = 54.4 \times 0.75 = +40.8\text{ eV}.`,
          ],
          finalAnswerLatex: String.raw`\text{IE}_1 = 13.6,\ 54.4,\ 122.4\text{ eV};\quad \text{IE}_2(\text{H}) = 3.40\text{ eV};\quad \Delta E_{1\to 2}(\text{He}^+) = 40.8\text{ eV}`,
          takeaway: 'Ionization energy and excitation energy are POSITIVE energy inputs; eV measures energy while Volt measures electric potential.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-4-6',
          trap: 'Reporting Ionization Energy as negative (−13.6 eV) or equating eV with Volts.',
          correction: 'Electron bound state energy is $-13.6\\text{ eV}$, whereas **Ionization Energy is $+13.6\\text{ eV}$** and **Ionization Potential is $13.6\\text{ V}$**.',
        },
      ],
      rapidSummary: [
        'Ionization energy from state $n$: $+13.6\\,Z^2/n^2\\text{ eV}$; Excitation $1\\to 2$: $+10.2\\,Z^2\\text{ eV}$.',
      ],
    },
    {
      id: 'ch2-mod-4-7',
      code: '4.7',
      title: 'Electronic Transitions & Maximum Spectral Line Counts',
      shortTitle: 'Transitions & N(N−1)/2 Lines',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An ensemble of excited atoms relaxing downward from level $N$ to ground level $1$ via direct and stepwise cascades can span at most $\\frac{N(N-1)}{2}$ distinct level-pair wavelengths obeying $\\frac{1}{\\lambda} \\approx R_H Z^2\\left(\\frac{1}{n_{\\text{low}}^2} - \\frac{1}{n_{\\text{high}}^2}\\right)$.',
      formulas: [
        {
          id: 'form-4-7-1',
          title: 'Hydrogen-Like Transition Energy, Rydberg Law & Pair Count',
          latex: String.raw`\Delta E_{\text{photon}} = 13.6\,Z^2\left|\frac{1}{n_f^2} - \frac{1}{n_i^2}\right|\text{ eV}, \qquad N_{\text{pairs}} = \frac{N(N-1)}{2}`,
          symbols: 'n_i, n_f: initial and final quantum levels; N: highest populated level starting cascades to 1',
          units: 'eV; dimensionless line count',
          condition: 'N(N−1)/2 counts maximum distinct pair gaps across an atomic sample (not emitted by one single electron!).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-7-1',
          title: 'Max Emission Lines from n = 4 to Ground vs. Subset to n = 2',
          prompt:
            'A large sample of H atoms is excited to $n = 4$. How many maximum distinct emission lines occur during relaxation all the way to $n = 1$, and how many fall in the visible Balmer series?',
          steps: [
            String.raw`\text{Total pairs among levels } \{1,2,3,4\}: \frac{4(4-1)}{2} = 6\text{ lines.}`,
            String.raw`\text{Specific transitions: Lyman } (4\to 1, 3\to 1, 2\to 1) = 3;\ \text{Balmer } (4\to 2, 3\to 2) = 2;\ \text{Paschen } (4\to 3) = 1.`,
          ],
          finalAnswerLatex: String.raw`6\text{ total possible lines (}2\text{ in visible Balmer)}`,
          takeaway: 'To count pairs strictly between level N_high down to N_low ≠ 1, use m(m−1)/2 where m = N_high − N_low + 1.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-4-7',
          trap: 'Assuming a single isolated excited H atom at n=4 emits 6 photons in one decay.',
          correction: 'One single electron relaxing $4\\to 1$ takes ONE cascade path (yielding at most $N - 1 = 3$ photons: $4\\to 3\\to 2\\to 1$); $6$ lines come from an **ensemble** of many atoms.',
        },
      ],
      rapidSummary: [
        'Ensemble max emission lines ($N\\to 1$): $N(N-1)/2$; single-atom cascade max photons: $N - 1$.',
      ],
    },
    {
      id: 'ch2-mod-4-8',
      code: '4.8',
      title: 'Hydrogen-Like Scaling Table & Reduced Mass Extension',
      shortTitle: 'Scaling Ratios & Reduced Mass',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Every Bohr observable scales strictly as clean rational powers of $n$ and $Z$, letting IISER problems compare H, He⁺, Li²⁺, and Be³⁺ via proportions without plugging constants — and nuclear finite-mass recoil replaces $m_e$ with reduced mass $\\mu$.',
      tables: [
        {
          title: 'Universal Bohr Hydrogen-Like Scaling Proportions (1-Electron)',
          headers: ['Physical Quantity', 'Symbol', 'Exact Scaling with n and Z', 'Ground H Reference (n=1, Z=1)'],
          rows: [
            { cells: ['Orbit Radius', 'rₙ', '∝ n² / Z', '0.529 Å'] },
            { cells: ['Orbital Speed', 'vₙ', '∝ Z / n', '2.19 × 10⁶ m s⁻¹'] },
            { cells: ['Total, KE & Ionization E', '|Eₙ|, KE, IE', '∝ Z² / n²', '13.6 eV'] },
            { cells: ['Angular Momentum', 'Lₙ', '∝ n (independent of Z!)', '1 ℏ (1.055 × 10⁻³⁴ J s)'] },
            { cells: ['Orbital Period', 'Tₙ = 2πrₙ/vₙ', '∝ n³ / Z²', '1.52 × 10⁻¹⁶ s'] },
            { cells: ['Orbital Frequency / Current', 'fₙ = 1/Tₙ, Iₙ = efₙ', '∝ Z² / n³', '6.58 × 10¹⁵ Hz'] },
          ],
        },
      ],
      formulas: [
        {
          id: 'form-4-8-1',
          title: 'Reduced Mass Correction (IISER Supporting Extension)',
          latex: String.raw`\mu = \frac{m_e M}{m_e + M}, \qquad E_n^{\text{corr}} = \frac{\mu}{m_e} E_n^{\infty}, \qquad r_n^{\text{corr}} = \frac{m_e}{\mu} r_n^{\infty}`,
          symbols: 'M: nuclear mass, m_e: electron mass, μ < m_e slightly',
          units: 'kg',
          condition: 'Explains why Deuterium (²H) Rydberg constant R_D slightly exceeds Hydrogen R_H (isotopic shift!).',
          isExtension: true,
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-8-1',
          title: 'Orbital Period Ratio & Deuterium vs Hydrogen Spectral Shift',
          prompt: 'Find the ratio of orbital periods $T(n=2, \\text{H}) : T(n=1, \\text{He}^+)$ and explain qualitatively why Deuterium’s $L_\\alpha$ wavelength is slightly shorter than Protium’s.',
          steps: [
            String.raw`T \propto \frac{n^3}{Z^2} \implies \frac{T(\text{H}, n=2)}{T(\text{He}^+, n=1)} = \frac{2^3 / 1^2}{1^3 / 2^2} = \frac{8}{1/4} = 32 : 1.`,
            String.raw`\text{For Deuterium, nuclear mass } M_D \approx 2 M_H \implies \mu_D > \mu_H \implies R_D > R_H \implies \text{slightly larger } \Delta E \implies \text{slightly shorter } \lambda.`,
          ],
          finalAnswerLatex: String.raw`T_2(\text{H}) : T_1(\text{He}^+) = 32 : 1; \quad \lambda_D < \lambda_H`,
          takeaway: 'Remember T ∝ n³/Z² from T = 2πr/v (∝ (n²/Z)/(Z/n)) — one of the most tested Bohr ratios!',
          isQuickCore: true,
          isExtension: true,
        },
      ],
      traps: [
        {
          id: 'trap-4-8',
          trap: 'Assuming angular momentum mvr depends on Z or that orbital period T scales linearly with n.',
          correction: '$L = n\\hbar$ is completely INDEPENDENT of $Z$, while orbital period scales as $T \\propto n^3 / Z^2$.',
        },
      ],
      rapidSummary: [
        '$r \\propto n^2/Z$, $v \\propto Z/n$, $|E| \\propto Z^2/n^2$, $T \\propto n^3/Z^2$, $L \\propto n$.',
      ],
    },
    {
      id: 'ch2-mod-4-9',
      code: '4.9',
      title: 'Interactive Bohr Model & Hydrogen-Like Explorer',
      shortTitle: 'Bohr Atom Simulator',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Explore one-electron species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$) dynamically: watch how increasing nuclear charge $Z$ pulls $r_n \\propto 1/Z$ inward while scaling transition energies up as $Z^2$.',
      keyPoints: [
        {
          id: 'kp-4-9-1',
          text: 'All values displayed below use deterministic Bohr equations ($r_n = 0.529\\,n^2/Z\\text{ Å}$, $v_n = 2.19\\times 10^6 Z/n\\text{ m/s}$, $E_n = -13.6\\,Z^2/n^2\\text{ eV}$) explicitly as the historical nonrelativistic model.',
        },
      ],
      interactiveTool: 'bohr-atom-simulator',
      rapidSummary: [
        'Raising Z shrinks orbit size ($\\propto 1/Z$) and deepens binding energy ($\\propto Z^2$).',
      ],
    },
    {
      id: 'ch2-mod-4-10',
      code: '4.10',
      title: 'Limitations of Bohr Model & 12-Type Numerical Drills',
      shortTitle: 'Bohr Limitations & Numericals',
      priority: 'Very High',
      estimatedMinutes: 10,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Bohr’s theory succeeded dramatically for single-electron spectra ($R_H$ within 0.05%), yet failed for multi-electron atoms (even neutral He), fine spectral doublets, Zeeman/Stark splittings, line intensities, and chemical bonding — motivating Schrödinger quantum mechanics.',
      keyPoints: [
        {
          id: 'kp-4-10-1',
          text: 'Limitations checklist: (1) Fails for any $\\ge 2$-electron atom/ion due to electron-electron repulsion; (2) Cannot explain high-resolution fine-structure splitting; (3) Cannot explain magnetic (Zeeman) or electric (Stark) line splitting; (4) Violates Heisenberg uncertainty via fixed simultaneous $(r, p)$; (5) Predicts flat planetary shapes rather than directional chemical bonding geometries.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-10-1',
          title: 'Multi-Concept Bohr Numericals (Velocity, Excitation, Longest λ & Series Limit)',
          prompt:
            'For $\\text{Li}^{2+}$ ($Z=3$), determine: (a) electron orbital velocity in $n=3$, (b) transition photon energy for $n=3\\to 1$, (c) longest wavelength in its Balmer-like ($n_{\\text{low}}=2$) series, and (d) its $n_{\\text{low}}=2$ series-limit wavelength (use $1/R_H \\approx 91.16\\text{ nm}$).',
          steps: [
            String.raw`\text{(a) } v_3(\text{Li}^{2+}) \approx 2.19 \times 10^6 \times \frac{3}{3} = 2.19 \times 10^6\text{ m s}^{-1}.`,
            String.raw`\text{(b) } \Delta E_{3\to 1} = 13.6(3)^2\left(1 - \frac{1}{9}\right) = 122.4 \times \frac{8}{9} = 108.8\text{ eV}.`,
            String.raw`\text{(c) Longest } \lambda \text{ to } n=2\ (3\to 2): \frac{1}{\lambda} = R_H Z^2\left(\frac{1}{4}-\frac{1}{9}\right) = R_H (9)\left(\frac{5}{36}\right) = \frac{5}{4}R_H \implies \lambda = \frac{4}{5}(91.16\text{ nm}) \approx 72.9\text{ nm (UV!)}.`,
            String.raw`\text{(d) Series limit } (\infty \to 2): \frac{1}{\lambda_{\min}} = R_H(9)\left(\frac{1}{4}\right) \implies \lambda_{\min} = \frac{4}{9}(91.16\text{ nm}) \approx 40.5\text{ nm}.`,
          ],
          finalAnswerLatex: String.raw`2.19\times 10^6\text{ m s}^{-1},\quad 108.8\text{ eV},\quad \lambda_{3\to 2} \approx 72.9\text{ nm},\quad \lambda_{\infty\to 2} \approx 40.5\text{ nm}`,
          takeaway: 'Notice how He⁺ and Li²⁺ "Balmer" transitions (n→2) shift out of Visible straight into UV because of Z²!',
          isQuickCore: true,
        },
        {
          id: 'ex-4-10-2',
          title: 'Photon Recoil & Equal Line-Match Puzzle (He⁺ vs H)',
          prompt: 'Which transition in $\\text{He}^+$ ($Z=2$) emits the EXACT same wavelength as the Lyman-$\\alpha$ ($2 \\to 1$) transition in $\\text{H}$ ($Z=1$)?',
          steps: [
            String.raw`\frac{1}{\lambda} = R Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right). \text{ Match } 1^2\left(\frac{1}{1^2}-\frac{1}{2^2}\right) = 2^2\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right).`,
            String.raw`\text{Multiplying } n \text{ by } Z=2 \text{ preserves exact equality: } (n_1, n_2) = (2 \times 1, 2 \times 2) = (2, 4).`,
          ],
          finalAnswerLatex: String.raw`n = 4 \to n = 2\text{ in He}^+`,
          takeaway: 'Scaling both quantum numbers (n₁, n₂) → (Z·n₁, Z·n₂) cancels Z² cleanly in the Rydberg equation!',
          isExtension: true,
        },
      ],
      traps: [
        {
          id: 'trap-4-10',
          trap: 'Applying E_n = −13.6 Z²/n² directly to neutral Helium (2 electrons) or Lithium (3 electrons).',
          correction: 'Bohr’s elementary formula holds ONLY for **one-electron** species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$)!',
        },
      ],
      rapidSummary: [
        'Bohr model works strictly for 1-e⁻ systems; fails for multi-e⁻ repulsion, fine structure, Zeeman/Stark effects, and Heisenberg uncertainty.',
      ],
    },
  ],
  masterSummary: [
    'Postulates: stationary states with $mvr = n\\hbar$ ($L$ fixed); radiation only during jumps $h\\nu = |E_i - E_f|$.',
    'Formulas: $r_n = 0.529\\,n^2/Z\\text{ Å}$, $v_n \\approx 2.19\\times 10^6 Z/n\\text{ m s}^{-1}$, $E_n = -13.6\\,Z^2/n^2\\text{ eV}$, $KE = -E$, $PE = 2E$.',
    'Spectra: $N(N-1)/2$ max ensemble lines; $T \\propto n^3/Z^2$; reduced mass $\\mu$ handles isotopic shifts.',
    'Model limits: invalid for $\\ge 2$ electrons, spectral splitting (fine/Zeeman/Stark), and simultaneous trajectory violations.',
  ],
  revisionChecklist: [
    'Derive Bohr radius r_n, speed v_n, and virial relations KE = −E = −PE/2 from scratch.',
    'Compute ground and excited ionization energies for H, He⁺, Li²⁺, Be³⁺.',
    'Match identical transition wavelengths across H-like ions via Z scaling.',
    'Count maximum transition pairs N(N−1)/2 and list series limits.',
    'State five fundamental experimental/theoretical limitations of Bohr’s model.',
  ],
};
