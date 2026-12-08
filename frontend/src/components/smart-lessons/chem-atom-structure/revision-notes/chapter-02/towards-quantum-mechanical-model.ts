import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_TOWARDS_QUANTUM: ChemTopicData = {
  id: 'ch2-t5-towards-quantum',
  number: 5,
  title: 'Towards Quantum Mechanical Model of the Atom',
  shortTitle: 'de Broglie & Uncertainty',
  priority: 'Very High',
  estimatedMinutes: 45,
  recommendedModulesLabel: '7 Structured Modules',
  syllabusCoverage: [
    'Dual wave–particle behavior of radiation and matter',
    "de Broglie's matter-wave hypothesis (λ = h/p = h/mv = h/√(2mK))",
    'Accelerated charged particles & electron shortcut λ(Å) ≈ 12.27/√V',
    'Davisson–Germer electron diffraction & Bragg geometry confirmation',
    'Matter-wave standing-wave derivation of Bohr quantization 2πr = nλ',
    "Heisenberg's uncertainty principle (ΔxΔp_x ≥ ℏ/2, ΔxΔv_x ≥ h/(4πm))",
    'Advanced IISER matter-wave & uncertainty numerical applications',
  ],
  overviewSummary:
    'Two pillars bridged classical Bohr orbits to wave mechanics: Louis de Broglie’s matter-wave wavelength $\\lambda = h/p$ (confirmed by Davisson–Germer electron diffraction) and Werner Heisenberg’s uncertainty relation $\\Delta x\\Delta p_x \\ge \\hbar/2$ ruling out deterministic classical trajectories.',
  modules: [
    {
      id: 'ch2-mod-5-1',
      code: '5.1',
      title: 'Dual Nature of Matter & Radiation',
      shortTitle: 'Wave–Particle Duality',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electromagnetic radiation exhibits wave phenomena (interference, diffraction) during propagation yet particle-like quantized momentum/energy exchange ($E = h\\nu$, photoelectric effect) on interaction; de Broglie extended this duality symmetrically to material particles like electrons.',
      tables: [
        {
          title: 'Wave-Like vs. Particle-Like Evidence at Atomic Scale',
          headers: ['Phenomenon / Experiment', 'Agent', 'Primary Behavior Revealed', 'Key Quantitative Relation'],
          rows: [
            { cells: ['Double-slit interference / Diffraction', 'Light', 'Wave superposition & phase', 'Δy = λD/d'] },
            { cells: ['Photoelectric effect & Blackbody spectrum', 'Light', 'Particle-like photon quanta', 'E = hν = φ + K_max'] },
            { cells: ['Cathode-ray deflection / Millikan balance', 'Electrons', 'Localized charge −e & mass m_e', 'q = ne, e/m = E/(B²r)'] },
            { cells: ['Davisson–Germer Ni crystal scattering', 'Electrons', 'Matter-wave diffraction', 'λ = h/p, nλ = 2d sinθ'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-5-1',
          trap: 'Saying an electron is half a particle and half a wave simultaneously like a classical water ripple.',
          correction: 'Quantum objects exhibit wave propagation/interference probabilities and discrete particle-like localized detection quanta.',
        },
      ],
      rapidSummary: [
        'Light: interference (wave) + photoelectric (photon particle). Matter: discrete mass/charge + electron diffraction (wave).',
      ],
    },
    {
      id: 'ch2-mod-5-2',
      code: '5.2',
      title: "de Broglie's Matter-Wave Hypothesis",
      shortTitle: 'de Broglie Wavelength',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In 1924, Louis de Broglie proposed that every moving particle of linear momentum $p$ has an associated matter wavelength $\\lambda = h/p$, reducing in the nonrelativistic regime to $\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$.',
      formulas: [
        {
          id: 'form-5-2-1',
          title: 'de Broglie Wavelength Forms',
          latex: String.raw`\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mK}}`,
          symbols: 'p = mv: linear momentum, K = p²/(2m): nonrelativistic kinetic energy',
          units: 'm (often converted to Å = 10⁻¹⁰ m or nm = 10⁻⁹ m)',
          condition: 'mv and √(2mK) forms hold ONLY when v ≪ c (nonrelativistic limit); λ = h/p holds generally!',
        },
      ],
      keyPoints: [
        {
          id: 'kp-5-2-1',
          text: 'Why baseballs do not diffract noticeably: because $h = 6.626 \\times 10^{-34}\\text{ J s}$ is ultra-small, macroscopic objects have $\\lambda \\sim 10^{-34}\\text{ m}$ (20+ orders of magnitude smaller than atomic nuclei), whereas microscopic electrons ($m_e \\approx 9.11\\times 10^{-31}\\text{ kg}$) reach $\\lambda \\sim 1\\text{ Å}$ matching crystal lattice spacings!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-2-1',
          title: 'Comparing Wavelengths: 100 g Tennis Ball vs. Electron at Same Speed',
          prompt:
            'Calculate $\\lambda$ for (a) a $0.10\\text{ kg}$ ball moving at $30\\text{ m s}^{-1}$ and (b) an electron moving at $2.0 \\times 10^6\\text{ m s}^{-1}$.',
          steps: [
            String.raw`\text{(a) } \lambda_{\text{ball}} = \frac{6.626 \times 10^{-34}}{(0.10)(30)} \approx 2.21 \times 10^{-34}\text{ m (completely unobservable)}.`,
            String.raw`\text{(b) } \lambda_{e^-} = \frac{6.626 \times 10^{-34}}{(9.109 \times 10^{-31})(2.0 \times 10^6)} \approx 3.64 \times 10^{-10}\text{ m} = 3.64\text{ Å (atomic scale!)}.`,
          ],
          finalAnswerLatex: String.raw`2.21 \times 10^{-34}\text{ m vs. } 3.64\text{ Å}`,
          takeaway: 'At identical velocity or kinetic energy, lighter particles always carry longer de Broglie wavelengths: λ_e ≫ λ_p ≫ λ_α.',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-5-2',
          trap: 'Calling de Broglie matter waves electromagnetic waves traveling at speed c.',
          correction: 'Matter waves are quantum probability waves tied to particle mass $m$ and momentum $p$; an electron moves at $v < c$, NOT $c$.',
        },
      ],
      rapidSummary: [
        '$\\lambda = h/p = h/(mv) = h/\\sqrt{2mK}$ (microscopic mass makes $\\lambda$ comparable to atomic crystals).',
      ],
    },
    {
      id: 'ch2-mod-5-3',
      code: '5.3',
      title: 'de Broglie Wavelength of Accelerated Charged Particles',
      shortTitle: 'Accelerated e⁻ (12.27/√V)',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Accelerating a particle of charge magnitude $|q|$ and mass $m$ from rest across a potential difference $V$ imparts kinetic energy $K = |q|V$, giving $\\lambda = \\frac{h}{\\sqrt{2m|q|V}}$ — which simplifies for an electron to $\\lambda(\\text{Å}) \\approx \\frac{12.27}{\\sqrt{V}}$.',
      formulas: [
        {
          id: 'form-5-3-1',
          title: 'Accelerated Particle & Electron Shortcut',
          latex: String.raw`\lambda = \frac{h}{\sqrt{2m|q|V}}, \qquad \lambda_{e^-}(\text{Å}) \approx \frac{12.27}{\sqrt{V\text{ (Volts)}}}`,
          symbols: 'V: magnitude of accelerating voltage, |q|: charge magnitude (1e for e⁻/p⁺, 2e for α)',
          units: 'Å or m',
          condition: 'Valid for nonrelativistic electrons (V ≲ 5–10 kV; relativistic formula needed at MeV voltages).',
        },
      ],
      interactiveTool: 'de-broglie-calculator',
      workedExamples: [
        {
          id: 'ex-5-3-1',
          title: 'Electron Accelerated at 100 V & 150 V vs Proton at Equal Voltage',
          prompt:
            'Calculate the nonrelativistic de Broglie wavelength (in Å) for an electron accelerated from rest through (a) $V = 100\\text{ V}$, (b) $V = 150\\text{ V}$, and (c) find the ratio $\\lambda_{e^-} / \\lambda_{p^+}$ at identical accelerating voltage $V$.',
          steps: [
            String.raw`\text{(a) } \lambda_e(100\text{ V}) \approx \frac{12.27}{\sqrt{100}} = 1.227\text{ Å}.`,
            String.raw`\text{(b) } \lambda_e(150\text{ V}) \approx \frac{12.27}{\sqrt{150}} = \frac{12.27}{12.247} \approx 1.002\text{ Å}.`,
            String.raw`\text{(c) At equal } V \text{ and } |q|=e,\quad \lambda \propto \frac{1}{\sqrt{m}} \implies \frac{\lambda_{e^-}}{\lambda_{p^+}} = \sqrt{\frac{m_p}{m_e}} \approx \sqrt{1836} \approx 42.85.`,
          ],
          finalAnswerLatex: String.raw`1.227\text{ Å},\quad 1.002\text{ Å},\quad \lambda_e/\lambda_p \approx 42.85`,
          takeaway: 'Comparing particles across SAME V: λ ∝ 1/√(m|q|). For α vs p at same V: λ_p/λ_α = √(4×2/1) = √8 = 2√2!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        '$\\lambda = h/\\sqrt{2m|q|V}$; electron shortcut $\\lambda(\\text{Å}) \\approx 12.27/\\sqrt{V}$ (1.227 Å at 100 V; ~1.00 Å at 150 V).',
      ],
    },
    {
      id: 'ch2-mod-5-4',
      code: '5.4',
      title: 'Experimental Proof: Davisson–Germer Electron Diffraction',
      shortTitle: 'Davisson–Germer Diffraction',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In 1927, Davisson & Germer directed a low-energy accelerated electron beam onto a nickel crystal and detected sharp constructive intensity peaks matching Bragg X-ray diffraction angles ($n\\lambda = 2d\\sin\\theta$) — proving directly that electrons diffract like waves.',
      formulas: [
        {
          id: 'form-5-4-1',
          title: 'Bragg Diffraction Condition (Supporting)',
          latex: String.raw`n\lambda = 2d\sin\theta`,
          symbols: 'n: diffraction order, d: interplanar crystal spacing, θ: glancing Bragg angle wrt crystal plane',
          units: 'λ and d in Å or nm',
          condition: 'θ is measured from the crystal plane (NOT total deflection/scattering angle φ = 180° − 2θ!).',
          isExtension: true,
        },
      ],
      diagrams: ['davisson-germer-setup'],
      diagramCaptions: {
        'davisson-germer-setup':
          'Davisson–Germer apparatus: accelerated electrons diffract off Ni crystal planes into a sharp constructive peak matching de Broglie λ.',
      },
      workedExamples: [
        {
          id: 'ex-5-4-1',
          title: 'Checking Davisson–Germer 54 V Peak Wavelength',
          prompt:
            'In Davisson–Germer’s experiment with Nickel ($d = 0.91\\text{ Å}$ for that reflecting set of crystal planes, glancing angle $\\theta = 65^\\circ$, order $n=1$), verify how Bragg $\\lambda = 2d\\sin\\theta$ compares with de Broglie $\\lambda \\approx 12.27/\\sqrt{54}$.',
          steps: [
            String.raw`\text{Bragg: } \lambda = 2(0.91)\sin 65^\circ = 1.82(0.9063) \approx 1.65\text{ Å}.`,
            String.raw`\text{de Broglie: } \lambda \approx \frac{12.27}{\sqrt{54}} \approx 1.67\text{ Å (matches within 1.2\%!).}`,
          ],
          finalAnswerLatex: String.raw`\lambda_{\text{Bragg}} \approx 1.65\text{ Å} \approx \lambda_{\text{de Broglie}} = 1.67\text{ Å}`,
          takeaway: 'Notice the sharp Bragg θ vs scattering angle φ=50° distinction: θ = (180°−50°)/2 = 65°.',
          isExtension: true,
        },
      ],
      traps: [
        {
          id: 'trap-5-4',
          trap: 'Plugging detector scattering angle (50°) directly as θ into nλ = 2d sinθ.',
          correction: 'In Bragg reflection, $\\theta$ is the **glancing angle** relative to the atomic plane ($2\\theta + \\phi = 180^\\circ$).',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Davisson–Germer (Ni crystal diffraction) & G. P. Thomson confirmed $\\lambda = h/p$ experimentally for electrons.',
      ],
    },
    {
      id: 'ch2-mod-5-5',
      code: '5.5',
      title: 'Standing-Wave Justification of Bohr Quantization',
      shortTitle: 'Standing Waves & mvr = nℏ',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Why did Bohr restrict angular momentum to $mvr = n\\hbar$? If an electron acts as a circular standing matter wave along circumference $2\\pi r$, constructive self-reinforcement demands an integer number of wavelengths ($2\\pi r = n\\lambda$), immediately recovering $mvr = nh/(2\\pi)$.',
      derivations: [
        {
          id: 'deriv-5-5',
          title: 'Standing Matter Wave ⇒ Bohr Angular Momentum Rule',
          steps: [
            String.raw`\text{For constructive standing wave without self-cancellation along perimeter } 2\pi r: 2\pi r = n\lambda \ (n=1,2,3,\dots).`,
            String.raw`\text{Insert de Broglie wavelength } \lambda = \frac{h}{mv}: 2\pi r = \frac{nh}{mv}.`,
            String.raw`\text{Rearrange: } mvr = n\frac{h}{2\pi} = n\hbar.`,
          ],
          conclusionLatex: String.raw`2\pi r = n\lambda \iff mvr = n\hbar`,
          condition: 'Explains why fractional n produces destructive interference; note real atoms use 3D wave functions ψ(r,θ,φ) rather than 1D rings.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-5-1',
          title: 'Electron Waves Fitting in the 4th Bohr Orbit of Hydrogen',
          prompt: 'How many complete de Broglie wavelengths fit around the $n = 4$ Bohr orbit of Hydrogen, and what is $\\lambda$ in terms of $a_0$?',
          steps: [
            String.raw`\text{Number of waves } = n = 4\text{ complete standing wavelengths.}`,
            String.raw`r_4 = 4^2 a_0 = 16\,a_0 \implies \lambda = \frac{2\pi r_4}{4} = \frac{2\pi(16 a_0)}{4} = 8\pi a_0 \ (\text{in general, } \lambda_n = 2\pi a_0 n / Z).`,
          ],
          finalAnswerLatex: String.raw`4\text{ waves};\quad \lambda = 8\pi a_0 \approx 13.3\text{ Å}`,
          takeaway: 'Along allowed Bohr shells, de Broglie wavelength grows linearly with n: λ_n = 2π a₀ n/Z.',
        },
      ],
      rapidSummary: [
        '$2\\pi r = n\\lambda \\iff mvr = n\\hbar$; exactly $n$ de Broglie waves fit in shell $n$.',
      ],
    },
    {
      id: 'ch2-mod-5-6',
      code: '5.6',
      title: "Heisenberg's Uncertainty Principle",
      shortTitle: 'Uncertainty Principle',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Werner Heisenberg (1927) proved a fundamental quantum limit: one cannot specify simultaneously both exact position and conjugate momentum component beyond $\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}$ — abolishing definite Newtonian trajectories for electrons inside atoms.',
      formulas: [
        {
          id: 'form-5-6-1',
          title: 'Position–Momentum & Position–Velocity Uncertainty Relations',
          latex: String.raw`\Delta x\,\Delta p_x \ge \frac{\hbar}{2} = \frac{h}{4\pi}, \qquad \Delta x\,\Delta v_x \ge \frac{h}{4\pi m}`,
          symbols: 'Δx: standard-deviation uncertainty in x, Δp_x = m Δv_x: momentum uncertainty along the SAME axis x',
          units: 'Δx·Δp_x in J·s; h/(4π) ≈ 5.2729 × 10⁻³⁵ J·s',
          condition: 'Applies strictly to conjugate pairs along the SAME coordinate (e.g., x with p_x; NOT x with p_y!).',
        },
      ],
      keyPoints: [
        {
          id: 'kp-5-6-1',
          text: 'CRITICAL CONCEPTUAL INSIGHT: Uncertainty is an **intrinsic property of quantum wave packets** (via Fourier duality between localization in space and spread in wave vector), NOT merely clumsy laboratory instruments!',
        },
        {
          id: 'kp-5-6-2',
          text: 'Why an electron cannot reside inside a $10^{-15}\\text{ m}$ nucleus: confining an $e^-$ to $\\Delta x \\sim 10^{-15}\\text{ m}$ forces $\\Delta p \\gtrsim 5\\times 10^{-20}\\text{ kg m/s}$ ($K > 20\\text{ MeV}$, far larger than nuclear Coulomb binding of a few MeV!).',
        },
      ],
      interactiveTool: 'uncertainty-wavepacket-explorer',
      workedExamples: [
        {
          id: 'ex-5-6-1',
          title: 'Minimum Velocity Uncertainty of Confined Atomic Electron vs. Dust Grain',
          prompt:
            'Calculate the minimum velocity uncertainty $\\Delta v_x$ if position is measured within $\\Delta x = 0.10\\text{ nm}$ ($10^{-10}\\text{ m}$) for: (a) an electron ($m_e = 9.11\\times 10^{-31}\\text{ kg}$) and (b) a $1.0\\text{ mg}$ dust grain ($10^{-6}\\text{ kg}$).',
          steps: [
            String.raw`\text{(a) Electron: } \Delta v_{\min} = \frac{h}{4\pi m_e \Delta x} = \frac{6.626\times 10^{-34}}{4\pi (9.11\times 10^{-31})(10^{-10})} \approx 5.79 \times 10^5\text{ m s}^{-1}\ (\text{huge!}).`,
            String.raw`\text{(b) Dust grain: } \Delta v_{\min} = \frac{6.626\times 10^{-34}}{4\pi (10^{-6})(10^{-10})} \approx 5.27 \times 10^{-20}\text{ m s}^{-1}\ (\text{unmeasurable!}).`,
          ],
          finalAnswerLatex: String.raw`\Delta v_{e^-} \ge 5.79 \times 10^5\text{ m s}^{-1}\text{ vs. } \Delta v_{\text{dust}} \ge 5.27 \times 10^{-20}\text{ m s}^{-1}`,
          takeaway: 'Confining an atomic electron to ~1 Å makes its velocity indeterminate by ~6×10⁵ m/s, destroying classical orbit trajectories!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 'trap-5-6-meas',
          trap: 'Blaming Heisenberg uncertainty on imperfect microscopes or observer disturbance alone.',
          correction: 'Even with ideal zero-disturbance optics, a quantum state cannot simultaneously possess sharp $\\Delta x$ and sharp $\\Delta p_x$.',
        },
        {
          id: 'trap-5-6-axes',
          trap: 'Applying Δx · Δp_y ≥ h/(4π) across perpendicular coordinates.',
          correction: 'Heisenberg’s uncertainty bound couples **conjugate same-axis pairs** ($x$ with $p_x$; $y$ with $p_y$; $z$ with $p_z$).',
        },
      ],
      rapidSummary: [
        '$\\Delta x\\Delta p_x \\ge h/(4\\pi) = \\hbar/2$; intrinsic quantum property ruling out well-defined electronic trajectories.',
      ],
    },
    {
      id: 'ch2-mod-5-7',
      code: '5.7',
      title: 'Advanced IISER Matter-Wave & Uncertainty Numericals',
      shortTitle: 'Matter-Wave & ΔxΔp Numericals',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Combined IISER problem set integrating photon-vs-electron wavelength comparisons, kinetic-energy scalings, and equality-condition uncertainty bounds.',
      workedExamples: [
        {
          id: 'ex-5-7-1',
          title: 'Equal Uncertainty Equality: Δx = Δp Relation',
          prompt: 'If the minimum uncertainty in position equals the uncertainty in linear momentum ($\\Delta x = \\Delta p_x$) for a particle of mass $m$, express its minimum velocity uncertainty $\\Delta v_x$.',
          steps: [
            String.raw`\Delta x\,\Delta p_x = \frac{h}{4\pi} \text{ with } \Delta x = \Delta p_x \implies (\Delta p_x)^2 = \frac{h}{4\pi} \implies \Delta p_x = \sqrt{\frac{h}{4\pi}}.`,
            String.raw`\Delta v_x = \frac{\Delta p_x}{m} = \frac{1}{2m}\sqrt{\frac{h}{\pi}}.`,
          ],
          finalAnswerLatex: String.raw`\Delta v_x = \frac{1}{2m}\sqrt{\frac{h}{\pi}}`,
          takeaway: 'Pure symbolic IISER favorite: set Δx = Δp = m Δv directly into Δx·Δp = h/(4π)!',
          isQuickCore: true,
        },
        {
          id: 'ex-5-7-2',
          title: 'Comparing Wavelengths of an Electron vs Photon at Identical Energy E',
          prompt: 'Compare $\\lambda_{\\text{photon}}$ and $\\lambda_{e^-}$ when both carry kinetic/photon energy $E = 100\\text{ eV}$.',
          steps: [
            String.raw`\lambda_{\text{photon}} \approx \frac{1240}{100} = 12.4\text{ nm} = 124\text{ Å}.`,
            String.raw`\lambda_{e^-} \approx \frac{12.27}{\sqrt{100}} = 1.227\text{ Å}.`,
            String.raw`\text{Hence } \frac{\lambda_{\text{photon}}}{\lambda_{e^-}} \approx 101 \ (\text{at low } E \ll m_e c^2,\ \text{photon } \lambda \gg \text{electron } \lambda).`,
          ],
          finalAnswerLatex: String.raw`\lambda_{\text{photon}} \approx 124\text{ Å} \gg \lambda_{e^-} \approx 1.23\text{ Å}`,
          takeaway: 'At equal nonrelativistic energy, massless photons carry far longer wavelength (less momentum) than massive electrons!',
          isExtension: true,
        },
        {
          id: 'ex-5-7-3',
          title: 'Thermal Neutron Wavelength at 300 K',
          prompt:
            'A neutron ($m_n = 1.675\\times 10^{-27}\\text{ kg}$) has kinetic energy $K = \\frac{3}{2} k_B T$ at $T = 300\\text{ K}$ ($k_B = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$). Find its de Broglie wavelength.',
          steps: [
            String.raw`K = 1.5(1.38\times 10^{-23})(300) = 6.21 \times 10^{-21}\text{ J}.`,
            String.raw`\lambda = \frac{6.626\times 10^{-34}}{\sqrt{2(1.675\times 10^{-27})(6.21\times 10^{-21})}} = \frac{6.626\times 10^{-34}}{4.56\times 10^{-24}} \approx 1.45\text{ Å}.`,
          ],
          finalAnswerLatex: String.raw`\lambda \approx 1.45\text{ Å}`,
          takeaway: 'Room-temperature thermal neutrons match interatomic crystal spacing (~1.5 Å), making neutron diffraction ideal for locating H nuclei!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Solve symbolic uncertainty ties by enforcing minimum product $h/(4\\pi)$ cleanly before solving for $\\Delta v$ or $\\Delta x$.',
      ],
    },
  ],
  masterSummary: [
    'de Broglie matter wave: $\\lambda = h/p = h/(mv) = h/\\sqrt{2mK}$; for accelerated electrons $\\lambda(\\text{Å}) \\approx 12.27/\\sqrt{V}$.',
    'Davisson–Germer crystal diffraction confirmed wave interference for electron beams.',
    'Standing wave condition $2\\pi r = n\\lambda$ reproduces Bohr angular momentum $mvr = n\\hbar$.',
    'Heisenberg uncertainty $\\Delta x\\Delta p_x \\ge h/(4\\pi)$ eliminates deterministic trajectories at atomic scale.',
  ],
  revisionChecklist: [
    'Compute λ from speed, KE, or accelerating voltage V and recognize relativistic caveats (v/c ≥ 0.1).',
    'Derive mvr = nℏ from circular standing-wave condition 2πr = nλ.',
    'Compute Δx_min, Δp_min, and Δv_min without mixing orthogonal axes.',
    'Explain why matter waves and uncertainty matter only at microscopic atomic/nuclear scales.',
  ],
};
