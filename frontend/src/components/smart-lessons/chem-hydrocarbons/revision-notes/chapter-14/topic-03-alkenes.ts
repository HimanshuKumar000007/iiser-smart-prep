import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_ALKENES: ChemTopicData = {
  id: 'ch14-topic-03',
  number: 3,
  title: 'Alkenes — Structure, Stereochemistry, Preparations & Additions',
  shortTitle: 'Alkenes & Reactions',
  priority: 'Very High',
  estimatedMinutes: 26,
  recommendedModulesLabel: '7 Modules (3.1–3.7)',
  syllabusCoverage: [
    'Orbital $\\pi$-Lock, Geometry & $cis$ vs $trans$ Dipole Moment, Boiling & Melting Points',
    'Alkyne Partial Reductions: Stereoselective Lindlar ($cis$) vs $\\ce{Na/liq. NH3}$ ($trans$)',
    'Eliminations: Dehydrohalogenation (alc. $\\ce{KOH}$ Zaitsev), Vic-Dihalide ($\\ce{Zn}$) & Alcohol Dehydration',
    'Electrophilic Additions ($\\ce{HX, H2O/H+}$): Markovnikov Regioselectivity & $\\ce{C+}$ Rearrangement Trap',
    'Peroxide / Kharasch Effect (Anti-Markovnikov $\\ce{HBr}$ ONLY!) — Why $\\ce{HCl}$ & $\\ce{HI}$ Fail',
    '$\\ce{H2SO4}$ Addition, Unsaturation Tests ($\\ce{Br2/CCl4}$) & Alkene Polymerisation',
    'Baeyer’s Cold $\\ce{KMnO4}$ Dihydroxylation, Hot $\\ce{KMnO4}$ Scission & Reductive Ozonolysis',
  ],
  overviewSummary:
    'Masters stereoselective alkene synthesis (Lindlar vs Na/NH₃ and Zaitsev eliminations) plus regioselectivity control in ionic Markovnikov additions, radical Kharasch HBr reversal, and ozonolysis cleavage.',
  modules: [
    {
      id: 'mod-14-3-1',
      code: '3.1',
      title: 'Alkene $\\pi$-Bond Orbital Lock & $cis$ vs $trans$ Physical Properties',
      shortTitle: 'Alkene Geometry & Props',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Each doubly bonded carbon uses three $sp^2$ $\\sigma$-bonds ($120^\\circ$) plus one orthogonal unhybridised $p$-orbital forming a weaker **$\\pi$-bond** ($\\approx 284\\text{ kJ mol}^{-1}$ vs $347\\text{ kJ mol}^{-1}$ $\\sigma$, total $\\ce{C=C} = 681\\text{ kJ mol}^{-1}$, length $134\\text{ pm}$). Vector bond dipoles **add up** in *$cis$*-alkenes yet **cancel** in symmetric *$trans$*-alkenes!',
      tables: [
        {
          title: 'NCERT Physical Contrast: cis-But-2-ene vs trans-But-2-ene',
          headers: ['Property', 'cis-But-2-ene', 'trans-But-2-ene', 'Physical Reason'],
          rows: [
            { cells: ['Dipole Moment ($\\mu$)', '**$0.33\\text{ D}$** (Polar)', '**$\\approx 0\\text{ D}$** (Non-polar)', '$\\ce{C_{sp3}-C_{sp2}}$ vectors reinforce on one side in $cis$'] },
            { cells: ['Boiling Point', '**$277\\text{ K}$** (Higher)', '$274\\text{ K}$', 'Slightly stronger dipole–dipole attraction in liquid $cis$'] },
            { cells: ['Melting Point', '$134\\text{ K}$', '**$167\\text{ K}$** (Higher)', 'Symmetrical $trans$ packs much closer inside solid crystal'] },
          ],
        },
      ],
      rapidSummary: [
        'Rule of thumb for symmetric disubstituted alkenes: **$cis \\implies$ higher $\\mu$ and bp; $trans \\implies$ higher mp**!',
      ],
    },
    {
      id: 'mod-14-3-2',
      code: '3.2',
      title: 'Partial Alkyne Reductions: Lindlar ($cis$) vs $\\ce{Na/NH3}$ ($trans$)',
      shortTitle: 'Lindlar & Birch',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Hydrogenating an internal alkyne ($\\ce{R-C#C-R\'}$) cleanly stops at the alkene stage with opposite stereochemistries: **Lindlar’s catalyst** (palladised charcoal **$\\ce{Pd/C}$ or $\\ce{Pd/CaCO3}$ poisoned with quinoline/S compound**) delivers surface *syn*-$\\ce{H2}$ giving exclusively ***$cis$-alkene***, whereas dissolving **$\\ce{Na}$ in liquid $\\ce{NH3}$** delivers ***$trans$-alkene***!',
      diagrams: ['hc-alkene-prep-lindlar-birch'],
      diagramCaptions: {
        'hc-alkene-prep-lindlar-birch': 'Alkyne stereodivergent reductions (Lindlar vs Na/liq. NH₃) paired with E2/E1 elimination routes.',
      },
      traps: [
        {
          id: 'trap-14-3-2',
          trap: 'Using catalytic hydrogenation over unpoisoned Ni/Pt or reacting a terminal alkyne with Na/liq. $\\ce{NH3}$ expecting simple alkene without acid–base issues.',
          correction: 'Unpoisoned Pd/Ni over-reduces directly to the **alkane**; terminal alkynes react with $\\ce{Na}$ liberating $\\ce{H2}$ as sodium acetylide first!',
        },
      ],
      rapidSummary: [
        '**L**indlar = **L**ike-side (*cis*); $\\ce{Na/NH3}$ = *trans* (radical-anion electrostatic repulsion flattens to *trans* before H transfer!).',
      ],
    },
    {
      id: 'mod-14-3-3',
      code: '3.3',
      title: 'Dehydrohalogenation (Zaitsev), Vic-Dihalides & Alcohol Dehydration',
      shortTitle: 'Eliminations',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Eliminating two $\\sigma$-bonds forms a $\\pi$-bond via three classic routes: (1) **alkoxide/alcoholic KOH** ($\\beta$-dehydrohalogenation following **Zaitsev’s rule** $\\to$ most alkylated alkene); (2) **$\\ce{Zn}$ dust + $\\Delta$** on vicinal dihalides; (3) **conc. $\\ce{H2SO4}$ + heat** acid dehydration of alcohols ($3^\\circ > 2^\\circ > 1^\\circ$ via carbocations!).',
      keyPoints: [
        {
          id: 'kp-14-3-3a',
          text: '**Dehydrohalogenation Rates:** Leaving group $R-I > R-Br > R-Cl$; Substitution branching $3^\\circ > 2^\\circ > 1^\\circ$. With bulky base $\\ce{t-BuO-K+}$, elimination flips to the less hindered **Hofmann** terminal alkene!',
        },
        {
          id: 'kp-14-3-3b',
          text: '**Acid Dehydration Trap:** Protonating 3,3-dimethylbutan-2-ol generates a $2^\\circ$ carbocation that undergoes a rapid **1,2-methyl shift** to a $3^\\circ$ carbocation, yielding predominantly **2,3-dimethylbut-2-ene** (tetrasubstituted Zaitsev product)!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Acidic alcohol dehydration generates free carbocations $\\implies$ ALWAYS inspect neighbouring carbons for $1,2$-hydride/methyl rearrangement!',
      ],
    },
    {
      id: 'mod-14-3-4',
      code: '3.4',
      title: 'Markovnikov Electrophilic Addition ($\\ce{HX, H2O/H+}$) & Rearrangements',
      shortTitle: 'Markovnikov Addition',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In polar additions of $\\ce{HX}$ or $\\ce{H2O/H+}$ across an unsymmetrical alkene ($\\ce{CH3-CH=CH2}$), proton $H^+$ adds first to the carbon bearing **more hydrogens** so the positive charge sits on the **more substituted carbon ($2^\\circ$ or $3^\\circ$ carbocation)**! Reactivity runs **$\\ce{HI > HBr > HCl}$**.',
      diagrams: ['hc-alkene-markovnikov-peroxide-ozonolysis'],
      diagramCaptions: {
        'hc-alkene-markovnikov-peroxide-ozonolysis': 'Propene + HBr ionic Markovnikov vs benzoyl peroxide Kharasch radical reversal alongside reductive ozonolysis.',
      },
      interactiveTool: 'alkene-ozonolysis-markovnikov-lab',
      workedExamples: [
        {
          id: 'ex-14-3-4',
          title: 'IAT Trap: 3-Methylbut-1-ene + HCl Carbocation Shift',
          prompt: 'Predict the major product when $\\ce{(CH3)2CH-CH=CH2}$ reacts with cold aqueous/anhydrous $\\ce{HCl}$ without peroxides.',
          steps: [
            'Protonation at C-1 first gives the $2^\\circ$ carbocation $\\ce{(CH3)2CH-CH+-CH3}$.',
            'Adjacent C-3 holds a $3^\\circ$ hydrogen: fast **1,2-hydride shift** yields the far more stable $3^\\circ$ cation $\\ce{(CH3)2C+-CH2CH3}$.',
            'Nucleophilic attack by $\\ce{Cl-}$ yields **2-chloro-2-methylbutane** as major product instead of 2-chloro-3-methylbutane!',
          ],
          finalAnswerLatex: '\\ce{(CH3)2CH-CH=CH2 ->[HCl] (CH3)2C(Cl)CH2CH3} \\text{ (Major rearranged!)}',
          takeaway: 'Never blindly drop $\\ce{X-}$ onto the original alkene carbon — pause at the intermediate $\\ce{R+}$ and check for $1,2$-shifts!',
        },
      ],
      rapidSummary: [
        'Markovnikov is an electronic stability rule ($3^\\circ > 2^\\circ > 1^\\circ$ $\\ce{R+}$); groups like $\\ce{-CF3}$ reverse it via strong $-I$!',
      ],
    },
    {
      id: 'mod-14-3-5',
      code: '3.5',
      title: 'Peroxide / Kharasch Effect: Anti-Markovnikov $\\ce{HBr}$ Exclusivity',
      shortTitle: 'Peroxide (Kharasch) Effect',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In the presence of organic peroxides ($\\ce{(C6H5CO)2O2}$), **ONLY $\\ce{HBr}$** reverses its addition onto unsymmetrical alkenes giving the **anti-Markovnikov (1-bromoalkane)** product! Why? An initiating alkoxy radical pulls H from HBr, sending **$Br^\\bullet$** onto the less hindered terminal C-1 so the intermediate **secondary carbon radical** stays more stable.',
      tables: [
        {
          title: 'Thermodynamic Explanation: Why Peroxide Reversal Works ONLY for HBr',
          headers: ['Halogen Acid', 'Propagation Step 1 ($\\ce{X^. + C=C}$)', 'Propagation Step 2 ($\\ce{R^. + H-X}$)', 'Outcome'],
          rows: [
            { cells: ['$\\ce{HCl}$', 'Exothermic ($\\Delta H < 0$)', '**Endothermic** ($\\ce{H-Cl}$ $431\\text{ kJ/mol}$ too strong!)', '**Fails** $\\to$ Stays Markovnikov!'] },
            { cells: ['$\\ce{HBr}$', '**Exothermic** ($-42\\text{ kJ}$)', '**Exothermic** ($-25\\text{ kJ}$)', '**Works Cleanly (Anti-Markovnikov)!**'] },
            { cells: ['$\\ce{HI}$', '**Endothermic** ($\\ce{C-I}$ weak, $I^\\bullet$ unreactive)', 'Exothermic', '**Fails** ($\\ce{I^.}$ dimerises to $\\ce{I2}$) $\\to$ Markovnikov!'] },
          ],
        },
      ],
      rapidSummary: [
        'Both propagation steps must be exothermic ($\\Delta H < 0$): **ONLY $\\ce{HBr}$** satisfies both!',
      ],
    },
    {
      id: 'mod-14-3-6',
      code: '3.6',
      title: 'Halogen Anti-Addition Test ($\\ce{Br2/CCl4}$), $\\ce{H2SO4}$ & Polymers',
      shortTitle: 'Br₂ Test & Polymers',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alkenes cleanly discharge the reddish-brown colour of **$\\ce{Br2}$ dissolved in $\\ce{CCl4}$** via cyclic bromonium *anti*-addition forming colourless vicinal dibromides (standard **test for unsaturation**!). Cold conc. $\\ce{H2SO4}$ yields alkyl hydrogen sulfates; high-T/P radical catalysts polymerise ethene/propene into polythene/polypropene.',
      chemicalEquations: [
        {
          id: 'eq-14-3-6',
          title: 'Cold Bromine Unsaturation Test (Colour Discharge)',
          ce: 'CH2=CH2 + Br2 ->[\\text{CCl4}] CH2Br-CH2Br \\text{ (Colourless)}',
          note: 'Reddish-brown Br2 vanishes without liberating acidic HBr fumes (distinguishing alkene addition from phenol/alkane substitution!).',
        },
      ],
      rapidSummary: [
        'cis-Alkene + $\\ce{Br2/CCl4}$ (anti addition) gives $(d+l)$ **racemic** mixture; trans-2-butene gives **meso**-2,3-dibromobutane!',
      ],
    },
    {
      id: 'mod-14-3-7',
      code: '3.7',
      title: 'Baeyer’s Cold $\\ce{KMnO4}$, Hot Cleavage & Reductive Ozonolysis',
      shortTitle: 'Ozonolysis & Baeyer',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Baeyer’s Reagent** (cold dilute neutral/alkaline **$\\ce{KMnO4}$**) loses its purple colour yielding a **cis/syn vicinal diol** (**test for $\\ce{C=C}$**). Hot acidic $\\ce{KMnO4}$ cleaves the alkene completely to ketones, acids, or $\\ce{CO2}$. **Reductive ozonolysis ($\\ce{O3}$, followed by $\\ce{Zn/H2O}$)** crisply slices the $\\ce{C=C}$ bond and caps BOTH halves with `$=O$` (**ketones & aldehydes**) without over-oxidising aldehydes!',
      workedExamples: [
        {
          id: 'ex-14-3-7',
          title: 'Reverse Ozonolysis Synthesis of Unknown Alkene',
          prompt: 'An alkene on reductive ozonolysis yields equimolar **propanone** and **ethanal**. Identify the parent alkene.',
          steps: [
            'Draw the two carbonyl products facing each other: $\\ce{(CH3)2C=O}$ and $\\ce{O=CH-CH3}$.',
            'Strip away the two facing `$=O$` atoms and stitch the two carbons with a double bond: $\\ce{(CH3)2C=CH-CH3}$.',
            'Name IUPAC systematically: **2-methylbut-2-ene**!',
          ],
          finalAnswerLatex: '\\ce{(CH3)2C=O + O=CHCH3 ->[\\text{strip }O_2] (CH3)2C=CHCH3} \\text{ (2-Methylbut-2-ene)}',
          takeaway: 'Ozonolysis works both forward (cut `C=C` $\\to$ put `=O`) and backward (delete `=O` $\\to$ glue carbons together!).',
        },
      ],
      rapidSummary: [
        'Without $\\ce{Zn/Me2S}$, $\\ce{O3/H2O2}$ (oxidative ozonolysis) turns terminal $=\\ce{CH2}$ into $\\ce{CO2}$ and $=\\ce{CHR}$ into $\\ce{RCOOH}$!',
      ],
    },
  ],
  masterSummary: [
    'Symmetrical $cis$-alkenes show higher $\\mu$ & bp, while $trans$-alkenes show higher mp.',
    'Lindlar ($\\ce{H2, Pd/CaCO3 + quinoline}$) makes *cis*; $\\ce{Na/liq. NH3}$ makes *trans*.',
    'Kharasch Peroxide flips **only $\\ce{HBr}$** (fails HCl & HI); Reductive Ozonolysis cuts $\\ce{C=C}$ cleanly into carbonyls.',
  ],
  revisionChecklist: [
    'Work forward and reverse reductive ozonolysis on branched and cyclic alkenes (`1-methylcyclohexene`).',
    'Always inspect $2^\\circ$ carbocation intermediates in HCl/H⁺ reactions for 1,2-hydride/methyl shifts.',
  ],
};
