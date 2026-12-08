import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_ELECTRODE_PROCESSES: ChemTopicData = {
  id: 'ch9-topic-05',
  number: 5,
  title: 'Redox Reactions & Electrode Processes',
  shortTitle: 'Electrode Processes',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (5.1–5.5)',
  syllabusCoverage: [
    'Direct Vessel Heat Dissipation vs Indirect Galvanic Electron Separation (Daniell Cell)',
    'Anode vs Cathode Polarity (LOAN), Salt Bridge Ion Migration & IUPAC Cell Notation',
    'Standard Hydrogen Electrode (SHE = 0.00 V) & Electrochemical Series Strength Rankings',
    'Cell EMF E°_cell = E°_cathode − E°_anode, Gibbs Link Δ_r G° = −nFE° & Intensive Invariance',
    'Predicting Reaction Spontaneity, Metal–Acid H₂ Evolution & Disproportionation via E°',
  ],
  overviewSummary:
    'Connects thermodynamic electron transfer cleanly to galvanic electrode design—mastering Daniell cell polarity (LOAN), salt bridge neutrality, Electrochemical Series oxidising/reducing rankings, and standard cell potential calculations.',
  modules: [
    {
      id: 'mod-9-5-1',
      code: '5.1',
      title: 'Direct Heat Release vs Indirect Galvanic Cell (Daniell Cell Electron Separation)',
      shortTitle: 'Daniell Cell & Salt Bridge',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dropping $\\ce{Zn}$ directly inside $\\ce{CuSO4}$ wastes $\\Delta G$ cleanly as **heat**, whereas physically separating two **redox couples ($\\ce{Zn^{2+}/Zn}$ and $\\ce{Cu^{2+}/Cu}$)** linked via external metallic wire and internal **salt bridge ($\\ce{KCl, KNO3, NH4NO3}$ agar-agar)** harvests useful electrical work ($\\mathbf{E^\\circ_{\\text{cell}} = 1.10\\text{ V}}$)!',
      diagrams: ['daniell-cell-electrode-map'],
      interactiveTool: 'daniell-electrode-emf-lab',
      keyPoints: [
        {
          id: 'kp-9-5-1a',
          text: '**Two Salt-Bridge Rules:** (1) Completes internal ionic circuit without liquid mixing — **anions migrate toward Anode** (neutralizing rising $+\\text{Zn}^{2+}$), **cations migrate toward Cathode** (replacing consumed $\\text{Cu}^{2+}$); (2) Electrolyte ions must have **nearly equal ionic mobility ($t_+ \\approx t_-$, like $\\text{K}^+$ and $\\text{Cl}^- / \\text{NO}_3^-$)** and ZERO precipitation with half-cell ions (NEVER $\\text{KCl}$ in an $\\text{Ag}^+$ cell because $\\ce{AgCl}\\downarrow$)!',
        },
      ],
      rapidSummary: [
        'LOAN Mnemonic (Galvanic): Left = Oxidation = Anode = Negative (−); electrons flow externally Anode → Cathode while current flows Cathode → Anode!',
      ],
    },
    {
      id: 'mod-9-5-2',
      code: '5.2',
      title: 'IUPAC Cell Notation, Phase Boundaries & Standard Hydrogen Electrode ($0.00\\text{ V}$)',
      shortTitle: 'Cell Notation & SHE',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'IUPAC notation locks **Oxidation Anode on Left** and **Reduction Cathode on Right** separated by phase borders (`|`) and salt bridge (`||`): **$\\ce{Zn(s) | Zn^{2+}(aq, 1 M) || Cu^{2+}(aq, 1 M) | Cu(s)}$**, calibrated universally against **SHE ($\\ce{Pt(s) | H2(g, 1 bar) | H+(aq, 1 M)}$, $E^\\circ \\equiv 0.00\\text{ V}$ at all $T$)**!',
      rapidSummary: [
        'Whenever neither Ox nor Red of a couple is a solid metal (e.g. Fe³⁺/Fe²⁺ or H⁺/H₂ or Cl₂/Cl⁻), insert an inert Pt(s) electrode!',
      ],
    },
    {
      id: 'mod-9-5-3',
      code: '5.3',
      title: 'Standard Electrode Potentials & The Electrochemical Series Strength Rules',
      shortTitle: 'Electrochemical Series',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Tabulated IUPAC potentials ($E^\\circ$) ALWAYS represent **Reduction Potentials ($\\text{Ox} + ne^- \\to \\text{Red}$)**: **MORE positive $E^\\circ$** signals a ferocious **Oxidizing Agent** ($\\ce{F2} = +2.87\\text{ V}$, $\\ce{MnO4-} = +1.51\\text{ V}$), while **MORE negative $E^\\circ$** marks a fierce **Reducing Agent** ($\\ce{Li} = -3.05\\text{ V}$, $\\ce{K} = -2.93\\text{ V}$, $\\ce{Zn} = -0.76\\text{ V}$)!',
      tables: [
        {
          title: 'Key NCERT $E^\\circ_{\\text{red}}$ Benchmarks ($298\\text{ K}, 1\\text{ M}, 1\\text{ bar}$)',
          headers: ['Reduction Half-Reaction Couple', '$E^\\circ$ (V)', 'Primary Chemical Behaviour'],
          rows: [
            { cells: ['$\\ce{F2(g) + 2e- -> 2F-(aq)}$', '$+2.87$', '**Strongest Oxidizing Agent** ($\\text{F}^-$ ultra-weak reductant!)'] },
            { cells: ['$\\ce{MnO4- + 8H+ + 5e- -> Mn^{2+} + 4H2O}$', '$+1.51$', 'Powerful acidic oxidant (oxidizes $\\text{Cl}^-$ too!)'] },
            { cells: ['$\\ce{Ag+(aq) + e- -> Ag(s)}$', '$+0.80$', 'Copper ($+0.34$) displaces $\\text{Ag}^+$; inert vs dil. HCl'] },
            { cells: ['$\\ce{Cu^{2+}(aq) + 2e- -> Cu(s)}$', '$+0.34$', 'Positive $E^\\circ \\implies$ **cannot liberate $\\text{H}_2$ from dil. HCl**!'] },
            { cells: ['$\\ce{2H+(aq) + 2e- -> H2(g)}$ (SHE)', '**$0.00$**', 'Universal zero pivot separating $\\text{H}_2$-liberating metals ($E^\\circ < 0$)'] },
            { cells: ['$\\ce{Zn^{2+}(aq) + 2e- -> Zn(s)}$', '$-0.76$', 'Galvanic anode; reduces $\\text{H}^+$ to $\\text{H}_2$ and $\\text{Cu}^{2+}$ to Cu'] },
            { cells: ['$\\ce{Li+(aq) + e- -> Li(s)}$', '$-3.05$', '**Strongest Aqueous Reducing Agent** (huge tiny-ion hydration!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Positive E° (> 0) species stay reduced cleanly over H₂: Cu, Ag, Au, Pt DO NOT liberate H₂ gas from dilute HCl/H₂SO₄!',
        'Note Cu dissolves ONLY in oxidizing acids like HNO₃ or hot conc. H₂SO₄ (oxidized by NO₃⁻/SO₄²⁻, NEVER H⁺)!',
      ],
    },
    {
      id: 'mod-9-5-4',
      code: '5.4',
      title: 'Standard EMF ($E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cath}} - E^\\circ_{\\text{an}}$) & Intensive Invariance',
      shortTitle: 'E°_cell & Intensive Rule',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Using pure IUPAC **reduction potentials** directly gives **$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$** and **$E^\\circ_{\\text{cell}} > 0 \\iff \\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} < 0$ (spontaneous)**: crucially, because $E^\\circ = -\\Delta G^\\circ / (nF)$, **$E^\\circ$ IS INTENSIVE AND NEVER SCALES WITH EQUATION COEFFICIENTS!**',
      formulas: [
        {
          id: 'f-9-5-4',
          title: 'Cell Potential, Gibbs Work & Intensive Additivity Warning (Latimer Trap)',
          latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{R}} - E^\\circ_{\\text{L}}, \\qquad \\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}, \\qquad E^\\circ_3 = \\frac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2}',
          symbols: '$F = 96485 \\approx 96500\\text{ C mol}^{-1}$; multiplying $\\ce{Cu^{2+} + 2e- -> Cu}$ by $2$ leaves $E^\\circ = +0.34\\text{ V}$ unchanged! When combining two SAME-SIDE reduction steps into a third ($\\text{Fe}^{3+}\\to \\text{Fe}$), **ALWAYS ADD $\\Delta G^\\circ = -nFE^\\circ$, NEVER add $E^\\circ$ directly**!',
        },
      ],
      traps: [
        {
          id: 't-9-5-4',
          trap: 'Doubling $E^\\circ$ when scaling a half-reaction by $2$, OR simply adding $E^\\circ_1 + E^\\circ_2$ to find $E^\\circ(\\ce{Cu^{2+}/Cu})$ from $\\ce{Cu^{2+}/Cu+}$ and $\\ce{Cu+/Cu}$.',
          correction: '1) Standard cell potentials $E^\\circ$ NEVER multiply by coefficients (Intensive!); 2) For multistep **same-direction** potentials, convert via **$n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$** (e.g. $\\text{Fe}^{3+}\\to \\text{Fe}$: $3 E^\\circ_3 = 1(+0.77) + 2(-0.44) = -0.11 \\implies E^\\circ_3 = \\mathbf{-0.037\\text{ V}}$)!',
        },
      ],
      rapidSummary: [
        'NEVER multiply E° when balancing e⁻! ALWAYS use ΔG° = −nFE° when fusing consecutive reductions cleanly.',
      ],
    },
    {
      id: 'mod-9-5-5',
      code: '5.5',
      title: 'Predicting Disproportionation ($\\Delta E^\\circ > 0$) & Thermodynamic EMF Applications',
      shortTitle: 'E° Disproportionation Check',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'An intermediate oxidation state species $M^{n+}$ spontaneously **disproportionates** in water if and only if **$E^\\circ_{\\text{right (reduction)}} > E^\\circ_{\\text{left (oxidation)}}$** — immediately proving why **$\\ce{Cu+}$ ($+0.52 > +0.15\\text{ V}$) disproportionates cleanly ($2\\ce{Cu+ -> Cu^{2+} + Cu}$)**!',
      workedExamples: [
        {
          id: 'ex-9-5-5',
          title: 'Testing $\\ce{Cu+(aq)}$ Disproportionation Spontaneity Using Latimer Potentials',
          prompt:
            'Given $\\ce{Cu^{2+} + e- -> Cu+}$ ($E^\\circ_1 = +0.15\\text{ V}$) and $\\ce{Cu+ + e- -> Cu}$ ($E^\\circ_2 = +0.52\\text{ V}$), compute $E^\\circ_{\\text{cell}}$ and $\\Delta_r G^\\circ$ for $2\\ce{Cu+(aq) -> Cu^{2+}(aq) + Cu(s)}$.',
          steps: [
            'Write both half-cells as **Reduction Cathode ($\\ce{Cu+/Cu}$, $E^\\circ = +0.52\\text{ V}$)** vs **Oxidation Anode ($\\ce{Cu^{2+}/Cu+}$, $E^\\circ = +0.15\\text{ V}$)**.',
            '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cath}} - E^\\circ_{\\text{an}} = (+0.52) - (+0.15) = \\mathbf{+0.37\\text{ V} > 0}$!',
            'With $n = 1$ mole electron transferred per $2\\ce{Cu+}$ balanced: $\\Delta_r G^\\circ = -1 \\times 96485 \\times 0.37 / 1000 = \\mathbf{-35.7\\text{ kJ/mol} < 0}$ $\\implies$ spontaneous disproportionation!',
          ],
          finalAnswerLatex: 'E^\\circ_{\\text{cell}} = +0.37\\text{ V} \\; (> 0), \\qquad \\Delta_r G^\\circ = -35.7\\text{ kJ/mol}',
          takeaway: 'Frost/Latimer rule in 3 seconds: **If $E^\\circ_{\\text{right}} > E^\\circ_{\\text{left}}$ across an intermediate state, disproportionation is spontaneous!**',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Latimer check: Cu⁺ sits between +0.15 V (left) and +0.52 V (right) → E°_right > E°_left → Cu⁺ disproportionates cleanly in water!',
      ],
    },
  ],
  masterSummary: [
    'Daniell Cell (Zn | Zn²⁺ || Cu²⁺ | Cu) harvests redox ΔG via salt bridge & external e⁻ flow (LOAN anode −, cathode +, +1.10 V).',
    'Higher reduction potential E° = stronger oxidizing agent (F₂ +2.87 V); Lower/negative E° = stronger reducing agent (Li −3.05 V).',
    'E° is INTENSIVE (never multiply coefficients!); use ΔG° = −nFE° for multi-step Latimer fusion & check E°_right > E°_left for disproportionation.',
  ],
  revisionChecklist: [
    'Draw complete Daniell cell noting e⁻ flow, current flow, and salt bridge anion/cation migration directions.',
    'Explain why E°_cell stays invariant on doubling a chemical equation (unlike ΔG°).',
    'Use E°_right − E°_left > 0 cleanly to predict Cu⁺ disproportionation vs Fe²⁺ stability.',
  ],
};
