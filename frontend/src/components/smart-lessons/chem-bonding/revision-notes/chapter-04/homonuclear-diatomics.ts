import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_HOMONUCLEAR: ChemTopicData = {
  id: 'ch4-topic-08',
  number: 8,
  title: 'Bonding in Some Homonuclear Diatomic Molecules',
  shortTitle: 'Homonuclear Diatomics',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '4 Modules (8.1–8.4)',
  syllabusCoverage: [
    'First-period diatomics: H₂, H₂⁺, H₂⁻, He₂ (unstable), He₂⁺',
    'Light second-period diatomics: Li₂, Be₂ (unstable), B₂ (π¹π¹), C₂ (π²π²), N₂ / N₂⁺ / N₂⁻',
    'Heavy second-period diatomics: O₂, O₂⁺, O₂⁻, O₂²⁻, F₂, Ne₂ (unstable)',
    'Integrated 10–18 e⁻ Bond Order volcano shortcut & comparison matrix',
  ],
  overviewSummary:
    'Applies the MO filling framework systematically to every homonuclear molecule & molecular ion in the NCERT/IAT syllabus: resolving B₂ paramagnetism, C₂ pure-π bonding, O₂ paramagnetism, and the O₂⁺/O₂/O₂⁻/O₂²⁻ stability series.',
  modules: [
    {
      id: 'mod-4-8-1',
      code: '8.1',
      title: 'Period 1 Diatomics: $\\ce{H2, H2+, H2-, He2}$ & $\\ce{He2+}$',
      shortTitle: 'H₂ & He₂ Series',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Combining two $1s$ orbitals creates $\\sigma_{1s}$ (BMO) and $\\sigma^*_{1s}$ (ABMO), cleanly ranking hydrogen and helium molecular ions — including why **$1$-electron $\\ce{H2+}$ exists cleanly while $4$-electron $\\ce{He2}$ does not**.',
      tables: [
        {
          title: 'First-Period Homonuclear Species Data',
          headers: ['Species ($e^-$)', 'MO Config', 'Bond Order', 'Unpaired / Mag.', 'Bond Dissoc. Energy / Stability'],
          rows: [
            { cells: ['$\\ce{H2}$ (2)', '$(\\sigma_{1s})^2$', '**1.0**', '0 (Diamagnetic)', 'Stable ($438\\text{ kJ/mol}$, $74\\text{ pm}$)'] },
            { cells: ['$\\ce{H2+}$ (1)', '$(\\sigma_{1s})^1$', '**0.5**', '1 (Paramagnetic)', 'Exists cleanly ($255\\text{ kJ/mol}$, $106\\text{ pm}$, **0 antibonding $e^-$**!)'] },
            { cells: ['$\\ce{H2-}$ (3)', '$(\\sigma_{1s})^2\\,(\\sigma^*_{1s})^1$', '**0.5**', '1 (Paramagnetic)', 'LESS stable than $\\ce{H2+}$ ($1\\;e^-$ in $\\sigma^*_{1s}$!)'] },
            { cells: ['$\\ce{He2}$ (4)', '$(\\sigma_{1s})^2\\,(\\sigma^*_{1s})^2$', '**0.0**', '—', '**Does NOT exist** ($N_b = N_a$ + core repulsion)'] },
            { cells: ['$\\ce{He2+}$ (3)', '$(\\sigma_{1s})^2\\,(\\sigma^*_{1s})^1$', '**0.5**', '1 (Paramagnetic)', 'Transiently detected in discharge ($237\\text{ kJ/mol}$)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-8-1',
          title: 'NCERT Must-Know Stability Rank: $\\ce{H2, H2+, H2-}$',
          prompt: 'Arrange $\\ce{H2}$, $\\ce{H2+}$, and $\\ce{H2-}$ in decreasing order of stability.',
          steps: [
            '$\\ce{H2}$ has $BO = 1.0 \\implies$ most stable.',
            'Both $\\ce{H2+}$ and $\\ce{H2-}$ share $BO = 0.5$, yet $\\ce{H2-}$ contains 1 destabilizing $\\sigma^*_{1s}$ electron ($N_a=1$) whereas $\\ce{H2+}$ has $N_a = 0$.',
          ],
          finalAnswerLatex: '\\text{Stability}: \\ce{H2} > \\ce{H2+} > \\ce{H2-}',
          takeaway: 'Notice $\\ce{H2+}$ ($255\\text{ kJ/mol}$) is stronger than $\\ce{He2+}$ ($237\\text{ kJ/mol}$) and $\\ce{H2-}$ because it has zero antibonding electrons!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'H₂ > H₂⁺ > H₂⁻ (at equal BO 0.5, N_a = 0 beats N_a = 1!).',
        'He₂ has BO = 0 → does not exist as a bound molecule (weak vdW dimer at mK only).',
      ],
    },
    {
      id: 'mod-4-8-2',
      code: '8.2',
      title: 'Light $s\\text{–}p$ Mixed Diatomics: $\\ce{Li2, Be2, B2, C2}$ & $\\ce{N2}$',
      shortTitle: 'Li₂ to N₂ Series',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Using the $\\pi_{2p} < \\sigma_{2p_z}$ ordering explains three iconic IUPAC triumphs: existence of gaseous $\\text{Li}_2$, **paramagnetic $\\text{B}_2$**, and the extraordinary **pure-$\\pi$ double bond in $\\text{C}_2$**!',
      keyPoints: [
        {
          id: 'kp-4-8-2a',
          text: '**$\\ce{Li2}$ (6 $e^-$, $BO=1$):** $(KK)\\,(\\sigma_{2s})^2 \\implies$ diamagnetic, observed in Li vapour ($105\\text{ kJ/mol}$). **$\\ce{Be2}$ (8 $e^-$, $BO=0$):** $(\\sigma_{2s})^2(\\sigma^*_{2s})^2 \\implies$ unstable ($N_b=N_a$).',
        },
        {
          id: 'kp-4-8-2b',
          text: '**$\\ce{B2}$ (10 $e^-$, $BO=1$):** $(KK)\\,(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p_x}^1\\,\\pi_{2p_y}^1) \\implies$ **2 unpaired electrons (Paramagnetic, $\\mu = 2.83\\text{ BM}$)** bonded solely by two half-$\\pi$ bonds (1 total $\\pi$)!',
        },
        {
          id: 'kp-4-8-2c',
          text: '**$\\ce{C2}$ (12 $e^-$, $BO=2$, NCERT Highlight!):** $(KK)\\,(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p_x}^2\\,\\pi_{2p_y}^2) \\implies$ diamagnetic double bond consisting of **TWO $\\pi$ bonds with ZERO net $\\sigma_{2p}$ bond**! Contrast other double bonds ($\\text{C=C}$ or $\\text{O}_2$) which have $1\\sigma + 1\\pi$!',
        },
        {
          id: 'kp-4-8-2d',
          text: '**$\\ce{N2}$ (14 $e^-$, $BO=3$):** $(KK)\\,(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p}^4)(\\sigma_{2p_z})^2 \\implies$ diamagnetic triple bond ($1\\sigma + 2\\pi$), $945\\text{ kJ/mol}$, $110\\text{ pm}$.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-8-2',
          title: 'Comparing $\\ce{N2}$, $\\ce{N2+}$, and $\\ce{N2-}$ Stability & Bond Length',
          prompt: 'Order $\\ce{N2}, \\ce{N2+}, \\ce{N2-}$ by increasing bond length and by magnetic behaviour.',
          steps: [
            '$\\ce{N2}$ ($BO = 3.0$, 0 unpaired, diamagnetic, $110\\text{ pm}$) has the shortest, strongest bond.',
            '$\\ce{N2+}$ loses $1\\;e^-$ from $\\sigma_{2p_z}$ ($BO = 2.5$, 1 unpaired paramagnetic, $111.6\\text{ pm}$); $\\ce{N2-}$ adds $1\\;e^-$ to $\\pi^*_{2p}$ ($BO = 2.5$, 1 unpaired paramagnetic, $119\\text{ pm}$).',
            'Since $\\ce{N2-}$ has MORE antibonding $e^-$ ($N_a$), $\\ce{N2+}$ is stronger & shorter than $\\ce{N2-}$!',
          ],
          finalAnswerLatex: '\\text{Bond Length}: \\ce{N2} < \\ce{N2+} < \\ce{N2-}; \\qquad \\text{Stability}: \\ce{N2} > \\ce{N2+} > \\ce{N2-}',
          takeaway: 'Remember **$\\ce{C2}$ vapour = two $\\pi$ bonds only** and **$\\ce{B2}$ = paramagnetic with $\\pi^1\\pi^1$**!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'B₂ = paramagnetic (2 unpaired in π₂p), BO = 1; C₂ = diamagnetic, BO = 2 made of TWO π bonds!',
        'N₂ > N₂⁺ > N₂⁻ in bond energy/stability because π* addition weakens more than σ bonding removal.',
      ],
    },
    {
      id: 'mod-4-8-3',
      code: '8.3',
      title: 'Heavy Second-Period Diatomics: $\\ce{O2, O2+, O2-, O2^2-, F2}$ & $\\ce{Ne2}$',
      shortTitle: 'O₂ Series & F₂',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At $Z \\ge 8$ ($\\sigma_{2p_z} < \\pi_{2p}$), MOT’s greatest triumph emerges: **$\\text{O}_2$ ($16\\;e^-$)** places its last two electrons with **parallel spins into degenerate $\\pi^{*1}_{2p_x}\\,\\pi^{*1}_{2p_y}$**, directly explaining liquid oxygen paramagnetism ($2.83\\text{ BM}$)!',
      interactiveTool: 'o2-series-bond-comparator',
      tables: [
        {
          title: 'Dioxygen Ion Cascade + Fluorine / Neon Data (Ultra-High Frequency!)',
          headers: ['Species ($e^-$)', 'Highest Occupied MOs', 'Bond Order', 'Unpaired / Mag.', 'Bond Length (pm)'],
          rows: [
            { cells: ['$\\mathbf{\\ce{O2+}}$ (15)', '$\\pi_{2p}^4\\; \\pi^{*1}$', '**2.5**', '1 ($1.73\\text{ BM}$, Paramag.)', '**112 pm** (Shortest, strongest!)'] },
            { cells: ['$\\mathbf{\\ce{O2}}$ (16)', '$\\pi_{2p}^4\\; \\pi^{*1}_{x}\\pi^{*1}_{y}$', '**2.0**', '2 ($2.83\\text{ BM}$, Paramag.)', '121 pm'] },
            { cells: ['$\\mathbf{\\ce{O2-}}$ Superoxide (17)', '$\\pi_{2p}^4\\; \\pi^{*2}_{x}\\pi^{*1}_{y}$', '**1.5**', '1 ($1.73\\text{ BM}$, Paramag.)', '128–133 pm (e.g., $\\ce{KO2}$ yellow/paramag!)'] },
            { cells: ['$\\mathbf{\\ce{O2^2-}}$ Peroxide (18)', '$\\pi_{2p}^4\\; \\pi^{*2}_{x}\\pi^{*2}_{y}$', '**1.0**', '0 (**Diamagnetic!**)', '149 pm (e.g., $\\ce{Na2O2, H2O2}$)'] },
            { cells: ['$\\ce{F2}$ (18)', '$\\pi_{2p}^4\\; \\pi^{*4}$', '**1.0**', '0 (Diamagnetic)', '142 pm ($158\\text{ kJ/mol}$)'] },
            { cells: ['$\\ce{Ne2}$ (20)', 'All $2s, 2p$ MOs full', '**0.0**', '—', 'Does NOT exist'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-8-3',
          title: 'Ranking $\\ce{O2+, O2, O2-, O2^2-}$ in Stability, Bond Length & Paramagnetism',
          prompt:
            'In solid $\\ce{KO2}$ (superoxide) vs $\\ce{Na2O2}$ (peroxide) vs $\\ce{O2[PtF6]}$ ($\\ce{O2+}$), rank the O–O bond length, bond dissociation energy, and identify which are paramagnetic.',
          steps: [
            'Adding electrons into antibonding $\\pi^*$ progressively reduces BO from $2.5 \\;(\\ce{O2+}) \\to 2.0 \\;(\\ce{O2}) \\to 1.5 \\;(\\ce{O2-}) \\to 1.0 \\;(\\ce{O2^2-})$.',
            'Therefore Bond Stability & Energy: $\\ce{O2+ > O2 > O2- > O2^2-}$; Bond Length reverses cleanly: $\\ce{O2+ < O2 < O2- < O2^2-}$.',
            'Magnetism: $\\ce{O2+, O2, O2-}$ are **paramagnetic** ($1, 2, 1$ unpaired $e^-$); ONLY **$\\ce{O2^2-}$** (peroxide) is **diamagnetic**!',
          ],
          finalAnswerLatex: '\\text{Length}: \\ce{O2+ < O2 < O2- < O2^2-}, \\qquad \\text{Paramagnetic}: \\ce{O2+, O2, O2-}',
          takeaway: 'Memorize $\\ce{KO2}$ is yellow & paramagnetic (used in breathing masks!), while $\\ce{Na2O2}$ is diamagnetic!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Stability & BDE: O₂⁺ (2.5) > O₂ (2.0) > O₂⁻ (1.5) > O₂²⁻ (1.0); Bond length: exactly opposite!',
        'Only O₂²⁻ (and F₂) are diamagnetic in this group; O₂ has 2 unpaired e⁻ while O₂⁺ and O₂⁻ have 1 unpaired e⁻.',
      ],
    },
    {
      id: 'mod-4-8-4',
      code: '8.4',
      title: 'The 14-Electron Volcano Shortcut ($10\\text{–}20\\;e^-$ Quick Decoder)',
      shortTitle: '14e⁻ Volcano Rule',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'By summing **TOTAL electrons** (including core shells) from $10$ to $20$, you can solve ANY second-period diatomic or heteronuclear ion Bond Order in **3 seconds** using the symmetric peak at **14 $e^- \\to BO = 3.0$**!',
      diagrams: ['homonuclear-bo-ladder'],
      shortcuts: [
        {
          id: 'sc-4-8-4',
          title: '3-Second Diatomic Bond Order Rule',
          technique:
            'Compute $N_{\\text{total}} = Z_A + Z_B - q_{\\text{net}}$. For $8 \\le N_{\\text{total}} \\le 20$:\n$$BO = 3.0 - 0.5\\,|N_{\\text{total}} - 14|$$\nCheck immediately: $14 \\to 3.0$ ($\\ce{N2, CO, NO+, CN-}$), $13/15 \\to 2.5$ ($\\ce{N2+, O2+, NO}$), $12/16 \\to 2.0$ ($\\ce{C2, O2}$), $11/17 \\to 1.5$ ($\\ce{O2-}$), $10/18 \\to 1.0$ ($\\ce{B2, F2, O2^2-}$), $8/20 \\to 0.0$ ($\\ce{Be2, Ne2}$)! *(Watch ONLY $\\ce{CO+}$ exception where C-HOMO pushes BO $\\approx 3.5$!)*',
          latex: 'BO = 3.0 - 0.5\\,|N_{\\text{total}} - 14| \\quad (8 \\le N_{\\text{total}} \\le 20,\\; \\text{excl. } \\ce{CO+})',
        },
      ],
      traps: [
        {
          id: 't-4-8-4',
          trap: 'Assuming $10\\;e^-$ $\\text{B}_2$ and $12\\;e^-$ $\\text{C}_2$ have normal $\\sigma$ bonds or forgetting $\\text{B}_2$ paramagnetism.',
          correction: 'The 14-e⁻ formula gives exact BO ($1.0$ for $\\text{B}_2$, $2.0$ for $\\text{C}_2$); remember specifically that **Paramagnetic neutral $Z_2$ species** are ONLY **$\\text{B}_2$ (2 unpaired in $\\pi$)** and **$\\text{O}_2$ (2 unpaired in $\\pi^*$)**!',
        },
      ],
      rapidSummary: [
        'Total 14 e⁻ peaks at BO = 3.0; moving ±1 electron drops BO cleanly by 0.5 (except asymmetric CO⁺ → 3.5!).',
        'Only TWO neutral Period 2 homonuclear diatomics are paramagnetic: B₂ (10 e⁻) and O₂ (16 e⁻).',
      ],
    },
  ],
  masterSummary: [
    'H₂⁺ > H₂⁻ (same BO 0.5, lower Na wins); He₂ & Be₂ & Ne₂ have BO = 0 and do not exist.',
    'Neutral paramagnetic diatomics = B₂ (π¹π¹) and O₂ (π*¹π*¹); C₂ = 2π only (diamagnetic).',
    'Total 14e⁻ peak shortcut BO = 3.0 − 0.5|N − 14| solves N₂/O₂ ions cleanly; remember O₂⁺ > O₂ > O₂⁻ > O₂²⁻.',
  ],
  revisionChecklist: [
    'Order both H₂/H₂⁺/H₂⁻ and N₂/N₂⁺/N₂⁻ and O₂⁺/O₂/O₂⁻/O₂²⁻ in bond length, stability, and magnetism.',
    'Explain why KO₂ is coloured paramagnetic while Na₂O₂ is diamagnetic.',
    'Verify the two exceptions: C₂ (pure 2π double bond) and CO⁺ (BO = 3.5 > CO).',
  ],
};
