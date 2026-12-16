"""Modular SVG diagrams for SmartPrep Batch B Physics chapters (Ch 13–17)."""

from __future__ import annotations

BATCH_B_DIAGRAMS: dict[str, tuple[str, str]] = {
    "shm_phase_energy": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Left: SHM curves over one period T showing displacement x as sine, velocity v leading by pi over 2 as cosine, and acceleration a opposite to x. Right: parabolic SHM energy curves showing kinetic energy K and potential energy U summing to constant total energy E">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left: x, v, a vs t -->
                  <rect x="12" y="12" width="318" height="182" rx="12" class="diag-out"/>
                  <text x="171" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Phase relationships over one period T</text>
                  <path d="M46 112h262M46 54v116" stroke="currentColor" stroke-width="1.4"/>
                  <!-- Exact 1 period (46..302, width 256, T/4=64): x=sin, v=cos -->
                  <path d="M46 112Q78 66 110 66Q142 66 174 112Q206 158 238 158Q270 158 302 112" fill="none" stroke="var(--blue)" stroke-width="2.4"/>
                  <path d="M46 66Q78 66 110 112Q142 158 174 158Q206 158 238 112Q270 66 302 66" fill="none" stroke="var(--sn-green)" stroke-width="1.9" stroke-dasharray="5 3"/>
                  <text x="171" y="182" text-anchor="middle" font-size="10.2"><tspan fill="var(--blue)" font-weight="600">x (blue)</tspan> &middot; <tspan fill="var(--sn-green)" font-weight="600">v leads by &pi;/2 (dashed)</tspan> &middot; a = &minus;&omega;&sup2;x</text>
                  <text x="34" y="64" text-anchor="end" font-size="10">+A</text>
                  <text x="34" y="164" text-anchor="end" font-size="10">&minus;A</text>
                  <!-- Right: Energy vs x -->
                  <rect x="344" y="12" width="284" height="182" rx="12" class="diag-out"/>
                  <text x="486" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Energy in SHM (E = &frac12;kA&sup2;)</text>
                  <path d="M376 162h220M486 58v104" stroke="currentColor" stroke-width="1.4"/>
                  <path d="M396 68h180" stroke="currentColor" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="4 3"/>
                  <!-- U = 1/2 k x^2 -->
                  <path d="M396 68Q486 256 576 68" fill="none" stroke="var(--sn-red)" stroke-width="2.4"/>
                  <!-- K = E - U -->
                  <path d="M396 162Q486 -26 576 162" fill="none" stroke="var(--sn-green)" stroke-width="2.4"/>
                  <text x="396" y="178" text-anchor="middle" font-size="10">&minus;A</text>
                  <text x="486" y="178" text-anchor="middle" font-size="10">0</text>
                  <text x="576" y="178" text-anchor="middle" font-size="10">+A</text>
                  <text x="486" y="52" text-anchor="middle" font-size="10" font-weight="600">E = K + U = const</text>
                  <text x="486" y="92" text-anchor="middle" font-size="10" fill="var(--sn-green)" font-weight="600">K max</text>
                  <text x="572" y="108" font-size="10" fill="var(--sn-red)" font-weight="600">U</text>
                </g>
              </svg>""",
        "In simple harmonic motion, velocity leads displacement by π/2 rad and acceleration is always opposite to displacement (a = −ω²x). Kinetic and potential energy exchange cleanly while E = ½kA² stays constant.",
    ),
    "waves_standing_pipes": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Left: fundamental standing wave mode on a string fixed at both ends with length L equal to half lambda showing two nodes N and one antinode A. Right: fundamental mode in a closed organ pipe showing one displacement node at the closed end and one antinode at the open end with L equal to lambda over 4">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left: String fixed both ends -->
                  <rect x="12" y="12" width="300" height="174" rx="12" class="diag-out"/>
                  <text x="162" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">String fixed both ends (n = 1)</text>
                  <path d="M52 64v80M272 64v80" stroke="currentColor" stroke-width="2.4"/>
                  <path d="M52 104h220" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 3"/>
                  <path d="M52 104Q162 42 272 104" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
                  <path d="M52 104Q162 166 272 104" fill="none" stroke="var(--blue)" stroke-opacity=".55" stroke-width="2" stroke-dasharray="5 3"/>
                  <circle cx="52" cy="104" r="4" fill="var(--sn-red)"/>
                  <circle cx="272" cy="104" r="4" fill="var(--sn-red)"/>
                  <text x="52" y="158" text-anchor="middle" fill="var(--sn-red)" font-weight="600">N</text>
                  <text x="162" y="64" text-anchor="middle" fill="var(--sn-green)" font-weight="600">A (antinode)</text>
                  <text x="272" y="158" text-anchor="middle" fill="var(--sn-red)" font-weight="600">N</text>
                  <text x="162" y="172" text-anchor="middle" font-size="10.5">L = &lambda;/2 &nbsp;&rArr;&nbsp; f<tspan baseline-shift="sub" font-size="78%">n</tspan> = n v / (2L)</text>
                  <!-- Right: Closed organ pipe -->
                  <rect x="328" y="12" width="300" height="174" rx="12" class="diag-out"/>
                  <text x="478" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Closed organ pipe (n = 1)</text>
                  <path d="M368 68h214M368 140h214M368 68v72" stroke="currentColor" stroke-width="2.2"/>
                  <path d="M368 104Q476 92 582 72" fill="none" stroke="var(--sn-green)" stroke-width="2.5"/>
                  <path d="M368 104Q476 116 582 136" fill="none" stroke="var(--sn-green)" stroke-opacity=".55" stroke-width="2" stroke-dasharray="5 3"/>
                  <circle cx="368" cy="104" r="4" fill="var(--sn-red)"/>
                  <text x="382" y="96" fill="var(--sn-red)" font-weight="600">N</text>
                  <text x="582" y="60" text-anchor="middle" fill="var(--sn-green)" font-weight="600">A</text>
                  <text x="478" y="172" text-anchor="middle" font-size="10.5">L = &lambda;/4 &nbsp;&rArr;&nbsp; odd harmonics (1, 3, 5&hellip;)</text>
                </g>
              </svg>""",
        "A string fixed at both ends (and an open organ pipe) supports all integer harmonics f_n = n·v/(2L). A pipe closed at one end enforces a displacement node there and supports odd harmonics only: f_n = (2n−1)·v/(4L).",
    ),
    "elec_dipole_gauss": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: electric dipole field lines leaving the positive charge plus q and terminating on the negative charge minus q with dipole moment vector p pointing from minus q to plus q. Right: spherical Gaussian surface enclosing charge Q with outward radial electric field vectors E parallel to area element dA">
                <defs>
                  <marker id="el-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="el-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left: Electric dipole -->
                  <rect x="12" y="12" width="306" height="178" rx="12" class="diag-out"/>
                  <text x="165" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Electric dipole &amp; moment p</text>
                  <!-- Field lines from +q (226,102) to -q (104,102) -->
                  <path d="M210 102H122" stroke="var(--blue)" stroke-width="2" marker-end="url(#el-b)"/>
                  <path d="M220 88Q165 36 110 88" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#el-b)"/>
                  <path d="M220 116Q165 168 110 116" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#el-b)"/>
                  <circle cx="104" cy="102" r="14" fill="var(--soft)" stroke="var(--blue)" stroke-width="2"/>
                  <text x="104" y="106" text-anchor="middle" font-weight="700" fill="var(--blue)">&minus;q</text>
                  <circle cx="226" cy="102" r="14" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="2"/>
                  <text x="226" y="106" text-anchor="middle" font-weight="700" fill="var(--sn-red-ink)">+q</text>
                  <path d="M128 158h74" stroke="var(--sn-green)" stroke-width="2.2" marker-end="url(#el-g)"/>
                  <text x="165" y="176" text-anchor="middle" font-size="10.5" fill="var(--sn-green)" font-weight="600">p = q &middot; 2a (&minus;q &rarr; +q)</text>
                  <!-- Right: Gauss sphere -->
                  <rect x="334" y="12" width="294" height="178" rx="12" class="diag-out"/>
                  <text x="481" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Gauss's law: &Phi; = Q<tspan baseline-shift="sub" font-size="78%">in</tspan> / &epsilon;<tspan baseline-shift="sub" font-size="78%">0</tspan></text>
                  <circle cx="481" cy="108" r="44" fill="var(--blue)" fill-opacity=".06" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="5 4"/>
                  <circle cx="481" cy="108" r="10" fill="var(--sn-red)"/>
                  <text x="481" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">+Q</text>
                  <path d="M525 108h32" stroke="var(--sn-green)" stroke-width="2.2" marker-end="url(#el-g)"/>
                  <path d="M437 108h-32" stroke="var(--sn-green)" stroke-width="2.2" marker-end="url(#el-g)"/>
                  <path d="M481 64V44" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#el-g)"/>
                  <path d="M481 152v18" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#el-g)"/>
                  <text x="565" y="112" fill="var(--sn-green)" font-weight="600">E &parallel; dA</text>
                  <text x="481" y="183" text-anchor="middle" font-size="10.2" opacity=".82">Closed surface encloses net Q<tspan baseline-shift="sub" font-size="78%">in</tspan></text>
                </g>
              </svg>""",
        "Electric field lines start on +q and end on −q, while dipole moment p points from −q to +q. Gauss's law holds for every closed surface; spherical symmetry makes E constant on the shell so E = Q/(4πε₀r²).",
    ),
    "cap_equipotential": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Parallel-plate capacitor showing positively charged left plate, negatively charged right plate, uniform horizontal electric field lines E from plus to minus, and dashed vertical equipotential surfaces perpendicular to E alongside capacitance and energy relations for dielectric constant kappa">
                <defs>
                  <marker id="cp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Plates -->
                  <rect x="86" y="34" width="16" height="122" rx="3" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="2"/>
                  <rect x="330" y="34" width="16" height="122" rx="3" fill="var(--soft)" stroke="var(--blue)" stroke-width="2"/>
                  <text x="94" y="24" text-anchor="middle" font-weight="700" fill="var(--sn-red)">+Q (V<tspan baseline-shift="sub" font-size="78%">1</tspan>)</text>
                  <text x="338" y="24" text-anchor="middle" font-weight="700" fill="var(--blue)">&minus;Q (V<tspan baseline-shift="sub" font-size="78%">2</tspan>)</text>
                  <!-- Uniform field lines E -->
                  <path d="M104 58h222" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#cp-b)"/>
                  <path d="M104 95h222" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#cp-b)"/>
                  <path d="M104 132h222" stroke="var(--blue)" stroke-width="1.9" marker-end="url(#cp-b)"/>
                  <!-- Vertical equipotentials -->
                  <path d="M164 50v100M216 50v100M268 50v100" stroke="var(--sn-green)" stroke-width="1.6" stroke-dasharray="5 4"/>
                  <text x="216" y="176" text-anchor="middle" font-size="10.5" fill="var(--sn-green)" font-weight="600">Equipotentials &perp; E (spacing = equal &Delta;V)</text>
                  <text x="216" y="42" text-anchor="middle" font-size="10.5" fill="var(--blue)" font-weight="600">E = &Delta;V / d</text>
                  <!-- Formula summary box -->
                  <rect x="388" y="34" width="232" height="124" rx="12" class="diag-mid"/>
                  <text x="406" y="62" font-weight="600" fill="var(--blue)">Parallel-plate capacitor</text>
                  <text x="406" y="88" font-size="11">C = &kappa; &epsilon;<tspan baseline-shift="sub" font-size="78%">0</tspan> A / d</text>
                  <text x="406" y="114" font-size="11">U = &frac12;CV&sup2; = Q&sup2; / (2C)</text>
                  <text x="406" y="140" font-size="10.5" opacity=".82">u = &frac12;&epsilon;<tspan baseline-shift="sub" font-size="78%">0</tspan>E&sup2; (energy density)</text>
                </g>
              </svg>""",
        "Electric field always points perpendicular to equipotential surfaces in the direction of decreasing potential (E = −dV/dr). Inserting a dielectric of constant κ increases capacitance C by factor κ.",
    ),
    "curr_kirchhoff_cell": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Single-loop DC circuit containing a real battery with EMF epsilon and internal resistance r in series with an external load resistor R, showing clockwise current I and terminal voltage V equals epsilon minus I r">
                <defs>
                  <marker id="cr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Circuit loop (x: 68..356, y: 42..152) -->
                  <path d="M68 42h110M246 42h110v110H242M164 152H68V42" fill="none" stroke="currentColor" stroke-width="2"/>
                  <!-- External resistor R on top -->
                  <rect x="178" y="30" width="68" height="24" rx="4" fill="var(--soft)" stroke="var(--blue)" stroke-width="2"/>
                  <text x="212" y="46" text-anchor="middle" font-weight="600" fill="var(--blue)">R</text>
                  <!-- Dashed real cell box on bottom -->
                  <rect x="150" y="128" width="106" height="48" rx="8" fill="none" stroke="var(--sn-red)" stroke-width="1.4" stroke-dasharray="4 3"/>
                  <!-- Battery plates (+ left long, - right short) -->
                  <path d="M180 138v28" stroke="var(--sn-red)" stroke-width="2.8"/>
                  <path d="M190 144v16" stroke="var(--sn-red)" stroke-width="2.8"/>
                  <path d="M164 152h16M190 152h14" stroke="currentColor" stroke-width="2"/>
                  <!-- Internal resistance r -->
                  <rect x="204" y="142" width="38" height="20" rx="3" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="1.8"/>
                  <text x="223" y="156" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--sn-red-ink)">r</text>
                  <text x="174" y="140" font-size="10" font-weight="700" fill="var(--sn-red)">+</text>
                  <text x="195" y="140" font-size="10" font-weight="700" fill="var(--sn-red)">&minus;</text>
                  <text x="203" y="189" text-anchor="middle" font-size="10.5" fill="var(--sn-red)" font-weight="600">Real cell (&epsilon;, r)</text>
                  <!-- Current arrow I (leaves + terminal, clockwise) -->
                  <path d="M96 42h44" stroke="var(--blue)" stroke-width="2.2" marker-end="url(#cr-b)"/>
                  <text x="118" y="32" text-anchor="middle" fill="var(--blue)" font-weight="600">I</text>
                  <!-- Equations box -->
                  <rect x="392" y="34" width="228" height="128" rx="12" class="diag-mid"/>
                  <text x="410" y="62" font-weight="600" fill="var(--blue)">KVL around loop</text>
                  <text x="410" y="90" font-size="11.5">&epsilon; &minus; Ir &minus; IR = 0</text>
                  <text x="410" y="116" font-size="11.5" font-weight="600">I = &epsilon; / (R + r)</text>
                  <text x="410" y="142" font-size="11" fill="var(--sn-green)" font-weight="600">V = &epsilon; &minus; Ir (discharging)</text>
                </g>
              </svg>""",
        "Conventional current I flows out of the positive terminal (+), around the external resistor R, and back into the negative terminal (−). While discharging, terminal voltage V = ε − Ir is strictly smaller than EMF ε; while charging, V = ε + Ir.",
    ),
}
