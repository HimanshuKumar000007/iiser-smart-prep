"""Modular SVG diagrams for SmartPrep Batch A Physics chapters (Ch 7–12)."""

from __future__ import annotations

BATCH_A_DIAGRAMS: dict[str, tuple[str, str]] = {
    "grav_orbit_energy": (
        """<svg viewBox="0 0 640 218" role="img" aria-label="Circular satellite orbit around Earth of radius R at orbital radius r showing gravitational pull toward Earth centre, tangential orbital speed v_o, and energy relations K equals positive half G M m over r, U equals minus G M m over r, and total energy E equals minus half G M m over r">
                <defs>
                  <marker id="gr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="gr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <circle cx="192" cy="110" r="82" fill="none" stroke="var(--blue)" stroke-opacity=".55" stroke-width="1.8" stroke-dasharray="5 5"/>
                  <circle cx="192" cy="110" r="34" fill="var(--soft)" stroke="var(--blue)" stroke-width="2"/>
                  <text x="192" y="114" text-anchor="middle" font-weight="600" fill="var(--blue)">Earth (M)</text>
                  <!-- radius r -->
                  <path d="M226 110h48" stroke="currentColor" stroke-opacity=".45" stroke-width="1.3" stroke-dasharray="3 3"/>
                  <text x="250" y="103" text-anchor="middle" font-size="11" font-weight="600" opacity=".9">r</text>
                  <!-- Satellite at top (192, 28) -->
                  <circle cx="192" cy="28" r="6" fill="var(--sn-red)"/>
                  <path d="M192 28h72" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#gr-b)"/>
                  <text x="272" y="32" fill="var(--blue)" font-weight="600">v<tspan baseline-shift="sub" font-size="78%">o</tspan> = &radic;(GM/r)</text>
                  <path d="M192 28v44" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#gr-r)"/>
                  <text x="182" y="56" text-anchor="end" fill="var(--sn-red)" font-weight="600">F<tspan baseline-shift="sub" font-size="78%">g</tspan></text>
                  <text x="192" y="208" text-anchor="middle" font-size="11" opacity=".8">Bound circular orbit (r = R + h): F<tspan baseline-shift="sub" font-size="78%">g</tspan> = mv<tspan baseline-shift="sub" font-size="78%">o</tspan>&sup2;/r</text>
                  <!-- Energy box -->
                  <rect x="378" y="32" width="244" height="154" rx="12" class="diag-mid"/>
                  <text x="398" y="60" font-weight="600" fill="var(--blue)">Satellite energy (circular orbit)</text>
                  <text x="398" y="88" font-size="11.5" fill="var(--sn-green)" font-weight="600">K = +GMm / (2r)</text>
                  <text x="398" y="114" font-size="11.5" fill="var(--sn-red)" font-weight="600">U = &minus;GMm / r</text>
                  <text x="398" y="140" font-size="11.5" font-weight="600">E = K + U = &minus;GMm / (2r)</text>
                  <text x="398" y="166" font-size="10.5" opacity=".82">Binding energy = |E| = +GMm / (2r)</text>
                </g>
              </svg>""",
        "In a circular orbit of radius r = R + h, gravity supplies the centripetal force. Total mechanical energy E = −GMm/(2r) is negative for every bound orbit; escape occurs when E ≥ 0 (v_e = √2 · v_o).",
    ),
    "grav_g_variation": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Graph of gravitational acceleration g versus distance r from Earth's centre showing linear rise inside Earth proportional to r up to g_0 at surface r equals R, followed by inverse-square decay proportional to 1 over r squared outside Earth">
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <path d="M72 164V26M72 164h512" stroke="currentColor" stroke-width="1.6"/>
                  <!-- Inside Earth shaded -->
                  <rect x="72" y="48" width="150" height="116" fill="var(--blue)" fill-opacity=".07"/>
                  <!-- Linear inside, 1/r^2 outside -->
                  <path d="M72 164L222 48" stroke="var(--sn-green)" stroke-width="2.6" fill="none"/>
                  <path d="M222 48Q278 128 372 146T560 160" stroke="var(--blue)" stroke-width="2.6" fill="none"/>
                  <path d="M222 48v116M72 48h150" stroke="currentColor" stroke-opacity=".35" stroke-width="1.3" stroke-dasharray="4 4"/>
                  <circle cx="222" cy="48" r="4.5" fill="var(--sn-red)"/>
                  <text x="222" y="182" text-anchor="middle" font-weight="600">r = R</text>
                  <text x="72" y="182" text-anchor="middle" opacity=".8">0</text>
                  <text x="564" y="182" font-style="italic" font-family="Georgia, serif">r</text>
                  <text x="60" y="52" text-anchor="end" font-weight="600">g<tspan baseline-shift="sub" font-size="78%">0</tspan></text>
                  <text x="48" y="34" font-style="italic" font-family="Georgia, serif" font-size="13">g</text>
                  <text x="166" y="132" text-anchor="middle" font-size="11" fill="var(--sn-green)" font-weight="600">g &prop; r</text>
                  <text x="166" y="148" text-anchor="middle" font-size="10" opacity=".8">uniform sphere</text>
                  <text x="348" y="110" font-size="11.5" fill="var(--blue)" font-weight="600">g &prop; 1 / r&sup2;</text>
                  <text x="348" y="126" font-size="10" opacity=".8">outside surface</text>
                  <text x="222" y="36" text-anchor="middle" font-size="11" fill="var(--sn-red)" font-weight="600">Maximum at surface</text>
                </g>
              </svg>""",
        "Assuming a uniform spherical Earth of radius R, g rises linearly from zero at the centre to g_0 ≈ 9.8 m/s² at r = R, then falls off as 1/r² outside.",
    ),
    "solid_stress_strain": (
        """<svg viewBox="0 0 640 220" role="img" aria-label="Typical ductile metal stress versus strain curve showing proportional limit A, elastic limit B, yield point C, ultimate tensile strength D, and fracture point E">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <path d="M72 178V26M72 178h520" stroke="currentColor" stroke-width="1.6"/>
                  <!-- Elastic region shading -->
                  <rect x="72" y="34" width="112" height="144" fill="var(--sn-green)" fill-opacity=".08"/>
                  <!-- Curve: O -> A(142,102) linear -> B(184,78) elastic limit -> C(218,86) yield -> D(388,42) UTS -> E(508,96) fracture -->
                  <path d="M72 178L142 102Q166 78 184 78Q204 78 218 88Q292 42 388 42Q458 44 508 96" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
                  <path d="M142 102v76M184 78v100M388 42v136M508 96v82" stroke="currentColor" stroke-opacity=".28" stroke-width="1.1" stroke-dasharray="3 3"/>
                  <circle cx="142" cy="102" r="4" fill="var(--sn-green)"/>
                  <circle cx="184" cy="78" r="4" fill="var(--sn-green)"/>
                  <circle cx="218" cy="88" r="4" fill="#d97706"/>
                  <circle cx="388" cy="42" r="4.5" fill="var(--sn-red)"/>
                  <circle cx="508" cy="96" r="4.5" fill="var(--sn-red)"/>
                  <text x="150" y="116" text-anchor="start" font-weight="600" fill="var(--sn-green)">A (Prop. limit)</text>
                  <text x="184" y="64" text-anchor="middle" font-weight="600" fill="var(--sn-green)">B (Elastic limit)</text>
                  <text x="232" y="102" font-weight="600">C (Yield)</text>
                  <text x="388" y="30" text-anchor="middle" font-weight="600" fill="var(--sn-red)">D (UTS)</text>
                  <text x="518" y="98" font-weight="600" fill="var(--sn-red)">E (Fracture)</text>
                  <text x="128" y="168" text-anchor="middle" font-size="10" fill="var(--sn-green)" font-weight="600">Elastic</text>
                  <text x="348" y="168" text-anchor="middle" font-size="10" opacity=".78">Plastic deformation (permanent set)</text>
                  <text x="48" y="34" text-anchor="middle" font-size="11.5" font-weight="600">Stress (&sigma;)</text>
                  <text x="556" y="198" text-anchor="middle" font-size="11.5" font-weight="600">Strain (&epsilon;)</text>
                  <text x="72" y="198" text-anchor="middle" opacity=".8">O</text>
                </g>
              </svg>""",
        "Hooke's law (σ = Yε) holds strictly up to the proportional limit A. Between A and the elastic limit B the material still recovers its shape when unloaded, though non-linearly; beyond B permanent deformation begins.",
    ),
    "fluid_bernoulli_capillary": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Left: narrowing horizontal streamline pipe showing smaller area A_2 has higher fluid speed v_2 and lower static pressure P_2 by continuity and Bernoulli's principle. Right: capillary tube showing meniscus rise h for acute contact angle theta less than 90 degrees">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left panel: Venturi pipe -->
                  <rect x="12" y="12" width="382" height="182" rx="12" class="diag-out"/>
                  <text x="203" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Continuity &amp; Bernoulli (horizontal)</text>
                  <path d="M36 62h92q30 0 46 24h72q16-24 46-24h76v80h-76q-30 0-46-24h-72q-16 24-46 24H36Z" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.9"/>
                  <path d="M46 102h124M250 102h112" stroke="var(--blue)" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="6 4"/>
                  <text x="86" y="92" text-anchor="middle" font-weight="600">A<tspan baseline-shift="sub" font-size="78%">1</tspan>, v<tspan baseline-shift="sub" font-size="78%">1</tspan> (slow)</text>
                  <text x="86" y="124" text-anchor="middle" fill="var(--sn-green)" font-weight="600">Higher P<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <text x="210" y="76" text-anchor="middle" font-weight="600">A<tspan baseline-shift="sub" font-size="78%">2</tspan> &lt; A<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <text x="210" y="106" text-anchor="middle" fill="var(--sn-red)" font-weight="600">Faster v<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <text x="210" y="138" text-anchor="middle" fill="var(--sn-red)" font-weight="600">Lower P<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <text x="203" y="176" text-anchor="middle" font-size="10.5" opacity=".82">A<tspan baseline-shift="sub" font-size="78%">1</tspan>v<tspan baseline-shift="sub" font-size="78%">1</tspan> = A<tspan baseline-shift="sub" font-size="78%">2</tspan>v<tspan baseline-shift="sub" font-size="78%">2</tspan> &nbsp;&middot;&nbsp; P + &frac12;&rho;v&sup2; = const</text>
                  <!-- Right panel: Capillary rise -->
                  <rect x="408" y="12" width="220" height="182" rx="12" class="diag-out"/>
                  <text x="518" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Capillary rise (&theta; &lt; 90&deg;)</text>
                  <!-- Dish water -->
                  <rect x="438" y="136" width="160" height="40" fill="var(--blue)" fill-opacity=".18" stroke="var(--blue)" stroke-width="1.3"/>
                  <!-- Tube walls -->
                  <path d="M500 50v126M536 50v126" stroke="currentColor" stroke-width="2"/>
                  <!-- Water column inside tube with concave meniscus -->
                  <path d="M500 76Q518 90 536 76V136H500Z" fill="var(--blue)" fill-opacity=".35"/>
                  <path d="M500 76Q518 90 536 76" fill="none" stroke="var(--blue)" stroke-width="2"/>
                  <!-- Height arrow h -->
                  <path d="M482 82v54" stroke="var(--sn-green)" stroke-width="1.8"/>
                  <path d="M477 82h10M477 136h10" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <text x="472" y="113" text-anchor="end" font-weight="600" fill="var(--sn-green)">h</text>
                  <text x="546" y="114" font-size="10.2" font-weight="600">h =</text>
                  <text x="568" y="106" font-size="10.2" font-weight="600">2T cos &theta;</text>
                  <path d="M567 110h44" stroke="currentColor" stroke-width="1.1"/>
                  <text x="589" y="122" text-anchor="middle" font-size="10.2" opacity=".88">&rho;gr</text>
                </g>
              </svg>""",
        "In steady, incompressible, non-viscous flow along a horizontal streamline, narrowing increases speed and lowers static pressure. A wetting liquid (θ < 90°) forms a concave meniscus and rises by h = 2T cos θ / (ρgr).",
    ),
    "thermal_heating_curve": (
        """<svg viewBox="0 0 640 214" role="img" aria-label="Heating curve of water at 1 atm from ice below 0 degrees Celsius to steam above 100 degrees Celsius showing sloped sensible-heat segments and flat latent-heat phase-change plateaus at 0 degrees and 100 degrees Celsius">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <path d="M74 176V26M74 176h522" stroke="currentColor" stroke-width="1.6"/>
                  <!-- Reference lines for 0 C and 100 C -->
                  <path d="M74 134h490M74 66h490" stroke="currentColor" stroke-opacity=".2" stroke-width="1.1" stroke-dasharray="4 4"/>
                  <!-- Curve -->
                  <path d="M74 166L134 134H224L356 66H494L572 34" fill="none" stroke="var(--blue)" stroke-width="2.8" stroke-linejoin="round"/>
                  <!-- Plateau highlights -->
                  <path d="M134 134H224" stroke="var(--sn-red)" stroke-width="3.2"/>
                  <path d="M356 66H494" stroke="var(--sn-red)" stroke-width="3.2"/>
                  <text x="64" y="138" text-anchor="end" font-weight="600">0&deg;C</text>
                  <text x="64" y="70" text-anchor="end" font-weight="600">100&deg;C</text>
                  <text x="48" y="34" text-anchor="middle" font-weight="600">T</text>
                  <text x="536" y="198" text-anchor="middle" font-weight="600">Heat supplied Q</text>
                  <text x="98" y="160" font-size="10" fill="var(--blue)" font-weight="600">Ice</text>
                  <text x="179" y="123" text-anchor="middle" font-size="10.5" fill="var(--sn-red)" font-weight="600">Melting (mL<tspan baseline-shift="sub" font-size="78%">f</tspan>)</text>
                  <text x="308" y="114" font-size="10.5" fill="var(--blue)" font-weight="600">Water (mc&Delta;T)</text>
                  <text x="425" y="55" text-anchor="middle" font-size="10.5" fill="var(--sn-red)" font-weight="600">Boiling (mL<tspan baseline-shift="sub" font-size="78%">v</tspan>)</text>
                  <text x="526" y="30" font-size="10" fill="var(--blue)" font-weight="600">Steam</text>
                  <text x="330" y="160" text-anchor="middle" font-size="10.5" opacity=".82">Temperature stays constant on plateaus (L<tspan baseline-shift="sub" font-size="78%">v</tspan> &gg; L<tspan baseline-shift="sub" font-size="78%">f</tspan> for water)</text>
                </g>
              </svg>""",
        "Sloped regions obey Q = mcΔT (sensible heat). Flat plateaus at 0 °C and 100 °C (1 atm) absorb latent heat Q = mL at constant temperature while breaking intermolecular bonds.",
    ),
    "thermo_pv_cycle": (
        """<svg viewBox="0 0 640 218" role="img" aria-label="Pressure-volume diagram showing isothermal and adiabatic expansion curves starting from state A alongside a clockwise heat-engine cycle whose enclosed area equals positive net work done by the gas">
                <defs>
                  <marker id="th-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left: Isothermal vs Adiabatic -->
                  <rect x="12" y="12" width="296" height="194" rx="12" class="diag-out"/>
                  <text x="160" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Expansion from same state A</text>
                  <path d="M52 172V48M52 172h232" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M88 68Q144 114 262 126" fill="none" stroke="var(--sn-green)" stroke-width="2.4"/>
                  <path d="M88 68Q136 134 252 148" fill="none" stroke="var(--sn-red)" stroke-width="2.4" stroke-dasharray="5 3"/>
                  <circle cx="88" cy="68" r="4" fill="currentColor"/>
                  <text x="76" y="68" text-anchor="end" font-weight="600">A</text>
                  <text x="192" y="106" font-size="10.5" fill="var(--sn-green)" font-weight="600">Isothermal (PV = c)</text>
                  <text x="160" y="164" font-size="10.5" fill="var(--sn-red)" font-weight="600">Adiabatic (steeper, &gamma;&times;)</text>
                  <text x="38" y="56" font-style="italic" font-family="Georgia, serif">P</text>
                  <text x="276" y="188" font-style="italic" font-family="Georgia, serif">V</text>
                  <!-- Right: Clockwise cycle -->
                  <rect x="326" y="12" width="302" height="194" rx="12" class="diag-out"/>
                  <text x="477" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Clockwise cycle (W<tspan baseline-shift="sub" font-size="78%">net</tspan> &gt; 0)</text>
                  <path d="M366 172V48M366 172h236" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M402 72Q464 88 518 96Q538 128 564 146Q498 140 448 130Q422 106 402 72Z" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="2.2"/>
                  <path d="M452 84l14 3" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#th-a)"/>
                  <path d="M510 138l-14-3" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#th-a)"/>
                  <text x="482" y="120" text-anchor="middle" font-weight="600" fill="var(--blue)">Area = W<tspan baseline-shift="sub" font-size="78%">net</tspan></text>
                  <text x="414" y="62" font-size="10.2" opacity=".82">Q<tspan baseline-shift="sub" font-size="78%">H</tspan> in (top)</text>
                  <text x="506" y="162" font-size="10.2" opacity=".82">Q<tspan baseline-shift="sub" font-size="78%">C</tspan> out (bottom)</text>
                  <text x="352" y="56" font-style="italic" font-family="Georgia, serif">P</text>
                  <text x="594" y="188" font-style="italic" font-family="Georgia, serif">V</text>
                </g>
              </svg>""",
        "Physics sign convention: Q = ΔU + W, where W > 0 is work done BY the gas during expansion. Adiabatic curves are steeper than isotherms by factor γ = C_p/C_v. A clockwise P–V loop yields net positive work.",
    ),
    "ktg_speeds": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Maxwell-Boltzmann speed distribution showing the ordered speeds: most probable speed v_mp at the peak, average speed v_avg slightly right, and root-mean-square speed v_rms furthest right with ratio 1 to 1.128 to 1.225">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <path d="M64 166V26M64 166h528" stroke="currentColor" stroke-width="1.6"/>
                  <!-- Distribution curve -->
                  <path d="M64 166Q136 160 198 62Q232 24 274 68Q344 148 548 164" fill="var(--blue)" fill-opacity=".12" stroke="var(--blue)" stroke-width="2.6"/>
                  <!-- v_mp, v_avg, v_rms -->
                  <path d="M236 44v122" stroke="var(--sn-green)" stroke-width="1.8" stroke-dasharray="4 3"/>
                  <path d="M276 70v96" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>
                  <path d="M312 104v62" stroke="var(--sn-red)" stroke-width="1.8" stroke-dasharray="4 3"/>
                  <text x="236" y="184" text-anchor="middle" font-weight="600" fill="var(--sn-green)">v<tspan baseline-shift="sub" font-size="78%">mp</tspan></text>
                  <text x="276" y="184" text-anchor="middle" font-weight="600" fill="#b45309">v<tspan baseline-shift="sub" font-size="78%">avg</tspan></text>
                  <text x="312" y="184" text-anchor="middle" font-weight="600" fill="var(--sn-red)">v<tspan baseline-shift="sub" font-size="78%">rms</tspan></text>
                  <text x="48" y="36" text-anchor="end" font-size="10.5" font-weight="600">f(v)</text>
                  <text x="572" y="184" font-size="11" font-weight="600">Speed v</text>
                  <!-- Legend box -->
                  <rect x="382" y="30" width="234" height="94" rx="12" class="diag-mid"/>
                  <text x="400" y="56" font-weight="600" fill="var(--blue)">Speed ordering (fixed T, M)</text>
                  <text x="400" y="80" font-size="11">v<tspan baseline-shift="sub" font-size="78%">mp</tspan> &lt; v<tspan baseline-shift="sub" font-size="78%">avg</tspan> &lt; v<tspan baseline-shift="sub" font-size="78%">rms</tspan></text>
                  <text x="400" y="102" font-size="10.5" opacity=".84">&radic;2 : &radic;(8/&pi;) : &radic;3 &nbsp;&asymp;&nbsp; 1 : 1.13 : 1.22</text>
                </g>
              </svg>""",
        "Because the Maxwell–Boltzmann distribution has a high-speed tail, v_rms = √(3RT/M) always exceeds average speed v_avg = √(8RT/πM), which in turn exceeds most probable speed v_mp = √(2RT/M).",
    ),
}
