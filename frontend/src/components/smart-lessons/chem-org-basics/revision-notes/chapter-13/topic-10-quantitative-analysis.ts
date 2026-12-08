import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_10_QUANTITATIVE_ANALYSIS: ChemTopicData = {
  id: 'ch13-topic-10',
  number: 10,
  title: 'Quantitative Analysis & Empirical Formula Determination',
  shortTitle: 'Quantitative Analysis',
  priority: 'Very High',
  estimatedMinutes: 18,
  recommendedModulesLabel: '4 Modules (10.1–10.4)',
  syllabusCoverage: [
    'Liebig C & H Combustion Stoichiometry ($\\ce{CaCl2}$ Before $\\ce{KOH}$ Trap Order Rule)',
    'Nitrogen Estimation: Dumas Gas Method (Aqueous Tension Correction) vs Kjeldahl Acid Titration & Scope Failures',
    'Carius Estimation of Halogens ($\\ce{AgX}$), Sulfur ($\\ce{BaSO4}$), Phosphorus ($\\ce{Mg2P2O7}$ / Molybdate) & Oxygen by Difference',
    'Converting Elemental Mass % and Vapour Density into Empirical & Molecular Formulas',
  ],
  overviewSummary:
    'Drills every NCERT/IAT quantitative estimation formula — Liebig combustion, Dumas dry N₂ correction, Kjeldahl limitations on nitro/azo/ring-N compounds, Carius gravimetric precipitates, and formula deduction.',
  modules: [
    {
      id: 'mod-13-10-1',
      code: '10.1',
      title: 'Liebig Estimation of Carbon & Hydrogen (Absorbent Sequence Trap)',
      shortTitle: 'Liebig C & H',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A known mass $m$ of pure dry organic sample burns completely in excess dry $\\ce{O2}$ + $\\ce{CuO}$. Emerging gas passes FIRST through **anhydrous $\\ce{CaCl2}$** U-tube (trapping **$\\ce{H2O}$** ONLY!) and SECOND through **conc. $\\ce{KOH}$** solution (trapping **$\\ce{CO2}$**). Flipping the order invalidates the assay because solid/conc. KOH absorbs **both $\\ce{CO2}$ AND $\\ce{H2O}$**!',
      diagrams: ['org-quantitative-analysis-pipeline'],
      diagramCaptions: {
        'org-quantitative-analysis-pipeline': 'Complete quantitative formula sheet for Liebig CH, Dumas/Kjeldahl N, and Carius X/S/P gravimetric methods.',
      },
      formulas: [
        {
          id: 'f-13-10-1',
          title: 'Liebig % Carbon & % Hydrogen Gravimetric Ratios',
          latex: '\\%\\text{C} = \\frac{12}{44} \\times \\frac{m_{\\ce{CO2}}}{m_{\\text{sample}}} \\times 100, \\qquad \\%\\text{H} = \\frac{2}{18} \\times \\frac{m_{\\ce{H2O}}}{m_{\\text{sample}}} \\times 100',
          symbols: 'Note: $\\ce{CO2}$ molar mass $= 44\\text{ g mol}^{-1}$ ($12\\text{ g C}$); $\\ce{H2O}$ $= 18\\text{ g mol}^{-1}$ ($2\\text{ g H}$)',
          units: 'Mass percentage ($\\%$)',
          commonMistake: 'Reversing U-tube order (`KOH` before `CaCl₂`), or using $1/18$ instead of $2/18$ for hydrogen!',
        },
      ],
      rapidSummary: [
        'Always **CaCl₂ tube FIRST** (absorbs $\\ce{H2O}$ only), **KOH bulbs SECOND** (absorbs $\\ce{CO2}$)!',
      ],
    },
    {
      id: 'mod-13-10-2',
      code: '10.2',
      title: 'Nitrogen Estimation: Dumas vs Kjeldahl & The Fail List',
      shortTitle: 'Dumas vs Kjeldahl N',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Dumas method** heats the organic sample with $\\ce{CuO}$ inside $\\ce{CO2}$, collecting **dry $\\ce{N2}$ gas** over $\\ce{KOH}$ solution (always subtract aqueous tension!). **Kjeldahl method** digests N with conc. $\\ce{H2SO4}$ into $(\\ce{NH4})_2\\ce{SO4}$, distills $\\ce{NH3}$ into standard acid, and back-titrates — **but FAILS for nitro ($\\ce{-NO2}$), azo ($\\ce{-N=N-}$), and nitrogen inside rings (e.g. pyridine)!**',
      interactiveTool: 'elemental-quantitative-lab',
      formulas: [
        {
          id: 'f-13-10-2',
          title: 'Dumas Wet-Gas STP Correction vs Kjeldahl Fast Formula',
          latex: 'p_{\\text{N2, dry}} = P_{\\text{atm}} - f_{\\text{aq}}, \\qquad \\%\\text{N}_{\\text{Dumas}} = \\frac{28 \\times V_{\\text{STP (mL)}}}{22400 \\times m} \\times 100; \\qquad \\%\\text{N}_{\\text{Kjeldahl}} = \\frac{1.4 \\times N \\times V_{\\text{acid (mL)}}}{m}',
          symbols: '$V_{\\text{STP}} = \\frac{p_{\\text{N2, dry}} \\cdot V_1 \\cdot 273}{760 \\cdot T_1}$; $N = M \\times \\text{basicity}$ ($2M$ for $\\ce{H2SO4}$, $1M$ for $\\ce{HCl}$)',
          units: '$\\text{mmHg}$ and $\\text{mL}$ cleanly cancel via standard $22400\\text{ mL N2} = 28\\text{ g N}$!',
          commonMistake: 'Applying Kjeldahl to nitrobenzene, azobenzene, or pyridine, or forgetting Factor $2$ when acid is given as Molarity of $\\ce{H2SO4}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-13-10-2',
          title: 'NCERT Kjeldahl Dual-Acid Back-Titration Trap',
          prompt: '$0.50\\text{ g}$ of aniline was digested by Kjeldahl’s method; released $\\ce{NH3}$ passed into $50\\text{ mL}$ of $0.5\\text{ M }\\ce{H2SO4}$. Residual acid needed $60\\text{ mL}$ of $0.5\\text{ M }\\ce{NaOH}$ to neutralise. Compute $\\%\\text{N}$.',
          steps: [
            'Total acid milliequivalents added initially $= (0.5 \\times 2)\\text{ N} \\times 50\\text{ mL} = 50\\text{ meq}$.',
            'Unused acid remaining $= \\text{NaOH meq} = (0.5 \\times 1)\\text{ N} \\times 60\\text{ mL} = 30\\text{ meq}$.',
            'Acid consumed by $\\ce{NH3}$ = $50 - 30 = 20\\text{ meq}$ ($\\equiv 10\\text{ mL}$ of $2\\text{ N}$ or $20\\text{ mL}$ of $1\\text{ N}$ acid).',
            'Plug into fast Kjeldahl equation: $\\%\\text{N} = \\frac{1.4 \\times \\text{meq}_{\\text{consumed}}}{m} = \\frac{1.4 \\times 20}{0.50} = 56\\%$!',
          ],
          finalAnswerLatex: '\\%\\text{N} = \\frac{1.4 \\times (50 - 30)}{0.50} = 56\\%',
          takeaway: 'Notice **$(N \\times V_{\\text{mL}})$ IS simply milliequivalents absorbed by $\\ce{NH3}$**, making back-titration effortless!',
        },
      ],
      rapidSummary: [
        'Dumas handles EVERY N-class compound (gives $\\ce{N2}$); Kjeldahl fails on $-\\ce{NO2}$, azo ($-\\ce{N=N-}$), and ring-N (works on aniline!).',
      ],
    },
    {
      id: 'mod-13-10-3',
      code: '10.3',
      title: 'Carius Halogens, Sulfur, Phosphorus & Oxygen by Difference',
      shortTitle: 'Carius X, S, P & O',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating organic compounds sealed inside a hard glass **Carius tube** with **fuming $\\ce{HNO3}$** converts covalently locked halogens into free halides precipitated by $\\ce{AgNO3}$ as **$\\ce{AgX}$**, sulfur into sulfuric acid precipitated by $\\ce{BaCl2}$ as white **$\\ce{BaSO4}$** ($M = 233$), and phosphorus into **$\\ce{H3PO4}$** precipitated as **$\\ce{MgNH4PO4 ->[\\Delta] Mg2P2O7}$** ($M = 222$) or yellow **$\\ce{(NH4)3PO4.12MoO3}$** ($M = 1877$).',
      formulas: [
        {
          id: 'f-13-10-3',
          title: 'Carius Halogens, Sulfur & Two Phosphorus Equations',
          latex: '\\%X = \\frac{M_X}{108 + M_X}\\frac{m_{\\ce{AgX}}}{m}\\cdot 100, \\quad \\%S = \\frac{32}{233}\\frac{m_{\\ce{BaSO4}}}{m}\\cdot 100, \\quad \\%P = \\frac{62}{222}\\frac{m_{\\ce{Mg2P2O7}}}{m}\\cdot 100 = \\frac{31}{1877}\\frac{m_{\\text{molybdate}}}{m}\\cdot 100',
          symbols: 'Notice $\\ce{Mg2P2O7}$ holds **2 atoms of P ($2 \\times 31 = 62$)** out of molar mass $222\\text{ g mol}^{-1}$!',
          units: 'And ALWAYS evaluate Oxygen by difference: $\\%\\text{O} = 100 - (\\%\\text{C} + \\%\\text{H} + \\%\\text{N} + \\%\\text{S} + \\%\\text{X} + \\%\\text{P})$.',
          commonMistake: 'Writing $31/222$ instead of $62/222$ for $\\ce{Mg2P2O7}$ (two P per formula unit!), or $32/137$ for $\\ce{BaSO4}$ ($M=233$)!',
        },
      ],
      rapidSummary: [
        'Carius integer denominators: $\\ce{AgCl}=143.5$, $\\ce{AgBr}=188$, $\\ce{AgI}=235$, $\\ce{BaSO4}=233$, $\\ce{Mg2P2O7}=222$ ($62$ P!), Molybdate $=1877$ ($31$ P).',
      ],
    },
    {
      id: 'mod-13-10-4',
      code: '10.4',
      title: 'Empirical & Molecular Formula Workflow via Vapour Density',
      shortTitle: 'Empirical & Molecular',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Divide each mass percentage (with oxygen taken by difference!) by its atomic mass to obtain relative moles, divide by the smallest non-zero mole value, and clear fractional subscripts cleanly ($1/2 \\times 2$, $1/3 \\times 3$). Scale the **empirical mass** up to **molar mass $M = 2 \\times \\text{Vapour Density}$** to obtain the exact molecular formula.',
      workedExamples: [
        {
          id: 'ex-13-10-4',
          title: 'Alucon/NCERT Combustion to Molecular Formula Pipeline',
          prompt: 'An organic compound gives $40.0\\%\\text{ C}$, $6.67\\%\\text{ H}$, and remainder $\\text{O}$, with vapour density $30$. Deduce its molecular formula.',
          steps: [
            '$\\text{O}\\% = 100 - (40.0 + 6.67) = 53.33\\%$.',
            'Moles ratio: $\\text{C} = 40/12 = 3.33$; $\\text{H} = 6.67/1 = 6.67$; $\\text{O} = 53.33/16 = 3.33$.',
            'Divide by $3.33 \\implies \\text{CH}_2\\text{O}$ (Empirical mass $= 12 + 2 + 16 = 30\\text{ g mol}^{-1}$).',
            'Molar mass $M = 2 \\times \\text{VD} = 2 \\times 30 = 60 \\implies n = 60/30 = 2 \\implies$ Molecular Formula $= \\ce{C2H4O2}$ (Acetic acid / Methyl formate!).',
          ],
          finalAnswerLatex: '\\text{Empirical: } \\ce{CH2O}, \\quad M = 2\\times 30 = 60 \\implies \\text{Molecular: } \\ce{C2H4O2}',
          takeaway: 'Never force empirical rounding above $\\pm 0.12$: e.g., $1.5$ must multiply the entire ratio by $2$, NOT round to $2$!',
        },
      ],
      rapidSummary: [
        '$M_{\\text{molecular}} = 2 \\times \\text{Vapour Density}$; Nitrogen/Halogen percentages MUST be subtracted alongside C & H before assuming remaining mass is Oxygen!',
      ],
    },
  ],
  masterSummary: [
    'Liebig absorbent order: Anhyd. CaCl₂ (water) FIRST, Conc. KOH (CO₂) SECOND.',
    'Kjeldahl gives %N = 1.4 × N × V_mL / m_sample, failing strictly for nitro, azo, and ring-N compounds.',
    'Divide by $222$ with numerator $62$ for $\\ce{Mg2P2O7}$, and $233$ with $32$ for $\\ce{BaSO4}$.',
  ],
  revisionChecklist: [
    'Verify back-titration Kjeldahl formula using milliequivalents without losing factor 2 for $\\ce{H2SO4}$.',
    'Always compute %O by $100 - \\sum \\text{detected }\\%$.',
  ],
};
