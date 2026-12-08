import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_APPLICATIONS: ChemTopicData = {
  id: 'ch5-topic-07',
  number: 7,
  title: 'Applications of d- and f-Block Elements',
  shortTitle: 'd & f Applications',
  priority: 'High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '4 Modules (7.1–7.4)',
  syllabusCoverage: [
    'Industrial catalysis: Haber (Fe/Mo), Contact (V₂O₅), Ziegler–Natta (TiCl₄ + AlEt₃), Wacker (PdCl₂), Ostwald (Pt–Rh), Hydrogenation (Ni/Pd)',
    'Structural alloys & steel metallurgy: Brass, Bronze, German Silver (0% Ag!), Stainless steel (Cr–Ni), Nichrome, Ti-6Al-4V',
    'Interstitial refractories (TiC), black-and-white photography (AgBr + hypo fixer) & electrochemical cells',
    'f-Block & bio-inorganic applications: Mischmetall, Gd³⁺ MRI chelates, Nd₂Fe₁₄B magnets, UO₂/Th nuclear energy, Haem/B₁₂/Zn enzymes',
  ],
  overviewSummary:
    'Connects every industrial catalytic cycle, metallic alloy composition, photochemical AgBr reaction, magnetic/MRI material, nuclear fuel, and metalloprotein cofactor back to its underlying d/f orbital mechanism.',
  modules: [
    {
      id: 'mod-5-7-1',
      code: '7.1',
      title: 'Signature Industrial Catalysts: $\\text{V}_2\\text{O}_5$, $\\text{Fe/Mo}$, Ziegler–Natta, Wacker & Pt–Rh',
      shortTitle: 'Industrial Catalysts',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Transition metals and their variable-valent compounds slash reaction activation barriers across global chemical synthesis either through **reversible redox shuttling** ($\\text{V}^{5+} \\rightleftharpoons \\text{V}^{4+}$, $\\text{Pd}^{2+} \\rightleftharpoons \\text{Pd}^0$) or **surface $d$-band chemisorption** ($\\text{Fe}, \\text{Ni}, \\text{Pt}$).',
      interactiveTool: 'applications-catalyst-lab',
      tables: [
        {
          title: 'High-Yield Industrial Catalysts of d-Block Chemistry',
          headers: ['Catalytic System', 'Industrial Process & Reaction', 'Mechanism & Key Exam Note'],
          rows: [
            { cells: ['**$\\ce{V2O5}$**', 'Contact Process: $2\\ce{SO2} + \\ce{O2} \\to 2\\ce{SO3}$', '$\\text{V}^{5+} \\to \\text{V}^{4+}$ oxidizes $\\ce{SO2}$; $\\ce{O2}$ restores $\\text{V}_2\\text{O}_5$'] },
            { cells: ['**Finely divided $\\text{Fe}$ (+ $\\text{Mo}$ promoter)**', 'Haber–Bosch: $\\ce{N2} + 3\\ce{H2} \\rightleftharpoons 2\\ce{NH3}$', 'Adsorptive cleavage of $\\ce{N#N}$; **Mo is promoter**, $\\text{CO/S}$ are poisons'] },
            { cells: ['**$\\ce{TiCl4} + \\ce{Al(C2H5)3}$**', 'Ziegler–Natta Polymerization', 'Synthesizes high-density linear polyethene (HDPE) & isotactic PP'] },
            { cells: ['**$\\ce{PdCl2}$ (+ $\\ce{CuCl2}$)**', 'Wacker Oxidation: $\\ce{C2H4} + \\frac{1}{2}\\ce{O2} \\to \\ce{CH3CHO}$', 'Converts ethene directly to ethanal in water'] },
            { cells: ['**Pt–Rh Gauze (1100 K)**', 'Ostwald Process: $4\\ce{NH3} + 5\\ce{O2} \\to 4\\ce{NO} + 6\\ce{H2O}$', 'Nitric acid manufacture (short contact time)'] },
            { cells: ['**Raney Ni / Pd–C / Lindlar Pd**', 'Catalytic Hydrogenation ($\\text{C=C} \\to \\text{C–C}$)', 'Chemisorbs $\\ce{H2}$ and $\\pi$-alkene simultaneously ($\\text{FeSO}_4/\\text{Cu}$ or Zn/Mn)'] },
          ],
        },
      ],
      rapidSummary: [
        'Ziegler–Natta = TiCl₄ + triethylaluminium (HDPE polyethene); Wacker = PdCl₂/CuCl₂ (ethene → ethanal).',
        'Contact = V₂O₅ (V⁵⁺ ⇌ V⁴⁺); Haber = Fe catalyst + Mo promoter; Ostwald = Pt–Rh.',
      ],
    },
    {
      id: 'mod-5-7-2',
      code: '7.2',
      title: 'Steels, Refractories & Classic Substitutional Alloys (Beware German Silver!)',
      shortTitle: 'Alloys & Steels',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Transition atoms possess similar metallic radii (within $\\sim 15\\text{\\%}$), letting solute atoms substitute effortlessly into host lattices — hardening materials via lattice strain and forming passivating surface oxide skins (**$\\text{Cr}_2\\text{O}_3$ on stainless steel**).',
      tables: [
        {
          title: 'Must-Know Compositions of Ferrous & Non-Ferrous d-Block Alloys',
          headers: ['Alloy Name', 'Exact Constituent Metals', 'Core Property / Primary Application'],
          rows: [
            { cells: ['**Brass**', '$\\mathbf{Cu}$ ($60\\text{–}80\\%$) + $\\mathbf{Zn}$ ($20\\text{–}40\\%$)', 'Corrosion-resistant electrical/plumbing fittings'] },
            { cells: ['**Bronze**', '$\\mathbf{Cu}$ ($75\\text{–}90\\%$) + $\\mathbf{Sn}$ ($10\\text{–}25\\%$)', 'Hard castable bells, bearings & statues'] },
            { cells: ['**German Silver (Cupronickel-Zn)**', '$\\mathbf{Cu} + \\mathbf{Zn} + \\mathbf{Ni}$ (**ZERO Silver Ag!**)', 'Silvery tableware, heating coils & coinage'] },
            { cells: ['**Gun Metal**', '$\\text{Cu} + \\text{Sn} + \\text{Zn}$', 'High-pressure valves, gears & marine bearings'] },
            { cells: ['**Stainless Steel**', '$\\text{Fe} + \\mathbf{Cr\\;(18\\%)} + \\mathbf{Ni\\;(8\\%)}$ + trace C', 'Self-healing passive $\\text{Cr}_2\\text{O}_3$ barrier stops rust'] },
            { cells: ['**Nichrome / Alnico**', '$\\text{Ni–Cr–Fe}$ / $\\text{Al–Ni–Co–Fe}$', 'High-resistance heater wires / permanent magnets'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-5-7-2',
          trap: 'Listing Silver ($\\ce{Ag}$) as a constituent of **German Silver**, or mixing up **Sn** vs **Zn** in Brass and Bronze.',
          correction: '1) **German Silver has $0\\%$ Ag** ($\\text{Cu} + \\text{Zn} + \\text{Ni}$)! 2) **Bra**s**s** ends cleanly with **Z**inc (**Br**ass $\\to \\text{Cu} + \\text{Zn}$); **Bron**z**e** takes Ti**n** (**Sn**: $\\text{Cu} + \\text{Sn}$).',
        },
      ],
      rapidSummary: [
        'Brass = Cu + Zn; Bronze = Cu + Sn; German Silver = Cu + Zn + Ni (ZERO silver!).',
        'Stainless steel uses Cr (passive Cr₂O₃ film) and Ni to prevent iron rusting.',
      ],
    },
    {
      id: 'mod-5-7-3',
      code: '7.3',
      title: 'Photochemical $\\ce{AgBr}$, Interstitial Cutters & Electrochemical Cells',
      shortTitle: 'AgBr & Energy Tech',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Transition metals power classical photography via light-driven $\\ce{Ag+}$ reduction, refractory machining via interstitial carbides (**TiC, WC**), and portable power through **dry/alkaline ($\\ce{MnO2}$), Ni–Cd, and Li–transition oxide** cathodes.',
      workedExamples: [
        {
          id: 'ex-5-7-3',
          title: 'Chemistry of Photographic Film Fixing with Sodium Thiosulfate ("Hypo")',
          prompt:
            'Explain why unexposed $\\ce{AgBr}$ dissolves cleanly in fixer $\\ce{Na2S2O3}$ solution after developing black-and-white film.',
          steps: [
            'Photons reduce exposed grains slightly ($\\ce{AgBr} \\xrightarrow{h\\nu} \\ce{Ag}^0_{\\text{latent}}$), which developer hydroquinone finishes into dark metallic Silver images.',
            'To keep light from blackening remaining $\\ce{AgBr}$, thiosulfate chelates unexposed $\\text{Ag}^+$ into a highly water-soluble linear dithiosulfatoargentate(I) complex ($K_f \\sim 10^{13}$):',
            '$\\ce{AgBr(s)} + 2\\ce{Na2S2O3(aq)} \\longrightarrow \\ce{Na3[Ag(S2O3)2](aq)} + \\ce{NaBr(aq)}$.',
          ],
          finalAnswerLatex: '\\ce{AgBr} + 2\\ce{S2O3^2-} \\longrightarrow [\\ce{Ag(S2O3)2}]^{3-} + \\ce{Br-}',
          takeaway: 'Contrast film fixing (**thiosulfate $[\\text{Ag(S}_2\\text{O}_3)_2]^{3-}$**) cleanly against **MacArthur–Forrest cyanide leaching** of gold/silver (**$[\\text{Ag(CN)}_2]^-$**)!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Photography: AgBr exposure → Ag; Hypo (Na₂S₂O₃) fixing dissolves unreacted AgBr as soluble [Ag(S₂O₃)₂]³⁻.',
        'MnO₂ acts as the depolarizing cathode in Leclanché dry cells & alkaline batteries; WC/TiC form superhard lathe tools.',
      ],
    },
    {
      id: 'mod-5-7-4',
      code: '7.4',
      title: 'f-Block High-Tech Uses & Biological Metalloproteins ($\\text{Fe}, \\text{Co}, \\text{Zn}, \\text{Gd}, \\text{Nd}$)',
      shortTitle: 'f-Block & Bio-Tech',
      priority: 'High',
      estimatedMinutes: 7,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Shielded $4f$ orbitals deliver sharp optical emissions, extreme permanent magnetism, and biomedical imaging contrast, while radioactive $5f$ fissile nuclei generate gigawatt carbon-free baseload energy and $3d$ centers anchor oxygen/electron transport in living cells.',
      tables: [
        {
          title: 'f-Block Technologies & Essential 3d Bio-Cofactors',
          headers: ['Element / Material', 'Key Electronic / Nuclear Trait', 'Real-World Application'],
          rows: [
            { cells: ['**Mischmetall** ($95\\%$ Ln + $5\\%$ Fe)', 'Pyrophoric rare-earth alloy ($\\text{Ce}\\sim 50\\%,\\;\\text{La}\\sim 25\\%$)', 'Lighter flints, Mg-alloy engine parts & tracer shells'] },
            { cells: ['**$\\ce{CeO2}$ / Lanthanoid Oxides**', 'High refractive index; reversible $\\text{Ce}^{4+}/\\text{Ce}^{3+}$', 'Precision optical glass polishing & three-way auto catalytic converters'] },
            { cells: ['**Chelated $\\ce{Gd^3+}$ ($[\\text{Gd(DTPA)}]^{2-}$)**', 'Maximum 7 unpaired $4f^7$ $e^-$ ($\\mu = 7.94\\text{ BM}$)', '**Hospital MRI $T_1$ contrast agent** (toxic free $\\ce{Gd^3+}$ trapped in chelate!)'] },
            { cells: ['**$\\ce{Nd2Fe14B}$** / **$\\ce{Eu^3+}$**, **$\\ce{Er^3+}$**', 'Uniaxial anisotropy / sharp $4f\\text{–}4f$ lines', 'EV motors & wind turbine magnets / red LED phosphors & fiber amplifiers'] },
            { cells: ['**$^{235}\\text{U}$ ($\\ce{UO2}$) & $^{239}\\text{Pu}$, $^{232}\\text{Th}$**', 'Fissile / fertile heavy $5f$ nuclei', 'Pressurized heavy/light-water nuclear reactors'] },
            { cells: ['**$\\text{Fe}^{2+}$ (Haem)** / **$\\text{Co}$ ($\\text{B}_{12}$)** / **$\\text{Zn}^{2+}$**', 'Reversible $\\text{O}_2$ spin / corrin / Lewis acid', 'Haemoglobin $\\text{O}_2$ carrier / Vitamin $\\text{B}_{12}$ / Carbonic anhydrase'] },
          ],
        },
      ],
      rapidSummary: [
        'Mischmetall (~95% Ln + 5% Fe) makes lighter flints; CeO₂ + Pt/Rh/Pd powers automotive catalytic converters.',
        'Gd³⁺ (4f⁷, 7 unpaired) anchors MRI contrast chelates; Nd₂Fe₁₄B powers EV magnets; Fe²⁺ (haem), Co (B₁₂), Zn²⁺ (carbonic anhydrase) drive biology.',
      ],
    },
  ],
  masterSummary: [
    'Key catalysts: V₂O₅ (Contact H₂SO₄), Fe/Mo (Haber NH₃), TiCl₄+AlEt₃ (Ziegler–Natta HDPE), PdCl₂ (Wacker ethanal), Pt–Rh (Ostwald HNO₃).',
    'Alloys & imaging: Brass (Cu+Zn), Bronze (Cu+Sn), German Silver (Cu+Zn+Ni, 0% Ag); AgBr fixed with hypo [Ag(S₂O₃)₂]³⁻.',
    'f-Block tech: Mischmetall (95% Ln + 5% Fe), Gd³⁺ (4f⁷) MRI contrast chelates, Nd₂Fe₁₄B permanent magnets, and Th/U/Pu nuclear fuels.',
  ],
  revisionChecklist: [
    'Match all 6 industrial catalytic systems cleanly to reactant and product.',
    'Differentiate Brass, Bronze, German Silver, Stainless Steel, and Nichrome compositions.',
    'Connect Gd³⁺ (7 unpaired 4f e⁻), NdFeB, Mischmetall, and AgBr + Na₂S₂O₃ to exact chemical principles.',
  ],
};
