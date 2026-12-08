import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_BOHR_DEVELOPMENTS: ChemTopicData = {
  id: 'ch2-t3-developments',
  number: 3,
  title: "Developments Leading to Bohr's Model",
  shortTitle: 'Radiation & Line Spectra',
  priority: 'Very High',
  estimatedMinutes: 55,
  recommendedModulesLabel: '9 Structured Modules',
  syllabusCoverage: [
    'Wave nature of electromagnetic radiation (λ, ν, ν̃, c = νλ)',
    'Electromagnetic spectrum ordering and visible 380–750 nm window',
    'Blackbody radiation, classical UV catastrophe & Wien displacement law',
    'Planck quantum theory (E = hν = hc/λ, total energy nhν)',
    'Photon energy conversions (J, eV, kJ mol⁻¹, nm, Å, 1240/λ shortcut)',
    'Photoelectric effect, threshold ν₀, work function φ, K_max & stopping potential V_s',
    'Atomic emission & absorption line spectra evidence for discrete states',
    'Hydrogen line spectrum, Rydberg formula, Lyman–Humphreys series & series limits',
    'Advanced IISER radiation, pulse-photon & spectral comparison numericals',
  ],
  overviewSummary:
    'Two twin developments reshaped atomic theory before Bohr (1913): (1) energy quantization revealed by blackbody spectra and the photoelectric effect ($E = h\\nu$), and (2) discrete line spectra of hydrogen obeying the empirical Rydberg equation.',
  modules: [
    {
      id: 'ch2-mod-3-1',
      code: '3.1',
      title: 'Electromagnetic Wave Properties & Parameters',
      shortTitle: 'EM Radiation Basics',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electromagnetic radiation consists of oscillating electric ($\\vec{E}$) and magnetic ($\\vec{B}$) fields perpendicular to each other and to the direction of propagation, traveling in vacuum at exact speed $c = 2.99792458 \\times 10^8\\text{ m s}^{-1}$ without needing any material medium.',
      definitions: [
        {
          term: 'Wavelength',
          symbol: '\\lambda',
          definition: 'Distance between two consecutive wave crests or troughs (SI unit: m; common: nm = 10⁻⁹ m, Å = 10⁻¹⁰ m).',
        },
        {
          term: 'Frequency',
          symbol: '\\nu',
          definition: 'Number of wave cycles passing a given point per second (SI unit: Hz = s⁻¹).',
        },
        {
          term: 'Wave Number',
          symbol: '\\tilde{\\nu}',
          definition: 'Number of wavelengths per unit length: $\\tilde{\\nu} = 1/\\lambda$ (SI unit: m⁻¹; spectroscopy: cm⁻¹ = 100 m⁻¹).',
        },
      ],
      formulas: [
        {
          id: 'form-3-1-1',
          title: 'Wave Speed & Wave Number Relations in Vacuum',
          latex: String.raw`c = \nu\lambda, \qquad \tilde{\nu} = \frac{1}{\lambda} = \frac{\nu}{c}`,
          symbols: 'c ≈ 3.00 × 10⁸ m s⁻¹, ν: frequency (Hz), λ: wavelength (m), ν̃: wave number (m⁻¹)',
          units: 'ν in s⁻¹, ν̃ in m⁻¹ or cm⁻¹',
          condition: 'In a dielectric medium of refractive index n, ν stays unchanged while speed c/n and λ/n shrink.',
        },
      ],
      diagrams: ['em-wave-and-spectrum'],
      diagramCaptions: {
        'em-wave-and-spectrum':
          'Orthogonal E ⊥ B ⊥ c transverse wave and logarithmic EM spectrum highlighting the ~380–750 nm visible window.',
      },
      interactiveTool: 'em-wave-explorer',
      workedExamples: [
        {
          id: 'ex-3-1-1',
          title: 'Frequency & Wave Number of Yellow Sodium Light',
          prompt: String.raw`Calculate the frequency $\nu$ (Hz) and wave number $\tilde{\nu}$ ($\text{cm}^{-1}$) of yellow light of wavelength $\lambda = 580\text{ nm}$.`,
          steps: [
            String.raw`\lambda = 580\text{ nm} = 5.80 \times 10^{-7}\text{ m} = 5.80 \times 10^{-5}\text{ cm}.`,
            String.raw`\nu = \frac{c}{\lambda} = \frac{3.00 \times 10^8}{5.80 \times 10^{-7}} = 5.17 \times 10^{14}\text{ Hz}.`,
            String.raw`\tilde{\nu} = \frac{1}{\lambda} = \frac{1}{5.80 \times 10^{-7}\text{ m}} = 1.72 \times 10^6\text{ m}^{-1} = 1.72 \times 10^4\text{ cm}^{-1}.`,
          ],
          finalAnswerLatex: String.raw`\nu = 5.17 \times 10^{14}\text{ Hz}, \quad \tilde{\nu} = 1.72 \times 10^4\text{ cm}^{-1}`,
          takeaway: 'Remember: 1 m⁻¹ = 10⁻² cm⁻¹, so cm⁻¹ values are 100× SMALLER numerically than m⁻¹ values.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-3-1',
          trap: 'Confusing ordinary frequency ν (s⁻¹) with spectroscopic wave number ν̃ = 1/λ (m⁻¹ or cm⁻¹).',
          correction: 'They differ by a factor of $c$: $\\nu = c\\tilde{\\nu}$. Higher wave number always means shorter wavelength and higher energy.',
        },
      ],
      rapidSummary: [
        'EM waves require no material medium; $E \\perp B \\perp \\text{propagation}$.',
        '$c = \\nu\\lambda$ and $\\tilde{\\nu} = 1/\\lambda$ in vacuum.',
      ],
    },
    {
      id: 'ch2-mod-3-2',
      code: '3.2',
      title: 'The Electromagnetic Spectrum',
      shortTitle: 'Electromagnetic Spectrum',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ordering EM bands by increasing frequency and photon energy (decreasing wavelength): Radio < Microwaves < Infrared < Visible (~380–750 nm) < Ultraviolet < X-rays < Gamma rays — with conventional rather than sharp physical boundaries.',
      tables: [
        {
          title: 'Electromagnetic Spectrum Overview (Increasing Frequency & Energy)',
          headers: ['Region', 'Approx. Wavelength λ', 'Typical Atomic / Spectroscopic Role'],
          rows: [
            { cells: ['Radio Waves', '> 1 m', 'MRI / NMR nuclear spin transitions'] },
            { cells: ['Microwaves', '1 mm – 1 m', 'Molecular rotational spectroscopy'] },
            { cells: ['Infrared (IR)', '750 nm – 1 mm', 'Molecular bond vibrations; Paschen/Brackett/Pfund H lines'] },
            { cells: ['Visible Light', '~380 – 750 nm', 'Balmer valence electron jumps; human vision'] },
            { cells: ['Ultraviolet (UV)', '10 – 380 nm', 'Lyman series; valence ionization'] },
            { cells: ['X-rays', '0.01 – 10 nm', 'Core electron transitions; crystal XRD'] },
            { cells: ['Gamma Rays', '< 0.01 nm', 'Nuclear energy-level de-excitation'] },
          ],
        },
      ],
      interactiveTool: 'em-spectrum-navigator',
      memoryTechniques: [
        'Rabbits Mate In Very Unusual eXpensive Gardens → Radio < Micro < IR < Visible < UV < X-ray < Gamma (increasing ν and photon energy E; decreasing λ).',
      ],
      traps: [
        {
          id: 'trap-3-2',
          trap: 'Treating spectral labels (e.g., 380 nm or 10 nm) as rigid discontinuous walls.',
          correction: 'The EM spectrum is continuous; boundaries between bands are conventional observational guidelines.',
        },
      ],
      rapidSummary: [
        'Increasing $\\nu$ and $E_{\\text{photon}}$ ⇔ Decreasing $\\lambda$: Radio $\\to$ Gamma.',
      ],
    },
    {
      id: 'ch2-mod-3-3',
      code: '3.3',
      title: 'Blackbody Radiation & Classical Theory Failure',
      shortTitle: 'Blackbody & Wien Law',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An ideal blackbody absorbs and emits all incident radiation uniformly in thermal equilibrium; increasing $T$ raises total radiated power dramatically ($\\propto T^4$) and shifts peak emission $\\lambda_{\\max}$ toward shorter wavelengths obeying Wien’s displacement law $\\lambda_{\\max} T = b$ — while classical Rayleigh–Jeans equipartition blew up at short UV wavelengths (Ultraviolet Catastrophe).',
      definitions: [
        {
          term: 'Ideal Blackbody',
          definition: 'Idealized object that absorbs 100% of incident electromagnetic radiation across all frequencies and emits the maximum thermal spectral radiance at any temperature T.',
        },
      ],
      formulas: [
        {
          id: 'form-3-3-1',
          title: "Wien's Displacement Law",
          latex: String.raw`\lambda_{\max} T = b \approx 2.898 \times 10^{-3}\text{ m}\cdot\text{K}`,
          symbols: 'λ_max: wavelength of peak spectral radiance B_λ, T: absolute temperature (K)',
          units: 'm·K',
          condition: 'Higher T shifts peak emission from red/IR toward blue/UV (blackbody gets bluer & brighter).',
        },
      ],
      interactiveTool: 'blackbody-radiation-graph',
      workedExamples: [
        {
          id: 'ex-3-3-1',
          title: 'Estimating Stellar Surface Temperature via Wien Displacement',
          prompt:
            'Two stars A and B behave nearly as blackbodies with spectral peaks at $\\lambda_A = 500\\text{ nm}$ and $\\lambda_B = 250\\text{ nm}$. Calculate $T_A$ and the ratio $T_B / T_A$. Using $b = 2.898 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$.',
          steps: [
            String.raw`T_A = \frac{b}{\lambda_A} = \frac{2.898 \times 10^{-3}}{500 \times 10^{-9}} \approx 5796\text{ K}.`,
            String.raw`\lambda_{\max} T = \text{const} \implies \frac{T_B}{T_A} = \frac{\lambda_A}{\lambda_B} = \frac{500}{250} = 2.0.`,
          ],
          finalAnswerLatex: String.raw`T_A \approx 5.80 \times 10^3\text{ K}, \quad T_B = 2 T_A \ (\approx 11.6 \times 10^3\text{ K})`,
          takeaway: 'Blue stars (shorter λ_max) are significantly hotter than red stars (longer λ_max).',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-3-3',
          trap: 'Assuming a blackbody must always appear black at high temperature.',
          correction: '"Black" means zero reflection at T → 0; hot blackbodies glow bright red (1000 K), white (~5800 K), and blue-white (>10,000 K).',
        },
      ],
      rapidSummary: [
        'Classical continuous-energy oscillators predicted infinite UV radiance; Planck quantization fixed it.',
        'Wien law: $\\lambda_{\\max} T \\approx 2.898 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$.',
      ],
    },
    {
      id: 'ch2-mod-3-4',
      code: '3.4',
      title: "Planck's Quantum Theory",
      shortTitle: "Planck's Quantum Theory",
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Max Planck (1900) resolved blackbody radiation by proposing that atomic oscillators absorb or emit electromagnetic energy only in discrete packets (quanta / later photons) of size $E = h\\nu$, where $h = 6.62607015 \\times 10^{-34}\\text{ J s}$.',
      formulas: [
        {
          id: 'form-3-4-1',
          title: 'Single Quantum (Photon) Energy',
          latex: String.raw`E = h\nu = \frac{hc}{\lambda} = hc\tilde{\nu}`,
          symbols: 'h ≈ 6.626 × 10⁻³⁴ J s (exact SI: 6.62607015 × 10⁻³⁴ J s)',
          units: 'J (or eV)',
          condition: 'Beam of N identical monochromatic photons has total energy E_total = N h ν.',
        },
      ],
      keyPoints: [
        {
          id: 'kp-3-4-1',
          text: 'Distinguish SINGLE-PHOTON energy ($E = h\\nu$, fixed by color/frequency) from TOTAL BEAM energy ($E_{\\text{total}} = Nh\\nu$ or power $P = \\dot{N} h\\nu$, which grows with intensity / photon count).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-3-4-1',
          title: 'Photon Emission Rate of a Monochromatic Bulb',
          prompt:
            'A $25\\text{ W}$ monochromatic bulb emits yellow light of $\\lambda = 570\\text{ nm}$. Estimate the number of photons emitted per second (take $h = 6.626 \\times 10^{-34}\\text{ J s}$, $c = 3.00 \\times 10^8\\text{ m s}^{-1}$).',
          steps: [
            String.raw`E_{\text{photon}} = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.00 \times 10^8)}{570 \times 10^{-9}} \approx 3.487 \times 10^{-19}\text{ J}.`,
            String.raw`\frac{N}{t} = \frac{\text{Power}}{E_{\text{photon}}} = \frac{25\text{ J s}^{-1}}{3.487 \times 10^{-19}\text{ J}} \approx 7.17 \times 10^{19}\text{ photons s}^{-1}.`,
          ],
          finalAnswerLatex: String.raw`7.17 \times 10^{19}\text{ photons s}^{-1}`,
          takeaway: 'Power = (photons/sec) × (hc/λ). Always compute single-photon energy in Joules before dividing power in Watts.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-3-4',
          trap: 'Saying brighter (higher intensity) red light carries higher-energy individual photons than dim UV light.',
          correction: 'Higher intensity only supplies MORE photons per second; each photon’s energy $h\\nu$ depends ONLY on frequency $\\nu$.',
        },
      ],
      rapidSummary: [
        'One photon: $E = h\\nu = hc/\\lambda$; N photons: $E_{\\text{total}} = N h\\nu$.',
      ],
    },
    {
      id: 'ch2-mod-3-5',
      code: '3.5',
      title: 'Photon Energy & Unit Conversion Mastery',
      shortTitle: 'eV, J, kJ/mol & 1240/λ',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Exam radiation numericals switch fluidly across $\\text{nm}$, $\\text{Å}$, $\\text{Hz}$, $\\text{J}$, $\\text{eV}$, and $\\text{kJ mol}^{-1}$. Using $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ ($12400\\text{ eV}\\cdot\\text{Å}$) makes quick estimation effortless.',
      formulas: [
        {
          id: 'form-3-5-1',
          title: 'Fast Photon eV & Molar Energy Conversions',
          latex: String.raw`E(\text{eV}) \approx \frac{1240}{\lambda(\text{nm})} \approx \frac{12400}{\lambda(\text{Å})}, \qquad E_m = N_A\frac{hc}{\lambda}`,
          symbols: '1 eV = 1.602176634 × 10⁻¹⁹ J, 1 nm = 10⁻⁹ m = 10 Å, N_A = 6.022 × 10²³ mol⁻¹',
          units: 'eV or kJ mol⁻¹',
          condition: 'More exact SI value: hc/e = 1239.84 eV·nm; 1 eV/particle ≈ 96.485 kJ mol⁻¹.',
        },
      ],
      interactiveTool: 'photon-energy-converter',
      workedExamples: [
        {
          id: 'ex-3-5-1',
          title: 'Four-Way Conversion for 400 nm Violet Radiation',
          prompt: 'For $\\lambda = 400\\text{ nm}$, compute: (a) frequency $\\nu$, (b) photon energy in Joules, (c) photon energy in $\\text{eV}$, and (d) molar energy in $\\text{kJ mol}^{-1}$.',
          steps: [
            String.raw`\text{(a) } \nu = \frac{c}{\lambda} = \frac{3.00 \times 10^8}{4.00 \times 10^{-7}} = 7.50 \times 10^{14}\text{ Hz}.`,
            String.raw`\text{(b) } E = h\nu = (6.626 \times 10^{-34})(7.50 \times 10^{14}) = 4.970 \times 10^{-19}\text{ J}.`,
            String.raw`\text{(c) } E_{\text{eV}} = \frac{4.970 \times 10^{-19}}{1.602 \times 10^{-19}} \approx 3.10\text{ eV} \quad (\text{check: } 1240/400 = 3.10\text{ eV}).`,
            String.raw`\text{(d) } E_m = (4.970 \times 10^{-19}\text{ J})(6.022 \times 10^{23}\text{ mol}^{-1}) \approx 2.993 \times 10^5\text{ J mol}^{-1} \approx 299.3\text{ kJ mol}^{-1}.`,
          ],
          finalAnswerLatex: String.raw`\nu = 7.50 \times 10^{14}\text{ Hz},\ E = 4.97 \times 10^{-19}\text{ J} = 3.10\text{ eV},\ E_m = 299.3\text{ kJ mol}^{-1}`,
          takeaway: 'Comparing 299 kJ/mol with typical organic bond strengths (~300–450 kJ/mol) shows why UV (~3.1+ eV) drives photochemistry!',
          isQuickCore: true,
        },
        {
          id: 'ex-3-5-2',
          title: '620 nm Red Photon Verification',
          prompt: 'Find the photon energy in eV for $\\lambda = 620\\text{ nm}$.',
          steps: [
            String.raw`E(\text{eV}) \approx \frac{1240}{620} = 2.00\text{ eV} \quad (\text{exact SI: } 1239.84/620 = 1.9997\text{ eV}).`,
          ],
          finalAnswerLatex: String.raw`E \approx 2.00\text{ eV}`,
          takeaway: '620 nm = 2.0 eV is a super-handy benchmark pair for mental estimation.',
        },
        {
          id: 'ex-3-5-3',
          title: 'Photons Absorbed in Bond Cleavage',
          prompt: 'Cl₂ bond dissociation enthalpy is $242\\text{ kJ mol}^{-1}$. Calculate the longest wavelength (in nm) capable of dissociating one $\\text{Cl}_2$ molecule via single-photon absorption.',
          steps: [
            String.raw`E_{\text{1 bond}} = \frac{242000\text{ J mol}^{-1}}{6.022 \times 10^{23}\text{ mol}^{-1}} \approx 4.019 \times 10^{-19}\text{ J} \approx 2.509\text{ eV}.`,
            String.raw`\lambda_{\max} = \frac{1240}{2.509} \approx 494\text{ nm (blue-green visible)}.`,
          ],
          finalAnswerLatex: String.raw`\lambda_{\max} \approx 494\text{ nm}`,
          takeaway: 'Convert kJ/mol → J/molecule (divide by 1000·N_A) or eV via ÷ 96.485, then divide 1240.',
        },
        {
          id: 'ex-3-5-4',
          title: 'Minimum Wavelength for 4.00 eV Transition',
          prompt: 'Express $4.00\\text{ eV}$ in Angstroms (Å) and Joules.',
          steps: [
            String.raw`E_{\text{J}} = 4.00 \times 1.602 \times 10^{-19} = 6.408 \times 10^{-19}\text{ J}.`,
            String.raw`\lambda \approx \frac{12400\text{ eV}\cdot\text{Å}}{4.00\text{ eV}} = 3100\text{ Å} = 310\text{ nm}.`,
          ],
          finalAnswerLatex: String.raw`6.41 \times 10^{-19}\text{ J},\quad \lambda \approx 3100\text{ Å}`,
          takeaway: '1240 gives nm; 12400 gives Å immediately.',
        },
      ],
      shortcuts: [
        {
          id: 'sc-3-5',
          title: '1240/λ Shortcut & eV ↔ kJ/mol',
          technique: 'Compute E(eV) = 1240/λ(nm), and multiply eV × 96.485 to jump straight to kJ mol⁻¹.',
          latex: String.raw`1\text{ eV/atom} \equiv 96.485\text{ kJ mol}^{-1}`,
        },
      ],
      rapidSummary: [
        '1 eV = 1.602 × 10⁻¹⁹ J; E(eV) ≈ 1240 / λ(nm) = 12400 / λ(Å).',
      ],
    },
    {
      id: 'ch2-mod-3-6',
      code: '3.6',
      title: 'The Photoelectric Effect & Einstein Equation',
      shortTitle: 'Photoelectric Effect',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Hertz & Lenard observed electrons ejecting cleanly from clean metal surfaces only above a critical threshold frequency $\\nu_0$; Einstein (1905) explained this via instantaneous single-photon collisions where $h\\nu = \\phi + K_{\\max}$.',
      definitions: [
        {
          term: 'Work Function',
          symbol: '\\phi\\ (\\text{or } W_0)',
          definition: 'Minimum photon energy needed to free the least tightly bound electron from a metal surface: $\\phi = h\\nu_0 = hc/\\lambda_0$.',
        },
        {
          term: 'Threshold Frequency / Wavelength',
          symbol: '\\nu_0,\\ \\lambda_0',
          definition: 'Minimum incident frequency $\\nu_0$ (or maximum wavelength $\\lambda_0$) capable of causing ordinary single-photon emission.',
        },
        {
          term: 'Stopping Potential',
          symbol: 'V_s',
          definition: 'Minimum negative retarding collector voltage that just stops the most energetic photoelectrons: $e V_s = K_{\\max}$.',
        },
      ],
      formulas: [
        {
          id: 'form-3-6-1',
          title: "Einstein's Photoelectric Equation",
          latex: String.raw`h\nu = \phi + K_{\max} \implies K_{\max} = h\nu - \phi = h(\nu - \nu_0) = eV_s`,
          symbols: 'hν: incident photon energy, φ: work function (hν₀), K_max: max photoelectron KE, V_s: stopping potential',
          units: 'Energy in J or eV; V_s in Volts',
          condition: 'If ν < ν₀ (equivalently λ > λ₀), NO ordinary single-photon photoemission occurs regardless of beam intensity!',
        },
      ],
      keyPoints: [
        {
          id: 'kp-3-6-1',
          text: 'Effect of Intensity vs. Frequency: Above $\\nu_0$, raising light intensity increases photocurrent (more photons/s $\\to$ more photoelectrons/s), WITHOUT raising $K_{\\max}$ or $V_s$. Raising $\\nu$ raises $K_{\\max}$ and $V_s$ linearly with slope $h$ (on $K_{\\max}$-vs-$\\nu$) or $h/e$ (on $V_s$-vs-$\\nu$).',
        },
        {
          id: 'kp-3-6-2',
          text: 'All metals share the SAME straight-line slope $h$ (or $h/e$) in $K_{\\max}$ vs $\\nu$ plots; only the $x$-intercept $\\nu_0$ and $y$-intercept $-\\phi$ depend on the metal.',
        },
      ],
      interactiveTool: 'photoelectric-effect-sim',
      workedExamples: [
        {
          id: 'ex-3-6-1',
          title: 'Threshold Wavelength, K_max & Stopping Potential for Sodium',
          prompt:
            'Light of $\\lambda = 310\\text{ nm}$ strikes Sodium ($\\phi = 2.75\\text{ eV}$). Find (a) threshold wavelength $\\lambda_0$, (b) $K_{\\max}$ in eV, and (c) stopping potential $V_s$ (use $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$).',
          steps: [
            String.raw`\lambda_0 \approx \frac{1240}{\phi(\text{eV})} = \frac{1240}{2.75} \approx 450.9\text{ nm}.`,
            String.raw`E_{\text{photon}} \approx \frac{1240}{310} = 4.00\text{ eV} > 2.75\text{ eV} \implies \text{emission occurs!}`,
            String.raw`K_{\max} = E_{\text{photon}} - \phi = 4.00 - 2.75 = 1.25\text{ eV} \implies V_s = 1.25\text{ V}.`,
          ],
          finalAnswerLatex: String.raw`\lambda_0 \approx 451\text{ nm},\quad K_{\max} = 1.25\text{ eV},\quad V_s = 1.25\text{ V}`,
          takeaway: 'Notice how trivial eV ↔ V becomes: K_max = 1.25 eV directly equals V_s = 1.25 V!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-3-6-int',
          trap: 'Increasing brightness below threshold wavelength λ > λ₀ hoping electrons will eventually warm up and eject.',
          correction: 'Below $\\nu_0$, no single-photon emission occurs even at extreme intensity; above $\\nu_0$, ejection is instantaneous (~< 10⁻⁹ s) even at ultra-dim intensity.',
        },
        {
          id: 'trap-3-6-slope',
          trap: 'Changing the slope of K_max vs ν when switching between cesium and platinum.',
          correction: 'The slope is ALWAYS universal Planck constant $h$ (or $h/e$ vs $V_s$); switching metals translates the parallel line horizontally.',
        },
      ],
      rapidSummary: [
        '$K_{\\max} = h\\nu - \\phi = eV_s$; slope of $K_{\\max}$ vs $\\nu$ equals $h$ for every metal.',
        'Intensity controls photocurrent rate (above $\\nu_0$); frequency controls $K_{\\max}$ and $V_s$.',
      ],
    },
    {
      id: 'ch2-mod-3-7',
      code: '3.7',
      title: 'Atomic Emission & Absorption Line Spectra',
      shortTitle: 'Emission & Absorption Spectra',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'While incandescent solids emit continuous rainbows, excited gas-discharge atoms emit bright discrete spectral lines against dark backgrounds (emission spectrum), and cool gas illuminated by white light carves dark gaps at the EXACT same wavelengths (absorption spectrum) — directly proving quantized energy states.',
      keyPoints: [
        {
          id: 'kp-3-7-1',
          text: 'Every chemical element displays a unique discrete wavelength "barcode" used to identify elements in stars and flames.',
        },
        {
          id: 'kp-3-7-2',
          text: 'Absorption jumps electrons UP ($E_{\\text{low}} \\to E_{\\text{high}}$, dark lines missing from transmitted continuum), whereas emission drops electrons DOWN ($E_{\\text{high}} \\to E_{\\text{low}}$, bright lines emitted).',
        },
        {
          id: 'kp-3-7-3',
          text: 'Note: quantum selection rules and population densities control which transitions are intense or forbidden — not every conceivable transition appears with equal intensity.',
        },
      ],
      diagrams: ['spectra-emission-absorption'],
      diagramCaptions: {
        'spectra-emission-absorption':
          'Dark absorption notches and bright emission lines occur at the exact same characteristic wavelengths for a given gas.',
      },
      traps: [
        {
          id: 'trap-3-7',
          trap: 'Saying emission and absorption occur at different frequencies for the same transition between two states.',
          correction: 'Both obey $h\\nu = |E_2 - E_1|$, so absorption dark lines match emission bright lines at identical wavelengths.',
        },
      ],
      rapidSummary: [
        'Line spectra prove energy levels inside atoms are discrete rather than continuous.',
      ],
    },
    {
      id: 'ch2-mod-3-8',
      code: '3.8',
      title: 'Hydrogen Spectrum & the Rydberg Equation',
      shortTitle: 'H-Spectrum & Rydberg',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Balmer (1885) and Rydberg discovered that every line in the atomic hydrogen spectrum obeys the crisp integer law $\\tilde{\\nu} = \\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ ($n_2 > n_1$), forming six named series converging smoothly toward their series limit ($n_2 \\to \\infty$).',
      formulas: [
        {
          id: 'form-3-8-1',
          title: 'Rydberg Wave-Number Formula (Hydrogen)',
          latex: String.raw`\tilde{\nu} = \frac{1}{\lambda} = R_H \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) \quad (n_2 > n_1)`,
          symbols: 'R_H ≈ 1.097 × 10⁷ m⁻¹ (= 109,677 cm⁻¹), n₁: lower level, n₂: upper level',
          units: 'm⁻¹ or cm⁻¹',
          condition: 'First (longest-λ) line of a series: n₂ = n₁ + 1. Series limit (shortest-λ): n₂ → ∞.',
        },
      ],
      tables: [
        {
          title: 'Hydrogen Spectral Series Classification',
          headers: ['Series Name', 'Lower Level n₁', 'Upper Levels n₂', 'Typical Spectral Region', 'First Line λ (approx.)'],
          rows: [
            { cells: ['Lyman', '1', '2, 3, 4, ...', 'Ultraviolet (UV)', '121.6 nm (n=2→1, L_α)'] },
            { cells: ['Balmer', '2', '3, 4, 5, ...', 'Visible & Near-UV', '656.3 nm (n=3→2, H_α red)'] },
            { cells: ['Paschen', '3', '4, 5, 6, ...', 'Infrared (Near IR)', '1875 nm (n=4→3)'] },
            { cells: ['Brackett', '4', '5, 6, 7, ...', 'Infrared', '4051 nm (n=5→4)'] },
            { cells: ['Pfund', '5', '6, 7, 8, ...', 'Infrared', '7458 nm (n=6→5)'] },
            { cells: ['Humphreys (Suppl.)', '6', '7, 8, 9, ...', 'Far Infrared', '12370 nm (n=7→6)'] },
          ],
        },
      ],
      diagrams: ['hydrogen-energy-levels'],
      diagramCaptions: {
        'hydrogen-energy-levels':
          'True −13.6/n² eV spacing of Hydrogen showing UV Lyman, Visible Balmer, IR Paschen/Brackett/Pfund, and zoomed n=3..∞ convergence.',
      },
      interactiveTool: 'hydrogen-spectrum-explorer',
      workedExamples: [
        {
          id: 'ex-3-8-1',
          title: 'Lyman-α (2 → 1) & Balmer-α (3 → 2) Wavelengths + Series Limit Ratio',
          prompt:
            'Using $R_H = 1.097 \\times 10^7\\text{ m}^{-1}$, compute (a) Lyman-$\\alpha$ ($n=2\\to 1$), (b) Balmer-$\\alpha$ ($n=3\\to 2$), and (c) ratio of longest to shortest wavelength within the Balmer series.',
          steps: [
            String.raw`\text{(a) } \frac{1}{\lambda_{L\alpha}} = 1.097 \times 10^7\left(1 - \frac{1}{4}\right) = \frac{3}{4} R_H \implies \lambda_{L\alpha} = \frac{4}{3(1.097 \times 10^7)} \approx 121.54\text{ nm (UV)}.`,
            String.raw`\text{(b) } \frac{1}{\lambda_{H\alpha}} = 1.097 \times 10^7\left(\frac{1}{4} - \frac{1}{9}\right) = \frac{5}{36} R_H \implies \lambda_{H\alpha} = \frac{36}{5(1.097 \times 10^7)} \approx 656.3\text{ nm (Red)}.`,
            String.raw`\text{(c) Balmer limit (} n_2\to\infty\text{): } \frac{1}{\lambda_{\min}} = \frac{R_H}{4}. \quad \frac{\lambda_{\max}}{\lambda_{\min}} = \frac{36/5R_H}{4/R_H} = \frac{9}{5} = 1.80.`,
          ],
          finalAnswerLatex: String.raw`\lambda_{L\alpha} \approx 121.6\text{ nm},\quad \lambda_{H\alpha} \approx 656.3\text{ nm},\quad \frac{\lambda_{\max}}{\lambda_{\min}} = \frac{9}{5}`,
          takeaway: 'Memorizing λ_max / λ_min for Lyman (4/3) and Balmer (9/5) solves spectral range ratio MCQs in 5 seconds!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-3-8',
          trap: 'Calling the n → ∞ transition the "longest wavelength" line of a series.',
          correction: 'The series limit ($n_2 \\to \\infty$) has the MAXIMUM energy $\\Delta E$ and therefore the SHORTEST wavelength $\\lambda_{\\min}$; the first line ($n_2 = n_1 + 1$) has minimum $\\Delta E$ and LONGEST wavelength $\\lambda_{\\max}$.',
        },
      ],
      rapidSummary: [
        'Rydberg law: $\\tilde{\\nu} = 1/\\lambda = R_H(1/n_1^2 - 1/n_2^2)$ ($R_H \\approx 1.097 \\times 10^7\\text{ m}^{-1}$).',
        'Longest $\\lambda$: $n_1 + 1 \\to n_1$ (minimal $\\Delta E$); Series limit (shortest $\\lambda$): $\\infty \\to n_1$.',
      ],
    },
    {
      id: 'ch2-mod-3-9',
      code: '3.9',
      title: 'Advanced IISER Radiation & Spectrum Numericals',
      shortTitle: 'Radiation & Spectra Numericals',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Consolidated high-speed IISER IAT problem set integrating pulse photon counts, threshold work functions, stopping-potential linear shifts, and multi-series spectral comparisons.',
      workedExamples: [
        {
          id: 'ex-3-9-1',
          title: 'Threshold Work Function & Stopping Potential Shift',
          prompt:
            'When a metal is irradiated with $\\lambda_1 = 400\\text{ nm}$, the stopping potential is $V_1 = 0.60\\text{ V}$. What stopping potential $V_2$ results if $\\lambda_2 = 250\\text{ nm}$ is used? Find the metal work function $\\phi$.',
          steps: [
            String.raw`E_1 = \frac{1240}{400} = 3.10\text{ eV},\qquad E_2 = \frac{1240}{250} = 4.96\text{ eV}.`,
            String.raw`\phi = E_1 - eV_1 = 3.10 - 0.60 = 2.50\text{ eV}.`,
            String.raw`eV_2 = E_2 - \phi = 4.96 - 2.50 = 2.46\text{ eV} \implies V_2 = 2.46\text{ V}.`,
          ],
          finalAnswerLatex: String.raw`\phi = 2.50\text{ eV},\quad V_2 = 2.46\text{ V}`,
          takeaway: 'Eliminating φ directly gives e(V₂ − V₁) = hc(1/λ₂ − 1/λ₁) cleanly.',
          isQuickCore: true,
        },
        {
          id: 'ex-3-9-2',
          title: 'Laser Pulse Photon Count & Quantum Efficiency',
          prompt:
            'A $2.0\\text{ mJ}$ laser pulse at $\\lambda = 248\\text{ nm}$ hits a potassium plate ($\\phi = 2.30\\text{ eV}$). If only $0.10\\%$ of incident photons eject a photoelectron, calculate the total emitted charge.',
          steps: [
            String.raw`E_{\text{photon}} = \frac{1240}{248} = 5.00\text{ eV} = 8.01 \times 10^{-19}\text{ J} > 2.30\text{ eV}.`,
            String.raw`N_{\text{photons}} = \frac{2.0 \times 10^{-3}}{8.01 \times 10^{-19}} \approx 2.50 \times 10^{15}.`,
            String.raw`N_{e^-} = 0.001 \times 2.50 \times 10^{15} = 2.50 \times 10^{12} \implies Q = (2.50 \times 10^{12})(1.602 \times 10^{-19}) \approx 4.0 \times 10^{-7}\text{ C}.`,
          ],
          finalAnswerLatex: String.raw`Q \approx 4.0 \times 10^{-7}\text{ C} = 0.40\ \mu\text{C}`,
          takeaway: 'Always verify E_photon > φ BEFORE applying quantum yield efficiency!',
          isExtension: true,
        },
        {
          id: 'ex-3-9-3',
          title: 'Comparing Series Limits Across Lyman, Balmer & Paschen',
          prompt:
            'Find the exact ratio $\\lambda_{\\text{limit}}(\\text{Lyman}) : \\lambda_{\\text{limit}}(\\text{Balmer}) : \\lambda_{\\text{limit}}(\\text{Paschen})$ for atomic hydrogen.',
          steps: [
            String.raw`\text{Series limit } n_2 \to \infty \implies \frac{1}{\lambda_{\text{limit}}} = \frac{R_H}{n_1^2} \implies \lambda_{\text{limit}} = \frac{n_1^2}{R_H}.`,
            String.raw`\text{Hence } \lambda_{\text{lim}}(\text{Ly}) : \lambda_{\text{lim}}(\text{Ba}) : \lambda_{\text{lim}}(\text{Pa}) = 1^2 : 2^2 : 3^2 = 1 : 4 : 9.`,
          ],
          finalAnswerLatex: String.raw`1 : 4 : 9 \ (\approx 91.2\text{ nm} : 364.6\text{ nm} : 820.4\text{ nm})`,
          takeaway: 'Series limit wavelengths scale rigorously as n₁², while limit photon energies scale as 1/n₁².',
        },
      ],
      rapidSummary: [
        'Stopping potential shifts follow $\\Delta(eV_s) = \\Delta(hc/\\lambda)$; H-series limits scale cleanly as $n_1^2$.',
      ],
    },
  ],
  masterSummary: [
    'Wave laws: $c = \\nu\\lambda$, $\\tilde{\\nu} = 1/\\lambda$; blackbody peak obeys $\\lambda_{\\max}T \\approx 2.898 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$.',
    'Planck quantum: $E = h\\nu = hc/\\lambda$; fast estimate $E(\\text{eV}) \\approx 1240/\\lambda(\\text{nm})$.',
    'Photoelectric effect: $h\\nu = \\phi + K_{\\max} = h\\nu_0 + eV_s$ (intensity $\\to$ current above $\\nu_0$; frequency $\\to K_{\\max}$).',
    'Hydrogen spectrum: $1/\\lambda = R_H(1/n_1^2 - 1/n_2^2)$ ($R_H \\approx 1.097 \\times 10^7\\text{ m}^{-1}$).',
  ],
  revisionChecklist: [
    'Convert cleanly among λ (nm, Å, m), ν (Hz), ν̃ (cm⁻¹), E (J, eV, kJ/mol).',
    'Explain Wien displacement + why classical Rayleigh–Jeans failed at short λ.',
    'Predict photocurrent vs K_max changes under varying intensity, frequency, and collector voltage.',
    'Identify all H spectral series by n₁ and distinguish first line (longest λ) from series limit (shortest λ).',
  ],
};
