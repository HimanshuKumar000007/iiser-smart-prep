"""Modular SVG diagrams for SmartPrep Batch C Physics chapters (Ch 18–22)."""

from __future__ import annotations

BATCH_C_DIAGRAMS: dict[str, tuple[str, str]] = {
    "mag_lorentz_circle": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Positively charged particle q moving counter-clockwise in a uniform magnetic field B directed into the page away from the viewer, showing tangential velocity v perpendicular to inward magnetic force F equals q v cross B">
                <defs>
                  <marker id="mg-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="mg-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Uniform B into page (× crosses) -->
                  <rect x="20" y="14" width="322" height="174" rx="12" class="diag-out"/>
                  <text x="40" y="38" font-size="10.5" opacity=".82" font-weight="600">&otimes; B into page (uniform)</text>
                  <!-- Check right-hand rule for +q with B into page (-z):
                       At bottom (181, 152), if v points +x (right), v × B = (+x) × (-z) = +y (UP toward centre)!
                       So +q travels CCW around centre (181, 100)! -->
                  <circle cx="181" cy="100" r="52" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 4"/>
                  <circle cx="181" cy="100" r="3" fill="currentColor"/>
                  <!-- +q at bottom (181, 152): v right (+x), F up (+y, toward centre) -->
                  <circle cx="181" cy="152" r="7" fill="var(--sn-red)"/>
                  <text x="181" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">+</text>
                  <path d="M189 152h56" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#mg-b)"/>
                  <text x="252" y="156" fill="var(--blue)" font-weight="600">v</text>
                  <path d="M181 144v-36" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#mg-r)"/>
                  <text x="190" y="130" text-anchor="start" fill="var(--sn-red)" font-weight="600">F</text>
                  <text x="181" y="177" text-anchor="middle" font-size="10.2" fill="var(--sn-red)" font-weight="600">F = q(v &times; B) toward centre</text>
                  <!-- Field markers -->
                  <text x="72" y="72" opacity=".45" font-size="13">&otimes;</text>
                  <text x="72" y="138" opacity=".45" font-size="13">&otimes;</text>
                  <text x="288" y="72" opacity=".45" font-size="13">&otimes;</text>
                  <text x="288" y="138" opacity=".45" font-size="13">&otimes;</text>
                  <!-- Summary box -->
                  <rect x="366" y="30" width="256" height="142" rx="12" class="diag-mid"/>
                  <text x="386" y="58" font-weight="600" fill="var(--blue)">Cyclotron motion (v &perp; B)</text>
                  <text x="386" y="86" font-size="11.5">r = m v / (|q| B)</text>
                  <text x="386" y="112" font-size="11.5">T = 2&pi; m / (|q| B)  (indep. of v)</text>
                  <text x="386" y="140" font-size="10.8" fill="var(--sn-green)" font-weight="600">W<tspan baseline-shift="sub" font-size="78%">mag</tspan> = 0 (speed stays constant)</text>
                </g>
              </svg>""",
        "Right-hand rule check: with B into the page (−z) and a positive charge +q moving right (+x) at the bottom of the loop, v × B points upward (+y) toward the centre, bending +q counter-clockwise with constant speed.",
    ),
    "mag_dipole_matter": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Bar magnet with north pole N and south pole S showing magnetic field lines forming continuous closed loops exiting N into space, entering S, and continuing internally from S back to N with dipole moment m pointing from S to N">
                <defs>
                  <marker id="bm-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="bm-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Bar magnet S (left) - N (right) -->
                  <rect x="130" y="76" width="68" height="44" rx="4" fill="var(--soft)" stroke="var(--blue)" stroke-width="2"/>
                  <rect x="198" y="76" width="68" height="44" rx="4" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="2"/>
                  <text x="164" y="103" text-anchor="middle" font-weight="700" fill="var(--blue)">S</text>
                  <text x="232" y="103" text-anchor="middle" font-weight="700" fill="var(--sn-red-ink)">N</text>
                  <!-- Closed outer loops (N -> S outside) -->
                  <path d="M266 84Q336 22 198 22Q60 22 130 84" fill="none" stroke="var(--blue)" stroke-width="1.8"/>
                  <path d="M210 22h-20" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#bm-b)"/>
                  <path d="M266 112Q336 174 198 174Q60 174 130 112" fill="none" stroke="var(--blue)" stroke-width="1.8"/>
                  <path d="M210 174h-20" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#bm-b)"/>
                  <!-- Internal return arrow S -> N -->
                  <path d="M168 140h60" stroke="var(--sn-green)" stroke-width="2.2" marker-end="url(#bm-g)"/>
                  <text x="198" y="156" text-anchor="middle" font-size="10.2" fill="var(--sn-green)" font-weight="600">m (S &rarr; N)</text>
                  <!-- Summary box -->
                  <rect x="366" y="28" width="256" height="142" rx="12" class="diag-mid"/>
                  <text x="386" y="56" font-weight="600" fill="var(--blue)">Gauss's law for magnetism</text>
                  <text x="386" y="84" font-size="12" font-weight="600">&oint; B &middot; dA = 0</text>
                  <text x="386" y="110" font-size="11">No isolated magnetic monopoles.</text>
                  <text x="386" y="134" font-size="10.6" opacity=".84">Field lines form closed loops:</text>
                  <text x="386" y="152" font-size="10.6" opacity=".84">N &rarr; S outside, S &rarr; N inside.</text>
                </g>
              </svg>""",
        "Unlike electrostatic field lines, magnetic field lines never start or terminate on monopoles—they form continuous closed loops running N → S outside a bar magnet and S → N internally.",
    ),
    "emi_lenz_loop": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="North pole of a bar magnet moving downward toward a stationary conducting coil, increasing downward magnetic flux and inducing a counter-clockwise current viewed from above so the top face becomes a North pole opposing the approaching magnet">
                <defs>
                  <marker id="em-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="em-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor">
                  <!-- Bar magnet approaching coil -->
                  <rect x="148" y="20" width="52" height="28" rx="3" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.8"/>
                  <rect x="148" y="48" width="52" height="30" rx="3" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="1.8"/>
                  <text x="174" y="38" text-anchor="middle" font-weight="700" fill="var(--blue)">S</text>
                  <text x="174" y="68" text-anchor="middle" font-weight="700" fill="var(--sn-red-ink)">N</text>
                  <!-- Motion arrow down -->
                  <path d="M214 48v34" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#em-r)"/>
                  <text x="224" y="70" fill="var(--sn-red)" font-weight="600">v (&darr;)</text>
                  <!-- Conducting loop (ellipse viewed from slightly above) -->
                  <ellipse cx="174" cy="134" rx="92" ry="26" fill="var(--blue)" fill-opacity=".07" stroke="var(--blue)" stroke-width="2.6"/>
                  <!-- Front arc current going LEFT->RIGHT = CCW from above! -->
                  <path d="M150 158h48" stroke="var(--sn-green)" stroke-width="2.8" marker-end="url(#em-g)"/>
                  <text x="174" y="182" text-anchor="middle" font-size="10.8" fill="var(--sn-green)" font-weight="600">Induced I: CCW from above (top face = N)</text>
                  <!-- Summary box -->
                  <rect x="348" y="28" width="272" height="142" rx="12" class="diag-mid"/>
                  <text x="368" y="56" font-weight="600" fill="var(--blue)">Faraday–Lenz law</text>
                  <text x="368" y="84" font-size="12" font-weight="600">&epsilon; = &minus;N (d&Phi;<tspan baseline-shift="sub" font-size="78%">B</tspan> / dt)</text>
                  <text x="368" y="112" font-size="11">1. Downward &Phi;<tspan baseline-shift="sub" font-size="78%">B</tspan> increases.</text>
                  <text x="368" y="134" font-size="11">2. Loop generates upward B<tspan baseline-shift="sub" font-size="78%">ind</tspan>.</text>
                  <text x="368" y="156" font-size="10.5" opacity=".82">Opposes approach (conserves energy).</text>
                </g>
              </svg>""",
        "Right-hand thumb check: pushing a magnet's N-pole down increases downward flux through the coil. Lenz's law requires an upward induced field (N-pole on top face), so current flows counter-clockwise viewed from above (left-to-right across the near front arc).",
    ),
    "ac_lcr_phasor": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Series LCR AC phasor diagram showing current I and resistor voltage V_R along the horizontal axis, inductive voltage V_L leading by 90 degrees upward, capacitive voltage V_C lagging by 90 degrees downward, and resultant voltage V at phase angle phi">
                <defs>
                  <marker id="ac-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="ac-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                  <marker id="ac-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor">
                  <!-- Origin (120, 120) -->
                  <path d="M120 120h150" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#ac-b)"/>
                  <text x="278" y="124" fill="var(--blue)" font-weight="600">V<tspan baseline-shift="sub" font-size="78%">R</tspan>, I</text>
                  <!-- V_L up, V_C down -->
                  <path d="M120 120V32" stroke="var(--sn-green)" stroke-width="2.2" marker-end="url(#ac-g)"/>
                  <text x="110" y="38" text-anchor="end" fill="var(--sn-green)" font-weight="600">V<tspan baseline-shift="sub" font-size="78%">L</tspan> (+90&deg;)</text>
                  <path d="M120 120v54" stroke="var(--sn-red)" stroke-width="2.2" marker-end="url(#ac-r)"/>
                  <text x="110" y="176" text-anchor="end" fill="var(--sn-red)" font-weight="600">V<tspan baseline-shift="sub" font-size="78%">C</tspan> (&minus;90&deg;)</text>
                  <!-- Net V_L - V_C vertical dashed at x=240 -->
                  <path d="M240 120V60" stroke="var(--sn-green)" stroke-width="1.6" stroke-dasharray="4 3"/>
                  <path d="M120 60h120" stroke="currentColor" stroke-opacity=".35" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <!-- Resultant V -->
                  <path d="M120 120L240 60" stroke="currentColor" stroke-width="2.5" marker-end="url(#ac-b)"/>
                  <text x="248" y="64" font-weight="700">V<tspan baseline-shift="sub" font-size="78%">net</tspan></text>
                  <!-- Phase angle arc -->
                  <path d="M158 120A38 38 0 0 0 154 103" fill="none" stroke="currentColor" stroke-width="1.4"/>
                  <text x="166" y="112" font-family="Georgia, serif" font-style="italic" font-size="13">&phi;</text>
                  <!-- Summary box -->
                  <rect x="366" y="26" width="256" height="154" rx="12" class="diag-mid"/>
                  <text x="386" y="54" font-weight="600" fill="var(--blue)">Series LCR relations</text>
                  <text x="386" y="80" font-size="11.2">Z = &radic;[R&sup2; + (X<tspan baseline-shift="sub" font-size="78%">L</tspan> &minus; X<tspan baseline-shift="sub" font-size="78%">C</tspan>)&sup2;]</text>
                  <text x="386" y="106" font-size="11.2">tan &phi; = (X<tspan baseline-shift="sub" font-size="78%">L</tspan> &minus; X<tspan baseline-shift="sub" font-size="78%">C</tspan>) / R</text>
                  <text x="386" y="132" font-size="11.2" fill="var(--sn-green)" font-weight="600">Resonance: &omega;<tspan baseline-shift="sub" font-size="78%">0</tspan> = 1 / &radic;(LC)</text>
                  <text x="386" y="156" font-size="10.5" opacity=".82">Avg power P = V<tspan baseline-shift="sub" font-size="78%">rms</tspan> I<tspan baseline-shift="sub" font-size="78%">rms</tspan> cos &phi;</text>
                </g>
              </svg>""",
        "In a series LCR circuit, V_L leads current I by +90° and V_C lags by −90° (ELI the ICE man). At resonance X_L = X_C, so impedance reaches its minimum Z = R and power factor cos φ = 1.",
    ),
    "emw_plane_wave": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Transverse plane electromagnetic wave propagating along the positive x-axis with oscillating electric field E along y and perpendicular magnetic field B along z satisfying right-hand rule E cross B parallel to propagation direction c">
                <defs>
                  <marker id="ew-x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="currentColor"/></marker>
                  <marker id="ew-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="ew-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor">
                  <!-- Axes: x right (+prop), y up (E), z down-left (B) -->
                  <path d="M74 106h496" stroke="currentColor" stroke-width="1.6" marker-end="url(#ew-x)"/>
                  <path d="M74 166V30" stroke="var(--blue)" stroke-width="1.6" marker-end="url(#ew-b)"/>
                  <path d="M74 106l-44 48" stroke="var(--sn-red)" stroke-width="1.6" marker-end="url(#ew-r)"/>
                  <text x="580" y="110" font-weight="700">x (c)</text>
                  <text x="64" y="34" text-anchor="end" fill="var(--blue)" font-weight="700">E (y)</text>
                  <text x="24" y="168" fill="var(--sn-red)" font-weight="700">B (z)</text>
                  <!-- E wave along y (blue sine, 2 wavelengths across 74..522, lambda=224) -->
                  <path d="M74 106Q130 22 186 106T298 106T410 106T522 106" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
                  <path d="M130 106V64M242 106v42M354 106V64M466 106v42" stroke="var(--blue)" stroke-opacity=".55" stroke-width="1.3"/>
                  <!-- B wave projected along z (-44,+48 direction -> tilt!) in phase with E -->
                  <path d="M74 106Q112 146 186 106T298 106T410 106T522 106" fill="none" stroke="var(--sn-red)" stroke-width="2.2" stroke-dasharray="5 3"/>
                  <!-- E × B label -->
                  <text x="320" y="184" text-anchor="middle" font-size="10.8" font-weight="600">Transverse &amp; in-phase: <tspan fill="var(--blue)">E</tspan> &perp; <tspan fill="var(--sn-red)">B</tspan> &perp; c &nbsp;|&nbsp; <tspan fill="var(--blue)">E</tspan> &times; <tspan fill="var(--sn-red)">B</tspan> &parallel; +x &nbsp;|&nbsp; c = E<tspan baseline-shift="sub" font-size="78%">0</tspan> / B<tspan baseline-shift="sub" font-size="78%">0</tspan> = 1 / &radic;(&mu;<tspan baseline-shift="sub" font-size="78%">0</tspan>&epsilon;<tspan baseline-shift="sub" font-size="78%">0</tspan>)</text>
                </g>
              </svg>""",
        "In a plane electromagnetic wave in vacuum, E and B oscillate strictly perpendicular to each other and to the propagation direction c, and in phase. Check right-hand rule: (+ŷ) × (+ẑ) = +x̂.",
    ),
}
