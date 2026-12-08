import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_MOLE: ChemTopicData = {
  id: 'chem-ch1-topic-05',
  number: 5,
  title: 'Mole Concept and Molar Mass',
  shortTitle: 'Mole Concept',
  priority: 'Very High',
  estimatedMinutes: 35,
  syllabusCoverage: [
    'Modern SI definition of the mole & exact Avogadro constant N_A',
    'Moles ↔ number of specified entities (n = N / N_A)',
    'Molar mass & mass-mole conversions (n = m / M)',
    'Universal 4-corner Mole Conversion Triangle',
    'Ideal-gas molar volume (PV = nRT; 22.414 L at 1 atm vs. 22.711 L at 1 bar)',
    'Constituent atom counts inside molecules',
    'Moles of cations, anions & formula units in ionic compounds',
    'Single-particle mass (M / N_A)',
    'Equal-mass vs. equal-mole vs. equal-volume comparisons',
    'Mole fraction supporting extension',
    '8+ complete IISER numericals',
  ],
  overviewSummary:
    'The mole bridges submicroscopic entities ($N$) to macroscopic laboratory mass ($m$) and gas volume ($V$) through the exact SI Avogadro constant $N_A = 6.02214076 \\times 10^{23}\\,\\mathrm{mol^{-1}}$. Mastery requires specifying the exact entity (atom, molecule, ion, electron, or formula unit) and tracking ideal-gas pressure conventions ($1\\text{ atm}$ vs. $1\\text{ bar}$).',
  modules: [
    {
      id: 'c1-t5-m1',
      code: '5.1',
      title: 'SI Definition of the Mole & Specified Elementary Entities',
      shortTitle: 'Meaning of Mole',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`The mole ($\mathrm{mol}$) is the SI base unit for **amount of substance**, defined since the 2019 SI redefinition as containing exactly $N_A = 6.02214076 \times 10^{23}$ specified elementary entities (approximate value $6.022 \times 10^{23}\,\mathrm{mol^{-1}}$ for calculations).`,
      definitions: [
        {
          term: 'Avogadro Constant ($N_A$)',
          symbol: String.raw`N_A = 6.02214076 \times 10^{23}\,\mathrm{mol^{-1}}`,
          definition: 'Exact SI proportionality constant mapping moles of specified entities to raw particle counts. Unlike dimensionless Avogadro number ($N_0$), $N_A$ carries units $\\mathrm{mol^{-1}}$.',
        },
      ],
      keyPoints: [
        { id: 't5-m1-k1', text: 'ALWAYS specify the entity! Stating "1 mole of oxygen" is ambiguous: $1\\text{ mol O atoms} = 16\\text{ g}$ ($N_A$ O atoms), whereas $1\\text{ mol } \\ce{O2}\\text{ molecules} = 32\\text{ g}$ ($2N_A$ O atoms) and $1\\text{ mol } \\ce{O3} = 48\\text{ g}$.' },
        { id: 't5-m1-k2', text: 'Valid elementary entities: atoms, molecules, ions, electrons, photons, or formula units.' },
      ],
      traps: [
        {
          id: 't5-m1-trap1',
          trap: 'Calling the mole a unit of mass rather than a unit of amount (particle-counting bundle).',
          correction: 'A mole counts $6.022 \\times 10^{23}$ entities regardless of particle mass — $1\\text{ mol } \\ce{H2}$ weighs $2\\text{ g}$, whereas $1\\text{ mol } \\ce{CO2}$ weighs $44\\text{ g}$.',
        },
      ],
    },
    {
      id: 'c1-t5-m2',
      code: '5.2',
      title: 'Moles and Number of Particles',
      shortTitle: 'Particles ↔ Moles',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Particle count $N$ scales linearly with amount $n$: $n = N / N_A$ and $N = n N_A$. Distinguish carefully between number of *molecules* and total number of constituent *atoms*.',
      formulas: [
        {
          id: 't5-m2-n-N',
          title: 'Moles–Particle Relation',
          latex: String.raw`n = \frac{N}{N_A} \iff N = n N_A`,
          symbols: String.raw`$n$: amount ($\mathrm{mol}$); $N$: particle count; $N_A \approx 6.022 \times 10^{23}\,\mathrm{mol^{-1}}$`,
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-1',
          title: 'Molecules vs. Total Atoms in 0.5 mol Water',
          prompt: String.raw`Calculate (a) the number of molecules and (b) the total number of atoms present in $0.50\text{ mol}$ of $\ce{H2O}$.`,
          formulaUsed: String.raw`N = n N_A`,
          steps: [
            String.raw`Number of $\ce{H2O}$ molecules $= 0.50 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}$ molecules.`,
            String.raw`Each $\ce{H2O}$ molecule contains $2 + 1 = 3$ atoms $\implies N_{\text{atoms}} = 3 \times 3.011 \times 10^{23}$.`,
          ],
          finalAnswerLatex: String.raw`N_{\text{molecules}} \approx \boxed{3.011 \times 10^{23}}; \qquad N_{\text{atoms}} \approx \boxed{9.033 \times 10^{23}}`,
          takeaway: 'Multiply molecule count by molecular atomicity to get total atomic count.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t5-m3',
      code: '5.3',
      title: 'Molar Mass and Mass–Mole Conversion',
      shortTitle: 'Mass ↔ Moles',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Molar mass $M$ (in $\\mathrm{g\\,mol^{-1}}$) equals the numerical value of entity mass in $\\mathrm{u}$ ($\\ce{H2O}=18$, $\\ce{CO2}=44$, $\\ce{NaCl}=58.5$, $\\ce{H2SO4}=98$, $\\ce{CaCO3}=100$, Glucose $=180\\text{ g/mol}$). Mass and moles connect via $n = m/M$.',
      formulas: [
        {
          id: 't5-m3-n-m',
          title: 'Mass–Moles Identity',
          latex: String.raw`n = \frac{m}{M}, \qquad m = n M, \qquad M = \frac{m}{n}`,
          symbols: String.raw`$m$: mass ($\mathrm{g}$); $M$: molar mass ($\mathrm{g\\,mol^{-1}}$); $n$: moles ($\mathrm{mol}$)`,
          commonMistake: String.raw`Using sample mass in kilograms with molar mass in $\mathrm{g\,mol^{-1}}$ without $\times 10^3$ conversion.`,
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-2',
          title: 'Moles & Molecules in 9 g Water',
          prompt: String.raw`Calculate the moles and number of molecules in $9.0\text{ g}$ of pure $\ce{H2O}$.`,
          steps: [
            String.raw`Molar mass $M(\ce{H2O}) = 18\text{ g mol}^{-1}$.`,
            String.raw`Moles $n = \frac{9.0}{18} = 0.50\text{ mol}$.`,
            String.raw`Molecules $N = 0.50 N_A \approx 3.011 \times 10^{23}$ molecules.`,
          ],
          finalAnswerLatex: String.raw`n = \boxed{0.50\text{ mol}}, \qquad N \approx \boxed{3.011 \times 10^{23}\text{ molecules}}`,
          takeaway: 'Half the molar mass always yields exactly $0.5 N_A$ entities.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t5-m4',
      code: '5.4',
      title: 'Complete Mole Conversion Triangle',
      shortTitle: 'Mole Triangle',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Moles ($n$) sit at the central intersection linking sample mass ($m$), particle count ($N$), and ideal-gas volume ($V$ under explicit $T, P$). Every cross-domain problem travels through $n$.',
      formulas: [
        {
          id: 't5-m4-bridge',
          title: 'Master Cross-Domain Mole Identity',
          latex: String.raw`n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{\text{gas}}}{V_m(T,P)} \implies N = \frac{m N_A}{M}, \quad m = \frac{N M}{N_A}`,
          meaning: 'Route any mass-to-particle or volume-to-mass query cleanly through the central mole hub.',
        },
      ],
      diagrams: ['universal-mole-triangle'],
      interactiveTool: 'mole-conversion-calculator',
    },
    {
      id: 'c1-t5-m5',
      code: '5.5',
      title: 'Mole Concept and Ideal-Gas Molar Volume',
      shortTitle: 'Ideal-Gas Volume',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`From $PV = nRT$, one mole of an ideal gas occupies molar volume $V_m = RT/P$. At $273.15\,\mathrm{K}$, $V_m \approx 22.414\,\mathrm{L\,mol^{-1}}$ at classical $1\,\mathrm{atm}$, whereas under modern IUPAC STP ($1\,\mathrm{bar}$), $V_m \approx 22.711\,\mathrm{L\,mol^{-1}}$.`,
      formulas: [
        {
          id: 't5-m5-ideal',
          title: 'Ideal-Gas Molar Volume',
          latex: String.raw`PV = nRT \implies V_m = \frac{RT}{P}, \qquad n = \frac{V}{V_m}`,
          symbols: String.raw`$R = 0.08206\text{ L}\cdot\text{atm}\,\mathrm{mol^{-1}\,K^{-1}} = 0.08314\text{ L}\cdot\text{bar}\,\mathrm{mol^{-1}\,K^{-1}}$`,
          condition: String.raw`Ideal gas behavior; gases ONLY (never apply $22.4\text{ L/mol}$ to liquids or solids like $\ce{H2O(l)}$!).`,
          commonMistake: String.raw`Using $22.4\text{ L/mol}$ for liquid water at $273\text{ K}$ ($1\text{ mol } \ce{H2O(l)} = 18\text{ mL}$, NOT $22.4\text{ L}$!) or forgetting $1\text{ bar} \ne 1\text{ atm}$.`,
        },
      ],
      interactiveTool: 'ideal-gas-volume-calculator',
      tables: [
        {
          title: 'Pressure–Temperature Molar Volume Conventions',
          headers: ['Standard Convention', 'Temperature ($T$)', 'Pressure ($P$)', 'Molar Volume ($V_m$)'],
          rows: [
            { cells: ['Old / Classical STP', '$273.15\\,\\mathrm{K}$ ($0\\,^\\circ\\mathrm{C}$)', '$1\\,\\mathrm{atm}$ ($101.325\\,\\mathrm{kPa}$)', '$22.414\\,\\mathrm{L\\,mol^{-1}}$'] },
            { cells: ['Modern IUPAC STP', '$273.15\\,\\mathrm{K}$ ($0\\,^\\circ\\mathrm{C}$)', '$1\\,\\mathrm{bar}$ ($100\\,\\mathrm{kPa}$)', '$22.711\\,\\mathrm{L\\,mol^{-1}}$'] },
            { cells: ['SATP (Ambient)', '$298.15\\,\\mathrm{K}$ ($25\\,^\\circ\\mathrm{C}$)', '$1\\,\\mathrm{bar}$', '$24.789\\,\\mathrm{L\\,mol^{-1}}$'] },
          ],
        },
      ],
    },
    {
      id: 'c1-t5-m6',
      code: '5.6',
      title: 'Number of Elemental Atoms Inside Molecules',
      shortTitle: 'Atoms in Molecules',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each mole of molecules yields $(n \\times \\text{subscript})$ moles of constituent atoms for that element, and summing across all elements yields total atom moles.',
      formulas: [
        {
          id: 't5-m6-elem',
          title: 'Elemental Atom Scaling inside Species XₐY_b',
          latex: String.raw`n(\text{element } X) = n_{\text{compound}} \times a_X, \qquad N_X = N_{\text{molecules}} \times a_X`,
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-3',
          title: 'Elemental Moles in 0.25 mol H₂SO₄',
          prompt: String.raw`Determine moles of H atoms, S atoms, O atoms, and total atoms in $0.25\text{ mol}$ of $\ce{H2SO4}$.`,
          steps: [
            String.raw`Subscripts in $\ce{H2SO4}$: $\mathrm{H} = 2$, $\mathrm{S} = 1$, $\mathrm{O} = 4$ (sum $= 7$ atoms/molecule).`,
            String.raw`Moles H $= 0.25 \times 2 = 0.50\text{ mol}$; Moles S $= 0.25 \times 1 = 0.25\text{ mol}$; Moles O $= 0.25 \times 4 = 1.00\text{ mol}$.`,
            String.raw`Total atom moles $= 0.50 + 0.25 + 1.00 = 0.25 \times 7 = 1.75\text{ mol}$.`,
          ],
          finalAnswerLatex: String.raw`0.50\text{ mol H},\; 0.25\text{ mol S},\; 1.00\text{ mol O} \implies \boxed{1.75\text{ mol total atoms}}`,
          takeaway: 'Multiply compound moles cleanly by each element subscript.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t5-m7',
      code: '5.7',
      title: 'Moles of Ions and Ionic Formula Units',
      shortTitle: 'Moles of Ions',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ionic compounds count by **formula units**. Upon complete aqueous dissociation, each formula unit releases discrete cations and polyatomic/monoatomic anions proportional to crystal stoichiometric indices.',
      chemicalEquations: [
        {
          id: 't5-m7-eqs',
          title: 'Complete Dissociation Equations (100% Strong Electrolyte)',
          ce: String.raw`\ce{NaCl -> Na+ + Cl-} \; (2\text{ ions}), \quad \ce{CaCl2 -> Ca^2+ + 2Cl-} \; (3\text{ ions}), \quad \ce{Al2(SO4)3 -> 2Al^3+ + 3SO4^2-} \; (5\text{ ions})`,
          note: String.raw`Assumption: calculations assume $100\%$ complete dissociation without ion-pairing.`,
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-4',
          title: 'Ion Counts in Dissociated Aluminium Sulfate',
          prompt: String.raw`$0.20\text{ mol}$ of $\ce{Al2(SO4)3}$ dissolves completely in water. Find moles of $\ce{Al^3+}$, $\ce{SO4^2-}$, total ions, and total number of ions.`,
          steps: [
            String.raw`Dissociation: $\ce{Al2(SO4)3 -> 2Al^3+ + 3SO4^2-}$.`,
            String.raw`$n(\ce{Al^3+}) = 0.20 \times 2 = 0.40\text{ mol}$; $n(\ce{SO4^2-}) = 0.20 \times 3 = 0.60\text{ mol}$.`,
            String.raw`Total ion moles $= 0.40 + 0.60 = 1.00\text{ mol ions} \implies N_{\text{ions}} = 1.00 N_A \approx 6.022 \times 10^{23}\text{ ions}$.`,
          ],
          finalAnswerLatex: String.raw`0.40\text{ mol }\ce{Al^3+},\; 0.60\text{ mol }\ce{SO4^2-} \implies \boxed{1.00\,N_A\text{ total ions}}`,
          takeaway: String.raw`Count sulfate ($\ce{SO4^2-}$) as ONE intact polyatomic ion, not 5 dissociated atoms!`,
        },
      ],
    },
    {
      id: 'c1-t5-m8',
      code: '5.8',
      title: 'Mass of an Individual Particle',
      shortTitle: 'Single-Particle Mass',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dividing molar mass $M$ (grams per $N_A$ entities) by $N_A$ yields the exact SI gram mass of ONE single atom, molecule, or formula unit.',
      formulas: [
        {
          id: 't5-m8-single',
          title: 'Mass of One Individual Entity',
          latex: String.raw`m_{\text{1 particle}} = \frac{M}{N_A} \quad (\mathrm{g})`,
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-5',
          title: 'Mass of Single ¹²C, H₂O, CO₂, and NaCl Entity',
          prompt: String.raw`Compute the mass (in grams) of one $^{12}\mathrm{C}$ atom ($M=12$) and one $\ce{H2O}$ molecule ($M=18$).`,
          steps: [
            String.raw`Single $^{12}\mathrm{C}$ atom: $m = \frac{12\,\mathrm{g\,mol^{-1}}}{6.022 \times 10^{23}\,\mathrm{mol^{-1}}} \approx 1.993 \times 10^{-23}\,\mathrm{g}$.`,
            String.raw`Single $\ce{H2O}$ molecule: $m = \frac{18}{6.022 \times 10^{23}} \approx 2.989 \times 10^{-23}\,\mathrm{g}$.`,
          ],
          finalAnswerLatex: String.raw`m(^{12}\mathrm{C}) \approx \boxed{1.993 \times 10^{-23}\,\mathrm{g}}, \quad m(\ce{H2O}) \approx \boxed{2.989 \times 10^{-23}\,\mathrm{g}}`,
          takeaway: String.raw`Single atoms/molecules always weigh $\sim 10^{-23}$ to $10^{-22}\text{ g}$.`,
        },
      ],
    },
    {
      id: 'c1-t5-m9',
      code: '5.9',
      title: 'Equal Mass and Equal Mole Comparisons',
      shortTitle: 'Mass vs Mole Ratios',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`High-frequency IISER question pattern: for **equal masses** ($m_1 = m_2$), the lighter molar-mass substance has MORE moles and MORE molecules ($n_1/n_2 = M_2/M_1$). For **equal moles**, molecule counts match, while mass scales as $m_1/m_2 = M_1/M_2$.`,
      formulas: [
        {
          id: 't5-m9-eqm',
          title: 'Equal-Mass & Equal-Mole Inverse Relations',
          latex: String.raw`m_1 = m_2 \implies \frac{n_1}{n_2} = \frac{N_1}{N_2} = \frac{M_2}{M_1}; \qquad n_1 = n_2 \implies \frac{m_1}{m_2} = \frac{M_1}{M_2}`,
          commonMistake: String.raw`Assuming $10\text{ g}$ of $\ce{O2}$ and $10\text{ g}$ of $\ce{O3}$ have different numbers of oxygen ATOMS — BOTH contain $10/16 = 0.625\text{ mol}$ of O atoms!`,
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-6',
          title: 'Allotrope Trap: Equal Mass of O₂ vs. O₃ vs. O Atoms',
          prompt: String.raw`Compare the number of molecules and oxygen atoms in $48\text{ g}$ $\ce{O2}$ vs. $48\text{ g}$ $\ce{O3}$.`,
          steps: [
            String.raw`Molecules: $n(\ce{O2}) = 48/32 = 1.5\text{ mol}$; $n(\ce{O3}) = 48/48 = 1.0\text{ mol}$. $\ce{O2}$ has $1.5\times$ as many molecules!`,
            String.raw`Oxygen Atoms: $\ce{O2}$ contains $1.5 \times 2 = 3.0\text{ mol O atoms}$; $\ce{O3}$ contains $1.0 \times 3 = 3.0\text{ mol O atoms}$ — IDENTICAL because $m_{\text{sample}} / 16 = 48 / 16 = 3.0$!`,
          ],
          finalAnswerLatex: String.raw`N_{\text{molecules}}(\ce{O2} : \ce{O3}) = \boxed{3:2}, \qquad N_{\text{O atoms}}(\ce{O2} : \ce{O3}) = \boxed{1:1}`,
          takeaway: 'Equal masses of pure allotropes ALWAYS contain equal total numbers of atoms of that element!',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t5-m10',
      code: '5.10',
      title: 'Mole Fraction (Supporting Mixture Extension)',
      shortTitle: 'Mole Fraction',
      priority: 'Core',
      estimatedMinutes: 2,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'Mole fraction $x_i$ measures the dimensionless fraction of total moles belonging to component $i$ in any solution or gas mixture, independent of temperature.',
      formulas: [
        {
          id: 't5-m10-x',
          title: 'Mole Fraction Identity',
          latex: String.raw`x_i = \frac{n_i}{\sum_j n_j}, \qquad \sum_i x_i = 1`,
          units: 'Dimensionless ($0 \\le x_i \\le 1$)',
        },
      ],
      workedExamples: [
        {
          id: 't5-ex-7',
          title: 'Two-Component Gas Mixture Mole Fraction',
          prompt: String.raw`A cylinder holds $14\text{ g}$ $\ce{N2}$ and $32\text{ g}$ $\ce{O2}$. Find the mole fractions $x_{\ce{N2}}$ and $x_{\ce{O2}}$.`,
          steps: [
            String.raw`$n(\ce{N2}) = 14/28 = 0.50\text{ mol}$; $n(\ce{O2}) = 32/32 = 1.00\text{ mol}$.`,
            String.raw`Total moles $= 0.50 + 1.00 = 1.50\text{ mol}$.`,
            String.raw`$x_{\ce{N2}} = 0.50/1.50 = 1/3 \approx 0.333$; $x_{\ce{O2}} = 1.00/1.50 = 2/3 \approx 0.667$.`,
          ],
          finalAnswerLatex: String.raw`x_{\ce{N2}} = \boxed{0.333}, \quad x_{\ce{O2}} = \boxed{0.667} \quad (x_{\ce{N2}} + x_{\ce{O2}} = 1)`,
          takeaway: 'Mole fraction is strictly temperature-independent and dimensionless.',
        },
      ],
    },
    {
      id: 'c1-t5-m11',
      code: '5.11',
      title: 'Advanced IISER Mole Concept Numericals',
      shortTitle: '8 IISER Numericals',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Complete worked numerical archive spanning mass-to-particle, particle-to-mass, elemental atoms in polyatomics, ionic counts, gas-volume conversions, and multistep comparisons.',
      workedExamples: [
        {
          id: 't5-ex-8',
          title: '1 · Mass-to-Particle + Oxygen Atom Count in Glucose',
          prompt: String.raw`Calculate the number of molecules and total oxygen atoms in $18\text{ g}$ of glucose ($\ce{C6H12O6}$, $M = 180\text{ g/mol}$).`,
          assumptions: [String.raw`Use $N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$`],
          steps: [
            String.raw`$n = m/M = 18/180 = 0.10\text{ mol}$.`,
            String.raw`Molecules $= 0.10 \times 6.022 \times 10^{23} = 6.022 \times 10^{22}$ molecules.`,
            String.raw`O atoms $= 6 \times 6.022 \times 10^{22} = 3.613 \times 10^{23}$ atoms.`,
          ],
          finalAnswerLatex: String.raw`N_{\text{molecules}} = \boxed{6.022 \times 10^{22}}, \qquad N_{\mathrm{O}} = \boxed{3.613 \times 10^{23}}`,
          takeaway: 'Track entity level carefully at every multiplication step.',
        },
        {
          id: 't5-ex-9',
          title: '2 · Particle-to-Mass Reverse Calculation',
          prompt: String.raw`Find the mass of $3.011 \times 10^{22}$ molecules of $\ce{CO2}$ ($M = 44\text{ g/mol}$).`,
          steps: [
            String.raw`$n = \frac{N}{N_A} = \frac{3.011 \times 10^{22}}{6.022 \times 10^{23}} = 0.050\text{ mol}$.`,
            String.raw`$m = n M = 0.050 \times 44 = 2.20\text{ g}$.`,
          ],
          finalAnswerLatex: String.raw`m(\ce{CO2}) = \boxed{2.20\text{ g}}`,
          takeaway: 'Divide particle count by $N_A$ first before multiplying by $M$.',
        },
        {
          id: 't5-ex-10',
          title: '3 · Maximum Molecules Among Equal Masses Shortcut',
          prompt: String.raw`Which $1\text{ g}$ sample contains the maximum number of molecules: $\ce{CO2}$, $\ce{N2}$, $\ce{H2}$, or $\ce{CH4}$?`,
          steps: [
            String.raw`For equal mass $m = 1\text{ g}$, $n = 1/M \implies$ smallest molar mass $M$ yields largest moles!`,
            String.raw`$M(\ce{CO2})=44$, $M(\ce{N2})=28$, $M(\ce{CH4})=16$, $M(\ce{H2})=2\text{ g/mol}$.`,
          ],
          finalAnswerLatex: String.raw`\boxed{1\text{ g }\ce{H2}} \; (n = 0.5\text{ mol, maximum molecules})`,
          takeaway: 'Lowest molar mass always wins equal-mass molecule-count comparisons.',
        },
        {
          id: 't5-ex-11',
          title: '4 · Gas Volume to Electrons Count (Multistep IISER)',
          prompt: String.raw`Find total valence electrons in $4.4828\text{ L}$ of $\ce{CH4(g)}$ at $273.15\text{ K}, 1\text{ atm}$ ($V_m = 22.414\text{ L/mol}$).`,
          steps: [
            String.raw`$n(\ce{CH4}) = \frac{4.4828}{22.414} = 0.20\text{ mol}$.`,
            String.raw`One $\ce{CH4}$ molecule contains $6 + 4(1) = 10$ total electrons ($8$ valence electrons).`,
            String.raw`Total valence electrons $= 0.20 \times 8 \times N_A = 1.60 N_A \approx 9.635 \times 10^{23}$.`,
          ],
          finalAnswerLatex: String.raw`N_{\text{valence } e^-} = 1.60\,N_A \approx \boxed{9.635 \times 10^{23}}`,
          takeaway: String.raw`Even electrons can be treated cleanly as counted entities ($1.6\text{ mol}$ of valence electrons).`,
        },
      ],
    },
  ],
  masterSummary: [
    String.raw`Universal bridge: $n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{\text{ideal gas}}}{RT/P}$.`,
    String.raw`STP caution: $V_m = 22.414\text{ L/mol}$ at $1\text{ atm}$ vs. $22.711\text{ L/mol}$ at $1\text{ bar}$ ($273.15\text{ K}$).`,
    String.raw`Single-entity gram mass $= M/N_A$; for equal sample masses, particle count varies inversely with molar mass ($n_1/n_2 = M_2/M_1$).`,
  ],
  revisionChecklist: [
    'Can convert fluently across mass (g), moles (mol), molecules, constituent atoms, ions, and gas volume.',
    String.raw`Never applies $22.4\text{ L/mol}$ to liquids/solids or forgets to specify the exact counted entity.`,
    'Can compute single-particle mass and equal-mass comparison ratios in seconds.',
  ],
};
