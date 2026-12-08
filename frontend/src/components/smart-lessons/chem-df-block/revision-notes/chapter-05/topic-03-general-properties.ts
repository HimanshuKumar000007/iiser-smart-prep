import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_GENERAL_PROPERTIES: ChemTopicData = {
  id: 'ch5-topic-03',
  number: 3,
  title: 'General Properties of the Transition Elements (d-Block)',
  shortTitle: 'Transition Properties',
  priority: 'Very High',
  estimatedMinutes: 45,
  recommendedModulesLabel: '9 Modules (3.1–3.9)',
  syllabusCoverage: [
    'Metallic nature, tensile strength, crystal lattices, density & melting-point maxima at Group 6',
    'Enthalpies of atomization: unpaired d-bonding strength & anomalous drops at Mn and Zn/Cd/Hg',
    'Atomic/ionic radii contraction & 4d/5d size equality (Zr≈Hf) from lanthanoid contraction',
    'Ionization enthalpies (IE₁, IE₂, IE₃) dips/spikes at Cr⁺, Cu⁺, Mn²⁺ & Zn²⁺',
    'Standard electrode potentials E°(M²⁺/M), E°(M³⁺/M²⁺), Copper +0.34 V anomaly & stability vs hydration',
    'Variable oxidation states (Mn +7 peak), halide/oxide reactivity, disproportionation & acid-base trend',
    'Spin-only magnetic moments μ = √(n(n+2)) BM, diamagnetism vs ferromagnetism',
    'Coloured ions: crystal-field d–d splitting, spin-forbidden Mn²⁺, and intense d⁰ LMCT (MnO₄⁻, Cr₂O₇²⁻)',
    'Complex formation, catalysis (V₂O₅/Fe/Ni), interstitial carbides/hydrides & substitutional alloys',
  ],
  overviewSummary:
    'Systematically resolves every physical, thermodynamic, redox, magnetic, spectral, and chemical trend of the transition series—focusing squarely on the classic IISER IAT anomalies at Cr, Mn, Fe, Cu, Zn, and Zr/Hf.',
  modules: [
    {
      id: 'mod-5-3-1',
      code: '3.1',
      title: 'Metallic Character, Crystal Packing, Density & Melting Point Peaks',
      shortTitle: 'Melting & Density',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'High metallic luster, ductility, and electrical conductivity arise from metallic bonding strengthened by covalent overlap of **unpaired $(n-1)d$ electrons** alongside delocalized $ns$ electrons, driving melting points to sharp maxima at **Group 6 (Cr, Mo, W)**.',
      diagrams: ['melting-atomization-curve'],
      keyPoints: [
        {
          id: 'kp-5-3-1a',
          text: '**Melting Point Pattern:** Increases cleanly from $d^1 \\to d^5$ (peak near **Group 5/6**: $\\text{V}\\,2183\\text{ K},\\;\\text{Cr}\\,2180\\text{ K},\\;\\text{W}\\,3695\\text{ K}$), drops sharply at **Mn ($1519\\text{ K}$) / Tc**, rebounds mildly at Fe–Co–Ni, and plunges at **Zn ($693\\text{ K}$) / Cd / Hg ($234\\text{ K}$ liquid)**.',
        },
        {
          id: 'kp-5-3-1b',
          text: '**Extreme Densities Across $3d$–$5d$:** Shrinking radii coupled with increasing nuclear mass lift density continuously from $\\text{Sc}\\;(2.99)$ to $\\text{Cu}\\;(8.96\\text{ g/cm}^3)$, while lanthanoid-contracted $5d$ metals reach the periodic table’s peak at **Osmium ($22.59\\text{ g/cm}^3$) and Iridium ($22.56\\text{ g/cm}^3$)**.',
        },
      ],
      traps: [
        {
          id: 't-5-3-1',
          trap: 'Assuming melting point continues climbing at Manganese ($d^5 4s^2$) just because it has 5 unpaired $d$ electrons.',
          correction: 'Both **Mn** and **Tc** show marked melting-point and $\\Delta_a H^\\circ$ **dips**! Tightly stabilized half-filled $d^5$ orbitals localize on each atom rather than delocalizing into interatomic metallic bands, plus Mn adopts an unusual complex lattice.',
        },
      ],
      rapidSummary: [
        'Maximum melting point in any series lies near Group 6 (Cr, Mo, W); Zinc/Cd/Hg collapse to soft/low-mp metals.',
        'Highest element densities in chemistry: Os (22.59 g/cm³) ≈ Ir (22.56 g/cm³).',
      ],
    },
    {
      id: 'mod-5-3-2',
      code: '3.2',
      title: 'Enthalpy of Atomization ($\\Delta_a H^\\circ$): $4d/5d > 3d$ & Mn/Zn Dips',
      shortTitle: 'Atomization Enthalpy',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Transition metals exhibit high enthalpies of atomization ($300\\text{–}850\\text{ kJ/mol}$), governed by the number of metallic bonding $d$-electrons; **$\\Delta_a H^\\circ$ increases down a group ($5d > 4d > 3d$)** due to stronger metal–metal $d\\text{–}d$ overlap.',
      interactiveTool: 'physical-electrode-trend-lab',
      keyPoints: [
        {
          id: 'kp-5-3-2a',
          text: '**3d Peaks & Collapses:** Vanadium ($515\\text{ kJ/mol}$) and Titanium ($473\\text{ kJ/mol}$) show high $\\Delta_a H^\\circ$; **Mn drops to $281\\text{ kJ/mol}$** (exchange-stabilized localized $3d^5$), and **Zn plunges to $130\\text{ kJ/mol}$** (lowest in $3d$: zero unpaired $d$ electrons leaving weak $4s$ bonding only!).',
        },
        {
          id: 'kp-5-3-2b',
          text: '**Heavier Series Metal–Metal Bonding:** Diffuser $4d$ and $5d$ orbitals overlap much more strongly between neighbouring metal cores $\\implies$ explaining ubiquitous $\\text{M–M}$ clusters in heavier congeners (e.g., $\\ce{Re2Cl8^2-}$, $\\text{Mo}$ clusters) vs minimal $\\text{M–M}$ bonding in $3d$.',
        },
      ],
      rapidSummary: [
        'Δ_a H° in 3d hits minimum at Zn (130 kJ/mol) and dips sharply at Mn (281 kJ/mol).',
        'Metal–metal bonding & Δ_a H° increase down each group: 5d > 4d > 3d.',
      ],
    },
    {
      id: 'mod-5-3-3',
      code: '3.3',
      title: 'Atomic/Ionic Radii Contraction & 4d/5d Twins (Zr ≈ Hf)',
      shortTitle: 'Radii & 4d≈5d Twins',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Across a transition series, metallic radii initially drop ($\\text{Sc}\\,164 \\to \\text{Cr}\\,129\\text{ pm}$), flatten across **Fe–Co–Ni ($126\\text{–}125\\text{ pm}$)** as $Z_{\\text{eff}}$ balances inner $3d$ screening, and **expand slightly at $\\text{Cu}\\;(128) \\to \\text{Zn}\\;(137\\text{ pm})$** due to $d^{10}$ repulsion.',
      diagrams: ['radii-lanthanoid-twin-plot'],
      tables: [
        {
          title: 'Classic 4d vs 5d Size-Twin Pairs Caused by Lanthanoid Contraction',
          headers: ['Periodic Group', '4d Member (Radius)', '5d Member (Radius)', 'Practical Chemical Consequence'],
          rows: [
            { cells: ['Group 4', '$\\text{Zr}\\;(160\\text{ pm}),\\;\\ce{Zr^4+}\\;(72\\text{ pm})$', '$\\text{Hf}\\;(159\\text{ pm}),\\;\\ce{Hf^4+}\\;(71\\text{ pm})$', 'Nearly identical $Z_{\\text{eff}}$/radius makes $\\text{Zr/Hf}$ chemical twins (hard to separate)'] },
            { cells: ['Group 5', '$\\text{Nb}\\;(146\\text{ pm}),\\;\\ce{Nb^5+}\\;(64\\text{ pm})$', '$\\text{Ta}\\;(146\\text{ pm}),\\;\\ce{Ta^5+}\\;(64\\text{ pm})$', 'Equal atomic size across Period 5 & Period 6'] },
            { cells: ['Group 6', '$\\text{Mo}\\;(139\\text{ pm}),\\;\\ce{Mo^6+}\\;(59\\text{ pm})$', '$\\text{W}\\;(139\\text{ pm}),\\;\\ce{W^6+}\\;(60\\text{ pm})$', 'Near-double density in $\\text{W}\\;(19.3)$ vs $\\text{Mo}\\;(10.2\\text{ g/cm}^3)$'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-3-3',
          trap: 'Expecting atomic radius to keep decreasing monotonically from $\\text{Fe}$ to $\\text{Zn}$, OR expecting $\\text{Hf} \\gg \\text{Zr}$ like $\\text{Zr} > \\text{Ti}$.',
          correction: '14 poorly shielding $4f$ electrons before $\\text{Hf}(72)$ increase $Z_{\\text{eff}}$ by nearly an entire shell’s increment, cancelling the Period 6 expansion: **$r(\\text{Ti}) < r(\\text{Zr}) \\approx r(\\text{Hf})$**!',
        },
      ],
      rapidSummary: [
        '3d radii trend: Sc(164) > Ti > V > Cr(129) < Mn(137) > Fe(126) ≈ Co(125) ≈ Ni(125) < Cu(128) < Zn(137 pm).',
        'Intervening 4f¹⁴ electrons force Zr ≈ Hf, Nb ≈ Ta, Mo ≈ W size twinning.',
      ],
    },
    {
      id: 'mod-5-3-4',
      code: '3.4',
      title: 'Ionization Enthalpies ($IE_1, IE_2, IE_3$): Spikes at Cr, Cu, Mn²⁺ & Zn',
      shortTitle: 'Ionization Jumps',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ionization enthalpies increase irregularly left-to-right; **second and third IE spikes** occur wherever electron removal disrupts a stable **$3d^5$ ($\\ce{Cr^+}, \\ce{Mn^2+}$)** or **$3d^{10}$ ($\\ce{Cu^+}, \\ce{Zn^2+}$)** configuration.',
      tables: [
        {
          title: 'Key Ionization Enthalpy Anomalies Across the 3d Series',
          headers: ['Jump / Ionization', 'Exceptionally HIGH Pair', 'Exceptionally LOW Pair', 'Orbital Origin'],
          rows: [
            { cells: ['$IE_1\\;(\\text{M} \\to \\text{M}^+)$', '$\\text{Zn}\\;(906\\text{ kJ/mol})$', '$\\text{Sc}\\;(633),\\;\\text{Cr}\\;(653)$', '$\\text{Zn}$ loses $4s$ from tightened $3d^{10}4s^2$; $\\text{Cr}$ ionizes $4s^1$'] },
            { cells: ['$IE_2\\;(\\text{M}^+ \\to \\text{M}^{2+})$', '$\\mathbf{Cu}\\;(1958) > \\mathbf{Cr}\\;(1592)$', '$\\text{Mn}\\;(1509),\\;\\text{Zn}\\;(1733)$', '$\\ce{Cu+}$ breaks $3d^{10}$; $\\ce{Cr+}$ breaks $3d^5$!'] },
            { cells: ['$IE_3\\;(\\text{M}^{2+} \\to \\text{M}^{3+})$', '$\\mathbf{Zn}\\;(3833) > \\mathbf{Mn}\\;(3248)$', '$\\mathbf{Fe}\\;(2957\\text{ vs Mn }3248)$', '$\\ce{Mn^2+}$ breaks $3d^5$ whereas $\\ce{Fe^2+}\\;(3d^6)$ **gains** $3d^5$!'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-3-4',
          title: 'Why $IE_2(\\text{Cr}) > IE_2(\\text{Mn})$ Yet $IE_3(\\text{Mn}) > IE_3(\\text{Fe})$',
          prompt:
            'Explain cleanly using subshell stability why removing the 2nd electron is harder for Cr than Mn, whereas removing the 3rd electron is harder for Mn than Fe.',
          steps: [
            'For $IE_2$: $\\ce{Cr+}\\;([\\text{Ar}]\\,3d^5)$ resists breaking half-filled $3d^5 \\implies IE_2(\\text{Cr}) = 1592\\text{ kJ/mol} > \\text{Mn}^+\\;(3d^5 4s^1 \\to 3d^5,\\; 1509\\text{ kJ/mol})$.',
            'For $IE_3$: $\\ce{Mn^2+}\\;(3d^5)$ resists losing an electron from its half-filled $d^5$ core ($3248\\text{ kJ/mol}$), while $\\ce{Fe^2+}\\;(3d^6) \\to \\ce{Fe^3+}\\;(3d^5)$ achieves a half-filled subshell ($2957\\text{ kJ/mol}$)!',
          ],
          finalAnswerLatex: 'IE_2: \\text{Cu} > \\text{Ni} > \\text{Zn} > \\text{Co} > \\text{Cr} > \\text{Fe} > \\text{Mn}; \\qquad IE_3: \\text{Mn} > \\text{Fe}',
          takeaway: 'Comparing $IE_1 + IE_2$ directly exposes the total cost to convert solid metal into $M^{2+}(g)$ before hydration enters!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'IE₂ peaks abnormally at Cr (breaks d⁵) and Cu (breaks d¹⁰, highest in 3d at 1958 kJ/mol).',
        'IE₃ is exceptionally high for Mn (d⁵ → d⁴) and Zn (d¹⁰ → d⁹), and relatively low for Fe (d⁶ → d⁵).',
      ],
    },
    {
      id: 'mod-5-3-5',
      code: '3.5',
      title: 'Standard Electrode Potentials: Why Copper Is $+0.34\\text{ V}$ & $\\text{Mn}^{3+}/\\text{Mn}^{2+}$ Is $+1.57\\text{ V}$',
      shortTitle: 'Electrode Potentials',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        '$E^\\circ(\\text{M}^{2+}/\\text{M})$ reflects the net enthalpy of three steps: **atomization ($\\Delta_a H^\\circ > 0$)** + **ionization ($IE_1+IE_2 > 0$)** + **hydration ($\\Delta_{\\text{hyd}} H^\\circ < 0$)**. Copper stands alone in $3d$ with positive **$E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$**.',
      formulas: [
        {
          id: 'f-5-3-5',
          title: 'Thermodynamic Cycle Governing Electrode Potential $E^\\circ(\\text{M}^{2+}/\\text{M})$',
          latex: '\\Delta H_{\\text{total}} = \\Delta_a H^\\circ(\\text{M}) + (IE_1 + IE_2) + \\Delta_{\\text{hyd}} H^\\circ(\\text{M}^{2+})',
          symbols: 'More negative $\\Delta H_{\\text{total}}$ makes oxidation $\\text{M} \\to \\text{M}^{2+}$ easier $\\implies$ more negative reduction $E^\\circ(\\text{M}^{2+}/\\text{M})$',
          units: '$\\text{kJ mol}^{-1}$ mapped to Volts ($\\Delta G^\\circ = -nFE^\\circ$)',
          condition: 'Negligible $\\Delta S^\\circ$ trend variations keep $\\Delta H_{\\text{total}}$ decisive',
        },
      ],
      keyPoints: [
        {
          id: 'kp-5-3-5a',
          text: '**Copper (+0.34 V) vs Acid:** Copper cannot liberate $\\ce{H2}$ from dilute HCl or $\\ce{H2SO4}$ because high $\\Delta_a H^\\circ$ ($338$) + huge $IE_1 + IE_2$ ($2703\\text{ kJ/mol}$) is **NOT** repaid by hydration enthalpy (copper reacts only with oxidizing $\\ce{HNO3}$ / hot conc. $\\ce{H2SO4}$).',
        },
        {
          id: 'kp-5-3-5b',
          text: '**Why $E^\\circ(\\text{Mn}^{2+}/\\text{Mn}) = -1.18\\text{ V}$, $\\text{Ni} = -0.25\\text{ V}$, $\\text{Zn} = -0.76\\text{ V}$ Look Irregular:** Half-filled $d^5$ in $\\ce{Mn^2+}$ and full $d^{10}$ in $\\ce{Zn^2+}$ make those ions extra negative in $E^\\circ$, while compact $\\ce{Ni^2+}$ gains the highest magnitude of $\\Delta_{\\text{hyd}} H^\\circ$ in $3d$!',
        },
        {
          id: 'kp-5-3-5c',
          text: '**$E^\\circ(\\text{M}^{3+}/\\text{M}^{2+})$ Quartet:** $\\ce{Sc}(+3)$ only; $\\ce{Cr^{3+}/Cr^{2+}} = -0.41\\text{ V}$ (**$\\ce{Cr^2+}$ is reducing**, eager to reach $t_{2g}^3$ in $\\ce{Cr^3+}$!); $\\ce{Mn^{3+}/Mn^{2+}} = +1.57\\text{ V}$ & $\\ce{Co^{3+}/Co^{2+}} = +1.97\\text{ V}$ (both strong oxidants); $\\ce{Fe^{3+}/Fe^{2+}} = +0.77\\text{ V}$.',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-3-5',
          title: 'Contrasting $\\ce{Cr^2+}$ (Reducing) vs $\\ce{Mn^3+}$ (Oxidizing) — Both Are $d^4$!',
          prompt:
            'Both $\\ce{Cr^2+}$ and $\\ce{Mn^3+}$ possess the $3d^4$ configuration, yet $\\ce{Cr^2+}$ is strongly reducing while $\\ce{Mn^3+}$ is strongly oxidizing. Reconcile this contrast.',
          steps: [
            '$\\ce{Cr^2+}\\;(d^4) \\to \\ce{Cr^3+}\\;(d^3)$ yields a half-filled **$t_{2g}^3$** octahedral crystal-field configuration with massive LFSE gain $\\implies E^\\circ(\\ce{Cr^3+/Cr^2+}) = -0.41\\text{ V}$ (oxidation strongly favoured!).',
            '$\\ce{Mn^3+}\\;(d^4) \\to \\ce{Mn^2+}\\;(d^5)$ restores the stable symmetric **half-filled $3d^5$** subshell with maximal exchange stabilization $\\implies E^\\circ(\\ce{Mn^3+/Mn^2+}) = +1.57\\text{ V}$ (reduction strongly favoured!).',
          ],
          finalAnswerLatex: '\\ce{Cr^2+} \\xrightarrow{\\text{reduces}} \\ce{Cr^3+}\\;(t_{2g}^3), \\qquad \\ce{Mn^3+} \\xrightarrow{\\text{oxidizes}} \\ce{Mn^2+}\\;(3d^5)',
          takeaway: 'Notice the duality: crystal-field **$t_{2g}^3$** explains $\\ce{Cr^3+}$ stability in water, while free-ion exchange **$d^5$** explains $\\ce{Mn^2+}$ stability!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Cu is the ONLY 3d metal with positive E°(M²⁺/M) = +0.34 V; does NOT displace H₂ from dil. non-oxidizing acids.',
        'In water: Cr²⁺ (d⁴ → Cr³⁺ t₂g³) is a strong reducing agent; Mn³⁺ (d⁴ → Mn²⁺ d⁵) & Co³⁺ are strong oxidizing agents.',
      ],
    },
    {
      id: 'mod-5-3-6',
      code: '3.6',
      title: 'Variable Oxidation States, Fluorides/Oxides & Disproportionation',
      shortTitle: 'Oxidation States',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Close energies of $(n-1)d$ and $ns$ allow multiple valence combinations: maximum state rises cleanly from $\\text{Sc}(+3)$ to **Manganese ($+7$)**, then falls due to pairing; down a group, **higher states grow MORE stable ($\\text{W}^{+6}$ stable vs strong oxidant $\\text{Cr}^{+6}$)**.',
      diagrams: ['oxidation-state-pyramid'],
      keyPoints: [
        {
          id: 'kp-5-3-6a',
          text: '**Oxygen vs Fluorine in Highest States:** Oxygen forms $p\\pi\\text{–}d\\pi$ multiple bonds so **Oxides exceed Fluorides**: $\\text{Mn}$ reaches **$+7$ in $\\ce{Mn2O7}$** (volatile explosive oil) but stops at **$\\ce{MnF4}$** ($\\text{MnF}_7$ does NOT exist due to steric crowding of 7 fluorines); similarly $\\ce{CrO3}$ ($+6$) vs $\\ce{CrF6}$/unstable.',
        },
        {
          id: 'kp-5-3-6b',
          text: '**Acidic Character Scales with Oxidation State:** Low-valent oxides ($\\ce{MnO, CrO, FeO}$) are **ionic & basic**; intermediate oxides ($\\ce{Cr2O3, V2O4, MnO2}$) are **amphoteric**; highest covalent oxides ($\\ce{CrO3, Mn2O7, V2O5}$) are strongly **acidic** ($\\ce{Mn2O7 + H2O -> 2HMnO4}$).',
        },
        {
          id: 'kp-5-3-6c',
          text: '**Classic Disproportionations:** Aqueous $\\ce{Cu+}$ ($2\\ce{Cu+ -> Cu^2+ + Cu}$) driven by huge $\\Delta_{\\text{hyd}}H(\\ce{Cu^2+}) = -2121\\text{ kJ/mol}$ even though $IE_2$ is huge! Also $\\ce{MnO4^2-}$ in acid ($3\\ce{MnO4^2- + 4H+ -> 2MnO4- + MnO2 + 2H2O}$) and $\\ce{Cu^2+ + 4I- -> Cu2I2(s) + I2}$ (only iodide reduces $\\ce{Cu^2+}$, not $\\ce{F-/Cl-}$!).',
        },
      ],
      traps: [
        {
          id: 't-5-3-6',
          trap: 'Expecting $\\text{CuCl}_2 + \\text{KI}$ to give $\\text{CuI}_2$ OR expecting $\\text{Cr(VI)}$ to stay more stable than $\\text{W(VI)}$ down Group 6.',
          correction: '$\\ce{CuI2}$ does not exist (immediately yields white insoluble **$\\ce{Cu2I2}$** + brown $\\ce{I2}$)! Down Groups 5–8, **heavier metals stabilize HIGHER oxidation states** ($\\ce{MoO4^2-}$ and $\\ce{WO4^2-}$ are weak non-oxidants, unlike strong oxidant $\\ce{Cr2O7^2-}$), reversing $p$-block inert-pair behaviour!',
        },
      ],
      rapidSummary: [
        'Heavier d-block (4d/5d) stabilizes HIGHER oxidation states (opposite of p-block inert pair effect!).',
        'Oxide basicity drops as ox state rises: MnO (basic) → Mn₂O₃/MnO₂ (amphoteric) → Mn₂O₇ (acidic); CuI₂ breaks down into Cu₂I₂ + I₂.',
      ],
    },
    {
      id: 'mod-5-3-7',
      code: '3.7',
      title: 'Magnetic Properties & Spin-Only Moment $\\mu = \\sqrt{n(n+2)}\\;\\text{BM}$',
      shortTitle: 'Paramagnetism (μ_so)',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Orbital angular momentum is largely quenched by ligand crystal fields across $3d$ ions, leaving magnetic susceptibility determined cleanly by the **unpaired electron count $n$** via $\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\;\\text{BM}$.',
      diagrams: ['magnetism-colour-lmct'],
      interactiveTool: 'spin-magnetism-colour-lab',
      formulas: [
        {
          id: 'f-5-3-7',
          title: 'Spin-Only Magnetic Moment Formula',
          latex: '\\mu_{\\text{so}} = \\sqrt{n(n+2)}\\;\\text{BM}, \\qquad n \\in \\{0, 1, 2, 3, 4, 5\\}',
          symbols: '$n$: number of unpaired $d$-electrons; $1\\text{ BM} = \\frac{eh}{4\\pi m_e c} = 9.274 \\times 10^{-24}\\text{ J T}^{-1}$',
          units: 'Bohr Magnetons ($\\text{BM}$)',
          condition: 'Note instant integer clue: the integer part of $\\mu_{\\text{so}}$ ALWAYS equals $n$ ($n=1 \\to 1.73$, $2 \\to 2.83$, $3 \\to 3.87$, $4 \\to 4.90$, $5 \\to 5.92\\text{ BM}$)!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-5-3-7',
          title: 'Identifying an Unknown $3d$ Ion from $\\mu_{\\text{so}} = 3.87\\text{ BM}$',
          prompt:
            'Calculate $\\mu_{\\text{so}}$ for $\\ce{Cr^3+}(Z=24)$, $\\ce{Fe^2+}(Z=26)$, and $\\ce{Mn^2+}(Z=25)$, and identify which $3d$ divalent ion exhibits $\\mu_{\\text{so}} = 3.87\\text{ BM}$.',
          steps: [
            'Shortcut check: integer part of $3.87$ is **$3$** $\\implies n = 3$ unpaired electrons ($\\sqrt{3 \\times 5} = \\sqrt{15} = 3.87\\text{ BM}$).',
            'Among divalent $3d$ aqua ions, $n=3$ occurs at both $d^3$ ($\\ce{V^2+}$) AND high-spin $d^7$ ($\\ce{Co^2+}$)!',
            '$\\ce{Cr^3+}(3d^3) \\implies n=3 \\implies 3.87\\text{ BM}$; $\\ce{Fe^2+}(3d^6) \\implies n=4 \\implies 4.90\\text{ BM}$; $\\ce{Mn^2+}(3d^5) \\implies n=5 \\implies 5.92\\text{ BM}$ (max!).',
          ],
          finalAnswerLatex: '\\mu(\\ce{Mn^2+})=5.92\\text{ BM}; \\quad n=3 \\iff \\ce{V^2+},\\;\\ce{Cr^3+},\\;\\text{or high-spin } \\ce{Co^2+}',
          takeaway: 'Remember **symmetric twin pairing** in high-spin $d^k$ and $d^{10-k}$ ($d^1/d^9 \\to 1.73$, $d^2/d^8 \\to 2.83$, $d^3/d^7 \\to 3.87$, $d^4/d^6 \\to 4.90\\text{ BM}$)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Integer part before the decimal of μ_so gives unpaired electron count n immediately (e.g., 4.90 → n = 4).',
        'Fe, Co, Ni bulk metals exhibit strong permanent ferromagnetism; Sc³⁺, Ti⁴⁺, Cu⁺, Zn²⁺ are diamagnetic (0 BM).',
      ],
    },
    {
      id: 'mod-5-3-8',
      code: '3.8',
      title: 'Coloured Ions: $d\\text{–}d$ Transitions, Spin-Forbidden $\\text{Mn}^{2+}$ & $d^0$ LMCT',
      shortTitle: 'Colour & LMCT',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Aqueous $d^1\\text{–}d^9$ ions appear coloured because absorbed visible photons excite electrons across crystal-field-split $t_{2g} \\to e_g$ levels (**complementary hue** transmitted); crucially, $d^0$ oxoanions (**$\\ce{MnO4-}, \\ce{CrO4^2-}, \\ce{Cr2O7^2-}$**) burst into deep colour via **Ligand-to-Metal Charge Transfer (LMCT)**.',
      tables: [
        {
          title: 'Essential Aqueous Transition Ion Colours & Mechanisms (IAT Memorization Set)',
          headers: ['Species', 'Config', 'Colour', 'Electronic Mechanism'],
          rows: [
            { cells: ['$\\ce{Sc^3+, Ti^4+, Cu+, Zn^2+}$', '$d^0$ or $d^{10}$', '**Colourless**', 'No empty/partially filled $d$ orbital for $d\\text{–}d$'] },
            { cells: ['$[\\ce{Ti(H2O)6}]^{3+}$', '$d^1$', '**Purple / Violet**', 'Absorbs $\\sim 500\\text{ nm}$ (green) $t_{2g}^1 \\to e_g^1$'] },
            { cells: ['$[\\ce{Cr(H2O)6}]^{3+}$, $\\ce{Ni^2+(aq)}$', '$d^3$, $d^8$', '**Violet / Green**', 'Spin-allowed $d\\text{–}d$ transitions'] },
            { cells: ['$[\\ce{Mn(H2O)6}]^{2+}$', '$d^5$ (HS)', '**Very pale pink**', 'Spin-forbidden $d\\text{–}d$ (weak intensity!)'] },
            { cells: ['$\\ce{Fe^2+(aq)}$ / $\\ce{Fe^3+(aq)}$', '$d^6$ / $d^5$', '**Pale green / Yellow**', '$d\\text{–}d$ ($\\ce{Fe^2+}$); hydroxo-LMCT ($\\ce{Fe^3+}$)'] },
            { cells: ['$\\ce{Co^2+(aq)}$ / $[\\ce{CoCl4}]^{2-}$', '$d^7$', '**Pink ($O_h$) / Blue ($T_d$)**', 'Geometry shifts $\\Delta$: $\\Delta_t = \\frac{4}{9}\\Delta_o$'] },
            { cells: ['$[\\ce{Cu(H2O)6}]^{2+}$ / anhyd. $\\ce{CuSO4}$', '$d^9$', '**Blue (aq) / White (dry)**', 'Removing $\\ce{H2O}$ collapses $t_{2g}\\text{–}e_g$ splitting'] },
            { cells: ['$\\mathbf{MnO_4^-}$, $\\mathbf{CrO_4^{2-}}$, $\\mathbf{Cr_2O_7^{2-}}$', '**Formal $d^0$!**', '**Deep Purple / Yellow / Orange**', '**Dipole-allowed O($2p$)$\\to$M($3d$) LMCT!**'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-3-8',
          trap: 'Calling $\\ce{KMnO4}$ or $\\ce{K2Cr2O7}$ coloured "due to $d\\text{–}d$ transition" or claiming all $d^0$ species are colourless.',
          correction: '$\\ce{Mn(+7)}$ and $\\ce{Cr(+6)}$ have **zero $d$ electrons** ($d^0$)! Their vibrant colour comes from **O($2p$) $\\to$ M($3d$) Charge Transfer (LMCT)**, which is 1000× more intense than Laporte-forbidden $d\\text{–}d$!',
        },
      ],
      rapidSummary: [
        'd⁰/d¹⁰ hydrates (Sc³⁺, Ti⁴⁺, V⁵⁺ colorless, Cu⁺, Zn²⁺) lack d–d bands; dry CuSO₄ turns white once crystal-field ligands leave.',
        'ALWAYS flag MnO₄⁻ (purple), CrO₄²⁻ (yellow), and Cr₂O₇²⁻ (orange) as formal d⁰ LMCT champions!',
      ],
    },
    {
      id: 'mod-5-3-9',
      code: '3.9',
      title: 'Complexation, Catalysis, Interstitial Compounds & Substitutional Alloys',
      shortTitle: 'Catalysis & Interstitials',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Transition metals readily bind ligands into stable coordination complexes (small size, high nuclear charge, vacant low-lying $d$ orbitals), act as industrial catalysts via **variable oxidation states + surface adsorption**, trap small atoms (**H, B, C, N**) in lattice **interstices**, and blend into homogeneous **alloys**.',
      keyPoints: [
        {
          id: 'kp-5-3-9a',
          text: '**Two Catalytic Engines:** (1) Changing oxidation states effortlessly ($\\text{V}_2\\text{O}_5$ $+5 \\rightleftharpoons +4$ in Contact Process; $\\ce{Fe^3+/Fe^2+}$ between $\\ce{I-}$ and $\\ce{S2O8^2-}$: $2\\text{I}^- + \\text{S}_2\\text{O}_8^{2-} \\to \\text{I}_2 + 2\\text{SO}_4^{2-}$); (2) Large surface area with unpaired $d$ orbitals forming temporary surface bonds (Finely divided $\\text{Fe}$ in Haber; $\\text{Ni}$ hydrogenation).',
        },
        {
          id: 'kp-5-3-9b',
          text: '**Interstitial Compounds ($\\ce{TiC, Mn4N, Fe3H, VH_{0.56}}$):** Tiny non-metallic $\\text{H, B, C, N}$ atoms occupy tetrahedral/octahedral voids without changing metal bonding $\\implies$ **non-stoichiometric**, **higher m.p.** than pure metal, **diamond-hard**, **retain metallic conductivity**, and remain **chemically inert**!',
        },
      ],
      rapidSummary: [
        'Interstitial compounds (TiC, Mn₄N, VH₀.₅₆, TiH₁.₇): hard, high-mp, inert, non-stoichiometric, electrically conducting.',
        'Substitutional alloys form cleanly across d-block elements because metallic radii match within ~15%.',
      ],
    },
  ],
  masterSummary: [
    'M.p. and ΔaH° maximize near Group 5/6; Mn dips sharply (localized d⁵) and Zn/Cd/Hg collapse (filled d¹⁰).',
    'Copper has unique positive E°(Cu²⁺/Cu) = +0.34 V; Cr²⁺ is reducing (→ t₂g³) while Mn³⁺ is oxidizing (→ d⁵).',
    'Spin-only μ = √(n(n+2)) BM; d¹–d⁹ hydrate colours come from d–d bands, whereas d⁰ MnO₄⁻ and Cr₂O₇²⁻ glow intensely via O(2p)→M(3d) LMCT.',
  ],
  revisionChecklist: [
    'Explain why Zn has low Δ_aH° (130 kJ/mol) and why Mn dips in m.p. and atomization.',
    'Explain E°(Cu²⁺/Cu) = +0.34 V and contrast Cr³⁺/Cr²⁺ (−0.41 V) vs Mn³⁺/Mn²⁺ (+1.57 V).',
    'Contrast d–d absorption (Ti³⁺, Cu²⁺, Mn²⁺) cleanly against LMCT (MnO₄⁻, Cr₂O₇²⁻, CrO₄²⁻).',
  ],
};
