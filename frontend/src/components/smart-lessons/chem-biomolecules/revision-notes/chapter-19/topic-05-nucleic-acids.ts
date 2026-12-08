import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_NUCLEIC_ACIDS: ChemTopicData = {
  id: 'ch19-topic-05',
  number: 5,
  title: 'Nucleic Acids: Nucleotides, DNA Double Helix, Chargaff Law, RNA & Fingerprinting',
  shortTitle: 'Nucleic Acids',
  priority: 'Very High',
  estimatedMinutes: 18,
  recommendedModulesLabel: '6 Modules (5.1 – 5.6)',
  syllabusCoverage: [
    'Pentose Sugars (β-D-Ribose vs 2-Deoxy-β-D-ribose) & Purines (A, G) vs Pyrimidines (C, T, U)',
    'Nucleoside (C-1′ N-Glycosidic) vs Nucleotide (5′-Phosphate) & 3′ → 5′ Phosphodiester Linkage',
    'Watson–Crick Antiparallel DNA Double Helix, H-Bond Counts (A=T = 2, G≡C = 3) & Chargaff Invariant',
    'Single-Stranded RNA Types (mRNA, rRNA, tRNA) & Uracil Substitution',
    'Biological Functions: DNA Semiconservative Replication & Transcription/Translation Protein Synthesis',
    'DNA Fingerprinting Principles (Unique Non-Coding Repeats & Forensic Permanence)',
  ],
  overviewSummary:
    'Covers nucleotide architecture (pentose + N-base + phosphate), 3′→5′ phosphodiester chain assembly, quantitative Chargaff base-pairing and helix Tm stability, mRNA/rRNA/tRNA division of labour, replication, and DNA fingerprinting.',
  modules: [
    {
      id: 'mod-19-5-1',
      code: '5.1',
      title: 'Chemical Composition: Pentose Sugars & Purine vs Pyrimidine Bases',
      shortTitle: 'Pentoses & Bases',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Complete hydrolysis of any **nucleic acid** (chromosomal **DNA** or cytoplasmic **RNA**) yields three components: **(1) a pentose sugar**, **(2) phosphoric acid ($\\ce{H3PO4}$)**, and **(3) nitrogen-containing heterocyclic bases**. RNA contains **$\\beta$-D-ribose** ($\\ce{-OH}$ present at C-2′), whereas DNA contains **$\\beta$-D-2-deoxyribose** ($\\ce{-H}$ at C-2′ — missing one oxygen!). The $5$ major heterocyclic bases split cleanly into two families: **Purines** (bicyclic fused $6+5$ ring: **Adenine `A` & Guanine `G`**) and **Pyrimidines** (single $6$-membered ring: **Cytosine `C`, Thymine `T`, Uracil `U`**). Notice the exact nucleic-acid boundary: **DNA contains `A, G, C, T`** (ZERO Uracil), whereas **RNA contains `A, G, C, U`** (ZERO Thymine!).',
      tables: [
        {
          title: 'DNA vs RNA Structural Inventory (NCERT)',
          headers: ['Feature', 'DNA (Deoxyribonucleic Acid)', 'RNA (Ribonucleic Acid)'],
          rows: [
            { cells: ['Pentose Sugar', '**$\\beta$-D-2-Deoxyribose** (H at C-2′)', '**$\\beta$-D-Ribose** (OH at C-2′)'] },
            { cells: ['Purine Bases (2 rings)', 'Adenine (**A**), Guanine (**G**)', 'Adenine (**A**), Guanine (**G**)'] },
            { cells: ['Pyrimidine Bases (1 ring)', 'Cytosine (**C**), **Thymine (T)**', 'Cytosine (**C**), **Uracil (U)**'] },
            { cells: ['Secondary Structure', 'Double-stranded antiparallel $\\alpha$-helix', 'Usually single-stranded (mRNA, rRNA, tRNA)'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-5-1',
          trap: 'Calling **Thymine** a Vitamin (**Thiamine**) OR classifying Cytosine/Thymine/Uracil as Purines.',
          correction: '**Thymine** (5-methyluracil) is the DNA pyrimidine base, whereas **Thiamine** is Vitamin $\\text{B}_1$! Mnemonic: **“CUT the Py”** (**C, U, T** = $1$-ring **Pyrimidines**; **Pu**rines **A, G** = $2$ rings!).',
        },
      ],
      rapidSummary: [
        'Sugar difference occurs at **C-2′**: $\\beta$-D-ribose (`–OH`) in RNA vs **2-deoxy-$\\beta$-D-ribose** (`–H`) in DNA.',
        '**Purines** (`A, G`, 2 rings) vs **Pyrimidines** (`C, T, U`, 1 ring — `T` in DNA only, `U` in RNA only!).',
      ],
    },
    {
      id: 'mod-19-5-2',
      code: '5.2',
      title: 'Nucleoside vs Nucleotide & $3^\\prime \\to 5^\\prime$ Phosphodiester Linkage',
      shortTitle: 'Nucleoside vs Nucleotide',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Attaching a nitrogenous base covalently to the **C-1′ carbon of the pentose sugar** forms a **nucleoside** (via an N-glycosidic bond; sugar carbons carry primes $1^\\prime–5^\\prime$ to distinguish them from base ring numbering!). Esterifying **phosphoric acid ($\\ce{H3PO4}$) at the $5^\\prime$-OH position** of that nucleoside produces a **nucleotide** (the true monomeric repeating unit of polynucleic acids!). Adjacent nucleotides polymerise through condensation between the **$5^\\prime$-phosphate of one unit and the $3^\\prime$-OH of the next**, building a directional **$3^\\prime \\to 5^\\prime$ phosphodiester sugar–phosphate backbone** whose primary structure is simply its $5^\\prime \\to 3^\\prime$ sequence of bases.',
      traps: [
        {
          id: 'trap-19-5-2',
          trap: 'Confusing **nucleoside** (`Sugar + Base`, NO phosphate) with **nucleotide** (`Sugar + Base + Phosphate`), or misnumbering the backbone linkage as $1^\\prime \\to 4^\\prime$.',
          correction: 'Remember **nucleoTide** has **Tri/mono-phosphaTe** (`T` = phosphate included!); **nucleoSide** lacks phosphate! The polynucleotide backbone ALWAYS connects **$5^\\prime$ and $3^\\prime$ carbon atoms** of neighbouring pentoses via a **phosphodiester** bridge.',
        },
      ],
      rapidSummary: [
        '**Nucleoside** = Sugar (C-1′) + Base (NO phosphate). **Nucleotide** = Sugar + Base + $5^\\prime$-Phosphate.',
        'Polynucleotide chains grow strictly along **$3^\\prime \\to 5^\\prime$ phosphodiester linkages**.',
      ],
    },
    {
      id: 'mod-19-5-3',
      code: '5.3',
      title: 'DNA Antiparallel Double Helix, H-Bonds ($A=T$, $G\\equiv C$) & Chargaff Rule',
      shortTitle: 'Double Helix & Chargaff',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**James Watson and Francis Crick (1953)** established the **double-stranded $\\alpha$-helical structure of DNA**, in which two polynucleotide strands coil around a shared axis running **antiparallel ($5^\\prime \\to 3^\\prime$ opposite $3^\\prime \\to 5^\\prime$)**. Sugar–phosphate backbones form the hydrophilic exterior, while paired hydrophobic bases stack cleanly inside via **hydrogen bonds**: **Adenine ALWAYS pairs with Thymine via $2$ H-bonds (`A = T`)**, and **Guanine ALWAYS pairs with Cytosine via $3$ H-bonds (`G ≡ C`)**! Consequently, **Chargaff’s Rule** requires $[\\text{A}] = [\\text{T}]$ and $[\\text{G}] = [\\text{C}]$, so total purines equal total pyrimidines ($\\text{A}+\\text{G} = \\text{T}+\\text{C}$). Because $\\text{G}\\equiv\\text{C}$ holds $3$ H-bonds (vs $2$ for $\\text{A}=\\text{T}$), **higher $(\\text{G}+\\text{C})\\%$ sharply elevates DNA helix thermal melting point ($T_m$)!**',
      diagrams: ['bio-nucleic-acids-chargaff-helix'],
      diagramCaptions: {
        'bio-nucleic-acids-chargaff-helix': 'Nucleoside vs nucleotide phosphodiester chains, antiparallel 5′→3′ / 3′→5′ strands, Chargaff pairs, and H-bond counts.',
      },
      interactiveTool: 'dna-chargaff-helix-lab',
      formulas: [
        {
          id: 'fm-19-5-3',
          title: 'Chargaff Quantitative Base Invariants & H-Bond Formula',
          latex: '[\\text{A}] = [\\text{T}],\\; [\\text{G}] = [\\text{C}] \\implies \\frac{\\text{A}+\\text{G}}{\\text{T}+\\text{C}} = 1; \\qquad N_{\\text{H-bonds}} = 2(n_{\\text{A=T}}) + 3(n_{\\text{G}\\equiv\\text{C}})',
          symbols: 'Careful: Unlike $\\frac{\\text{A}+\\text{G}}{\\text{T}+\\text{C}} = 1$, the species ratio $\\frac{\\text{A}+\\text{T}}{\\text{G}+\\text{C}}$ varies widely by organism!',
        },
      ],
      traps: [
        {
          id: 'trap-19-5-3',
          trap: 'Expecting $\\frac{A+T}{G+C} = 1$ in every organism, OR forgetting to flip strand polarity ($5^\\prime \\to 3^\\prime$ vs $3^\\prime \\to 5^\\prime$) when writing the complement.',
          correction: 'Chargaff makes $\\frac{A+G}{T+C} = 1$, NOT $\\frac{A+T}{G+C}$ (which is species-specific constant!). Example complement of $5^\\prime$-**ATGCGAT**-$3^\\prime$ is $3^\\prime$-**TACGCTA**-$5^\\prime$ (read $5^\\prime \\to 3^\\prime$ as **ATCGCAT**!).',
        },
      ],
      rapidSummary: [
        'Antiparallel DNA strands pair strictly via **A = T ($2$ H-bonds)** and **G $\\equiv$ C ($3$ H-bonds)**.',
        'Higher **% (G+C)** increases total H-bonds and raises duplex **melting temperature ($T_m$)**.',
      ],
    },
    {
      id: 'mod-19-5-4',
      code: '5.4',
      title: 'RNA Architecture & Three Functional Types (`mRNA`, `rRNA`, `tRNA`)',
      shortTitle: 'mRNA, rRNA & tRNA',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Unlike double-helical genomic DNA, **RNA molecules are single strands** that occasionally fold back locally upon themselves to form short hairpins (`A = U` with $2$ H-bonds, `G ≡ C` with $3$ H-bonds; note Uracil lacks the $5$-methyl group of Thymine). NCERT highlights **three functionally distinct classes of cellular RNA**: (1) **Messenger RNA (`mRNA`)**, carrying linear triplet codon instructions transcribed from DNA to ribosomes; (2) **Ribosomal RNA (`rRNA`)**, forming structural and catalytic core particles of ribosomes (the most abundant RNA fraction); and (3) **Transfer RNA (`tRNA`)**, small folded adaptor molecules carrying a specific activated $\\alpha$-amino acid matched via an anticodon loop to `mRNA`.',
      diagrams: ['bio-rna-central-dogma'],
      diagramCaptions: {
        'bio-rna-central-dogma': 'Roles of mRNA, rRNA, and tRNA in protein biosynthesis plus semiconservative DNA inheritance and VNTR fingerprinting.',
      },
      traps: [
        {
          id: 'trap-19-5-4',
          trap: 'Assuming Chargaff equality $A = U$ and $G = C$ must hold strictly in single-stranded cellular RNA.',
          correction: 'Because cellular mRNA/tRNA/rRNA are **single-stranded**, bulk base percentages need NOT obey $[A] = [U]$ or $[G] = [C]$ (unlike double-stranded DNA!).',
        },
      ],
      rapidSummary: [
        'RNA uses **$\\beta$-D-ribose** and **Uracil (U)** instead of Thymine (T).',
        '**mRNA** = gene message; **rRNA** = ribosome core; **tRNA** = specific amino-acid adaptor.',
      ],
    },
    {
      id: 'mod-19-5-5',
      code: '5.5',
      title: 'Biological Functions: DNA Replication & Protein Biosynthesis',
      shortTitle: 'Replication & Synthesis',
      priority: 'High',
      estimatedMinutes: 2,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Nucleic acids execute **two foundational biological functions**: **(1) Heredity & Replication**: DNA acts as the chemical reserve of genetic information capable of **self-duplication (replication)** during cell division, unwinding its complement-paired strands so each acts as template to build **two identical daughter DNA helices** transferred cleanly to offspring cells; **(2) Protein Synthesis**: genetic messages encoded in nuclear DNA are actually **translated into specific cellular proteins in the cytoplasm through the coordinated work of all three RNA types (`mRNA`, `rRNA`, `tRNA`)**, where `mRNA` specifies codon order while `rRNA`/`tRNA` assemble the exact $1^\\circ$ polypeptide sequence.',
      rapidSummary: [
        '**DNA = Chemical basis of heredity** (undergoes exact complementary template self-replication).',
        '**Proteins are coded by DNA yet physically synthesised by RNAs** (`mRNA`, `rRNA`, `tRNA`) in ribosomes.',
      ],
    },
    {
      id: 'mod-19-5-6',
      code: '5.6',
      title: 'DNA Fingerprinting: Individual Sequence Specificity & Forensics',
      shortTitle: 'DNA Fingerprinting',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Every human cell shares the identical nucleotide sequence pattern known as its **DNA fingerprint**. Because specific non-coding nucleotide repeat sequences differ dramatically from person to person (except identical monozygotic twins!), **DNA fingerprinting** stays **identical across every cell type** (blood, hair follicle, saliva, skin, bone), **cannot be altered by any known medical/surgical treatment** (unlike dermal skin fingerprints!), and serves reliably in **forensic criminal identification, maternity/paternity verification, and biological lineage tracing**.',
      traps: [
        {
          id: 'trap-19-5-6',
          trap: 'Thinking blood DNA differs from hair-root DNA in the same individual or can be altered surgically like fingertip skin patterns.',
          correction: 'Nuclear genomic sequence is **100% identical across all somatic tissues of an individual** and **cannot be changed by surgery or disease**!',
        },
      ],
      rapidSummary: [
        'Every cell carries an **identical, unalterable individual DNA pattern** (unique except identical twins).',
        'Key uses: **forensic crime-scene matching, paternity identification, and genetic identification**.',
      ],
    },
  ],
  masterSummary: [
    'Nucleoside = Pentose (C-1′) + Base; Nucleotide = Nucleoside + 5′-Phosphate ester linked via 3′->5′ phosphodiester bonds.',
    'Purines = Adenine & Guanine (2 rings); Pyrimidines = Cytosine, Thymine (DNA only), Uracil (RNA only).',
    'Chargaff Law on antiparallel double-stranded DNA: A=T (2 H-bonds), G≡C (3 H-bonds), A+G = T+C; higher %GC boosts helix Tm.',
    'DNA drives self-replication & heredity; mRNA, rRNA, and tRNA collaborate to synthesise specific cellular proteins.',
    'DNA fingerprinting leverages permanent, tissue-identical sequence signatures unique to every individual.',
  ],
  revisionChecklist: [
    'Write complementary 3′->5′ DNA sequence, total H-bonds, and %G+C cleanly for any given 5′->3′ strand.',
    'Contrast DNA vs RNA across pentose sugar, bases, strandedness, and Chargaff applicability.',
    'Distinguish mRNA, rRNA, tRNA and justify why DNA fingerprinting outperforms physical skin fingerprints.',
  ],
};
