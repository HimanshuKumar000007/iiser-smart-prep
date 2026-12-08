import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_SOLUBILITY: ChemTopicData = {
  id: 'ch10-topic-03',
  number: 3,
  title: 'Solubility',
  shortTitle: 'Solubility & Henry Law',
  priority: 'Very High',
  estimatedMinutes: 18,
  recommendedModulesLabel: '4 Modules (3.1–3.4)',
  syllabusCoverage: [
    'Dynamic Dissolution ↔ Crystallization Equilibrium: Saturated, Unsaturated & Supersaturated States',
    'Solubility of Solids in Liquids: "Like Dissolves Like", Le Chatelier Temperature Rules & Pressure Invariance',
    'Solubility of Gases in Liquids & Henry’s Law (p = K_H x), Units & Temperature Trend',
    'Biological & Industrial Henry Applications: Carbonated Drinks, Scuba "Bends" (He Dilution) & Anoxia',
  ],
  overviewSummary:
    'Contrasts endothermic/exothermic solid solubility curves with exothermic gas dissolution and applies Henry’s law $p = K_H x$ cleanly to temperature trends, units, and multi-gas physiological equilibria.',
  modules: [
    {
      id: 'mod-10-3-1',
      code: '3.1',
      title: 'Dissolution, Crystallization & Saturated Equilibrium',
      shortTitle: 'Dynamic Equilibrium',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Solubility** is the maximum solute dissolving in a fixed solvent amount at specified $T$ (and $p$ for gases). At saturation, dynamic equilibrium establishes where **Rate of Dissolution = Rate of Crystallization** ($\\text{Solute} + \\text{Solvent} \\rightleftharpoons \\text{Solution}$).',
      definitions: [
        {
          term: 'Saturated Solution',
          definition: 'Solution in dynamic equilibrium with undissolved solute at fixed $T$; adding more solute simply settles out.',
        },
        {
          term: 'Supersaturated Solution',
          definition: 'Metastable state holding solute beyond equilibrium saturation (crystallizes sharply upon seeding or scratching).',
        },
      ],
      rapidSummary: [
        'At saturation, microscopic dissolution and precipitation rates cancel equally ($r_f = r_b \\neq 0$).',
      ],
    },
    {
      id: 'mod-10-3-2',
      code: '3.2',
      title: 'Solubility of Solids in Liquids — Intermolecular Forces, $T$ & $P$',
      shortTitle: 'Solid-in-Liquid Rules',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**"Like dissolves like"**: polar/ionic solutes ($\\ce{NaCl}$, sugar) dissolve in polar $\\ce{H2O}$ via ion–dipole / H-bonding, while nonpolar naphthalene/anthracene dissolve in benzene/cyclohexane via London forces. By Le Chatelier’s principle, **endothermic dissolution ($\\Delta_{\\text{sol}}H > 0$)** increases solubility with $T$, whereas **exothermic dissolution ($\\Delta_{\\text{sol}}H < 0$)** decreases solubility with $T$!',
      tables: [
        {
          title: 'Temperature & Pressure Effects on Solid vs Gas Solubility',
          headers: ['System Type', 'Typical $\\Delta_{\\text{sol}}H$', 'Effect of Increasing $T$', 'Effect of Increasing $P$'],
          rows: [
            { cells: ['Solid in Liquid (most salts: $\\ce{KNO3, NH4Cl}$)', '$\\Delta_{\\text{sol}}H > 0$ (Endothermic)', 'Solubility INCREASES ($\\uparrow$)', 'Insignificant (incompressible condensed phases)'] },
            { cells: ['Solid in Liquid ($\\ce{NaOH, Li2CO3, Ce2(SO4)3}$)', '$\\Delta_{\\text{sol}}H < 0$ (Exothermic)', 'Solubility DECREASES ($\\downarrow$)', 'Insignificant'] },
            { cells: ['Hydrated transition salt ($\\ce{Na2SO4.10H2O}$)', 'Break curve at $32.4^\\circ\\text{C}$', '$\\uparrow$ up to $32.4^\\circ\\text{C}$, then $\\downarrow$ ($\\ce{Na2SO4}$ anhydrous)', 'Insignificant'] },
            { cells: ['Gas in Liquid (e.g. $\\ce{O2, N2, CO2}$ in $\\ce{H2O}$)', 'ALWAYS Exothermic ($\\Delta H < 0$)', 'ALWAYS DECREASES ($\\downarrow$, $K_H \\uparrow$)', 'INCREASES linearly ($x = p / K_H$)'] },
          ],
        },
      ],
      rapidSummary: [
        'Pressure barely alters solid-in-liquid solubility because solids and liquids are nearly incompressible.',
        'Dissolving gas in water ALWAYS releases heat ($\\Delta H < 0, \\Delta S < 0$), so heating drives gases OUT of solution.',
      ],
    },
    {
      id: 'mod-10-3-3',
      code: '3.3',
      title: 'Henry’s Law ($p = K_H x$): Proportionality & $K_H$ Temperature Inversion',
      shortTitle: 'Henry’s Law (p = K_H x)',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Henry’s Law** (at constant $T$) states that the partial pressure $p$ of a gas in the vapour phase is directly proportional to the mole fraction $x$ of gas dissolved in the liquid: **$p = K_H\\,x$**. Crucially, **higher $K_H$ means LOWER gas solubility** at a given pressure!',
      diagrams: ['henrys-law-solubility-map'],
      diagramCaptions: {
        'henrys-law-solubility-map': 'Slope of p vs x yields K_H: increasing temperature raises K_H, reducing dissolved gas fraction x.',
      },
      interactiveTool: 'henrys-law-solubility-lab',
      formulas: [
        {
          id: 'f-10-3-3',
          title: 'Henry’s Law (Mole-Fraction Form & Mass Form)',
          latex: 'p = K_H\\,x, \\qquad m = K_H\'\\,p, \\qquad \\text{At fixed } p: \\;\\; T\\uparrow \\implies K_H\\uparrow \\implies x_{\\text{gas}}\\downarrow',
          symbols: '$p$ = gas partial pressure above solution; $K_H$ = Henry constant (same pressure units as $p$: $\\text{bar, atm, kbar}$)',
          units: '$K_H$ in $\\text{bar}$ or $\\text{kbar}$ when $x$ is dimensionless mole fraction ($K_H = p/x$)',
          commonMistake: 'Confusing $K_H$ direction: $K_H$ is INVERSELY proportional to solubility $x = p/K_H$! Thus $\\ce{He}$ ($K_H = 144.97\\text{ kbar}$) is LESS soluble than $\\ce{O2}$ ($K_H = 34.86\\text{ kbar}$).',
        },
      ],
      workedExamples: [
        {
          id: 'ex-10-3-3',
          title: 'NCERT Intext 2.6: $\\ce{N2}$ Bubbled Through Water at $293\\text{ K}$ ($K_H = 76.48\\text{ kbar}$)',
          prompt: 'How many millimoles of $\\ce{N2}$ dissolve in $1\\text{ L}$ of water ($55.5\\text{ mol}$) at $293\\text{ K}$ when $\\ce{N2}$ partial pressure is $0.987\\text{ bar}$ ($K_H = 76.48\\text{ kbar}$)?',
          steps: [
            'Convert $K_H = 76.48\\text{ kbar} = 76480\\text{ bar}$ so pressure units cancel.',
            '$x_{\\ce{N2}} = p / K_H = 0.987 / 76480 = 1.29 \\times 10^{-5}$.',
            'Since $n_{\\ce{N2}} \\ll 55.5$, $n_{\\ce{N2}} \\approx x_{\\ce{N2}} \\times 55.5 = 7.16 \\times 10^{-4}\\text{ mol} = 0.716\\text{ mmol}$.',
          ],
          finalAnswerLatex: 'n_{\\ce{N2}} \\approx 0.716\\text{ mmol per L water}',
          takeaway: 'Always match pressure units ($\\text{bar}$ vs $\\text{kbar}$, $\\text{atm}$ vs $\\text{mmHg}$) before dividing $p/K_H$.',
        },
      ],
      rapidSummary: [
        'Greater $K_H$ (e.g. heating water or choosing $\\ce{He}$) $\\implies$ LOWER gas solubility at fixed $p$.',
        'Aquatic species thrive better in COLD water because lower $T$ reduces $K_H$ and raises dissolved $\\ce{O2}$!',
      ],
    },
    {
      id: 'mod-10-3-4',
      code: '3.4',
      title: 'Physiological & Everyday Applications + Henry Exceptions',
      shortTitle: 'Soda, Bends & Anoxia',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Three NCERT/IAT pillars: **(1)** high-pressure chilled bottling increases $\\ce{CO2}$ solubility in sodas; **(2)** underwater scuba divers face high pressure driving $\\ce{N2}$ into blood, forming painful **bends** on ascent unless tanks are diluted with **$\\ce{He}$ ($11.7\\%\\text{ He}, 56.2\\%\\text{ N}_2, 32.1\\%\\text{ O}_2$)**; **(3)** mountain climbers suffer **anoxia** from low $p_{\\ce{O2}}$ reducing arterial dissolved oxygen.',
      traps: [
        {
          id: 't-10-3-4',
          trap: 'Applying Henry’s law literally to $\\ce{NH3(g)}$ or $\\ce{HCl(g)}$ dissolving in water.',
          correction: 'Henry’s law breaks down at very high $p$, very low $T$, or when the gas chemically reacts/dissociates in solvent ($\\ce{NH3 + H2O <=> NH4+ + OH-}$, $\\ce{HCl -> H+ + Cl-}$)!',
        },
      ],
      rapidSummary: [
        'Helium ($11.7\\%$) replaces excess $\\ce{N2}$ in deep-sea cylinders because $\\ce{He}$ has the largest $K_H$ (tiny blood solubility).',
        'High-altitude anoxia reduces climber concentration/strength due to lowered ambient $p_{\\ce{O2}}$.',
      ],
    },
  ],
  masterSummary: [
    'Solid-in-liquid solubility follows $\\Delta_{\\text{sol}}H$ sign under Le Chatelier and ignores moderate pressure.',
    'Gas dissolution is ALWAYS exothermic ($\\Delta H < 0$): cold water holds more dissolved gas ($K_H\\downarrow$).',
    'Henry’s law $p = K_H x$ fails when gases react or ionize strongly in solution (e.g., $\\ce{HCl, NH3}$ in $\\ce{H2O}$).',
  ],
  revisionChecklist: [
    'Know the NCERT 3-component scuba tank gas composition (~11.7% He) and why $\\ce{He}$ prevents bends.',
    'Verified Aquatic fish preference for cold water via $T\\uparrow \\implies K_H\\uparrow \\implies x_{\\ce{O2}}\\downarrow$.',
    'Practised $p = K_H x$ unit matching ($\\text{bar}$ vs $\\text{kbar}$) in Interactive Lab 2.',
  ],
};
