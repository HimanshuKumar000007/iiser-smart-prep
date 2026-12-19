"""Modular SVG diagrams for SmartPrep Phase 4 Batch D Chemistry (Ch 13–19)."""

from __future__ import annotations

CHEM_D_DIAGRAMS: dict[str, tuple[str, str]] = {
    "chem_goc_resonance": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Resonance delocalisation in carboxylate anion R-COO minus showing two equivalent contributors with curved electron-flow arrows starting from the negative oxygen lone pair to form a C=O double bond and pushing pi electrons onto the other oxygen, averaging to a resonance hybrid with bond order 1.5 and minus half charge on each oxygen">
                <defs>
                  <marker id="gr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="gr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor" text-anchor="middle">
                  <!-- Contributor 1 -->
                  <rect x="12" y="20" width="174" height="146" rx="12" class="diag-out"/>
                  <text x="99" y="42" font-size="10" font-weight="600" opacity=".78">Contributor I</text>
                  <text x="48" y="102" font-weight="600">R</text>
                  <line x1="56" y1="98" x2="80" y2="98" stroke="currentColor" stroke-width="2"/>
                  <text x="90" y="102" font-weight="700">C</text>
                  <!-- C=O up-right -->
                  <line x1="96" y1="90" x2="122" y2="68" stroke="currentColor" stroke-width="2"/>
                  <line x1="100" y1="94" x2="126" y2="72" stroke="currentColor" stroke-width="2"/>
                  <text x="134" y="69" font-weight="700">O</text>
                  <!-- C-O- down-right -->
                  <line x1="98" y1="106" x2="124" y2="126" stroke="currentColor" stroke-width="2"/>
                  <text x="138" y="136" font-weight="700" fill="var(--sn-red)">O&minus;</text>
                  <!-- Correct curved arrows: LP on bottom O- -> C-O bond; pi bond -> top O -->
                  <path d="M128 118Q120 108 114 113" fill="none" stroke="var(--sn-red)" stroke-width="1.6" marker-end="url(#gr-r)"/>
                  <path d="M110 79Q114 66 125 65" fill="none" stroke="var(--sn-red)" stroke-width="1.6" marker-end="url(#gr-r)"/>
                  <text x="99" y="154" font-size="9.2" opacity=".8">e&minus; flow: LP &rarr; bond &rarr; O</text>
                  <!-- Double-headed resonance arrow -->
                  <path d="M192 93h34" stroke="var(--blue)" stroke-width="2.2" marker-start="url(#gr-b)" marker-end="url(#gr-b)"/>
                  <!-- Contributor 2 -->
                  <rect x="232" y="20" width="174" height="146" rx="12" class="diag-out"/>
                  <text x="319" y="42" font-size="10" font-weight="600" opacity=".78">Contributor II</text>
                  <text x="268" y="102" font-weight="600">R</text>
                  <line x1="276" y1="98" x2="300" y2="98" stroke="currentColor" stroke-width="2"/>
                  <text x="310" y="102" font-weight="700">C</text>
                  <line x1="318" y1="90" x2="344" y2="70" stroke="currentColor" stroke-width="2"/>
                  <text x="358" y="69" font-weight="700" fill="var(--sn-red)">O&minus;</text>
                  <line x1="316" y1="106" x2="342" y2="128" stroke="currentColor" stroke-width="2"/>
                  <line x1="320" y1="102" x2="346" y2="124" stroke="currentColor" stroke-width="2"/>
                  <text x="356" y="138" font-weight="700">O</text>
                  <text x="319" y="154" font-size="9.2" opacity=".8">Equal energy (symmetric)</text>
                  <!-- Equivalent sign -->
                  <text x="427" y="99" font-size="18" font-weight="700" fill="var(--sn-green)">&equiv;</text>
                  <!-- Resonance Hybrid -->
                  <rect x="448" y="20" width="180" height="146" rx="12" class="diag-mid"/>
                  <text x="538" y="42" font-size="10" font-weight="700" fill="var(--blue)">Real Hybrid</text>
                  <text x="486" y="102" font-weight="600">R</text>
                  <line x1="494" y1="98" x2="518" y2="98" stroke="currentColor" stroke-width="2"/>
                  <text x="528" y="102" font-weight="700">C</text>
                  <line x1="536" y1="90" x2="562" y2="70" stroke="currentColor" stroke-width="2"/>
                  <line x1="538" y1="94" x2="564" y2="74" stroke="var(--sn-green)" stroke-width="1.8" stroke-dasharray="3 2"/>
                  <line x1="536" y1="106" x2="562" y2="126" stroke="currentColor" stroke-width="2"/>
                  <line x1="538" y1="102" x2="564" y2="122" stroke="var(--sn-green)" stroke-width="1.8" stroke-dasharray="3 2"/>
                  <text x="582" y="69" font-size="10.5" font-weight="700" fill="var(--sn-green)">O(&minus;&frac12;)</text>
                  <text x="582" y="138" font-size="10.5" font-weight="700" fill="var(--sn-green)">O(&minus;&frac12;)</text>
                  <text x="538" y="154" font-size="9.4" fill="var(--sn-green)" font-weight="600">Both C–O: BO = 1.5</text>
                  <text x="320" y="186" font-size="9.9" opacity=".82">Curved arrows ALWAYS begin at electrons (lone pair or &pi; bond) and end where the new bond or lone pair forms—never at positive charges.</text>
                </g>
              </svg>""",
        "In a carboxylate ion (RCOO⁻), two equal-energy resonance forms delocalise the negative charge across two electronegative oxygens. Neither contributor exists alone; the real hybrid has identical C–O bond lengths (bond order 1.5).",
    ),
    "chem_hydrocarbon_aromatic": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Alkene Markovnikov versus anti-Markovnikov HBr addition diagram alongside benzene hexagonal aromatic ring showing 6 delocalised pi electrons obeying Huckel's 4n plus 2 rule for n equals 1">
                <defs>
                  <marker id="hc-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor" text-anchor="middle">
                  <!-- Left: Propene + HBr pathways -->
                  <rect x="12" y="14" width="386" height="170" rx="12" class="diag-out"/>
                  <text x="205" y="34" font-weight="600" fill="var(--blue)">Propene + HBr: Conditions flip regioselectivity</text>
                  <text x="90" y="104" font-weight="600" font-size="11.2">CH<tspan baseline-shift="sub" font-size="78%">3</tspan>&minus;CH=CH<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <!-- Upper arrow: ionic Markovnikov -->
                  <path d="M150 92L218 68" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#hc-b)"/>
                  <text x="186" y="64" font-size="9" fill="var(--sn-green)" font-weight="600">HBr (no peroxide)</text>
                  <text x="304" y="69" font-size="10.5" font-weight="700" fill="var(--sn-green)">CH<tspan baseline-shift="sub" font-size="78%">3</tspan>&minus;CH(Br)&minus;CH<tspan baseline-shift="sub" font-size="78%">3</tspan></text>
                  <text x="304" y="84" font-size="9" opacity=".82">Markovnikov (via 2&deg; carbocation)</text>
                  <!-- Lower arrow: radical anti-Markovnikov -->
                  <path d="M150 108L218 134" stroke="var(--sn-red)" stroke-width="2" marker-end="url(#hc-b)"/>
                  <text x="186" y="140" font-size="9" fill="var(--sn-red)" font-weight="600">HBr / ROOR</text>
                  <text x="304" y="138" font-size="10.5" font-weight="700" fill="var(--sn-red)">CH<tspan baseline-shift="sub" font-size="78%">3</tspan>&minus;CH<tspan baseline-shift="sub" font-size="78%">2</tspan>&minus;CH<tspan baseline-shift="sub" font-size="78%">2</tspan>Br</text>
                  <text x="304" y="153" font-size="9" opacity=".82">Anti-Markovnikov (free radical)</text>
                  <text x="205" y="174" font-size="9.2" opacity=".78">Peroxide effect works for HBr ONLY (not HCl or HI).</text>
                  <!-- Right: Benzene aromaticity -->
                  <rect x="412" y="14" width="216" height="170" rx="12" class="diag-mid"/>
                  <text x="520" y="34" font-weight="600" fill="var(--blue)">Benzene (C<tspan baseline-shift="sub" font-size="78%">6</tspan>H<tspan baseline-shift="sub" font-size="78%">6</tspan>)</text>
                  <polygon points="520,56 558,78 558,122 520,144 482,122 482,78" fill="none" stroke="currentColor" stroke-width="2.3"/>
                  <circle cx="520" cy="100" r="24" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 2"/>
                  <text x="520" y="162" font-size="9.8" font-weight="600" fill="var(--sn-green)">6 &pi; e&minus; = 4(1) + 2 &rarr; Aromatic</text>
                  <text x="520" y="175" font-size="9.1" opacity=".8">Planar, cyclic, sp&sup2; conjugated</text>
                </g>
              </svg>""",
        "Adding HBr to propene via ionic mechanism gives 2-bromopropane (Markovnikov), while organic peroxide switches to a free-radical chain yielding 1-bromopropane (HBr only—never HCl or HI). Benzene satisfies all Hückel aromaticity criteria with 6 delocalised π electrons.",
    ),
    "chem_sn1_sn2": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Comparison of SN2 one-step concerted potential energy curve with a single transition state and Walden inversion versus SN1 two-step curve forming a carbocation intermediate valley yielding racemisation">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Left: SN2 (1 step) -->
                  <rect x="12" y="14" width="300" height="174" rx="12" class="diag-out"/>
                  <text x="162" y="34" text-anchor="middle" font-weight="700" fill="var(--blue)">S<tspan baseline-shift="sub" font-size="78%">N</tspan>2 (1 step &middot; concerted)</text>
                  <path d="M46 154V48M46 154h236" stroke="currentColor" stroke-width="1.4"/>
                  <path d="M58 118Q158 24 268 134" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
                  <circle cx="162" cy="70" r="4" fill="var(--sn-red)"/>
                  <text x="162" y="59" text-anchor="middle" font-size="9.4" fill="var(--sn-red)" font-weight="600">TS&Dagger; (pentacoordinate C)</text>
                  <text x="162" y="132" text-anchor="middle" font-size="9.6" font-weight="600">Rate = k[R&ndash;X][Nu&minus;]</text>
                  <text x="162" y="146" text-anchor="middle" font-size="9.2" opacity=".82">1&deg; &gt; 2&deg; &gg; 3&deg; &middot; Polar aprotic</text>
                  <text x="162" y="172" text-anchor="middle" font-size="9.6" fill="var(--sn-green)" font-weight="600">100% inversion (backside attack)</text>
                  <!-- Right: SN1 (2 steps) -->
                  <rect x="328" y="14" width="300" height="174" rx="12" class="diag-out"/>
                  <text x="478" y="34" text-anchor="middle" font-weight="700" fill="var(--sn-red)">S<tspan baseline-shift="sub" font-size="78%">N</tspan>1 (2 steps &middot; carbocation)</text>
                  <path d="M362 154V48M362 154h236" stroke="currentColor" stroke-width="1.4"/>
                  <path d="M374 126Q426 26 472 96Q518 60 584 134" fill="none" stroke="var(--sn-red)" stroke-width="2.6"/>
                  <circle cx="472" cy="96" r="4" fill="var(--blue)"/>
                  <text x="424" y="48" text-anchor="middle" font-size="9" opacity=".84">RDS (TS<tspan baseline-shift="sub" font-size="78%">1</tspan>)</text>
                  <text x="472" y="114" text-anchor="middle" font-size="9.4" fill="var(--blue)" font-weight="600">R&plus; (planar sp&sup2;)</text>
                  <text x="478" y="136" text-anchor="middle" font-size="9.6" font-weight="600">Rate = k[R&ndash;X]</text>
                  <text x="478" y="149" text-anchor="middle" font-size="9.2" opacity=".82">3&deg; &gt; 2&deg; &gg; 1&deg; &middot; Polar protic</text>
                  <text x="478" y="172" text-anchor="middle" font-size="9.6" fill="var(--sn-green)" font-weight="600">Racemisation (both faces attacked)</text>
                </g>
              </svg>""",
        "SN2 proceeds in a single concerted step with backside attack (strict inversion, favoured by unhindered 1° substrates, strong nucleophiles and polar aprotic solvents). SN1 forms a planar carbocation intermediate in its rate-determining first step (favoured by 3°/allylic/benzylic substrates and polar protic solvents).",
    ),
    "chem_phenol_acidity": (
        """<svg viewBox="0 0 640 194" role="img" aria-label="Relative acidity scale showing carboxylic acids around pKa 5, phenols around pKa 10 stabilised by resonance-delocalised phenoxide ion, water around pKa 15.7, and ethanol around pKa 15.9">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor" text-anchor="middle">
                  <path d="M56 88h528" stroke="currentColor" stroke-width="2" stroke-opacity=".35"/>
                  <text x="112" y="34" font-size="10.2" font-weight="700" fill="var(--sn-red)">Stronger acid (lower pK<tspan baseline-shift="sub" font-size="78%">a</tspan>)</text>
                  <text x="528" y="34" font-size="10.2" font-weight="700" fill="var(--blue)">Weaker acid (higher pK<tspan baseline-shift="sub" font-size="78%">a</tspan>)</text>
                  <!-- 4 nodes -->
                  <circle cx="116" cy="88" r="9" fill="var(--sn-red)"/>
                  <text x="116" y="64" font-weight="700" fill="var(--sn-red)">RCOOH</text>
                  <text x="116" y="114" font-weight="600">pK<tspan baseline-shift="sub" font-size="78%">a</tspan> &approx; 4.8</text>
                  <text x="116" y="132" font-size="9.4" opacity=".82">2 equiv. O resonance</text>
                  <text x="116" y="146" font-size="9" opacity=".76">(reacts w/ NaHCO<tspan baseline-shift="sub" font-size="78%">3</tspan>)</text>

                  <circle cx="268" cy="88" r="9" fill="#d97706"/>
                  <text x="268" y="64" font-weight="700" fill="#b45309">Phenol (PhOH)</text>
                  <text x="268" y="114" font-weight="600">pK<tspan baseline-shift="sub" font-size="78%">a</tspan> &approx; 10.0</text>
                  <text x="268" y="132" font-size="9.4" opacity=".82">Ring-stabilised PhO&minus;</text>
                  <text x="268" y="146" font-size="9" opacity=".76">(NaOH yes, NaHCO<tspan baseline-shift="sub" font-size="78%">3</tspan> no)</text>

                  <circle cx="416" cy="88" r="9" fill="var(--sn-green)"/>
                  <text x="416" y="64" font-weight="700" fill="var(--sn-green)">Water (H<tspan baseline-shift="sub" font-size="78%">2</tspan>O)</text>
                  <text x="416" y="114" font-weight="600">pK<tspan baseline-shift="sub" font-size="78%">a</tspan> &approx; 15.7</text>
                  <text x="416" y="132" font-size="9.4" opacity=".82">Slightly more acidic</text>
                  <text x="416" y="146" font-size="9" opacity=".76">than ethanol!</text>

                  <circle cx="534" cy="88" r="9" fill="var(--blue)"/>
                  <text x="534" y="64" font-weight="700" fill="var(--blue)">Ethanol (ROH)</text>
                  <text x="534" y="114" font-weight="600">pK<tspan baseline-shift="sub" font-size="78%">a</tspan> &approx; 15.9</text>
                  <text x="534" y="132" font-size="9.4" opacity=".82">+I alkyl destabilises</text>
                  <text x="534" y="146" font-size="9" opacity=".76">alkoxide RO&minus;</text>

                  <text x="320" y="176" font-size="9.8" opacity=".82">Notice the subtle textbook trap: phenol (10.0) &gg; water (15.7) &gt; ethanol (15.9), though methanol (15.5) sits just ahead of water.</text>
                </g>
              </svg>""",
        "Conjugate-base stability governs acidity. Carboxylate spreads negative charge over two equivalent oxygens; phenoxide shares it into the benzene ring (mostly on less EN carbons); alkoxide localises it on O next to an electron-donating +I alkyl group.",
    ),
    "chem_carbonyl_add": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Polarised trigonal planar sp2 carbonyl group showing delta plus electrophilic carbon attacked by nucleophile Nu minus pushing pi electrons onto delta minus oxygen to form a tetrahedral alkoxide intermediate, plus aldehyde versus ketone reactivity comparison">
                <defs>
                  <marker id="cb-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="cb-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor" text-anchor="middle">
                  <!-- Reactant C=O -->
                  <rect x="16" y="18" width="234" height="156" rx="12" class="diag-out"/>
                  <text x="133" y="38" font-weight="600" fill="var(--blue)">sp&sup2; Carbonyl (planar, ~120&deg;)</text>
                  <text x="133" y="96" font-size="15" font-weight="700">C</text>
                  <text x="133" y="114" font-size="9.5" fill="var(--blue)" font-weight="700">&delta;+</text>
                  <!-- C=O up -->
                  <line x1="129" y1="80" x2="129" y2="56" stroke="currentColor" stroke-width="2"/>
                  <line x1="137" y1="80" x2="137" y2="56" stroke="currentColor" stroke-width="2"/>
                  <text x="133" y="52" font-size="14" font-weight="700" fill="var(--sn-red)">O</text>
                  <text x="152" y="52" font-size="9.5" fill="var(--sn-red)" font-weight="700">&delta;&minus;</text>
                  <!-- Substituents -->
                  <line x1="122" y1="98" x2="94" y2="118" stroke="currentColor" stroke-width="2"/>
                  <line x1="144" y1="98" x2="172" y2="118" stroke="currentColor" stroke-width="2"/>
                  <text x="84" y="128" font-weight="600">R</text>
                  <text x="184" y="128" font-weight="600">H/R'</text>
                  <!-- Nu- attack curved arrow -->
                  <text x="64" y="88" font-weight="700" fill="var(--sn-green)">Nu&minus;</text>
                  <path d="M80 86Q104 82 120 90" fill="none" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#cb-b)"/>
                  <!-- pi push onto O -->
                  <path d="M140 70Q154 64 146 55" fill="none" stroke="var(--sn-red)" stroke-width="1.7" marker-end="url(#cb-r)"/>
                  <text x="133" y="158" font-size="9.6" opacity=".82">Electrophilic carbon attacked by Nu&minus;</text>
                  <!-- Reaction arrow -->
                  <path d="M256 96h38" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#cb-b)"/>
                  <!-- Tetrahedral intermediate -->
                  <rect x="300" y="18" width="184" height="156" rx="12" class="diag-mid"/>
                  <text x="392" y="38" font-weight="600" fill="var(--blue)">sp&sup3; Alkoxide</text>
                  <text x="392" y="102" font-size="14" font-weight="700">C</text>
                  <line x1="392" y1="86" x2="392" y2="62" stroke="currentColor" stroke-width="2"/>
                  <text x="392" y="57" font-size="13.5" font-weight="700" fill="var(--sn-red)">O&minus;</text>
                  <line x1="382" y1="104" x2="356" y2="124" stroke="currentColor" stroke-width="2"/>
                  <line x1="402" y1="104" x2="428" y2="124" stroke="currentColor" stroke-width="2"/>
                  <line x1="380" y1="94" x2="352" y2="82" stroke="var(--sn-green)" stroke-width="2"/>
                  <text x="336" y="84" font-size="10.8" font-weight="700" fill="var(--sn-green)">Nu</text>
                  <text x="346" y="134" font-size="10.5">R</text><text x="440" y="134" font-size="10.5">H/R'</text>
                  <text x="392" y="158" font-size="9.5" opacity=".84">+ H&plus; &rarr; alcohol adduct</text>
                  <!-- Reactivity comparison -->
                  <rect x="498" y="18" width="130" height="156" rx="12" class="diag-out"/>
                  <text x="563" y="42" font-size="10" font-weight="700" fill="var(--blue)">Reactivity order</text>
                  <text x="563" y="72" font-size="10.2" font-weight="600" fill="var(--sn-green)">HCHO</text>
                  <text x="563" y="90" font-size="11">&gt;</text>
                  <text x="563" y="108" font-size="10.2" font-weight="600">RCHO</text>
                  <text x="563" y="126" font-size="11">&gt;</text>
                  <text x="563" y="144" font-size="10.2" font-weight="600" fill="var(--sn-red)">R<tspan baseline-shift="sub" font-size="78%">2</tspan>CO</text>
                  <text x="563" y="164" font-size="8.6" opacity=".78">less steric + less +I</text>
                  <text x="320" y="190" font-size="9.8" opacity=".82">Aldehydes are MORE reactive toward nucleophilic addition than ketones (both electronic &amp; steric factors).</text>
                </g>
              </svg>""",
        "Two alkyl groups in ketones create more steric crowding AND push electron density (+I) toward C=O, reducing its δ+ character. Hence HCHO > RCHO > R₂CO for nucleophilic addition.",
    ),
    "chem_amine_basicity": (
        """<svg viewBox="0 0 640 194" role="img" aria-label="Comparison of basicity order of methylamines and ethylamines in gas phase versus aqueous phase, highlighting how steric hindrance and hydrogen-bond solvation invert 3 degree amines below 2 degree amines in water">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor" text-anchor="middle">
                  <!-- Gas phase -->
                  <rect x="12" y="16" width="194" height="152" rx="12" class="diag-out"/>
                  <text x="109" y="38" font-weight="700" fill="var(--blue)">Gas phase (+I only)</text>
                  <text x="109" y="76" font-size="12" font-weight="700" fill="var(--sn-green)">3&deg; &gt; 2&deg; &gt; 1&deg; &gt; NH<tspan baseline-shift="sub" font-size="78%">3</tspan></text>
                  <text x="109" y="106" font-size="9.4" opacity=".82">No solvent H-bonding;</text>
                  <text x="109" y="120" font-size="9.4" opacity=".82">more +I alkyl groups</text>
                  <text x="109" y="134" font-size="9.4" opacity=".82">stabilise R<tspan baseline-shift="sub" font-size="78%">3</tspan>NH&plus;.</text>
                  <!-- Aqueous Methyl -->
                  <rect x="220" y="16" width="198" height="152" rx="12" class="diag-mid"/>
                  <text x="319" y="38" font-weight="700" fill="var(--blue)">Water: Methyl series</text>
                  <text x="319" y="76" font-size="12" font-weight="700" fill="var(--sn-red)">2&deg; &gt; 1&deg; &gt; 3&deg; &gt; NH<tspan baseline-shift="sub" font-size="78%">3</tspan></text>
                  <text x="319" y="106" font-size="9.4" opacity=".82">Me<tspan baseline-shift="sub" font-size="78%">2</tspan>NH &gt; MeNH<tspan baseline-shift="sub" font-size="78%">2</tspan> &gt; Me<tspan baseline-shift="sub" font-size="78%">3</tspan>N</text>
                  <text x="319" y="126" font-size="9" opacity=".78">Solvation dominates small Me</text>
                  <text x="319" y="140" font-size="9" opacity=".78">(3&deg; has only 1 N–H to H-bond)</text>
                  <!-- Aqueous Ethyl -->
                  <rect x="432" y="16" width="196" height="152" rx="12" class="diag-mid"/>
                  <text x="530" y="38" font-weight="700" fill="var(--blue)">Water: Ethyl series</text>
                  <text x="530" y="76" font-size="12" font-weight="700" fill="var(--sn-green)">2&deg; &gt; 3&deg; &gt; 1&deg; &gt; NH<tspan baseline-shift="sub" font-size="78%">3</tspan></text>
                  <text x="530" y="106" font-size="9.4" opacity=".82">Et<tspan baseline-shift="sub" font-size="78%">2</tspan>NH &gt; Et<tspan baseline-shift="sub" font-size="78%">3</tspan>N &gt; EtNH<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <text x="530" y="126" font-size="9" opacity=".78">Stronger +I of bulky Et</text>
                  <text x="530" y="140" font-size="9" opacity=".78">beats partial solvation loss</text>
                  <text x="320" y="185" font-size="9.8" opacity=".82">NEVER quote a basicity ranking without specifying phase (gas vs water) and substituent (methyl vs ethyl vs aryl)!</text>
                </g>
              </svg>""",
        "In water, amine basicity reflects a tug-of-war between +I inductive stabilisation, steric crowding and H-bond solvation of the conjugate ammonium ion. Aniline is far weaker than aliphatic amines because nitrogen's lone pair delocalises into the benzene ring.",
    ),
    "chem_biomol_protein": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Condensation of two alpha-amino acids forming a planar peptide amide bond minus CO minus NH minus by eliminating H2O, alongside the four levels of protein structure: primary sequence, secondary alpha-helix and beta-sheet, tertiary 3D folding and quaternary multi-subunit assembly">
                <defs>
                  <marker id="bm-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.5" fill="currentColor" text-anchor="middle">
                  <!-- Top: Peptide bond formation -->
                  <rect x="12" y="12" width="616" height="74" rx="12" class="diag-out"/>
                  <text x="320" y="30" font-size="10.2" font-weight="700" fill="var(--blue)">Peptide (amide) bond formation &middot; Condensation (−H<tspan baseline-shift="sub" font-size="78%">2</tspan>O)</text>
                  <text x="164" y="60" font-size="10.1" font-weight="600">H<tspan baseline-shift="sub" font-size="78%">2</tspan>N&ndash;CH(R<tspan baseline-shift="sub" font-size="78%">1</tspan>)&ndash;<tspan fill="var(--sn-red)">COOH</tspan> + <tspan fill="var(--sn-red)">H</tspan>HN&ndash;CH(R<tspan baseline-shift="sub" font-size="78%">2</tspan>)&ndash;COOH</text>
                  <path d="M312 56h36" stroke="var(--blue)" stroke-width="2" marker-end="url(#bm-b)"/>
                  <text x="330" y="48" font-size="8.6" opacity=".82">&minus;H<tspan baseline-shift="sub" font-size="78%">2</tspan>O</text>
                  <text x="488" y="60" font-size="10.1" font-weight="600">H<tspan baseline-shift="sub" font-size="78%">2</tspan>N&ndash;CH(R<tspan baseline-shift="sub" font-size="78%">1</tspan>)&ndash;<tspan fill="var(--sn-green)" font-weight="700">CO&ndash;NH</tspan>&ndash;CH(R<tspan baseline-shift="sub" font-size="78%">2</tspan>)&ndash;COOH</text>
                  <text x="494" y="76" font-size="8.8" fill="var(--sn-green)" font-weight="600">Planar amide linkage (partial C&ndash;N double bond)</text>
                  <!-- Bottom: 4 levels of protein structure -->
                  <rect x="12" y="98" width="144" height="86" rx="10" class="diag-mid"/>
                  <text x="84" y="120" font-weight="700" fill="var(--blue)">1&deg; Primary</text>
                  <text x="84" y="140" font-size="9.4" opacity=".85">Linear amino-acid</text>
                  <text x="84" y="154" font-size="9.4" opacity=".85">sequence (covalent</text>
                  <text x="84" y="168" font-size="9.4" opacity=".85">peptide bonds)</text>

                  <rect x="168" y="98" width="144" height="86" rx="10" class="diag-mid"/>
                  <text x="240" y="120" font-weight="700" fill="var(--blue)">2&deg; Secondary</text>
                  <text x="240" y="140" font-size="9.4" opacity=".85">&alpha;-helix &amp; &beta;-sheet</text>
                  <text x="240" y="154" font-size="9.4" opacity=".85">(backbone H-bonds;</text>
                  <text x="240" y="168" font-size="9.4" opacity=".85">lost on denaturation)</text>

                  <rect x="324" y="98" width="144" height="86" rx="10" class="diag-mid"/>
                  <text x="396" y="120" font-weight="700" fill="var(--blue)">3&deg; Tertiary</text>
                  <text x="396" y="140" font-size="9.4" opacity=".85">Overall 3D folding</text>
                  <text x="396" y="154" font-size="9.4" opacity=".85">(disulphide, H-bond,</text>
                  <text x="396" y="168" font-size="9.4" opacity=".85">ionic, hydrophobic)</text>

                  <rect x="480" y="98" width="148" height="86" rx="10" class="diag-mid"/>
                  <text x="554" y="120" font-weight="700" fill="var(--blue)">4&deg; Quaternary</text>
                  <text x="554" y="140" font-size="9.4" opacity=".85">Multi-subunit complex</text>
                  <text x="554" y="154" font-size="9.4" opacity=".85">(e.g. haemoglobin:</text>
                  <text x="554" y="168" font-size="9.4" opacity=".85">2&alpha; + 2&beta; chains)</text>
                </g>
              </svg>""",
        "Denaturation (heat or pH change) disrupts weak 2° and 3° non-covalent interactions, unraveling globular proteins into unfolded chains—yet the covalent 1° primary sequence remains strictly intact!",
    ),
}
