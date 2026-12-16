"""Modular SVG diagrams for SmartPrep Phase 6 Batch D Biology (8 standalone guides)."""

from __future__ import annotations

BIO_D_DIAGRAMS: dict[str, tuple[str, str]] = {
    "bio_guide_unit1_map": (
        """<svg viewBox="0 0 640 190" role="img" aria-label="Unit 1 Diversity in the Living World study roadmap linking four topic guides (The Living World, Biological Classification, Plant Kingdom, Animal Kingdom) to the consolidated long-notes synthesis and the free Unit 1 dashboard lesson">
                <defs>
                  <marker id="bd1-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="9.2" fill="currentColor" text-anchor="middle">
                  <rect x="16" y="64" width="108" height="62" rx="10" fill="var(--sn-green)" fill-opacity=".16" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <text x="70" y="90" font-weight="700" fill="var(--sn-green)">Unit 1 Hub</text>
                  <text x="70" y="106" font-size="7.8">Start here</text>
                  <path d="M124 95h18V35h14M142 76h14M142 117h14M142 95v63h14" fill="none" stroke="var(--blue)" stroke-width="1.5"/>
                  <rect x="156" y="18" width="198" height="34" rx="8" class="diag-out"/>
                  <text x="255" y="38" font-size="8.3" font-weight="600">1. The Living World (Species &amp; Ranks)</text>
                  <rect x="156" y="59" width="198" height="34" rx="8" class="diag-out"/>
                  <text x="255" y="79" font-size="8.3" font-weight="600">2. Biological Classification (5 Kingdoms)</text>
                  <rect x="156" y="100" width="198" height="34" rx="8" class="diag-out"/>
                  <text x="255" y="120" font-size="8.3" font-weight="600">3. Plant Kingdom (Algae &rarr; Angiosperms)</text>
                  <rect x="156" y="141" width="198" height="34" rx="8" class="diag-out"/>
                  <text x="255" y="161" font-size="8.3" font-weight="600">4. Animal Kingdom (Phyla &amp; Chordates)</text>
                  <path d="M354 35h18v60M354 76h18M354 117h18M354 158h18V95" fill="none" stroke="var(--blue)" stroke-width="1.4"/>
                  <line x1="372" y1="95" x2="404" y2="95" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#bd1-b)"/>
                  <rect x="406" y="42" width="218" height="46" rx="10" class="diag-mid"/>
                  <text x="515" y="62" font-weight="700" fill="var(--blue)">Unit 1 Long Notes Synthesis</text>
                  <text x="515" y="76" font-size="7.9" opacity=".82">Cross-kingdom exceptions &amp; keys</text>
                  <rect x="406" y="104" width="218" height="46" rx="10" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="1.3"/>
                  <text x="515" y="124" font-weight="700" fill="var(--blue)">Short Notes + Free Dashboard Unit</text>
                  <text x="515" y="138" font-size="7.9" opacity=".82">bio_diversity (free after sign-in)</text>
                </g>
              </svg>""",
        "Use this roadmap to study Unit 1 in sequence: start with the Living World nomenclature guide, progress through Classification, Plants and Animals, then consolidate with Long Notes or the Unit 1 dashboard lesson.",
    ),
    "bio_guide_unit2_map": (
        """<svg viewBox="0 0 640 176" role="img" aria-label="Unit 2 Structural Organisation study roadmap linking external plant morphology, internal plant anatomy and animal tissue or frog organisation to the Unit 2 dashboard overview">
                <defs>
                  <marker id="bd2-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="9.4" fill="currentColor" text-anchor="middle">
                  <rect x="20" y="34" width="168" height="106" rx="11" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.4"/>
                  <text x="104" y="64" font-weight="700" fill="var(--sn-green)">1. Plant Morphology</text>
                  <text x="104" y="84" font-size="8.2">Root, stem, leaf, flower</text>
                  <text x="104" y="99" font-size="8.2">Placentation &amp; aestivation</text>
                  <text x="104" y="119" font-size="7.8" fill="var(--blue)" font-weight="600">(Dedicated deep guide)</text>
                  <line x1="188" y1="87" x2="232" y2="87" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#bd2-b)"/>
                  <rect x="234" y="34" width="168" height="106" rx="11" class="diag-out"/>
                  <text x="318" y="64" font-weight="700" fill="var(--blue)">2. Plant Anatomy</text>
                  <text x="318" y="84" font-size="8.2">Tissue systems &amp; T.S.</text>
                  <text x="318" y="99" font-size="8.2">Dicot vs monocot bundles</text>
                  <text x="318" y="119" font-size="7.8" opacity=".8">(Covered in Unit 2 notes)</text>
                  <line x1="402" y1="87" x2="446" y2="87" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#bd2-b)"/>
                  <rect x="448" y="34" width="172" height="106" rx="11" class="diag-mid"/>
                  <text x="534" y="64" font-weight="700" fill="var(--blue)">3. Animal Tissues &amp; Frog</text>
                  <text x="534" y="84" font-size="8.2">Epithelial, muscle, neural</text>
                  <text x="534" y="99" font-size="8.2">Rana tigrina organ systems</text>
                  <text x="534" y="119" font-size="7.8" fill="var(--sn-green)" font-weight="600">Linked in bio_struct_org</text>
                </g>
              </svg>""",
        "Unit 2 covers three linked scales: external flowering-plant morphology (full standalone guide available), internal dicot/monocot anatomy, and animal tissue/frog organ organisation (summarised on the Unit 2 short-notes page).",
    ),
    "bio_guide_living_levels": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Left: three hierarchical levels of biodiversity from genetic diversity within a species to species diversity in a community and ecosystem diversity across landscapes. Right: comparison of alpha diversity within one site, beta turnover between sites, and gamma regional diversity">
                <g font-family="Poppins, sans-serif" font-size="9.5" fill="currentColor" text-anchor="middle">
                  <rect x="12" y="12" width="286" height="174" rx="12" class="diag-out"/>
                  <text x="155" y="31" font-size="10.2" font-weight="600" fill="var(--blue)">Three Levels of Biodiversity</text>
                  <rect x="34" y="48" width="242" height="36" rx="8" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.2"/>
                  <text x="155" y="64" font-weight="700" fill="var(--sn-green)">1. Genetic Diversity</text>
                  <text x="155" y="77" font-size="7.9">Allele variation within one species (e.g. rice varieties)</text>
                  <rect x="34" y="93" width="242" height="36" rx="8" class="diag-mid"/>
                  <text x="155" y="109" font-weight="700" fill="var(--blue)">2. Species Diversity</text>
                  <text x="155" y="122" font-size="7.9">Richness + evenness across species in a habitat</text>
                  <rect x="34" y="138" width="242" height="36" rx="8" class="diag-out"/>
                  <text x="155" y="154" font-weight="700">3. Ecological Diversity</text>
                  <text x="155" y="167" font-size="7.9">Deserts, rainforests, coral reefs, wetlands</text>
                  <!-- Right: Alpha Beta Gamma -->
                  <rect x="314" y="12" width="314" height="174" rx="12" class="diag-mid"/>
                  <text x="471" y="31" font-size="10.2" font-weight="600" fill="var(--blue)">Whittaker Diversity Partition (&alpha;, &beta;, &gamma;)</text>
                  <circle cx="436" cy="99" r="44" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="1.6"/>
                  <circle cx="506" cy="99" r="44" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.6"/>
                  <text x="418" y="95" font-weight="700" fill="var(--blue)">Site A</text>
                  <text x="418" y="109" font-size="7.8">&alpha; = local</text>
                  <text x="524" y="95" font-weight="700" fill="var(--sn-green)">Site B</text>
                  <text x="524" y="109" font-size="7.8">&alpha; = local</text>
                  <text x="471" y="103" font-size="11.5" font-weight="700" fill="var(--sn-red)">&beta;</text>
                  <text x="471" y="160" font-size="8" fill="var(--sn-red)" font-weight="600">&beta; = turnover between sites</text>
                  <text x="471" y="174" font-size="8.2" font-weight="600">&gamma; = total species across whole region</text>
                </g>
              </svg>""",
        "Genetic, species and ecological diversity operate at nested biological scales. Alpha (α) measures within-site richness, beta (β) captures species turnover between habitats, and gamma (γ) represents total regional richness.",
    ),
    "bio_guide_fungi_classes": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Comparison grid of the four fungal classes Phycomycetes, Ascomycetes, Basidiomycetes and Deuteromycetes showing mycelium septation, asexual spores, sexual spores and representative genera">
                <g font-family="Poppins, sans-serif" font-size="9" fill="currentColor" text-anchor="middle">
                  <rect x="12" y="12" width="146" height="178" rx="10" class="diag-out"/>
                  <text x="85" y="34" font-size="9.6" font-weight="700" fill="var(--blue)">Phycomycetes</text>
                  <line x1="26" y1="46" x2="144" y2="46" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="85" y="68" font-weight="600">Aseptate</text>
                  <text x="85" y="81" font-size="8" opacity=".8">(coenocytic)</text>
                  <text x="85" y="106" font-size="8.2">Asex: Zoospores /</text>
                  <text x="85" y="118" font-size="8.2">aplanospores</text>
                  <text x="85" y="142" font-size="8.2" fill="var(--sn-green)" font-weight="600">Sex: Zygospore</text>
                  <text x="85" y="168" font-size="7.9" font-style="italic">Rhizopus, Mucor</text>

                  <rect x="168" y="12" width="146" height="178" rx="10" class="diag-mid"/>
                  <text x="241" y="34" font-size="9.6" font-weight="700" fill="var(--blue)">Ascomycetes</text>
                  <line x1="182" y1="46" x2="300" y2="46" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="241" y="68" font-weight="600">Septate</text>
                  <text x="241" y="81" font-size="8" opacity=".8">(branched)</text>
                  <text x="241" y="106" font-size="8.2">Asex: Conidia</text>
                  <text x="241" y="118" font-size="8.2">(exogenous)</text>
                  <text x="241" y="142" font-size="8.2" fill="var(--sn-green)" font-weight="600">Sex: Ascospores</text>
                  <text x="241" y="153" font-size="7.4">(endogenous in ascus)</text>
                  <text x="241" y="172" font-size="7.9" font-style="italic">Yeast, Neurospora</text>

                  <rect x="324" y="12" width="146" height="178" rx="10" class="diag-out"/>
                  <text x="397" y="34" font-size="9.6" font-weight="700" fill="var(--blue)">Basidiomycetes</text>
                  <line x1="338" y1="46" x2="456" y2="46" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="397" y="68" font-weight="600">Septate</text>
                  <text x="397" y="81" font-size="8" opacity=".8">(dikaryophase)</text>
                  <text x="397" y="106" font-size="8.2">Asex: Generally</text>
                  <text x="397" y="118" font-size="8.2">not found</text>
                  <text x="397" y="142" font-size="8.2" fill="var(--sn-green)" font-weight="600">Sex: Basidiospores</text>
                  <text x="397" y="153" font-size="7.4">(exogenous on basidium)</text>
                  <text x="397" y="172" font-size="7.9" font-style="italic">Agaricus, Puccinia</text>

                  <rect x="480" y="12" width="148" height="178" rx="10" class="diag-mid"/>
                  <text x="554" y="34" font-size="9.6" font-weight="700" fill="var(--sn-red)">Deuteromycetes</text>
                  <line x1="494" y1="46" x2="614" y2="46" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="554" y="68" font-weight="600">Septate</text>
                  <text x="554" y="81" font-size="8" opacity=".8">(branched)</text>
                  <text x="554" y="106" font-size="8.2">Asex: Conidia</text>
                  <text x="554" y="118" font-size="8.2">(only known stage)</text>
                  <text x="554" y="142" font-size="8.2" fill="var(--sn-red)" font-weight="600">Sex: Unknown</text>
                  <text x="554" y="153" font-size="7.4">("imperfect fungi")</text>
                  <text x="554" y="172" font-size="7.9" font-style="italic">Alternaria, Trichoderma</text>
                </g>
              </svg>""",
        "Spore position is a classic exam separator: ascospores form endogenously inside sac-like asci, whereas basidiospores form exogenously on club-shaped basidia. Deuteromycetes lack a known sexual stage.",
    ),
    "bio_guide_plant_evolution": (
        """<svg viewBox="0 0 640 186" role="img" aria-label="Horizontal evolutionary progression across the five major plant groups from Algae (aquatic, thalloid, no embryo) to Bryophytes (embryo, non-vascular), Pteridophytes (vascular tissues), Gymnosperms (naked seeds) and Angiosperms (flowers, fruits and double fertilisation)">
                <defs>
                  <marker id="bd5-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="8.8" fill="currentColor" text-anchor="middle">
                  <rect x="12" y="28" width="108" height="122" rx="10" class="diag-out"/>
                  <text x="66" y="54" font-size="9.8" font-weight="700" fill="var(--blue)">Algae</text>
                  <text x="66" y="78" font-size="7.9">Aquatic, thalloid</text>
                  <text x="66" y="94" font-size="7.9">No embryo</text>
                  <text x="66" y="110" font-size="7.9">No xylem/phloem</text>
                  <text x="66" y="132" font-size="7.6" font-weight="600" fill="var(--sn-green)">Mostly haplontic</text>
                  <line x1="120" y1="89" x2="136" y2="89" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#bd5-b)"/>

                  <rect x="138" y="28" width="108" height="122" rx="10" class="diag-mid"/>
                  <text x="192" y="54" font-size="9.8" font-weight="700" fill="var(--blue)">Bryophytes</text>
                  <text x="192" y="78" font-size="7.9">+ Embryo</text>
                  <text x="192" y="94" font-size="7.9">Non-vascular</text>
                  <text x="192" y="110" font-size="7.9">Water for sperm</text>
                  <text x="192" y="132" font-size="7.6" font-weight="600" fill="var(--sn-green)">Gametophyte (n)</text>
                  <line x1="246" y1="89" x2="262" y2="89" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#bd5-b)"/>

                  <rect x="264" y="28" width="108" height="122" rx="10" class="diag-out"/>
                  <text x="318" y="54" font-size="9.8" font-weight="700" fill="var(--blue)">Pteridophytes</text>
                  <text x="318" y="78" font-size="7.9">+ Xylem &amp; phloem</text>
                  <text x="318" y="94" font-size="7.9">True roots/leaves</text>
                  <text x="318" y="110" font-size="7.9">No seeds yet</text>
                  <text x="318" y="132" font-size="7.6" font-weight="600" fill="var(--sn-green)">Sporophyte (2n)</text>
                  <line x1="372" y1="89" x2="388" y2="89" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#bd5-b)"/>

                  <rect x="390" y="28" width="108" height="122" rx="10" class="diag-mid"/>
                  <text x="444" y="54" font-size="9.8" font-weight="700" fill="var(--blue)">Gymnosperms</text>
                  <text x="444" y="78" font-size="7.9">+ Naked seeds</text>
                  <text x="444" y="94" font-size="7.9">Endosperm = n</text>
                  <text x="444" y="110" font-size="7.9">No flowers/fruit</text>
                  <text x="444" y="132" font-size="7.6" font-weight="600" fill="var(--sn-green)">Diplontic</text>
                  <line x1="498" y1="89" x2="514" y2="89" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#bd5-b)"/>

                  <rect x="516" y="28" width="112" height="122" rx="10" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.4"/>
                  <text x="572" y="54" font-size="9.8" font-weight="700" fill="var(--sn-green)">Angiosperms</text>
                  <text x="572" y="78" font-size="7.9">+ Flowers &amp; fruit</text>
                  <text x="572" y="94" font-size="7.9">Double fert. (3n)</text>
                  <text x="572" y="110" font-size="7.9">Enclosed ovules</text>
                  <text x="572" y="132" font-size="7.6" font-weight="600" fill="var(--sn-green)">Diplontic</text>

                  <text x="320" y="172" font-size="8.4" opacity=".84">Notice the shift from dominant haploid gametophyte (Bryophytes) to dominant diploid sporophyte (Pteridophytes onward).</text>
                </g>
              </svg>""",
        "Each step along plant evolution adds a key terrestrial innovation: embryo → vascular tissue → naked seed → flower, fruit & double fertilisation.",
    ),
    "bio_guide_animal_bodyplans": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Branching animal kingdom body-plan key dividing Animalia by cellular vs tissue level, radial vs bilateral symmetry, and acoelomate, pseudocoelomate and coelomate cavities across Porifera through Chordata">
                <g font-family="Poppins, sans-serif" font-size="9" fill="currentColor" text-anchor="middle">
                  <rect x="242" y="14" width="156" height="28" rx="8" fill="var(--blue)" fill-opacity=".16" stroke="var(--blue)" stroke-width="1.3"/>
                  <text x="320" y="32" font-weight="700" fill="var(--blue)">Kingdom Animalia</text>
                  <path d="M320 42v12H106v14M320 54h140v14" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.3"/>
                  <!-- Cellular -->
                  <rect x="24" y="68" width="164" height="40" rx="8" class="diag-out"/>
                  <text x="106" y="86" font-weight="700">Cellular level</text>
                  <text x="106" y="100" font-size="8" fill="var(--blue)" font-weight="600">Porifera (asymmetrical)</text>
                  <!-- Tissue / Organ -->
                  <rect x="358" y="68" width="204" height="28" rx="8" class="diag-mid"/>
                  <text x="460" y="86" font-weight="600">Tissue / Organ / Organ-system</text>
                  <path d="M460 96v12H250v14M460 108h60v14" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="1.3"/>
                  <!-- Radial -->
                  <rect x="166" y="122" width="168" height="46" rx="8" class="diag-out"/>
                  <text x="250" y="141" font-weight="700" fill="var(--sn-green)">Radial (diploblastic)</text>
                  <text x="250" y="156" font-size="8">Cnidaria &middot; Ctenophora</text>
                  <!-- Bilateral -->
                  <rect x="350" y="122" width="276" height="66" rx="8" class="diag-out"/>
                  <text x="488" y="138" font-weight="700" fill="var(--blue)">Bilateral (triploblastic)</text>
                  <text x="488" y="155" font-size="8.1">Acoelomate: <tspan font-weight="600">Platyhelminthes</tspan></text>
                  <text x="488" y="168" font-size="8.1">Pseudocoelomate: <tspan font-weight="600">Aschelminthes</tspan></text>
                  <text x="488" y="181" font-size="8.1" fill="var(--sn-green)" font-weight="600">Coelomate: Annelida &rarr; Chordata</text>
                  <text x="106" y="146" font-size="7.8" opacity=".82">Exception: adult Echinoderms</text>
                  <text x="106" y="158" font-size="7.8" opacity=".82">show secondary radial symmetry</text>
                  <text x="106" y="170" font-size="7.8" opacity=".82">(larvae are bilateral!).</text>
                </g>
              </svg>""",
        "Three traits — level of organisation, symmetry/germ layers and coelom — classify nearly every animal phylum. Remember Echinodermata: larvae are bilateral, while adults exhibit secondary radial symmetry.",
    ),
    "bio_guide_flower_ovary": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Three schematic flower cross-sections comparing ovary position: hypogynous flower with superior ovary above floral parts, perigynous flower with half-inferior ovary inside a cup-shaped thalamus, and epigynous flower with inferior ovary enclosed below floral parts">
                <g font-family="Poppins, sans-serif" font-size="9.4" fill="currentColor" text-anchor="middle">
                  <!-- Hypogynous -->
                  <rect x="12" y="12" width="196" height="174" rx="12" class="diag-out"/>
                  <text x="110" y="31" font-weight="700" fill="var(--blue)">Hypogynous</text>
                  <!-- Convex thalamus + ovary on top -->
                  <path d="M84 128Q110 108 136 128Z" fill="var(--sn-green)" fill-opacity=".28" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <ellipse cx="110" cy="96" rx="18" ry="24" fill="var(--blue)" fill-opacity=".2" stroke="var(--blue)" stroke-width="1.8"/>
                  <path d="M84 124L56 84M136 124L164 84" fill="none" stroke="var(--sn-red)" stroke-width="2"/>
                  <line x1="110" y1="72" x2="110" y2="50" stroke="var(--blue)" stroke-width="2"/>
                  <text x="110" y="150" font-size="8.7" font-weight="700" fill="var(--sn-green)">Superior ovary (G&#818;)</text>
                  <text x="110" y="167" font-size="7.9" opacity=".82">Mustard, China rose, Brinjal</text>
                  <!-- Perigynous -->
                  <rect x="222" y="12" width="196" height="174" rx="12" class="diag-mid"/>
                  <text x="320" y="31" font-weight="700" fill="var(--blue)">Perigynous</text>
                  <!-- Cup-shaped thalamus around ovary -->
                  <path d="M286 90Q320 144 354 90" fill="none" stroke="var(--sn-green)" stroke-width="2.5"/>
                  <ellipse cx="320" cy="100" rx="15" ry="20" fill="var(--blue)" fill-opacity=".2" stroke="var(--blue)" stroke-width="1.8"/>
                  <path d="M286 90L264 66M354 90L376 66" fill="none" stroke="var(--sn-red)" stroke-width="2"/>
                  <line x1="320" y1="80" x2="320" y2="54" stroke="var(--blue)" stroke-width="2"/>
                  <text x="320" y="150" font-size="8.7" font-weight="700" fill="var(--sn-green)">Half-inferior ovary</text>
                  <text x="320" y="167" font-size="7.9" opacity=".82">Plum, Rose, Peach</text>
                  <!-- Epigynous -->
                  <rect x="432" y="12" width="196" height="174" rx="12" class="diag-out"/>
                  <text x="530" y="31" font-weight="700" fill="var(--blue)">Epigynous</text>
                  <!-- Thalamus encloses ovary completely -->
                  <path d="M500 84Q500 132 530 132Q560 132 560 84Z" fill="var(--sn-green)" fill-opacity=".24" stroke="var(--sn-green)" stroke-width="1.8"/>
                  <ellipse cx="530" cy="107" rx="15" ry="18" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1.6"/>
                  <path d="M502 84L480 56M558 84L580 56" fill="none" stroke="var(--sn-red)" stroke-width="2"/>
                  <line x1="530" y1="89" x2="530" y2="50" stroke="var(--blue)" stroke-width="2"/>
                  <text x="530" y="150" font-size="8.7" font-weight="700" fill="var(--sn-red)">Inferior ovary (G&#773;)</text>
                  <text x="530" y="167" font-size="7.9" opacity=".82">Guava, Cucumber, Sunflower</text>
                </g>
              </svg>""",
        "Ovary position is determined strictly relative to the attachment of sepals, petals and stamens on the thalamus: hypogynous (ovary highest = superior), perigynous (cup-shaped rim = half-inferior), epigynous (thalamus encloses ovary = inferior).",
    ),
    "bio_guide_unit1_synthesis": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Unit 1 high-yield synthesis matrix grouping acellular entities (viruses, viroids, prions), dual-organism lichens, protozoan/fungal cell-wall exceptions, and chordate vs non-chordate key discriminators for rapid revision">
                <g font-family="Poppins, sans-serif" font-size="9.1" fill="currentColor" text-anchor="middle">
                  <rect x="12" y="14" width="196" height="170" rx="11" class="diag-out"/>
                  <text x="110" y="37" font-weight="700" fill="var(--sn-red)">Outside 5 Kingdoms</text>
                  <line x1="26" y1="48" x2="194" y2="48" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="110" y="71" font-size="8.4"><tspan font-weight="700">Virus:</tspan> Protein + DNA/RNA</text>
                  <text x="110" y="93" font-size="8.4"><tspan font-weight="700">Viroid:</tspan> Free RNA (no capsid)</text>
                  <text x="110" y="115" font-size="8.4"><tspan font-weight="700">Prion:</tspan> Misfolded protein</text>
                  <text x="110" y="137" font-size="8.4"><tspan font-weight="700">Lichen:</tspan> Phycobiont + mycobiont</text>
                  <text x="110" y="164" font-size="7.8" opacity=".8">SO&#8322; pollution bio-indicators</text>

                  <rect x="222" y="14" width="196" height="170" rx="11" class="diag-mid"/>
                  <text x="320" y="37" font-weight="700" fill="var(--blue)">Kingdom Exceptions</text>
                  <line x1="236" y1="48" x2="404" y2="48" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="320" y="71" font-size="8.4"><tspan font-weight="700">Mycoplasma:</tspan> No cell wall</text>
                  <text x="320" y="93" font-size="8.4"><tspan font-weight="700">Euglena:</tspan> Mixotrophic</text>
                  <text x="320" y="115" font-size="8.4"><tspan font-weight="700">Yeast:</tspan> Unicellular fungus</text>
                  <text x="320" y="137" font-size="8.4"><tspan font-weight="700">Insectivores:</tspan> Partial heterotroph</text>
                  <text x="320" y="164" font-size="7.8" opacity=".8">Always check exception lists</text>

                  <rect x="432" y="14" width="196" height="170" rx="11" class="diag-out"/>
                  <text x="530" y="37" font-weight="700" fill="var(--sn-green)">Key Animal Landmarks</text>
                  <line x1="446" y1="48" x2="614" y2="48" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="530" y="71" font-size="8.4"><tspan font-weight="700">Flame cells:</tspan> Platyhelminthes</text>
                  <text x="530" y="93" font-size="8.4"><tspan font-weight="700">Nephridia:</tspan> Annelida</text>
                  <text x="530" y="115" font-size="8.4"><tspan font-weight="700">Malpighian:</tspan> Arthropoda</text>
                  <text x="530" y="137" font-size="8.4"><tspan font-weight="700">Water vasc.:</tspan> Echinodermata</text>
                  <text x="530" y="164" font-size="7.8" opacity=".8">Canal system = Porifera!</text>
                </g>
              </svg>""",
        "Cross-unit exception synthesis for rapid Unit 1 revision: acellular entities, classic boundary-blurring organisms (Mycoplasma, Euglena, yeast) and diagnostic excretory/water systems across animal phyla.",
    ),
}
