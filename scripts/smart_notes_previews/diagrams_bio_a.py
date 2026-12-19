"""Modular SVG diagrams for SmartPrep Phase 6 Batch A Biology (Units 1–3)."""

from __future__ import annotations

BIO_A_DIAGRAMS: dict[str, tuple[str, str]] = {
    "bio_taxonomy_five_kingdom": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Left: descending taxonomic hierarchy funnel from Kingdom through Phylum or Division, Class, Order, Family, Genus to Species, noting broader group at top and fewest shared traits versus species as basic unit with highest similarity. Right: Whittaker five-kingdom overview branching by cell type and nutrition">
                <g font-family="Poppins, sans-serif" font-size="9.6" fill="currentColor" text-anchor="middle">
                  <!-- Left: Taxonomic Hierarchy -->
                  <rect x="12" y="12" width="276" height="182" rx="12" class="diag-out"/>
                  <text x="150" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Taxonomic Hierarchy (General &rarr; Specific)</text>
                  <rect x="44" y="40" width="212" height="18" rx="4" fill="var(--blue)" fill-opacity=".18" stroke="var(--blue)" stroke-width="1"/>
                  <text x="150" y="53" font-weight="700">Kingdom</text>
                  <rect x="56" y="61" width="188" height="18" rx="4" fill="var(--blue)" fill-opacity=".15"/>
                  <text x="150" y="74" font-weight="600">Phylum (Animal) / Division (Plant)</text>
                  <rect x="68" y="82" width="164" height="18" rx="4" fill="var(--blue)" fill-opacity=".13"/>
                  <text x="150" y="95">Class</text>
                  <rect x="80" y="103" width="140" height="18" rx="4" fill="var(--blue)" fill-opacity=".12"/>
                  <text x="150" y="116">Order</text>
                  <rect x="92" y="124" width="116" height="18" rx="4" fill="var(--sn-green)" fill-opacity=".15"/>
                  <text x="150" y="137">Family</text>
                  <rect x="104" y="145" width="92" height="18" rx="4" fill="var(--sn-green)" fill-opacity=".2"/>
                  <text x="150" y="158" font-weight="600" font-style="italic">Genus</text>
                  <rect x="116" y="166" width="68" height="18" rx="4" fill="var(--sn-green)" fill-opacity=".28" stroke="var(--sn-green)" stroke-width="1"/>
                  <text x="150" y="179" font-weight="700" font-style="italic">species</text>
                  <!-- Right: Whittaker 5-Kingdom -->
                  <rect x="302" y="12" width="326" height="182" rx="12" class="diag-mid"/>
                  <text x="465" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Whittaker (1969) Five-Kingdom Framework</text>
                  <!-- Split 1: Cell type -->
                  <rect x="318" y="46" width="128" height="32" rx="7" class="diag-out"/>
                  <text x="382" y="60" font-weight="700" fill="var(--sn-red)">Prokaryotic</text>
                  <text x="382" y="72" font-size="8.4" opacity=".82">No nuclear membrane</text>
                  <rect x="466" y="46" width="146" height="32" rx="7" class="diag-out"/>
                  <text x="539" y="60" font-weight="700" fill="var(--blue)">Eukaryotic</text>
                  <text x="539" y="72" font-size="8.4" opacity=".82">Membrane-bound nucleus</text>
                  <!-- Monera box -->
                  <path d="M382 78v22" stroke="var(--sn-red)" stroke-width="1.6"/>
                  <rect x="322" y="100" width="120" height="34" rx="7" fill="var(--sn-red)" fill-opacity=".14" stroke="var(--sn-red)" stroke-width="1.2"/>
                  <text x="382" y="115" font-weight="700" fill="var(--sn-red)">1. Monera</text>
                  <text x="382" y="127" font-size="8.2">Bacteria, Cyanobacteria</text>
                  <!-- Eukaryote branches -->
                  <path d="M539 78v11H490v11M539 89v11M539 89h56v11" fill="none" stroke="var(--blue)" stroke-width="1.4"/>
                  <rect x="454" y="100" width="76" height="34" rx="6" class="diag-out"/>
                  <text x="492" y="115" font-size="8.8" font-weight="700">2. Protista</text>
                  <text x="492" y="127" font-size="7.6">Unicellular</text>
                  <rect x="536" y="100" width="76" height="34" rx="6" class="diag-out"/>
                  <text x="574" y="115" font-size="8.8" font-weight="700">3. Fungi</text>
                  <text x="574" y="127" font-size="7.6">Chitin wall</text>
                  <!-- Bottom Plantae & Animalia -->
                  <rect x="454" y="144" width="76" height="34" rx="6" fill="var(--sn-green)" fill-opacity=".16" stroke="var(--sn-green)" stroke-width="1.1"/>
                  <text x="492" y="159" font-size="8.8" font-weight="700" fill="var(--sn-green)">4. Plantae</text>
                  <text x="492" y="171" font-size="7.6">Cellulose wall</text>
                  <rect x="536" y="144" width="76" height="34" rx="6" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="1.1"/>
                  <text x="574" y="159" font-size="8.8" font-weight="700" fill="var(--blue)">5. Animalia</text>
                  <text x="574" y="171" font-size="7.6">No cell wall</text>
                  <text x="382" y="158" font-size="8.2" opacity=".82">Viruses, viroids &amp; lichens</text>
                  <text x="382" y="171" font-size="8.2" opacity=".82">sit OUTSIDE 5 kingdoms.</text>
                </g>
              </svg>""",
        "Moving down from Kingdom to species increases shared morphological and genetic similarity. Note that Whittaker's 1969 five-kingdom system is the IAT/NCERT textbook framework; modern phylogenetics uses Woese's three domains (Bacteria, Archaea, Eukarya).",
    ),
    "bio_struct_dicot_monocot": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Cross-section comparison of dicot stem with vascular bundles arranged in a ring containing cambium (open) around a central pith versus monocot stem with scattered collateral closed vascular bundles lacking cambium inside ground tissue">
                <g font-family="Poppins, sans-serif" font-size="10" fill="currentColor" text-anchor="middle">
                  <!-- Left: Dicot stem -->
                  <rect x="12" y="12" width="298" height="178" rx="12" class="diag-out"/>
                  <text x="161" y="30" font-weight="600" fill="var(--blue)">Dicot Stem T.S. (Ring, Open Bundles)</text>
                  <circle cx="136" cy="108" r="60" fill="var(--sn-green)" fill-opacity=".08" stroke="var(--sn-green)" stroke-width="2"/>
                  <circle cx="136" cy="108" r="21" fill="var(--surface)" stroke="currentColor" stroke-opacity=".28" stroke-dasharray="3 2"/>
                  <text x="136" y="111" font-size="8.5" opacity=".8">Pith</text>
                  <!-- 8 ring vascular bundles (cambium strip between phloem outer & xylem inner) -->
                  <g>
                    <g transform="translate(136,108) rotate(0)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(45)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(90)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(135)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(180)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(225)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(270)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                    <g transform="translate(136,108) rotate(315)"><ellipse cx="0" cy="-38" rx="6" ry="9" fill="var(--blue)" fill-opacity=".22" stroke="var(--blue)" stroke-width="1"/><line x1="-5" y1="-38" x2="5" y2="-38" stroke="var(--sn-red)" stroke-width="1.6"/></g>
                  </g>
                  <g text-anchor="start" font-size="8.6">
                    <text x="208" y="84" font-weight="600" fill="var(--blue)">&bull; Ring layout</text>
                    <text x="208" y="102" font-weight="600" fill="var(--sn-red)">&bull; Cambium</text>
                    <text x="216" y="114" font-size="8" opacity=".8">(open bundle)</text>
                    <text x="208" y="132">&bull; Endarch xylem</text>
                    <text x="208" y="148">&bull; 2&deg; growth yes</text>
                  </g>
                  <text x="161" y="180" font-size="8.8" opacity=".8">Distinct cortex, pericycle &amp; pith</text>
                  <!-- Right: Monocot stem -->
                  <rect x="330" y="12" width="298" height="178" rx="12" class="diag-out"/>
                  <text x="479" y="30" font-weight="600" fill="var(--blue)">Monocot Stem T.S. (Scattered, Closed)</text>
                  <circle cx="446" cy="108" r="60" fill="var(--blue)" fill-opacity=".06" stroke="var(--blue)" stroke-width="2"/>
                  <!-- Scattered smaller outer, larger inner bundles (closed, no cambium) -->
                  <g fill="var(--sn-red)" fill-opacity=".35" stroke="var(--sn-red)" stroke-width="1">
                    <circle cx="446" cy="64" r="3.4"/><circle cx="478" cy="74" r="3.4"/><circle cx="490" cy="108" r="3.4"/><circle cx="476" cy="142" r="3.4"/>
                    <circle cx="446" cy="152" r="3.4"/><circle cx="412" cy="140" r="3.4"/><circle cx="402" cy="108" r="3.4"/><circle cx="414" cy="74" r="3.4"/>
                    <circle cx="432" cy="92" r="5.2"/><circle cx="464" cy="94" r="5.2"/><circle cx="448" cy="122" r="5.2"/><circle cx="426" cy="122" r="4.8"/><circle cx="466" cy="124" r="4.8"/>
                  </g>
                  <g text-anchor="start" font-size="8.6">
                    <text x="518" y="84" font-weight="600" fill="var(--sn-red)">&bull; Scattered</text>
                    <text x="518" y="102" font-weight="600">&bull; No cambium</text>
                    <text x="526" y="114" font-size="8" opacity=".8">(closed bundle)</text>
                    <text x="518" y="132">&bull; Bundle sheath</text>
                    <text x="518" y="148">&bull; No pith/2&deg;</text>
                  </g>
                  <text x="479" y="180" font-size="8.8" opacity=".8">Smaller peripheral, larger central bundles</text>
                </g>
              </svg>""",
        "Diagnostic stem cross-sections: dicot stems arrange open vascular bundles (with cambium between phloem and xylem) in a ring around a central pith; monocot stems scatter closed bundles (no cambium, sclerenchyma sheath) throughout ground tissue.",
    ),
    "bio_cell_cycle_mitosis": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Left: eukaryotic cell cycle wheel showing G1 growth phase (2n, 2C), S DNA synthesis phase (2n, 2C to 4C), G2 preparation phase (2n, 4C), and M phase mitosis and cytokinesis restoring 2n and 2C. Right: chromosome count versus DNA content table comparing mitosis and meiosis I and II">
                <g font-family="Poppins, sans-serif" font-size="9.8" fill="currentColor" text-anchor="middle">
                  <!-- Left: Cell cycle wheel -->
                  <rect x="12" y="12" width="278" height="182" rx="12" class="diag-out"/>
                  <text x="151" y="30" font-size="10.2" font-weight="600" fill="var(--blue)">Cell Cycle: Chromosome (n) vs DNA (C)</text>
                  <!-- Outer ring sectors drawn cleanly with arcs centered (151, 108) r=52 -->
                  <circle cx="151" cy="108" r="52" fill="none" stroke="var(--blue)" stroke-width="18" stroke-opacity=".22"/>
                  <!-- G1 (top-right to bottom-right) -->
                  <path d="M151 56A52 52 0 0 1 196 134" fill="none" stroke="var(--sn-green)" stroke-width="16"/>
                  <!-- S (bottom-right to left) -->
                  <path d="M196 134A52 52 0 0 1 106 134" fill="none" stroke="var(--blue)" stroke-width="16"/>
                  <!-- G2 (left to top-left) -->
                  <path d="M106 134A52 52 0 0 1 128 61.4" fill="none" stroke="var(--sn-red)" stroke-width="16"/>
                  <!-- M (small top wedge) -->
                  <path d="M128 61.4A52 52 0 0 1 151 56" fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="16"/>
                  <text x="151" y="104" font-size="9.4" font-weight="700">Interphase</text>
                  <text x="151" y="118" font-size="8.2" opacity=".78">~95% of cycle</text>
                  <text x="216" y="88" font-size="9" font-weight="700" fill="var(--sn-green)" text-anchor="start">G&#8321;</text>
                  <text x="216" y="100" font-size="7.8" text-anchor="start">2n, 2C</text>
                  <text x="151" y="177" font-size="9" font-weight="700" fill="var(--blue)">S: DNA doubles (2C&rarr;4C), STILL 2n!</text>
                  <text x="86" y="96" font-size="9" font-weight="700" fill="var(--sn-red)" text-anchor="end">G&#8322;</text>
                  <text x="86" y="108" font-size="7.8" text-anchor="end">2n, 4C</text>
                  <text x="132" y="45" font-size="8.8" font-weight="700">M</text>
                  <!-- Right: Mitosis vs Meiosis summary -->
                  <rect x="304" y="12" width="324" height="182" rx="12" class="diag-mid"/>
                  <text x="466" y="32" font-size="10.2" font-weight="600" fill="var(--blue)">Ploidy &amp; DNA Tracking (Human 2n = 46)</text>
                  <line x1="320" y1="54" x2="612" y2="54" stroke="currentColor" stroke-opacity=".2"/>
                  <g font-size="8.9" font-weight="700">
                    <text x="366" y="48">Stage</text><text x="460" y="48">Chrom (n)</text><text x="530" y="48">DNA (C)</text><text x="588" y="48">Cells</text>
                  </g>
                  <g font-size="8.7">
                    <text x="366" y="75" font-weight="600">G&#8321; (before S)</text><text x="460" y="75">2n (46)</text><text x="530" y="75">2C</text><text x="588" y="75">1</text>
                    <text x="366" y="98" font-weight="600" fill="var(--blue)">G&#8322; (after S)</text><text x="460" y="98" fill="var(--blue)" font-weight="700">2n (46)</text><text x="530" y="98" fill="var(--blue)" font-weight="700">4C</text><text x="588" y="98">1</text>
                    <text x="366" y="121" font-weight="600" fill="var(--sn-green)">End Mitosis</text><text x="460" y="121" fill="var(--sn-green)">2n (46)</text><text x="530" y="121" fill="var(--sn-green)">2C</text><text x="588" y="121">2</text>
                    <text x="366" y="144" font-weight="600" fill="var(--sn-red)">End Meiosis I</text><text x="460" y="144" fill="var(--sn-red)">n (23)</text><text x="530" y="144" fill="var(--sn-red)">2C</text><text x="588" y="144">2</text>
                    <text x="366" y="167" font-weight="600" fill="var(--sn-red)">End Meiosis II</text><text x="460" y="167" fill="var(--sn-red)">n (23)</text><text x="530" y="167" fill="var(--sn-red)">1C</text><text x="588" y="167">4</text>
                  </g>
                  <text x="466" y="186" font-size="8.2" opacity=".82">Crossing over occurs strictly in Pachytene (Prophase I).</text>
                </g>
              </svg>""",
        "In S phase, DNA content doubles (2C → 4C) while sister chromatids remain joined at one centromere, so chromosome count stays 2n! Meiosis I halves chromosome number (2n → n) while Meiosis II separates sister chromatids (2C → 1C).",
    ),
}
