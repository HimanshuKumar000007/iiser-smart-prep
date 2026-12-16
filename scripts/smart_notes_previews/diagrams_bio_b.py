"""Modular SVG diagrams for SmartPrep Phase 6 Batch B Biology (Units 4–6)."""

from __future__ import annotations

BIO_B_DIAGRAMS: dict[str, tuple[str, str]] = {
    "bio_c3_c4_pathway": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Left: chloroplast compartmentalisation showing light reactions on thylakoid membranes generating ATP, NADPH and oxygen from water, feeding the Calvin cycle in the stroma to fix CO2 into carbohydrate. Right: C4 Kranz anatomy spatially separating PEP carboxylase in mesophyll cells from RuBisCO in bundle sheath cells to suppress photorespiration">
                <defs>
                  <marker id="bp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="bp-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="9.5" fill="currentColor" text-anchor="middle">
                  <!-- Left: Chloroplast -->
                  <rect x="12" y="12" width="298" height="182" rx="12" class="diag-out"/>
                  <text x="161" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Chloroplast: Light Reaction &rarr; Calvin Cycle</text>
                  <!-- Thylakoid box -->
                  <rect x="28" y="48" width="114" height="96" rx="10" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <text x="85" y="68" font-weight="700" fill="var(--sn-green)">Thylakoids</text>
                  <text x="85" y="83" font-size="8.4">(Light reactions)</text>
                  <text x="85" y="102" font-size="8.3">H&#8322;O &rarr; O&#8322; + H&#8314;</text>
                  <text x="85" y="116" font-size="8.3">PS II &rarr; PS I</text>
                  <text x="85" y="132" font-size="8" opacity=".82">(Z-scheme)</text>
                  <!-- Coupling arrows -->
                  <line x1="142" y1="84" x2="178" y2="84" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#bp-b)"/>
                  <text x="160" y="76" font-size="7.6" font-weight="700" fill="var(--blue)">ATP</text>
                  <line x1="142" y1="112" x2="178" y2="112" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#bp-b)"/>
                  <text x="160" y="126" font-size="7.4" font-weight="700" fill="var(--blue)">NADPH</text>
                  <!-- Stroma box -->
                  <rect x="180" y="48" width="114" height="96" rx="10" class="diag-mid"/>
                  <text x="237" y="68" font-weight="700" fill="var(--blue)">Stroma</text>
                  <text x="237" y="83" font-size="8.4">(Calvin / C&#8323; cycle)</text>
                  <text x="237" y="102" font-size="8.3">CO&#8322; + RuBP</text>
                  <text x="237" y="116" font-size="8.1" font-weight="600">via RuBisCO</text>
                  <text x="237" y="132" font-size="8.2">&rarr; 3-PGA &rarr; sugar</text>
                  <text x="161" y="170" font-size="8.6" opacity=".84">1 CO&#8322; in C&#8323;: 3 ATP + 2 NADPH (6 CO&#8322;: 18 ATP + 12 NADPH)</text>
                  <!-- Right: C4 Kranz Anatomy -->
                  <rect x="326" y="12" width="302" height="182" rx="12" class="diag-out"/>
                  <text x="477" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">C&#8324; Plants: Spatial Separation (Kranz Anatomy)</text>
                  <rect x="342" y="48" width="116" height="96" rx="10" fill="var(--blue)" fill-opacity=".1" stroke="var(--blue)" stroke-width="1.4"/>
                  <text x="400" y="68" font-weight="700" fill="var(--blue)">Mesophyll Cell</text>
                  <text x="400" y="86" font-size="8.3">Enzyme: PEPcase</text>
                  <text x="400" y="101" font-size="8" opacity=".84">(NO RuBisCO!)</text>
                  <text x="400" y="119" font-size="8.2" font-weight="600">CO&#8322; &rarr; OAA (4C)</text>
                  <text x="400" y="133" font-size="8.2">&rarr; Malate (4C)</text>
                  <line x1="458" y1="96" x2="494" y2="96" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#bp-g)"/>
                  <text x="476" y="88" font-size="7.6" font-weight="700" fill="var(--sn-green)">4C</text>
                  <rect x="496" y="48" width="116" height="96" rx="10" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="1.4"/>
                  <text x="554" y="68" font-weight="700" fill="var(--sn-green)">Bundle Sheath</text>
                  <text x="554" y="86" font-size="8.3">Malate &rarr; CO&#8322;</text>
                  <text x="554" y="101" font-size="8.2" font-weight="600">High [CO&#8322;] near</text>
                  <text x="554" y="116" font-size="8.3" font-weight="700">RuBisCO</text>
                  <text x="554" y="132" font-size="8">Calvin cycle runs</text>
                  <text x="477" y="170" font-size="8.5" fill="var(--sn-green)" font-weight="600">Photorespiration suppressed (e.g. maize, sugarcane)</text>
                </g>
              </svg>""",
        "Light reactions on thylakoid membranes supply ATP and NADPH to the Calvin cycle in the stroma. C₄ plants use PEPcase (which has zero O₂ affinity) in mesophyll cells to concentrate CO₂ around RuBisCO inside bundle sheath cells, minimising photorespiration.",
    ),
    "bio_heart_circulation": (
        """<svg viewBox="0 0 640 208" role="img" aria-label="Human double circulation schematic showing right atrium and right ventricle pumping deoxygenated blood through the pulmonary artery to the lungs, oxygenated blood returning via pulmonary veins to left atrium and thick-walled left ventricle, and systemic aorta carrying oxygenated blood to body tissues">
                <defs>
                  <marker id="bh-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="bh-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="9.5" fill="currentColor" text-anchor="middle">
                  <!-- Top: Lungs -->
                  <rect x="242" y="14" width="156" height="36" rx="10" class="diag-mid"/>
                  <text x="320" y="30" font-weight="700" fill="var(--sn-red)">Lungs (Pulmonary)</text>
                  <text x="320" y="42" font-size="8" opacity=".82">CO&#8322; out &middot; O&#8322; loaded</text>
                  <!-- Center: 4-Chamber Heart (note anatomical Right is viewer's LEFT!) -->
                  <rect x="228" y="72" width="184" height="72" rx="10" class="diag-out" stroke-width="1.6"/>
                  <!-- RA (deox, left top) -->
                  <rect x="234" y="78" width="84" height="28" rx="5" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1.1"/>
                  <text x="276" y="96" font-weight="700" fill="var(--blue)">RA</text>
                  <!-- RV (deox, left bottom) -->
                  <rect x="234" y="110" width="84" height="28" rx="5" fill="var(--blue)" fill-opacity=".30" stroke="var(--blue)" stroke-width="1.3"/>
                  <text x="276" y="128" font-weight="700" fill="var(--blue)">RV</text>
                  <!-- LA (ox, right top) -->
                  <rect x="322" y="78" width="84" height="28" rx="5" fill="var(--sn-red)" fill-opacity=".18" stroke="var(--sn-red)" stroke-width="1.1"/>
                  <text x="364" y="96" font-weight="700" fill="var(--sn-red)">LA</text>
                  <!-- LV (ox, right bottom, THICK wall!) -->
                  <rect x="322" y="110" width="84" height="28" rx="5" fill="var(--sn-red)" fill-opacity=".28" stroke="var(--sn-red)" stroke-width="2.6"/>
                  <text x="364" y="128" font-weight="700" fill="var(--sn-red)">LV (thick)</text>
                  <!-- Bottom: Body tissues -->
                  <rect x="242" y="164" width="156" height="32" rx="10" class="diag-mid"/>
                  <text x="320" y="184" font-weight="700">Body Tissues (Systemic)</text>
                  <!-- Pulmonary artery: RV -> Lungs (BLUE, deoxygenated!) -->
                  <path d="M234 124H122V32h118" fill="none" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#bh-b)"/>
                  <text x="116" y="74" text-anchor="end" font-size="8.6" font-weight="700" fill="var(--blue)">Pulmonary artery</text>
                  <text x="116" y="86" text-anchor="end" font-size="7.8" opacity=".82">(deoxygenated!)</text>
                  <!-- Pulmonary vein: Lungs -> LA (RED, oxygenated!) -->
                  <path d="M398 32h118v60H408" fill="none" stroke="var(--sn-red)" stroke-width="2.2" marker-end="url(#bh-r)"/>
                  <text x="524" y="64" text-anchor="start" font-size="8.6" font-weight="700" fill="var(--sn-red)">Pulmonary vein</text>
                  <text x="524" y="76" text-anchor="start" font-size="7.8" opacity=".82">(oxygenated!)</text>
                  <!-- Aorta: LV -> Body (RED) -->
                  <path d="M406 124h110v56H400" fill="none" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#bh-r)"/>
                  <text x="524" y="150" text-anchor="start" font-size="8.6" font-weight="700" fill="var(--sn-red)">Aorta</text>
                  <text x="524" y="162" text-anchor="start" font-size="7.8" opacity=".82">(oxygenated)</text>
                  <!-- Vena cava: Body -> RA (BLUE) -->
                  <path d="M242 180H168V92h64" fill="none" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#bh-b)"/>
                  <text x="162" y="148" text-anchor="end" font-size="8.6" font-weight="700" fill="var(--blue)">Vena cava</text>
                  <text x="162" y="160" text-anchor="end" font-size="7.8" opacity=".82">(deoxygenated)</text>
                </g>
              </svg>""",
        "Artery vs vein is defined by DIRECTION relative to the heart (artery = away, vein = toward), NOT oxygen content! Thus the pulmonary artery carries deoxygenated blood from RV to lungs, while the pulmonary vein returns oxygenated blood to LA. The left ventricle has the thickest wall to drive systemic circulation.",
    ),
    "bio_double_fertilisation": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: angiosperm double fertilisation inside the embryo sac showing two haploid male gametes (n), one fusing with egg (n) to form diploid zygote (2n) via syngamy, and the second fusing with two polar nuclei (n plus n) to form triploid primary endosperm nucleus (3n) via triple fusion. Right: human gametogenesis ploidy comparison and HPG hormonal axis">
                <g font-family="Poppins, sans-serif" font-size="9.5" fill="currentColor" text-anchor="middle">
                  <!-- Left: Double fertilisation -->
                  <rect x="12" y="12" width="302" height="178" rx="12" class="diag-out"/>
                  <text x="163" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Angiosperm Double Fertilisation</text>
                  <!-- Embryo sac oval -->
                  <ellipse cx="163" cy="106" rx="124" ry="52" fill="var(--sn-green)" fill-opacity=".09" stroke="var(--sn-green)" stroke-width="1.8"/>
                  <!-- Syngamy -->
                  <rect x="66" y="76" width="84" height="32" rx="7" class="diag-mid"/>
                  <text x="108" y="90" font-size="8.4" font-weight="700" fill="var(--blue)">Syngamy</text>
                  <text x="108" y="102" font-size="8">n + n &rarr; 2n Zygote</text>
                  <!-- Triple fusion -->
                  <rect x="174" y="76" width="90" height="32" rx="7" fill="var(--sn-red)" fill-opacity=".14" stroke="var(--sn-red)" stroke-width="1.1"/>
                  <text x="219" y="90" font-size="8.4" font-weight="700" fill="var(--sn-red)">Triple fusion</text>
                  <text x="219" y="102" font-size="7.9">n + (n+n) &rarr; 3n PEN</text>
                  <!-- Labels inside embryo sac -->
                  <text x="163" y="128" font-size="8.4" font-weight="600">Embryo sac (7-celled, 8-nucleate)</text>
                  <text x="163" y="139" font-size="7.1" opacity=".82">3 antipodals &middot; 2 polar nuclei &middot; egg + 2 synergids</text>
                  <text x="163" y="177" font-size="8.5" opacity=".85">PEN develops into nutritive triploid (3n) endosperm</text>
                  <!-- Right: Ploidy & Hormone Axis -->
                  <rect x="328" y="12" width="300" height="178" rx="12" class="diag-mid"/>
                  <text x="478" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Human Gametogenesis &amp; Hormonal Axis</text>
                  <!-- HPG cascade -->
                  <rect x="348" y="42" width="260" height="24" rx="6" class="diag-out"/>
                  <text x="478" y="58" font-size="8.8" font-weight="700">Hypothalamus: GnRH</text>
                  <text x="478" y="77" font-size="9" font-weight="700" fill="var(--blue)">&darr;</text>
                  <rect x="348" y="81" width="260" height="26" rx="6" class="diag-out"/>
                  <text x="478" y="98" font-size="8.6" font-weight="600">Ant. Pituitary: FSH &amp; LH (LH surge &rarr; ovulation)</text>
                  <text x="478" y="118" font-size="9" font-weight="700" fill="var(--sn-red)">&darr;</text>
                  <rect x="348" y="122" width="124" height="52" rx="7" class="diag-out"/>
                  <text x="410" y="139" font-size="8.5" font-weight="700" fill="var(--blue)">Spermatogenesis</text>
                  <text x="410" y="152" font-size="7.9">1 diploid &rarr; 4 sperm (n)</text>
                  <text x="410" y="165" font-size="7.6" opacity=".8">Continuous from puberty</text>
                  <rect x="484" y="122" width="124" height="52" rx="7" class="diag-out"/>
                  <text x="546" y="139" font-size="8.5" font-weight="700" fill="var(--sn-red)">Oogenesis</text>
                  <text x="546" y="152" font-size="7.9">1 diploid &rarr; 1 ovum (n)</text>
                  <text x="546" y="165" font-size="7.6" opacity=".8">Unequal + polar bodies</text>
                </g>
              </svg>""",
        "Double fertilisation is unique to angiosperms: one sperm fuses with the egg (2n zygote) and the second fuses with the two polar nuclei (3n primary endosperm nucleus). In humans, meiosis begins prenatally in females and pauses at Diplotene (Prophase I) until puberty; the LH surge triggers ovulation.",
    ),
}
