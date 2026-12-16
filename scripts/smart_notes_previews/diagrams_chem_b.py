"""Modular SVG diagrams for SmartPrep Phase 4 Batch B Chemistry (Ch 5–10)."""

from __future__ import annotations

CHEM_B_DIAGRAMS: dict[str, tuple[str, str]] = {
    "chem_thermo_sign": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Chemistry thermodynamic sign convention diagram for a system box: heat absorbed q greater than zero enters, work done on the system w greater than zero enters, heat released q less than zero exits, work done by the system w less than zero exits, with Delta U equals q plus w and spontaneous reaction condition Delta G less than zero">
                <defs>
                  <marker id="ct-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                  <marker id="ct-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- System box -->
                  <rect x="200" y="42" width="240" height="114" rx="14" class="diag-mid"/>
                  <text x="320" y="76" text-anchor="middle" font-weight="700" font-size="13.5" fill="var(--blue)">Chemical System</text>
                  <text x="320" y="102" text-anchor="middle" font-weight="600">&Delta;U = q + w  (IUPAC)</text>
                  <text x="320" y="124" text-anchor="middle" font-size="10.2" opacity=".82">w = &minus;P<tspan baseline-shift="sub" font-size="78%">ext</tspan>&Delta;V  (expansion &lt; 0)</text>
                  <text x="320" y="143" text-anchor="middle" font-size="10" fill="var(--sn-green)" font-weight="600">&Delta;G = &Delta;H &minus; T&Delta;S &lt; 0 &rArr; spontaneous</text>
                  <!-- Incoming q > 0, w > 0 -->
                  <path d="M96 76h98" stroke="var(--sn-green)" stroke-width="2.3" marker-end="url(#ct-g)"/>
                  <text x="142" y="66" text-anchor="middle" font-weight="600" fill="var(--sn-green)">q &gt; 0 (in)</text>
                  <path d="M96 122h98" stroke="var(--sn-green)" stroke-width="2.3" marker-end="url(#ct-g)"/>
                  <text x="142" y="112" text-anchor="middle" font-weight="600" fill="var(--sn-green)">w &gt; 0 (on sys.)</text>
                  <!-- Outgoing q < 0, w < 0 -->
                  <path d="M446 76h98" stroke="var(--sn-red)" stroke-width="2.3" marker-end="url(#ct-r)"/>
                  <text x="498" y="66" text-anchor="middle" font-weight="600" fill="var(--sn-red)">q &lt; 0 (exo.)</text>
                  <path d="M446 122h98" stroke="var(--sn-red)" stroke-width="2.3" marker-end="url(#ct-r)"/>
                  <text x="498" y="112" text-anchor="middle" font-weight="600" fill="var(--sn-red)">w &lt; 0 (by sys.)</text>
                  <!-- Warning footer -->
                  <text x="320" y="184" text-anchor="middle" font-size="10.2" opacity=".84">Note: Opposite to Physics (where &Delta;U = q &minus; W). Compression gives &Delta;V &lt; 0 &rArr; w &gt; 0.</text>
                </g>
              </svg>""",
        "IUPAC / Chemistry sign convention treats EVERY energy entering the system as positive (ΔU = q + w). Work done BY an expanding gas is negative (w = −P_ext ΔV < 0), opposite to the Physics engine convention.",
    ),
    "chem_eq_titration": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Strong acid versus strong base titration curve plotting pH from 1 to 13 against volume of NaOH added, showing a sharp vertical jump around the equivalence point at pH 7, alongside a Q versus K direction bar">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left: Strong Acid-Strong Base titration -->
                  <rect x="12" y="12" width="320" height="178" rx="12" class="diag-out"/>
                  <text x="172" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Strong acid + strong base (298 K)</text>
                  <path d="M56 158V46M56 158h248" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M56 102h248" stroke="currentColor" stroke-opacity=".25" stroke-width="1" stroke-dasharray="4 3"/>
                  <!-- Titration S-curve with steep jump at x=180 -->
                  <path d="M62 148Q152 146 168 134Q178 124 180 102Q182 80 192 70Q208 58 294 56" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
                  <circle cx="180" cy="102" r="4.5" fill="var(--sn-red)"/>
                  <text x="200" y="106" font-size="10" fill="var(--sn-red)" font-weight="600">Equiv. pt. (pH = 7)</text>
                  <text x="48" y="150" text-anchor="end" font-size="9.5">1</text>
                  <text x="48" y="106" text-anchor="end" font-size="9.5">7</text>
                  <text x="48" y="61" text-anchor="end" font-size="9.5">13</text>
                  <text x="36" y="45" text-anchor="middle" font-size="10" font-weight="600">pH</text>
                  <text x="180" y="176" text-anchor="middle" font-size="9.8" opacity=".82">Volume of NaOH added</text>
                  <!-- Right: Q vs K direction -->
                  <rect x="346" y="12" width="282" height="178" rx="12" class="diag-out"/>
                  <text x="487" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Reaction quotient Q vs K</text>
                  <line x1="378" y1="98" x2="596" y2="98" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
                  <circle cx="487" cy="98" r="7" fill="var(--sn-green)"/>
                  <text x="487" y="80" text-anchor="middle" font-weight="700" fill="var(--sn-green)">Q = K</text>
                  <text x="487" y="122" text-anchor="middle" font-size="9.6" fill="var(--sn-green)">Equilibrium</text>
                  <text x="422" y="80" text-anchor="middle" font-weight="600" fill="var(--blue)">Q &lt; K</text>
                  <text x="422" y="122" text-anchor="middle" font-size="9.5" opacity=".84">Forward (&rarr;)</text>
                  <text x="552" y="80" text-anchor="middle" font-weight="600" fill="var(--sn-red)">Q &gt; K</text>
                  <text x="552" y="122" text-anchor="middle" font-size="9.5" opacity=".84">Reverse (&larr;)</text>
                  <text x="487" y="160" text-anchor="middle" font-size="9.8" opacity=".82">K depends ONLY on temperature T.</text>
                  <text x="487" y="174" text-anchor="middle" font-size="9.5" opacity=".76">Neutral pH = 7 strictly at 25 &deg;C (K<tspan baseline-shift="sub" font-size="78%">w</tspan> = 10&#8315;&#185;&#8308;).</text>
                </g>
              </svg>""",
        "For strong acid + strong base at 298 K, pH jumps sharply from ~4 to ~10 across the equivalence point (pH = 7). Neutral water pH drops below 7 when heated because K_w increases endothermically.",
    ),
    "chem_redox_transfer": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Electron transfer schematic for copper-zinc redox reaction showing zinc losing two electrons to become Zn2+ as reducing agent undergoing oxidation, and Cu2+ gaining two electrons to deposit as Cu as oxidising agent undergoing reduction">
                <defs>
                  <marker id="rd-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor" text-anchor="middle">
                  <!-- Zn species -->
                  <rect x="34" y="42" width="180" height="104" rx="12" class="diag-out"/>
                  <text x="124" y="68" font-weight="700" fill="var(--blue)">Zn(s) &rarr; Zn&sup2;&plus;(aq) + 2e&minus;</text>
                  <text x="124" y="92" font-size="10.4" fill="var(--sn-red)" font-weight="600">Oxidation (0 &rarr; +2)</text>
                  <text x="124" y="114" font-size="10.2" opacity=".84">Loses e&minus; (OIL)</text>
                  <text x="124" y="132" font-size="10.2" font-weight="600">= Reducing agent</text>
                  <!-- Electron transfer arc -->
                  <path d="M220 78Q320 18 420 78" fill="none" stroke="var(--blue)" stroke-width="2.5" marker-end="url(#rd-b)"/>
                  <text x="320" y="38" font-weight="700" fill="var(--blue)">2 e&minus; transferred</text>
                  <text x="320" y="102" font-size="10.6" opacity=".84">Overall balanced:</text>
                  <text x="320" y="122" font-size="10.8" font-weight="600">Zn + Cu&sup2;&plus; &rarr; Zn&sup2;&plus; + Cu</text>
                  <!-- Cu species -->
                  <rect x="426" y="42" width="180" height="104" rx="12" class="diag-out"/>
                  <text x="516" y="68" font-weight="700" fill="var(--sn-green)">Cu&sup2;&plus;(aq) + 2e&minus; &rarr; Cu(s)</text>
                  <text x="516" y="92" font-size="10.4" fill="var(--sn-green)" font-weight="600">Reduction (+2 &rarr; 0)</text>
                  <text x="516" y="114" font-size="10.2" opacity=".84">Gains e&minus; (RIG)</text>
                  <text x="516" y="132" font-size="10.2" font-weight="600">= Oxidising agent</text>
                  <text x="320" y="178" font-size="10.2" opacity=".82">Conservation check: atoms (1 Zn, 1 Cu) AND net charge (+2 LHS = +2 RHS) both balance identically.</text>
                </g>
              </svg>""",
        "OIL RIG: Oxidation Is Loss of electrons (oxidation number rises; species acts as reducing agent). Reduction Is Gain of electrons (oxidation number falls; species acts as oxidising agent).",
    ),
    "chem_raoult_deviations": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Comparison of Raoult's law total vapour pressure plots against mole fraction: dashed straight ideal line, upward-bowed positive deviation curve for ethanol-acetone, and downward-bowed negative deviation curve for chloroform-acetone">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Left: Positive Deviation -->
                  <rect x="12" y="12" width="300" height="178" rx="12" class="diag-out"/>
                  <text x="162" y="32" text-anchor="middle" font-weight="600" fill="var(--sn-red)">Positive deviation (A–B weaker)</text>
                  <path d="M52 156V48M272 156V48M52 156h220" stroke="currentColor" stroke-width="1.4"/>
                  <!-- Ideal straight line -->
                  <path d="M52 118L272 78" stroke="currentColor" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="5 3"/>
                  <!-- Actual bowed UP -->
                  <path d="M52 118Q162 48 272 78" fill="none" stroke="var(--sn-red)" stroke-width="2.5"/>
                  <text x="162" y="118" text-anchor="middle" font-size="9.6" opacity=".8">&Delta;H<tspan baseline-shift="sub" font-size="78%">mix</tspan> &gt; 0, &Delta;V<tspan baseline-shift="sub" font-size="78%">mix</tspan> &gt; 0</text>
                  <text x="162" y="134" text-anchor="middle" font-size="9.4" opacity=".76">e.g. ethanol + acetone (min-b.p. azeotrope)</text>
                  <text x="52" y="172" text-anchor="middle" font-size="9.5">x<tspan baseline-shift="sub" font-size="78%">B</tspan>=0</text>
                  <text x="272" y="172" text-anchor="middle" font-size="9.5">x<tspan baseline-shift="sub" font-size="78%">B</tspan>=1</text>
                  <text x="44" y="120" text-anchor="end" font-size="9">p<tspan baseline-shift="sub" font-size="78%">A</tspan>&deg;</text>
                  <text x="280" y="81" font-size="9">p<tspan baseline-shift="sub" font-size="78%">B</tspan>&deg;</text>
                  <!-- Right: Negative Deviation -->
                  <rect x="328" y="12" width="300" height="178" rx="12" class="diag-out"/>
                  <text x="478" y="32" text-anchor="middle" font-weight="600" fill="var(--sn-green)">Negative deviation (A–B stronger)</text>
                  <path d="M368 156V48M588 156V48M368 156h220" stroke="currentColor" stroke-width="1.4"/>
                  <!-- Ideal straight line -->
                  <path d="M368 118L588 78" stroke="currentColor" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="5 3"/>
                  <!-- Actual bowed DOWN -->
                  <path d="M368 118Q478 148 588 78" fill="none" stroke="var(--sn-green)" stroke-width="2.5"/>
                  <text x="478" y="138" text-anchor="middle" font-size="9.6" opacity=".8">&Delta;H<tspan baseline-shift="sub" font-size="78%">mix</tspan> &lt; 0, &Delta;V<tspan baseline-shift="sub" font-size="78%">mix</tspan> &lt; 0</text>
                  <text x="478" y="152" text-anchor="middle" font-size="9.4" opacity=".76">e.g. CHCl<tspan baseline-shift="sub" font-size="78%">3</tspan> + acetone (max-b.p. azeotrope)</text>
                  <text x="368" y="172" text-anchor="middle" font-size="9.5">x<tspan baseline-shift="sub" font-size="78%">B</tspan>=0</text>
                  <text x="588" y="172" text-anchor="middle" font-size="9.5">x<tspan baseline-shift="sub" font-size="78%">B</tspan>=1</text>
                  <text x="360" y="120" text-anchor="end" font-size="9">p<tspan baseline-shift="sub" font-size="78%">A</tspan>&deg;</text>
                  <text x="596" y="81" font-size="9">p<tspan baseline-shift="sub" font-size="78%">B</tspan>&deg;</text>
                </g>
              </svg>""",
        "Dashed straight lines represent ideal Raoult's law behaviour (A–B interactions match A–A and B–B). Weaker A–B attraction lets molecules escape more easily (positive deviation); stronger A–B attraction like H-bonding lowers vapour pressure (negative deviation).",
    ),
    "chem_daniell_cell": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Daniell galvanic cell showing zinc anode negative on the left immersed in ZnSO4, copper cathode positive on the right immersed in CuSO4, external wire carrying electrons from Zn to Cu and conventional current from Cu to Zn, and a salt bridge transferring anions toward the anode and cations toward the cathode">
                <defs>
                  <marker id="dc-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor" text-anchor="middle">
                  <!-- External wire & voltmeter -->
                  <path d="M124 72V36h392v36" fill="none" stroke="currentColor" stroke-width="2.1"/>
                  <circle cx="320" cy="36" r="16" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"/>
                  <text x="320" y="40" font-weight="700" fill="var(--blue)">V</text>
                  <!-- Electron flow Zn -> Cu -->
                  <path d="M174 26h78" stroke="var(--blue)" stroke-width="2" marker-end="url(#dc-b)"/>
                  <text x="213" y="19" font-size="10" font-weight="600" fill="var(--blue)">e&minus; flow</text>
                  <text x="424" y="19" font-size="10" opacity=".82">E&deg;<tspan baseline-shift="sub" font-size="78%">cell</tspan> = +1.10 V</text>
                  <!-- Left beaker (Zn anode -) -->
                  <rect x="64" y="96" width="160" height="80" rx="6" fill="var(--blue)" fill-opacity=".1" stroke="currentColor" stroke-width="1.8"/>
                  <rect x="114" y="72" width="20" height="82" rx="2" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.8"/>
                  <text x="124" y="114" font-size="10.5" font-weight="700" fill="var(--blue)">Zn</text>
                  <text x="144" y="170" font-size="9.8" opacity=".85">ZnSO<tspan baseline-shift="sub" font-size="78%">4</tspan>(aq)</text>
                  <text x="144" y="194" font-size="10.2" font-weight="700" fill="var(--sn-red)">Anode (&minus;) &middot; Oxidation</text>
                  <!-- Right beaker (Cu cathode +) -->
                  <rect x="416" y="96" width="160" height="80" rx="6" fill="var(--sn-green)" fill-opacity=".12" stroke="currentColor" stroke-width="1.8"/>
                  <rect x="506" y="72" width="20" height="82" rx="2" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="1.8"/>
                  <text x="516" y="114" font-size="10.5" font-weight="700" fill="var(--sn-red-ink)">Cu</text>
                  <text x="496" y="170" font-size="9.8" opacity=".85">CuSO<tspan baseline-shift="sub" font-size="78%">4</tspan>(aq)</text>
                  <text x="496" y="194" font-size="10.2" font-weight="700" fill="var(--sn-green)">Cathode (&plus;) &middot; Reduction</text>
                  <!-- Salt bridge -->
                  <path d="M188 134V78Q188 68 198 68H442Q452 68 452 78V134" fill="none" stroke="var(--sn-green)" stroke-width="12" stroke-opacity=".22"/>
                  <path d="M188 134V78Q188 68 198 68H442Q452 68 452 78V134" fill="none" stroke="var(--sn-green)" stroke-width="1.8"/>
                  <text x="320" y="94" font-size="10.2" font-weight="600" fill="var(--sn-green)">Salt bridge (KNO<tspan baseline-shift="sub" font-size="78%">3</tspan> / KCl)</text>
                  <text x="320" y="112" font-size="9.4" opacity=".88">&larr; NO<tspan baseline-shift="sub" font-size="78%">3</tspan>&minus; (to anode) &nbsp;|&nbsp; K&plus; (to cathode) &rarr;</text>
                </g>
              </svg>""",
        "In a GALVANIC cell, oxidation occurs at the negative anode (Zn) and reduction at the positive cathode (Cu). In an ELECTROLYTIC cell, signs reverse (anode +, cathode −), though oxidation ALWAYS stays at the anode (AN OX, RED CAT).",
    ),
    "chem_kinetics_ea": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Reaction coordinate potential energy diagram comparing uncatalysed pathway with high activation energy E_a and catalysed pathway with lower activation energy E_a,cat, showing identical reactant energy, product energy and enthalpy change Delta H">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <path d="M68 168V26M68 168h524" stroke="currentColor" stroke-width="1.6"/>
                  <!-- Reactant & Product levels -->
                  <path d="M68 106h118" stroke="currentColor" stroke-width="2.2"/>
                  <path d="M430 144h136" stroke="currentColor" stroke-width="2.2"/>
                  <path d="M186 106h244" stroke="currentColor" stroke-opacity=".28" stroke-width="1.2" stroke-dasharray="4 3"/>
                  <!-- Uncatalysed curve -->
                  <path d="M186 106Q276 8 340 46Q394 82 430 144" fill="none" stroke="var(--sn-red)" stroke-width="2.6"/>
                  <!-- Catalysed curve -->
                  <path d="M186 106Q276 58 340 82Q390 100 430 144" fill="none" stroke="var(--sn-green)" stroke-width="2.4" stroke-dasharray="6 4"/>
                  <!-- E_a arrow (uncatalysed) -->
                  <path d="M276 106V36" stroke="var(--sn-red)" stroke-width="1.6"/>
                  <text x="266" y="64" text-anchor="end" font-size="10" font-weight="600" fill="var(--sn-red)">E<tspan baseline-shift="sub" font-size="78%">a</tspan></text>
                  <!-- E_a,cat arrow -->
                  <path d="M312 106V74" stroke="var(--sn-green)" stroke-width="1.6"/>
                  <text x="322" y="92" font-size="9.6" font-weight="600" fill="var(--sn-green)">E<tspan baseline-shift="sub" font-size="78%">a,cat</tspan></text>
                  <!-- Delta H unchanged -->
                  <path d="M492 106v38" stroke="var(--blue)" stroke-width="1.8"/>
                  <path d="M487 106h10M487 144h10" stroke="var(--blue)" stroke-width="1.5"/>
                  <text x="504" y="128" font-size="10.2" font-weight="600" fill="var(--blue)">&Delta;H &lt; 0 (unchanged)</text>
                  <!-- Labels -->
                  <text x="126" y="96" text-anchor="middle" font-weight="600">Reactants</text>
                  <text x="498" y="160" text-anchor="middle" font-weight="600">Products</text>
                  <text x="304" y="24" text-anchor="middle" font-size="10" fill="var(--sn-red)" font-weight="600">Uncatalysed pathway</text>
                  <text x="320" y="188" text-anchor="middle" font-size="10.5" font-weight="600">Reaction coordinate &rarr;</text>
                  <text x="44" y="34" text-anchor="middle" font-size="10.5" font-weight="600">PE</text>
                </g>
              </svg>""",
        "A catalyst offers an alternate pathway with lower activation energy E_a, speeding up BOTH forward and reverse reactions equally. It NEVER alters ΔH, ΔG or the equilibrium constant K.",
    ),
}
