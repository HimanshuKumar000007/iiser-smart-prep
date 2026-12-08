import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_THERMO_TERMS: ChemTopicData = {
  id: 'ch7-topic-01',
  number: 1,
  title: 'Thermodynamic Terms',
  shortTitle: 'Thermodynamic Terms',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (1.1–1.5)',
  syllabusCoverage: [
    'System, surroundings & boundaries: Open, Closed & Isolated distinctions',
    'State of a system, state functions (U, H, S, G, P, V, T) vs path functions (q, w)',
    'Intensive vs Extensive properties & why heat capacity C vs C_m differ',
    'Isothermal, Adiabatic, Isochoric, Isobaric, Cyclic & Reversible vs Irreversible processes',
    'Internal energy (U) modes, mechanical work w = −P_ext ΔV & IUPAC vs Physics signs',
  ],
  overviewSummary:
    'Establishes the foundational language of chemical thermodynamics—distinguishing open/closed/isolated boundaries, mass-independent intensive ratios, exact path-independent state differentials, and IUPAC chemistry work sign conventions.',
  modules: [
    {
      id: 'mod-7-1-1',
      code: '1.1',
      title: 'System, Surroundings & Boundary Classification (Open, Closed, Isolated)',
      shortTitle: 'System & Boundaries',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Macroscopic thermodynamics divides the entire universe into two complementary domains separated by a real or imaginary **boundary**: the **System** under observation and the **Surroundings** interacting across that boundary (**Universe = System + Surroundings**).',
      diagrams: ['system-types-and-properties'],
      tables: [
        {
          title: 'The Three Classes of Thermodynamic Systems',
          headers: ['System Type', 'Matter Exchange', 'Energy (Heat/Work) Exchange', 'Laboratory Examples'],
          rows: [
            { cells: ['**Open System**', '**Allowed**', '**Allowed**', 'Open beaker reaction, living organisms, boiling water in uncovered pan'] },
            { cells: ['**Closed System**', '**Forbidden**', '**Allowed** (conducting wall)', 'Sealed glass bulb reactants, gas in movable cylinder with diathermal walls'] },
            { cells: ['**Isolated System**', '**Forbidden**', '**Forbidden** (insulated adiabatic)', 'Ideal coffee thermos flask, sealed adiabatic **Universe**'] },
          ],
        },
      ],
      rapidSummary: [
        'Universe = System + Surroundings; walls can be rigid/flexible and diathermal (conducting)/adiabatic (insulating).',
        'Closed system exchanges energy (heat/work) ONLY, never matter; isolated exchanges neither matter nor energy.',
      ],
    },
    {
      id: 'mod-7-1-2',
      code: '1.2',
      title: 'State Variables, State Functions vs Path Functions & Exact Differentials',
      shortTitle: 'State vs Path Functions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**State functions** ($P, V, T, n, U, H, S, G$) depend strictly on initial and final states (**zero net change over any closed cycle**: $\\oint dX = 0$), whereas **Path functions** ($q$ and $w$) depend entirely on how the change is executed.',
      keyPoints: [
        {
          id: 'kp-7-1-2a',
          text: '**Mathematical Test for State Function:** State changes write $\\Delta U = U_2 - U_1$ (exact differential $dU$); path quantities write only $q$ and $w$ (inexact $\\delta q, \\delta w$ — **never write $\\Delta q$ or $\\Delta w$**!).',
        },
        {
          id: 'kp-7-1-2b',
          text: '**Classic Combined Paradox:** Neither $q$ nor $w$ is a state function individually, YET their algebraic sum **$q + w = \\Delta U$** IS strictly a state function (and $q_P = \\Delta H$, $q_V = \\Delta U$ become state functions once path constraints $P=\\text{const}$ or $V=\\text{const}$ are locked!).',
        },
      ],
      rapidSummary: [
        'State functions (P, V, T, U, H, S, G) satisfy ∮ dX = 0 over any cyclic process.',
        'Path functions q and w vary wildly between reversible and irreversible steps, while (q + w) stays constant.',
      ],
    },
    {
      id: 'mod-7-1-3',
      code: '1.3',
      title: 'Intensive vs Extensive Properties & The Sample-Partitioning Test',
      shortTitle: 'Intensive vs Extensive',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Extensive properties** scale proportionally with quantity of matter ($m, V, U, H, S, G, C$), whereas **Intensive properties** stay identical regardless of sample size ($T, P, \\rho, c, C_m, E^\\circ_{\\text{cell}}, K$) — and the **ratio of any two extensive properties is ALWAYS intensive**!',
      interactiveTool: 'thermo-property-classifier-lab',
      tables: [
        {
          title: 'Intensive vs Extensive Classification & Favorite Exam Traps',
          headers: ['Extensive (Depends on Size/Moles)', 'Intensive (Size-Independent Ratio / Field)', 'Watch-Out Rule'],
          rows: [
            { cells: ['Mass ($m$), Volume ($V$), Moles ($n$)', 'Density ($\\rho = m/V$), Molar Vol ($V_m = V/n$)', 'Extensive $\\div$ Extensive = **Intensive**'] },
            { cells: ['**$U, H, S, G$** (Total $\\text{kJ}$)', 'Molar $U_m, H_m, S_m, G_m$, $\\Delta_r G^\\circ$ per mol rxn', 'Partitioning a vessel cuts $V, U$ in half, NOT $T, P, \\rho$'] },
            { cells: ['**Heat Capacity ($C$)** ($\\text{J/K}$)', '**Specific heat ($c$)** & **Molar heat capacity ($C_m$)**', '**Trap:** $C = n C_m$ is extensive, while $c$ & $C_m$ are intensive!'] },
            { cells: ['$\\Delta G^\\circ$ for full scaled equation', 'Cell EMF ($E^\\circ$), Viscosity, Surface Tension, $K$', 'Doubling cell equation doubles $n$ and $\\Delta G^\\circ$, leaving **$E^\\circ$ unchanged**!'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-7-1-3',
          trap: 'Calling **Heat Capacity ($C$)** intensive like specific heat, OR thinking **$E^\\circ_{\\text{cell}}$** doubles when a reaction is multiplied by $2$.',
          correction: '1) Total Heat Capacity $C = q/\\Delta T = n C_m$ scales linearly with mass (**EXTENSIVE**), while Specific heat $c$ and Molar $C_m$ are **INTENSIVE**! 2) $\\Delta G^\\circ = -nFE^\\circ$ doubles with stoichiometry so $E^\\circ = -\\Delta G^\\circ/(nF)$ cancels $n$, keeping **$E^\\circ$ strictly INTENSIVE**!',
        },
      ],
      rapidSummary: [
        'Slice the system cleanly in half: properties that halve are EXTENSIVE (V, m, n, U, H, S, G, C); properties unchanged are INTENSIVE (T, P, ρ, C_m, c, E°, μ, K).',
        'Ratio of two extensive properties (m/V = ρ, C/n = C_m, ΔG°/nF = −E°) is ALWAYS intensive.',
      ],
    },
    {
      id: 'mod-7-1-4',
      code: '1.4',
      title: 'Thermodynamic Processes & Reversible vs Irreversible Equilibrium',
      shortTitle: 'Processes & Reversibility',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **reversible process** proceeds infinitely slowly ($dP \\to 0,\\;dT \\to 0$) staying in **continuous thermodynamic equilibrium** at every instant, whereas all real finite-speed processes occur irreversibly across a finite driving gradient.',
      tables: [
        {
          title: 'Five Process Constraints & Ideal Gas Consequences',
          headers: ['Process Name', 'Constraint Fixed', 'Immediate Simplification (Ideal Gas)'],
          rows: [
            { cells: ['**Isothermal**', '$T = \\text{const}\\;(\\Delta T = 0)$', '$\\Delta U = 0$ & $\\Delta H = 0$; hence $q = -w$'] },
            { cells: ['**Adiabatic**', '$q = 0$ (no heat crosses wall)', '$\\Delta U = w$ (expansion cools $T_2 < T_1$; compression heats $T_2 > T_1$)'] },
            { cells: ['**Isochoric**', '$V = \\text{const}\\;(\\Delta V = 0)$', '$w = 0 \\implies \\Delta U = q_V$'] },
            { cells: ['**Isobaric**', '$P = \\text{const}\\;(\\Delta P = 0)$', '$q_P = \\Delta H$; $w = -P\\Delta V = -\\Delta n_g RT$'] },
            { cells: ['**Cyclic**', 'Final State = Initial State', '$\\Delta U = \\Delta H = \\Delta S = \\Delta G = 0$, hence $q_{\\text{net}} = -w_{\\text{net}}$'] },
          ],
        },
      ],
      rapidSummary: [
        'Reversible: quasi-static, driving force infinitesimal, system always matches external P & T, yields MAXIMUM expansion work.',
        'Isothermal ideal gas ALWAYS locks ΔU = ΔH = 0; Isochoric locks w = 0; Adiabatic locks q = 0.',
      ],
    },
    {
      id: 'mod-7-1-5',
      code: '1.5',
      title: 'Internal Energy ($U$), Mechanical $PV$-Work & IUPAC Chemistry Sign Convention',
      shortTitle: 'IUPAC Sign Convention',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Internal energy ($U$) sums all microscopic translational, rotational, vibrational, electronic, and intermolecular energies (never bulk kinetic/potential motion of the container!); under **IUPAC Chemistry**, ANY energy **entering** the system ($q$ absorbed OR compression $w$ done ON system) is **POSITIVE**.',
      formulas: [
        {
          id: 'f-7-1-5',
          title: 'Mechanical PV-Work in IUPAC Chemistry vs Physics',
          latex: 'w = -\\int_{V_1}^{V_2} P_{\\text{ext}}\\,dV \\;\\;\\xrightarrow{P_{\\text{ext}}=\\text{const}}\\;\\; w = -P_{\\text{ext}}\\,\\Delta V = -P_{\\text{ext}}(V_2 - V_1)',
          symbols: 'Expansion ($V_2 > V_1$): **$w < 0$** (work done **by** system); Compression ($V_2 < V_1$): **$w > 0$** (work done **on** system)',
          units: '$1\\text{ L}\\cdot\\text{atm} = 101.325\\text{ J}$, $1\\text{ L}\\cdot\\text{bar} = 100\\text{ J}$',
          condition: 'Caution: Physics courses define $\\Delta U = Q - W_{\\text{by}}$ ($W_{\\text{by}} = +P\\,dV$); NCERT Chemistry uses $\\Delta U = q + w$ universally!',
        },
      ],
      traps: [
        {
          id: 't-7-1-5',
          trap: 'Substituting Physics $+P_{\\text{ext}}\\Delta V$ inside Chemistry $\\Delta U = q + w$, OR mixing up $1\\text{ L}\\cdot\\text{bar}$ vs $1\\text{ L}\\cdot\\text{atm}$.',
          correction: '1) Always anchor signs to the **System’s bank balance**: energy coming IN is `$+$` ($q>0$ heat absorbed, $w>0$ compression), going OUT is `$-$` ($q<0$ heat released, $w<0$ expansion)! 2) $1\\text{ L}\\cdot\\text{bar} = \\mathbf{100\\text{ J}}$ while $1\\text{ L}\\cdot\\text{atm} = \\mathbf{101.325\\text{ J}}$.',
        },
      ],
      rapidSummary: [
        'Chemistry IUPAC First Law: ΔU = q + w, where w = −∫ P_ext dV (Expansion → w < 0; Compression → w > 0).',
        'Internal energy U excludes macroscopic translational KE or gravitational PE of the whole cylinder.',
      ],
    },
  ],
  masterSummary: [
    'Open (matter+energy), Closed (energy only), Isolated (neither). State functions (U,H,S,G,P,V,T) depend only on endpoints; q & w are path functions.',
    'Extensive properties (m, V, U, H, S, G, C) scale with moles; ratios like density, C_m, specific heat c, and E°_cell are intensive.',
    'IUPAC Chemistry sign rule: Energy entering the system (+q absorbed, +w compression) raises U: ΔU = q + w.',
  ],
  revisionChecklist: [
    'Test any unfamiliar property by conceptually splitting a sample box in half (Intensive vs Extensive).',
    'Recall zero-quantities immediately across Cyclic (ΔX=0), Isochoric (w=0), Adiabatic (q=0), and Free Expansion (w=0).',
    'Convert PV work seamlessly across L·atm (×101.325 J) and L·bar (×100 J) under IUPAC w = −P_ext ΔV.',
  ],
};
