"""Modular SVG diagrams for SmartPrep Phase 4 Batch A Chemistry (Ch 1–4)."""

from __future__ import annotations

CHEM_A_DIAGRAMS: dict[str, tuple[str, str]] = {
    "chem_mole_bridge": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Mole conversion bridge diagram connecting mass in grams, moles n at the centre, number of particles via Avogadro constant, solution volume via molarity, and ideal gas volume at STP">
                <defs>
                  <marker id="cm-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor" text-anchor="middle">
                  <!-- Centre node: MOLES -->
                  <rect x="248" y="68" width="144" height="68" rx="14" class="diag-mid"/>
                  <text x="320" y="96" font-size="14" font-weight="700" fill="var(--blue)">Moles (n)</text>
                  <text x="320" y="118" font-size="10.2" opacity=".84">Central unit bridge</text>
                  <!-- Left: Mass -->
                  <rect x="22" y="20" width="148" height="58" rx="10" class="diag-out"/>
                  <text x="96" y="46" font-weight="600">Mass (m, in g)</text>
                  <text x="96" y="64" font-size="10" opacity=".8">m = n &times; M (molar mass)</text>
                  <path d="M174 58L244 88" stroke="var(--blue)" stroke-width="1.9" marker-start="url(#cm-b)" marker-end="url(#cm-b)"/>
                  <text x="206" y="60" font-size="9.8" fill="var(--blue)" font-weight="600">&divide; M / &times; M</text>
                  <!-- Bottom-Left: Particles -->
                  <rect x="22" y="126" width="148" height="58" rx="10" class="diag-out"/>
                  <text x="96" y="152" font-weight="600">Particles (N)</text>
                  <text x="96" y="170" font-size="10" opacity=".8">atoms / molecules / ions</text>
                  <path d="M174 146L244 116" stroke="var(--blue)" stroke-width="1.9" marker-start="url(#cm-b)" marker-end="url(#cm-b)"/>
                  <text x="208" y="148" font-size="9.8" fill="var(--blue)" font-weight="600">&divide; N<tspan baseline-shift="sub" font-size="78%">A</tspan> / &times; N<tspan baseline-shift="sub" font-size="78%">A</tspan></text>
                  <!-- Right: Solution Volume -->
                  <rect x="470" y="20" width="148" height="58" rx="10" class="diag-out"/>
                  <text x="544" y="46" font-weight="600">Solution V (L)</text>
                  <text x="544" y="64" font-size="10" opacity=".8">n = Molarity &times; V(L)</text>
                  <path d="M396 88L466 58" stroke="var(--blue)" stroke-width="1.9" marker-start="url(#cm-b)" marker-end="url(#cm-b)"/>
                  <text x="434" y="60" font-size="9.8" fill="var(--blue)" font-weight="600">&times; M<tspan baseline-shift="sub" font-size="78%">sol</tspan></text>
                  <!-- Bottom-Right: Ideal Gas STP -->
                  <rect x="470" y="126" width="148" height="58" rx="10" class="diag-out"/>
                  <text x="544" y="152" font-weight="600">Ideal Gas at STP</text>
                  <text x="544" y="170" font-size="9.6" opacity=".8">22.7 L (1 bar) &middot; 22.4 L (1 atm)</text>
                  <path d="M396 116L466 146" stroke="var(--blue)" stroke-width="1.9" marker-start="url(#cm-b)" marker-end="url(#cm-b)"/>
                  <text x="434" y="148" font-size="9.8" fill="var(--blue)" font-weight="600">&divide; V<tspan baseline-shift="sub" font-size="78%">m</tspan></text>
                  <text x="320" y="196" font-size="10.2" opacity=".82">N<tspan baseline-shift="sub" font-size="78%">A</tspan> = 6.022 &times; 10&sup2;&sup3; mol&#8315;&sup1; &nbsp;|&nbsp; Always convert mass, particles or gas volume to moles FIRST.</text>
                </g>
              </svg>""",
        "Stoichiometry compares moles, never raw grams. Under modern IUPAC STP (0 °C, 1 bar) one mole of ideal gas occupies 22.7 L; older textbook STP (0 °C, 1 atm) uses 22.4 L.",
    ),
    "chem_orbital_shapes": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Comparison between Bohr fixed circular orbit and quantum mechanical orbital probability regions showing spherical s orbital, dumbbell p orbital with nodal plane, and four-lobed d orbital">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor" text-anchor="middle">
                  <!-- Panel 1: Bohr Orbit (classical ring) -->
                  <rect x="12" y="14" width="144" height="174" rx="12" class="diag-out"/>
                  <text x="84" y="34" font-weight="600" fill="var(--sn-red)">Bohr orbit (1D path)</text>
                  <circle cx="84" cy="100" r="38" fill="none" stroke="var(--sn-red)" stroke-width="2" stroke-dasharray="4 3"/>
                  <circle cx="84" cy="100" r="5" fill="currentColor"/>
                  <circle cx="122" cy="100" r="4" fill="var(--sn-red)"/>
                  <text x="84" y="158" font-size="9.6" opacity=".82">Fixed radius r<tspan baseline-shift="sub" font-size="78%">n</tspan></text>
                  <text x="84" y="172" font-size="9.6" opacity=".82">(H-like 1-e&minus; only)</text>
                  <!-- Panel 2: s orbital (spherical probability cloud) -->
                  <rect x="168" y="14" width="144" height="174" rx="12" class="diag-out"/>
                  <text x="240" y="34" font-weight="600" fill="var(--blue)">s orbital (l = 0)</text>
                  <circle cx="240" cy="100" r="36" fill="var(--blue)" fill-opacity=".18" stroke="var(--blue)" stroke-width="1.6" stroke-dasharray="3 2"/>
                  <circle cx="240" cy="100" r="22" fill="var(--blue)" fill-opacity=".22"/>
                  <circle cx="240" cy="100" r="2.5" fill="currentColor"/>
                  <text x="240" y="158" font-size="9.6" opacity=".82">Spherical boundary</text>
                  <text x="240" y="172" font-size="9.6" opacity=".82">0 angular nodes</text>
                  <!-- Panel 3: p_x orbital (dumbbell + nodal plane) -->
                  <rect x="324" y="14" width="144" height="174" rx="12" class="diag-out"/>
                  <text x="396" y="34" font-weight="600" fill="var(--sn-green)">p<tspan baseline-shift="sub" font-size="78%">x</tspan> orbital (l = 1)</text>
                  <line x1="396" y1="54" x2="396" y2="144" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <ellipse cx="368" cy="100" rx="26" ry="17" fill="var(--blue)" fill-opacity=".25" stroke="var(--blue)" stroke-width="1.6"/>
                  <ellipse cx="424" cy="100" rx="26" ry="17" fill="var(--sn-green)" fill-opacity=".25" stroke="var(--sn-green)" stroke-width="1.6"/>
                  <text x="368" y="104" font-size="11" font-weight="700" fill="var(--blue)">&minus;</text>
                  <text x="424" y="104" font-size="11" font-weight="700" fill="var(--sn-green)">+</text>
                  <text x="396" y="158" font-size="9.6" opacity=".82">Dumbbell (&plusmn; &psi; phase)</text>
                  <text x="396" y="172" font-size="9.6" opacity=".82">1 angular nodal plane</text>
                  <!-- Panel 4: d_xy orbital (4 lobes) -->
                  <rect x="480" y="14" width="148" height="174" rx="12" class="diag-out"/>
                  <text x="554" y="34" font-weight="600" fill="var(--blue)">d<tspan baseline-shift="sub" font-size="78%">xy</tspan> orbital (l = 2)</text>
                  <line x1="554" y1="56" x2="554" y2="144" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="3 3"/>
                  <line x1="510" y1="100" x2="598" y2="100" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="3 3"/>
                  <ellipse cx="534" cy="80" rx="16" ry="10" transform="rotate(45 534 80)" fill="var(--sn-green)" fill-opacity=".26" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <ellipse cx="574" cy="120" rx="16" ry="10" transform="rotate(45 574 120)" fill="var(--sn-green)" fill-opacity=".26" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <ellipse cx="574" cy="80" rx="16" ry="10" transform="rotate(-45 574 80)" fill="var(--blue)" fill-opacity=".24" stroke="var(--blue)" stroke-width="1.5"/>
                  <ellipse cx="534" cy="120" rx="16" ry="10" transform="rotate(-45 534 120)" fill="var(--blue)" fill-opacity=".24" stroke="var(--blue)" stroke-width="1.5"/>
                  <text x="554" y="158" font-size="9.6" opacity=".82">Four-lobed cloverleaf</text>
                  <text x="554" y="172" font-size="9.6" opacity=".82">2 angular nodal planes</text>
                </g>
              </svg>""",
        "An orbital is NOT a classical track: boundary surfaces enclose ~90% of the electron probability density |ψ|². Plus/minus signs mark wavefunction phase (not electric charge). Angular nodes equal l; radial nodes equal n − l − 1.",
    ),
    "chem_periodic_trends": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Periodic table schematic showing trends across a period left to right where effective nuclear charge, ionisation enthalpy and electronegativity generally increase while atomic radius decreases, and down a group where atomic radius increases while ionisation enthalpy and electronegativity decrease">
                <defs>
                  <marker id="pt-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="pt-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="pt-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Top across-period arrow -->
                  <path d="M126 30h430" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#pt-b)"/>
                  <text x="340" y="21" text-anchor="middle" font-weight="600" fill="var(--blue)">Across a Period (Z<tspan baseline-shift="sub" font-size="78%">eff</tspan> &uarr;, shells const): IE<tspan baseline-shift="sub" font-size="78%">1</tspan> &uarr;*, EN &uarr;, Atomic Radius &darr;</text>
                  <!-- Stylized Periodic Table silhouette -->
                  <rect x="126" y="46" width="52" height="114" rx="5" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.6"/>
                  <text x="152" y="106" text-anchor="middle" font-weight="600" fill="var(--blue)">s</text>
                  <rect x="184" y="74" width="214" height="86" rx="5" fill="var(--blue)" fill-opacity=".08" stroke="var(--blue)" stroke-opacity=".5" stroke-width="1.4"/>
                  <text x="291" y="121" text-anchor="middle" font-weight="600">d-block (transition)</text>
                  <rect x="404" y="46" width="152" height="114" rx="5" fill="var(--sn-green)" fill-opacity=".1" stroke="var(--sn-green)" stroke-width="1.6"/>
                  <text x="480" y="106" text-anchor="middle" font-weight="600" fill="var(--sn-green)">p-block</text>
                  <rect x="184" y="168" width="292" height="22" rx="4" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-opacity=".6" stroke-width="1.2"/>
                  <text x="330" y="183" text-anchor="middle" font-size="9.6" font-weight="600" fill="var(--sn-red-ink)">f-block (lanthanoids &amp; actinoids — contraction)</text>
                  <!-- Down-group arrow -->
                  <path d="M98 52v106" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#pt-r)"/>
                  <text x="90" y="88" text-anchor="end" font-size="10" font-weight="600" fill="var(--sn-red)">Radius &uarr;</text>
                  <text x="90" y="104" text-anchor="end" font-size="10" font-weight="600" fill="var(--sn-red)">IE<tspan baseline-shift="sub" font-size="78%">1</tspan> &darr;</text>
                  <text x="90" y="120" text-anchor="end" font-size="10" font-weight="600" fill="var(--sn-red)">EN &darr;</text>
                  <!-- Key exceptions callout -->
                  <text x="568" y="88" font-size="9.6" font-weight="600" fill="var(--sn-green)">*Key</text>
                  <text x="568" y="102" font-size="9.2" opacity=".84">Be &gt; B</text>
                  <text x="568" y="116" font-size="9.2" opacity=".84">N &gt; O</text>
                  <text x="568" y="130" font-size="9.2" opacity=".84">Cl &gt; F (EA)</text>
                </g>
              </svg>""",
        "General trends are NOT exceptionless: in Period 2, filled 2s² gives Be higher IE₁ than B, and half-filled 2p³ gives N higher IE₁ than O. Electron gain enthalpy is more negative for Cl than F due to compact 2p electron–electron repulsion.",
    ),
    "chem_vsepr_shapes": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Four VSEPR molecular geometries comparing bond angles: BF3 trigonal planar 120 degrees, CH4 tetrahedral 109.5 degrees, NH3 trigonal pyramidal 107 degrees with one lone pair, and H2O bent 104.5 degrees with two lone pairs">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor" text-anchor="middle">
                  <!-- BF3 -->
                  <rect x="10" y="14" width="146" height="174" rx="12" class="diag-out"/>
                  <text x="83" y="34" font-weight="700" fill="var(--blue)">BF<tspan baseline-shift="sub" font-size="78%">3</tspan> (sp&sup2;)</text>
                  <line x1="83" y1="100" x2="83" y2="62" stroke="currentColor" stroke-width="2.2"/>
                  <line x1="83" y1="100" x2="50" y2="119" stroke="currentColor" stroke-width="2.2"/>
                  <line x1="83" y1="100" x2="116" y2="119" stroke="currentColor" stroke-width="2.2"/>
                  <circle cx="83" cy="100" r="10" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.6"/>
                  <text x="83" y="104" font-size="9.8" font-weight="700" fill="var(--blue)">B</text>
                  <text x="83" y="57" font-weight="600">F</text><text x="41" y="124" font-weight="600">F</text><text x="125" y="124" font-weight="600">F</text>
                  <text x="83" y="142" font-size="10" fill="var(--sn-green)" font-weight="600">120&deg;</text>
                  <text x="83" y="160" font-size="9.6" opacity=".82">Trigonal planar</text>
                  <text x="83" y="174" font-size="9.2" opacity=".76">3 BP, 0 LP</text>
                  <!-- CH4 -->
                  <rect x="168" y="14" width="146" height="174" rx="12" class="diag-out"/>
                  <text x="241" y="34" font-weight="700" fill="var(--blue)">CH<tspan baseline-shift="sub" font-size="78%">4</tspan> (sp&sup3;)</text>
                  <line x1="241" y1="100" x2="241" y2="62" stroke="currentColor" stroke-width="2.2"/>
                  <line x1="241" y1="100" x2="206" y2="118" stroke="currentColor" stroke-width="2.2"/>
                  <polygon points="241,100 264,124 272,115" fill="currentColor"/>
                  <line x1="241" y1="100" x2="269" y2="90" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/>
                  <circle cx="241" cy="100" r="10" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.6"/>
                  <text x="241" y="104" font-size="9.8" font-weight="700" fill="var(--blue)">C</text>
                  <text x="241" y="57" font-weight="600">H</text><text x="197" y="124" font-weight="600">H</text><text x="278" y="126" font-weight="600">H</text><text x="278" y="92" font-weight="600">H</text>
                  <text x="241" y="142" font-size="10" fill="var(--sn-green)" font-weight="600">109.5&deg;</text>
                  <text x="241" y="160" font-size="9.6" opacity=".82">Tetrahedral</text>
                  <text x="241" y="174" font-size="9.2" opacity=".76">4 BP, 0 LP</text>
                  <!-- NH3 -->
                  <rect x="326" y="14" width="146" height="174" rx="12" class="diag-out"/>
                  <text x="399" y="34" font-weight="700" fill="var(--blue)">NH<tspan baseline-shift="sub" font-size="78%">3</tspan> (sp&sup3;)</text>
                  <!-- Lone pair lobe -->
                  <ellipse cx="399" cy="70" rx="11" ry="14" fill="var(--sn-red)" fill-opacity=".14" stroke="var(--sn-red)" stroke-width="1.3" stroke-dasharray="2 2"/>
                  <circle cx="395" cy="67" r="2" fill="var(--sn-red)"/><circle cx="403" cy="67" r="2" fill="var(--sn-red)"/>
                  <line x1="399" y1="100" x2="368" y2="119" stroke="currentColor" stroke-width="2.2"/>
                  <line x1="399" y1="100" x2="399" y2="127" stroke="currentColor" stroke-width="2.2"/>
                  <line x1="399" y1="100" x2="430" y2="119" stroke="currentColor" stroke-width="2.2"/>
                  <circle cx="399" cy="100" r="10" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.6"/>
                  <text x="399" y="104" font-size="9.8" font-weight="700" fill="var(--blue)">N</text>
                  <text x="359" y="124" font-weight="600">H</text><text x="399" y="139" font-weight="600">H</text><text x="439" y="124" font-weight="600">H</text>
                  <text x="399" y="152" font-size="10" fill="var(--sn-red)" font-weight="600">~107&deg;</text>
                  <text x="399" y="166" font-size="9.4" opacity=".82">Trigonal pyramidal</text>
                  <text x="399" y="179" font-size="9" opacity=".76">3 BP, 1 LP</text>
                  <!-- H2O -->
                  <rect x="484" y="14" width="146" height="174" rx="12" class="diag-out"/>
                  <text x="557" y="34" font-weight="700" fill="var(--blue)">H<tspan baseline-shift="sub" font-size="78%">2</tspan>O (sp&sup3;)</text>
                  <ellipse cx="542" cy="74" rx="9" ry="12" transform="rotate(-24 542 74)" fill="var(--sn-red)" fill-opacity=".14" stroke="var(--sn-red)" stroke-width="1.2" stroke-dasharray="2 2"/>
                  <circle cx="539" cy="71" r="1.9" fill="var(--sn-red)"/><circle cx="545" cy="74" r="1.9" fill="var(--sn-red)"/>
                  <ellipse cx="572" cy="74" rx="9" ry="12" transform="rotate(24 572 74)" fill="var(--sn-red)" fill-opacity=".14" stroke="var(--sn-red)" stroke-width="1.2" stroke-dasharray="2 2"/>
                  <circle cx="569" cy="74" r="1.9" fill="var(--sn-red)"/><circle cx="575" cy="71" r="1.9" fill="var(--sn-red)"/>
                  <line x1="557" y1="102" x2="528" y2="124" stroke="currentColor" stroke-width="2.2"/>
                  <line x1="557" y1="102" x2="586" y2="124" stroke="currentColor" stroke-width="2.2"/>
                  <circle cx="557" cy="102" r="10" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="1.6"/>
                  <text x="557" y="106" font-size="9.8" font-weight="700" fill="var(--sn-red-ink)">O</text>
                  <text x="519" y="129" font-weight="600">H</text><text x="595" y="129" font-weight="600">H</text>
                  <text x="557" y="148" font-size="10" fill="var(--sn-red)" font-weight="600">~104.5&deg;</text>
                  <text x="557" y="164" font-size="9.6" opacity=".82">Bent (V-shaped)</text>
                  <text x="557" y="177" font-size="9.2" opacity=".76">2 BP, 2 LP</text>
                </g>
              </svg>""",
        "VSEPR repulsion follows LP–LP > LP–BP > BP–BP. Each lone pair occupies more angular space around the sp³ central atom, compressing the bond angle from 109.5° (CH₄) to ~107° (NH₃) and ~104.5° (H₂O).",
    ),
}
