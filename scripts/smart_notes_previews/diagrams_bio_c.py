"""Modular SVG diagrams for SmartPrep Phase 6 Batch C Biology (Units 7–10)."""

from __future__ import annotations

BIO_C_DIAGRAMS: dict[str, tuple[str, str]] = {
    "bio_genetics_punnett": (
        """<svg viewBox="0 0 640 208" role="img" aria-label="Left: monohybrid F2 Punnett square Aa times Aa giving 1 AA, 2 Aa, 1 aa genotype ratio and 3 to 1 dominant-recessive phenotype ratio, plus dihybrid 9 to 3 to 3 to 1 reminder. Right: molecular biology central dogma flow showing semiconservative DNA replication, transcription by RNA polymerase to mRNA, and translation by ribosomes to protein">
                <defs>
                  <marker id="bg-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="bg-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="9.6" fill="currentColor" text-anchor="middle">
                  <!-- Left: Punnett Square -->
                  <rect x="12" y="12" width="276" height="184" rx="12" class="diag-out"/>
                  <text x="150" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Monohybrid F&#8322;: Aa &times; Aa</text>
                  <!-- Headers -->
                  <text x="124" y="54" font-weight="700" fill="var(--blue)">A</text>
                  <text x="184" y="54" font-weight="700" fill="var(--sn-red)">a</text>
                  <text x="80" y="82" font-weight="700" fill="var(--blue)">A</text>
                  <text x="80" y="122" font-weight="700" fill="var(--sn-red)">a</text>
                  <!-- 2x2 grid -->
                  <rect x="94" y="62" width="60" height="40" fill="var(--sn-green)" fill-opacity=".2" stroke="currentColor" stroke-opacity=".35"/>
                  <text x="124" y="86" font-weight="700" font-size="11">AA</text>
                  <rect x="154" y="62" width="60" height="40" fill="var(--blue)" fill-opacity=".14" stroke="currentColor" stroke-opacity=".35"/>
                  <text x="184" y="86" font-weight="700" font-size="11">Aa</text>
                  <rect x="94" y="102" width="60" height="40" fill="var(--blue)" fill-opacity=".14" stroke="currentColor" stroke-opacity=".35"/>
                  <text x="124" y="126" font-weight="700" font-size="11">Aa</text>
                  <rect x="154" y="102" width="60" height="40" fill="var(--sn-red)" fill-opacity=".18" stroke="currentColor" stroke-opacity=".35"/>
                  <text x="184" y="126" font-weight="700" font-size="11">aa</text>
                  <text x="150" y="160" font-size="8.9" font-weight="600">Genotype 1:2:1 &middot; Phenotype 3:1</text>
                  <text x="150" y="176" font-size="8.3" opacity=".82">Incomplete dom.: 1:2:1 pheno &middot; Dihybrid: 9:3:3:1</text>
                  <!-- Right: Central Dogma -->
                  <rect x="302" y="12" width="326" height="184" rx="12" class="diag-mid"/>
                  <text x="465" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Central Dogma &amp; Population Genetics</text>
                  <!-- Boxes -->
                  <rect x="318" y="62" width="76" height="38" rx="8" fill="var(--blue)" fill-opacity=".16" stroke="var(--blue)" stroke-width="1.3"/>
                  <text x="356" y="85" font-weight="700" fill="var(--blue)">DNA</text>
                  <path d="M340 62c0-18 32-18 32 0" fill="none" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#bg-b)"/>
                  <text x="356" y="45" font-size="7.6" font-weight="600">Replication</text>
                  <line x1="394" y1="81" x2="428" y2="81" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#bg-b)"/>
                  <text x="411" y="72" font-size="7.1" opacity=".85">Transcr.</text>
                  <rect x="430" y="62" width="76" height="38" rx="8" class="diag-out"/>
                  <text x="468" y="85" font-weight="700">mRNA</text>
                  <line x1="506" y1="81" x2="538" y2="81" stroke="var(--sn-green)" stroke-width="1.8" marker-end="url(#bg-g)"/>
                  <text x="522" y="72" font-size="7.1" opacity=".85">Transl.</text>
                  <rect x="540" y="62" width="74" height="38" rx="8" fill="var(--sn-green)" fill-opacity=".18" stroke="var(--sn-green)" stroke-width="1.3"/>
                  <text x="577" y="85" font-weight="700" fill="var(--sn-green)">Protein</text>
                  <text x="465" y="116" font-size="8.2" opacity=".82">Polymerases ALWAYS synthesise 5&prime; &rarr; 3&prime;!</text>
                  <line x1="326" y1="128" x2="604" y2="128" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="465" y="148" font-size="9.4" font-weight="700" fill="var(--blue)">Hardy–Weinberg Equilibrium</text>
                  <text x="465" y="166" font-size="9.2" font-weight="600">p + q = 1 &nbsp;&nbsp;|&nbsp;&nbsp; p&sup2; + 2pq + q&sup2; = 1</text>
                  <text x="465" y="182" font-size="7.9" opacity=".8">No mutation, migration, drift, selection, non-random mating</text>
                </g>
              </svg>""",
        "Always separate genotypic ratio (1 AA : 2 Aa : 1 aa) from phenotypic ratio (3:1 complete dominance, 1:2:1 incomplete dominance). Hardy–Weinberg equilibrium (p² + 2pq + q² = 1) holds only when evolutionary forces are absent.",
    ),
    "bio_immunity_antibody": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: Y-shaped IgG antibody monomer H2L2 structure showing two longer heavy chains, two shorter light chains, disulfide bonds linking them, variable antigen-binding Fab tips at top, and constant Fc stem at bottom. Right: innate versus adaptive immunity and pathogen classification overview">
                <g font-family="Poppins, sans-serif" font-size="9.6" fill="currentColor" text-anchor="middle">
                  <!-- Left: Antibody H2L2 -->
                  <rect x="12" y="12" width="276" height="178" rx="12" class="diag-out"/>
                  <text x="150" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Antibody Monomer (IgG: H&#8322;L&#8322;)</text>
                  <!-- Two Heavy chains (vertical stems + angled arms) -->
                  <path d="M138 158V106L104 62M162 158V106L196 62" fill="none" stroke="var(--blue)" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <!-- Two Light chains (outer parallel short arms) -->
                  <path d="M114 96L86 60M186 96L214 60" fill="none" stroke="var(--sn-green)" stroke-width="5" stroke-linecap="round"/>
                  <!-- Disulfide bonds -->
                  <line x1="138" y1="122" x2="162" y2="122" stroke="var(--sn-red)" stroke-width="2"/>
                  <line x1="112" y1="92" x2="128" y2="92" stroke="var(--sn-red)" stroke-width="2"/>
                  <line x1="172" y1="92" x2="188" y2="92" stroke="var(--sn-red)" stroke-width="2"/>
                  <!-- Antigen binding sites -->
                  <circle cx="95" cy="54" r="6" fill="var(--sn-red)" fill-opacity=".28" stroke="var(--sn-red)" stroke-width="1.3"/>
                  <circle cx="205" cy="54" r="6" fill="var(--sn-red)" fill-opacity=".28" stroke="var(--sn-red)" stroke-width="1.3"/>
                  <text x="95" y="45" font-size="7.6" font-weight="700" fill="var(--sn-red)">Antigen</text>
                  <text x="205" y="45" font-size="7.6" font-weight="700" fill="var(--sn-red)">Antigen</text>
                  <text x="64" y="84" font-size="8.2" fill="var(--sn-green)" font-weight="700">Light (L)</text>
                  <text x="234" y="84" font-size="8.2" fill="var(--sn-green)" font-weight="700">Light (L)</text>
                  <text x="150" y="138" font-size="7.8" fill="var(--sn-red)" font-weight="700">S&ndash;S</text>
                  <text x="114" y="144" font-size="8.2" fill="var(--blue)" font-weight="700">Heavy (H)</text>
                  <text x="150" y="177" font-size="8.4" opacity=".82">Constant Fc stem &middot; 2 antigen-binding Fab sites</text>
                  <!-- Right: Innate vs Acquired -->
                  <rect x="304" y="12" width="324" height="178" rx="12" class="diag-mid"/>
                  <text x="466" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Innate vs Adaptive (Acquired) Immunity</text>
                  <rect x="318" y="44" width="140" height="84" rx="8" class="diag-out"/>
                  <text x="388" y="62" font-size="9.2" font-weight="700" fill="var(--sn-green)">Innate (Non-specific)</text>
                  <text x="388" y="79" font-size="8.1">Present from birth</text>
                  <text x="388" y="94" font-size="8">Skin, mucus, HCl</text>
                  <text x="388" y="108" font-size="8">Neutrophils, NK, IFN</text>
                  <text x="388" y="121" font-size="7.6" opacity=".76">No memory</text>
                  <rect x="474" y="44" width="140" height="84" rx="8" class="diag-out"/>
                  <text x="544" y="62" font-size="9.2" font-weight="700" fill="var(--blue)">Adaptive (Specific)</text>
                  <text x="544" y="79" font-size="8.1">Develops post-exposure</text>
                  <text x="544" y="94" font-size="8">B-cells &rarr; Antibodies</text>
                  <text x="544" y="108" font-size="8">T-cells &rarr; Cell-mediated</text>
                  <text x="544" y="121" font-size="7.6" fill="var(--sn-red)" font-weight="600">Has memory!</text>
                  <text x="466" y="152" font-size="8.5" font-weight="600">Active: own antibodies (infection / vaccine)</text>
                  <text x="466" y="168" font-size="8.5" opacity=".85">Passive: ready-made antibodies (IgA colostrum, IgG placenta)</text>
                </g>
              </svg>""",
        "Each IgG monomer is written H₂L₂ (two heavy + two light polypeptide chains linked by disulfide bonds). Adaptive immunity generates immunological memory — the mechanism behind vaccines (active immunisation).",
    ),
    "bio_pcr_rdna": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: three-step PCR thermal cycling sequence showing denaturation at 94 degrees C separating strands, annealing at 55 degrees C binding primers, and extension at 72 degrees C by Taq polymerase doubling DNA copy number each cycle (2 to the power n). Right: gel electrophoresis separating negatively charged DNA fragments toward the positive anode with smaller bands migrating farther">
                <defs>
                  <marker id="bt-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="9.5" fill="currentColor" text-anchor="middle">
                  <!-- Left: PCR 3 steps -->
                  <rect x="12" y="12" width="336" height="178" rx="12" class="diag-out"/>
                  <text x="180" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">PCR Amplification (n cycles &rArr; 2&#8319; copies)</text>
                  <!-- Step 1 -->
                  <rect x="24" y="46" width="94" height="86" rx="8" fill="var(--sn-red)" fill-opacity=".14" stroke="var(--sn-red)" stroke-width="1.2"/>
                  <text x="71" y="64" font-size="8.6" font-weight="700" fill="var(--sn-red)">1. Denaturation</text>
                  <text x="71" y="79" font-size="9.2" font-weight="700">~94 &deg;C</text>
                  <line x1="40" y1="96" x2="102" y2="96" stroke="currentColor" stroke-width="1.7"/>
                  <line x1="40" y1="112" x2="102" y2="112" stroke="currentColor" stroke-width="1.7"/>
                  <text x="71" y="125" font-size="7.4" opacity=".82">dsDNA &rarr; ssDNA</text>
                  <line x1="118" y1="89" x2="131" y2="89" stroke="var(--blue)" stroke-width="1.7" marker-end="url(#bt-b)"/>
                  <!-- Step 2 -->
                  <rect x="133" y="46" width="94" height="86" rx="8" class="diag-mid"/>
                  <text x="180" y="64" font-size="8.6" font-weight="700" fill="var(--blue)">2. Annealing</text>
                  <text x="180" y="79" font-size="9.2" font-weight="700">~50&ndash;60 &deg;C</text>
                  <line x1="149" y1="96" x2="211" y2="96" stroke="currentColor" stroke-width="1.7"/>
                  <line x1="149" y1="100" x2="170" y2="100" stroke="var(--sn-green)" stroke-width="2.4"/>
                  <line x1="190" y1="108" x2="211" y2="108" stroke="var(--sn-green)" stroke-width="2.4"/>
                  <line x1="149" y1="112" x2="211" y2="112" stroke="currentColor" stroke-width="1.7"/>
                  <text x="180" y="125" font-size="7.4" opacity=".82">Primers bind 3&prime;</text>
                  <line x1="227" y1="89" x2="240" y2="89" stroke="var(--blue)" stroke-width="1.7" marker-end="url(#bt-b)"/>
                  <!-- Step 3 -->
                  <rect x="242" y="46" width="94" height="86" rx="8" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.2"/>
                  <text x="289" y="64" font-size="8.6" font-weight="700" fill="var(--sn-green)">3. Extension</text>
                  <text x="289" y="79" font-size="9.2" font-weight="700">~72 &deg;C</text>
                  <line x1="258" y1="96" x2="320" y2="96" stroke="currentColor" stroke-width="1.7"/>
                  <line x1="258" y1="100" x2="320" y2="100" stroke="var(--sn-green)" stroke-width="2.2"/>
                  <line x1="258" y1="108" x2="320" y2="108" stroke="var(--sn-green)" stroke-width="2.2"/>
                  <line x1="258" y1="112" x2="320" y2="112" stroke="currentColor" stroke-width="1.7"/>
                  <text x="289" y="125" font-size="7.4" opacity=".82">Taq Pol (5&prime;&rarr;3&prime;)</text>
                  <text x="180" y="156" font-size="8.6" font-weight="600">Amplifies DNA (NOT separates or expresses protein!)</text>
                  <text x="180" y="172" font-size="8" opacity=".82">30 cycles &rarr; 2&sup3;&#8304; &approx; 1 billion copies (theoretical ideal)</text>
                  <!-- Right: Gel Electrophoresis -->
                  <rect x="362" y="12" width="266" height="178" rx="12" class="diag-mid"/>
                  <text x="495" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Agarose Gel Electrophoresis</text>
                  <!-- Gel slab -->
                  <rect x="394" y="52" width="202" height="94" rx="6" class="diag-out"/>
                  <text x="380" y="102" font-size="12" font-weight="700" fill="var(--sn-red)">&minus;</text>
                  <text x="612" y="102" font-size="12" font-weight="700" fill="var(--sn-green)">+</text>
                  <!-- Wells on left (-) -->
                  <rect x="404" y="64" width="6" height="18" fill="currentColor" fill-opacity=".4"/>
                  <rect x="404" y="90" width="6" height="18" fill="currentColor" fill-opacity=".4"/>
                  <rect x="404" y="116" width="6" height="18" fill="currentColor" fill-opacity=".4"/>
                  <!-- DNA bands (smaller move farther right toward +) -->
                  <rect x="434" y="67" width="6" height="12" rx="1" fill="var(--blue)"/>
                  <rect x="486" y="67" width="6" height="12" rx="1" fill="var(--blue)"/>
                  <rect x="556" y="67" width="6" height="12" rx="1" fill="var(--sn-green)"/>
                  <rect x="456" y="93" width="6" height="12" rx="1" fill="var(--blue)"/>
                  <rect x="530" y="93" width="6" height="12" rx="1" fill="var(--sn-green)"/>
                  <rect x="424" y="119" width="6" height="12" rx="1" fill="var(--blue)"/>
                  <text x="438" y="160" font-size="8" font-weight="600">Largest (slow)</text>
                  <text x="558" y="160" font-size="8" font-weight="600" fill="var(--sn-green)">Smallest (fast)</text>
                  <text x="495" y="177" font-size="8" opacity=".82">DNA (&minus; phosphate) migrates &minus; &rarr; + anode</text>
                </g>
              </svg>""",
        "Amplification (PCR), separation (agarose gel electrophoresis) and expression (host transcription/translation) are distinct steps. Because DNA's phosphate backbone is negatively charged, fragments migrate toward the positive anode (+); smaller fragments sieve faster through agarose.",
    ),
    "bio_ecology_growth": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: exact plot comparing exponential J-shaped growth curve dN/dt equals rN under unlimited resources against logistic S-shaped sigmoid growth curve dN/dt equals rN(K minus N)/K levelling at carrying capacity K. Right: upright energy pyramid illustrating progressive energy loss as heat between trophic levels following approximate 10 percent transfer">
                <g font-family="Poppins, sans-serif" font-size="9.5" fill="currentColor">
                  <!-- Left: Growth curves -->
                  <rect x="12" y="12" width="332" height="178" rx="12" class="diag-out"/>
                  <text x="178" y="30" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--blue)">Population Growth: Exponential vs Logistic</text>
                  <path d="M48 162h262M48 162V44" stroke="currentColor" stroke-opacity=".55" stroke-width="1.3"/>
                  <!-- Carrying capacity K = 100 -> py = 57 -->
                  <line x1="48" y1="57" x2="306" y2="57" stroke="var(--sn-green)" stroke-width="1.4" stroke-dasharray="5 3"/>
                  <text x="42" y="60" text-anchor="end" font-size="8.6" font-weight="700" fill="var(--sn-green)">K</text>
                  <!-- Exact curves -->
                  <polyline points="48.0,157.8 54.1,157.0 60.2,156.0 66.4,154.8 72.5,153.4 78.6,151.7 84.8,149.6 90.9,147.2 97.0,144.3 103.1,140.8 109.2,136.6 115.4,131.6 121.5,125.6 127.6,118.4 133.8,109.8 139.9,99.5 146.0,87.2 152.1,72.4 158.2,54.8" fill="none" stroke="var(--sn-red)" stroke-width="2.3" stroke-dasharray="5 3"/>
                  <polyline points="48.0,157.8 54.1,157.0 60.2,156.1 66.4,155.0 72.5,153.7 78.6,152.2 84.8,150.5 90.9,148.6 97.0,146.3 103.1,143.7 109.2,140.9 115.4,137.7 121.5,134.1 127.6,130.3 133.8,126.2 139.9,121.8 146.0,117.3 152.1,112.6 158.2,107.9 164.4,103.2 170.5,98.6 176.6,94.2 182.8,90.0 188.9,86.0 195.0,82.4 201.1,79.1 207.2,76.1 213.4,73.5 219.5,71.1 225.6,69.1 231.8,67.3 237.9,65.7 244.0,64.4 250.1,63.2 256.2,62.3 262.4,61.4 268.5,60.7 274.6,60.1 280.8,59.6 286.9,59.2 293.0,58.8" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
                  <text x="152" y="51" font-size="8.2" font-weight="700" fill="var(--sn-red)">J-curve: dN/dt = rN</text>
                  <text x="256" y="88" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--blue)">S-curve (logistic)</text>
                  <text x="178" y="177" text-anchor="middle" font-size="8.6" opacity=".82">Time (t) &nbsp;&middot;&nbsp; Real habitats limit growth near K</text>
                  <!-- Right: Energy Pyramid -->
                  <rect x="358" y="12" width="270" height="178" rx="12" class="diag-mid"/>
                  <text x="493" y="30" text-anchor="middle" font-size="10.2" font-weight="600" fill="var(--blue)">Energy Pyramid (ALWAYS Upright)</text>
                  <polygon points="463,50 523,50 538,76 448,76" fill="var(--sn-red)" fill-opacity=".2" stroke="var(--sn-red)" stroke-width="1.1"/>
                  <text x="493" y="67" text-anchor="middle" font-size="8.2" font-weight="700">Tertiary: ~10 J</text>
                  <polygon points="448,78 538,78 556,104 430,104" fill="var(--blue)" fill-opacity=".18" stroke="var(--blue)" stroke-width="1.1"/>
                  <text x="493" y="95" text-anchor="middle" font-size="8.2" font-weight="600">Secondary: ~100 J</text>
                  <polygon points="430,106 556,106 574,132 412,132" fill="var(--blue)" fill-opacity=".24" stroke="var(--blue)" stroke-width="1.1"/>
                  <text x="493" y="123" text-anchor="middle" font-size="8.2" font-weight="600">Primary: ~1,000 J</text>
                  <polygon points="412,134 574,134 592,160 394,160" fill="var(--sn-green)" fill-opacity=".26" stroke="var(--sn-green)" stroke-width="1.2"/>
                  <text x="493" y="151" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--sn-green)">Producers: 10,000 J</text>
                  <text x="493" y="177" text-anchor="middle" font-size="8" opacity=".82">~10% heuristic rule (actual varies ~5–20%)</text>
                </g>
              </svg>""",
        "Exponential growth assumes unlimited resources (J-curve). Logistic growth (Verhulst–Pearl) adds environmental resistance (K − N)/K so growth peaks at N = K/2. Unlike pyramids of biomass or numbers (which can invert), the pyramid of energy is always upright because heat is lost at every transfer.",
    ),
}
