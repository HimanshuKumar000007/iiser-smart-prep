"""Modular SVG diagrams for SmartPrep Phase 5 Batch C Mathematics (Ch 10–13)."""

from __future__ import annotations

MATH_C_DIAGRAMS: dict[str, tuple[str, str]] = {
    "math_limits_disc": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: removable discontinuity where f(x) equals x plus 1 except at x equals 1, showing a hollow hole at (1,2) so LHL equals RHL equals 2 while the filled dot f(1) equals 1 sits below. Right: jump discontinuity where LHL equals 1 meets a hollow hole and RHL equals 2.6 equals f(1) starts at a filled dot above">
                <g font-family="Poppins, sans-serif" font-size="10.4" fill="currentColor">
                  <!-- Left: Removable discontinuity -->
                  <rect x="12" y="12" width="298" height="178" rx="12" class="diag-out"/>
                  <text x="161" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Removable discontinuity (hole at x = 1)</text>
                  <path d="M40 158h244M56 172V44" stroke="currentColor" stroke-opacity=".5" stroke-width="1.3"/>
                  <path d="M126 158v-56M56 102h70" stroke="currentColor" stroke-opacity=".35" stroke-width="1.1" stroke-dasharray="3 3"/>
                  <line x1="56" y1="130" x2="252" y2="51.6" stroke="var(--blue)" stroke-width="2.4"/>
                  <circle cx="126" cy="102" r="5" fill="var(--surface)" stroke="var(--blue)" stroke-width="2.2"/>
                  <circle cx="126" cy="130" r="4.4" fill="var(--sn-red)"/>
                  <text x="118" y="88" text-anchor="end" font-size="9" fill="var(--blue)" font-weight="600">LHL = RHL = 2</text>
                  <text x="136" y="135" font-size="9.2" fill="var(--sn-red)" font-weight="600">f(1) = 1</text>
                  <text x="126" y="170" text-anchor="middle" font-size="8.8">1</text>
                  <text x="48" y="105" text-anchor="end" font-size="8.8">2</text>
                  <text x="161" y="182" text-anchor="middle" font-size="9" opacity=".82">Limit EXISTS (= 2), but f(1) &ne; limit</text>
                  <!-- Right: Jump discontinuity -->
                  <rect x="330" y="12" width="298" height="178" rx="12" class="diag-out"/>
                  <text x="479" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Jump discontinuity (LHL &ne; RHL)</text>
                  <path d="M358 158h244M372 172V44" stroke="currentColor" stroke-opacity=".5" stroke-width="1.3"/>
                  <line x1="372" y1="130" x2="442" y2="130" stroke="var(--blue)" stroke-width="2.5"/>
                  <line x1="442" y1="85.2" x2="574" y2="85.2" stroke="var(--sn-green)" stroke-width="2.5"/>
                  <circle cx="442" cy="130" r="5" fill="var(--surface)" stroke="var(--blue)" stroke-width="2.2"/>
                  <circle cx="442" cy="85.2" r="4.6" fill="var(--sn-green)"/>
                  <path d="M442 124V92" stroke="var(--sn-red)" stroke-width="1.5" stroke-dasharray="3 2"/>
                  <text x="405" y="122" text-anchor="middle" font-size="9" fill="var(--blue)" font-weight="600">LHL = 1</text>
                  <text x="514" y="76" text-anchor="middle" font-size="9" fill="var(--sn-green)" font-weight="600">RHL = f(1) = 2.6</text>
                  <text x="450" y="111" font-size="8.6" fill="var(--sn-red)" font-weight="600">jump</text>
                  <text x="442" y="170" text-anchor="middle" font-size="8.8">1</text>
                  <text x="479" y="182" text-anchor="middle" font-size="9" opacity=".82">Two-sided limit does NOT exist</text>
                </g>
              </svg>""",
        "Open circles mark excluded points while filled dots show actual function values f(a). Redefining a single point fixes a removable hole; a jump discontinuity (LHL ≠ RHL) cannot be removed.",
    ),
    "math_diff_tangent": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: exact plot of f(x) equals x cubed minus 6x squared plus 9x plus 2 on [0,4] showing horizontal tangents at local maximum (1,6) and local minimum (3,2), negative slope tangent at inflection point (2,4), and boundary maximum at endpoint (4,6). Right: f(x) equals x cubed showing horizontal tangent at x equals 0 that is neither a maximum nor a minimum">
                <g font-family="Poppins, sans-serif" font-size="10.2" fill="currentColor">
                  <!-- Left: Cubic on [0, 4] -->
                  <rect x="12" y="12" width="396" height="178" rx="12" class="diag-out"/>
                  <text x="210" y="30" text-anchor="middle" font-weight="600" fill="var(--blue)">f(x) = x&sup3; &minus; 6x&sup2; + 9x + 2  on [0, 4]</text>
                  <path d="M40 166h348M54 176V40" stroke="currentColor" stroke-opacity=".48" stroke-width="1.3"/>
                  <!-- Exact cubic polyline -->
                  <polyline points="54.0,130.0 66.5,106.8 79.0,88.6 91.4,75.1 103.9,65.8 116.4,60.3 128.9,58.1 141.4,58.7 153.8,61.8 166.3,66.9 178.8,73.6 191.3,81.3 203.8,89.7 216.2,98.3 228.7,106.7 241.2,114.4 253.7,121.1 266.2,126.2 278.6,129.3 291.1,129.9 303.6,127.7 316.1,122.2 328.6,112.9 341.0,99.4 353.5,81.2 366.0,58.0" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/>
                  <!-- Horizontal tangents at x=1 and x=3 -->
                  <line x1="96" y1="58" x2="168" y2="58" stroke="var(--sn-green)" stroke-width="1.9" stroke-dasharray="4 3"/>
                  <line x1="252" y1="130" x2="324" y2="130" stroke="var(--sn-green)" stroke-width="1.9" stroke-dasharray="4 3"/>
                  <!-- Tangent at x=2 (slope = -3) -->
                  <line x1="178.8" y1="72.4" x2="241.2" y2="115.6" stroke="var(--sn-red)" stroke-width="1.8"/>
                  <circle cx="132" cy="58" r="4.2" fill="var(--sn-green)"/>
                  <circle cx="288" cy="130" r="4.2" fill="var(--sn-green)"/>
                  <circle cx="210" cy="94" r="3.6" fill="var(--sn-red)"/>
                  <circle cx="366" cy="58" r="4.4" fill="var(--sn-red)"/>
                  <circle cx="54" cy="130" r="3.4" fill="currentColor" fill-opacity=".65"/>
                  <text x="132" y="49" text-anchor="middle" font-size="8.6" fill="var(--sn-green)" font-weight="600">Max (1, 6)</text>
                  <text x="288" y="147" text-anchor="middle" font-size="8.6" fill="var(--sn-green)" font-weight="600">Min (3, 2)</text>
                  <text x="220" y="88" font-size="8.2" fill="var(--sn-red)" font-weight="600">m = &minus;3</text>
                  <text x="366" y="49" text-anchor="middle" font-size="8.6" fill="var(--sn-red)" font-weight="600">End (4, 6)</text>
                  <text x="132" y="179" text-anchor="middle" font-size="8.4">1</text>
                  <text x="210" y="179" text-anchor="middle" font-size="8.4">2</text>
                  <text x="288" y="179" text-anchor="middle" font-size="8.4">3</text>
                  <text x="366" y="179" text-anchor="middle" font-size="8.4">4</text>
                  <text x="46" y="61" text-anchor="end" font-size="8.4">6</text>
                  <text x="46" y="133" text-anchor="end" font-size="8.4">2</text>
                  <!-- Right: x^3 stationary inflection warning -->
                  <rect x="420" y="12" width="208" height="178" rx="12" class="diag-mid"/>
                  <text x="524" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Trap: f(x) = x&sup3; at x = 0</text>
                  <path d="M446 114h156M523 166V50" stroke="currentColor" stroke-opacity=".42" stroke-width="1.2"/>
                  <polyline points="454.8,164.6 461.0,152.0 467.2,141.7 473.4,133.5 479.6,127.0 485.8,122.2 492.0,118.8 498.2,116.4 504.4,115.0 510.6,114.3 516.8,114.0 523.0,114.0 529.2,114.0 535.4,113.7 541.6,113.0 547.8,111.6 554.0,109.2 560.2,105.8 566.4,101.0 572.6,94.5 578.8,86.3 585.0,76.0 591.2,63.4" fill="none" stroke="var(--sn-red)" stroke-width="2.4"/>
                  <line x1="482" y1="114" x2="564" y2="114" stroke="var(--sn-green)" stroke-width="1.8" stroke-dasharray="4 3"/>
                  <circle cx="523" cy="114" r="4.2" fill="var(--sn-red)"/>
                  <text x="524" y="179" text-anchor="middle" font-size="8.7" font-weight="600">f&prime;(0) = 0, yet NO extremum!</text>
                  <text x="524" y="48" text-anchor="middle" font-size="8.4" opacity=".82">Sign stays + on both sides</text>
                </g>
              </svg>""",
        "Exact cubic profile showing interior stationary points (f′ = 0) AND the endpoint x = 4 tying the absolute maximum 6. On f(x) = x³, f′(0) = 0 produces an inflection point rather than a local extremum.",
    ),
    "math_integ_area": (
        """<svg viewBox="0 0 640 200" role="img" aria-label="Exact plot of y equals sin x from 0 to 2 pi showing shaded green region above the x-axis from 0 to pi with signed value plus 2 and shaded red region below the x-axis from pi to 2 pi with signed value minus 2, contrasted with summary box showing signed integral equals 0 while geometric area equals 4">
                <g font-family="Poppins, sans-serif" font-size="10.4" fill="currentColor">
                  <rect x="12" y="12" width="388" height="176" rx="12" class="diag-out"/>
                  <text x="206" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">y = sin x  on [0, 2&pi;]: signed area vs geometric area</text>
                  <polygon points="58.0,104.0 58.0,104.0 64.6,97.5 71.2,91.1 77.8,84.9 84.3,79.0 90.9,73.6 97.5,68.6 104.1,64.3 110.7,60.7 117.2,57.8 123.8,55.7 130.4,54.4 137.0,54.0 143.6,54.4 150.2,55.7 156.8,57.8 163.3,60.7 169.9,64.3 176.5,68.6 183.1,73.6 189.7,79.0 196.2,84.9 202.8,91.1 209.4,97.5 216.0,104.0 216.0,104.0" fill="var(--sn-green)" fill-opacity=".22"/>
                  <polygon points="216.0,104.0 216.0,104.0 222.6,110.5 229.2,116.9 235.8,123.1 242.3,129.0 248.9,134.4 255.5,139.4 262.1,143.7 268.7,147.3 275.2,150.2 281.8,152.3 288.4,153.6 295.0,154.0 301.6,153.6 308.2,152.3 314.7,150.2 321.3,147.3 327.9,143.7 334.5,139.4 341.1,134.4 347.7,129.0 354.2,123.1 360.8,116.9 367.4,110.5 374.0,104.0 374.0,104.0" fill="var(--sn-red)" fill-opacity=".22"/>
                  <path d="M44 104h342M58 168V44" stroke="currentColor" stroke-opacity=".55" stroke-width="1.3"/>
                  <polyline points="58.0,104.0 64.6,97.5 71.2,91.1 77.8,84.9 84.3,79.0 90.9,73.6 97.5,68.6 104.1,64.3 110.7,60.7 117.2,57.8 123.8,55.7 130.4,54.4 137.0,54.0 143.6,54.4 150.2,55.7 156.8,57.8 163.3,60.7 169.9,64.3 176.5,68.6 183.1,73.6 189.7,79.0 196.2,84.9 202.8,91.1 209.4,97.5 216.0,104.0 216.0,104.0 222.6,110.5 229.2,116.9 235.8,123.1 242.3,129.0 248.9,134.4 255.5,139.4 262.1,143.7 268.7,147.3 275.2,150.2 281.8,152.3 288.4,153.6 295.0,154.0 301.6,153.6 308.2,152.3 314.7,150.2 321.3,147.3 327.9,143.7 334.5,139.4 341.1,134.4 347.7,129.0 354.2,123.1 360.8,116.9 367.4,110.5 374.0,104.0" fill="none" stroke="var(--blue)" stroke-width="2.5"/>
                  <text x="137" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="var(--sn-green)">+2</text>
                  <text x="295" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--sn-red)">&minus;2</text>
                  <text x="50" y="117" text-anchor="end" font-size="8.8">0</text>
                  <text x="216" y="118" text-anchor="middle" font-size="9" font-weight="600">&pi;</text>
                  <text x="374" y="96" text-anchor="middle" font-size="9" font-weight="600">2&pi;</text>
                  <text x="51" y="57" text-anchor="end" font-size="8.6">+1</text>
                  <text x="51" y="156" text-anchor="end" font-size="8.6">&minus;1</text>
                  <!-- Right comparison cards -->
                  <rect x="412" y="12" width="216" height="82" rx="12" class="diag-out"/>
                  <text x="520" y="35" text-anchor="middle" font-weight="700" fill="var(--blue)">Signed Definite Integral</text>
                  <text x="520" y="58" text-anchor="middle" font-size="11.2" font-weight="600">&int;&#8320;&#178;&#960; sin x dx</text>
                  <text x="520" y="80" text-anchor="middle" font-size="11" fill="var(--sn-red)" font-weight="700">= (+2) + (&minus;2) = 0</text>
                  <rect x="412" y="106" width="216" height="82" rx="12" class="diag-mid"/>
                  <text x="520" y="129" text-anchor="middle" font-weight="700" fill="var(--blue)">Total Geometric Area</text>
                  <text x="520" y="152" text-anchor="middle" font-size="11.2" font-weight="600">&int;&#8320;&#178;&#960; |sin x| dx</text>
                  <text x="520" y="174" text-anchor="middle" font-size="11" fill="var(--sn-green)" font-weight="700">= |+2| + |&minus;2| = 4</text>
                </g>
              </svg>""",
        "Exact shaded plot of y = sin x on [0, 2π]. Above the x-axis contributes +2; below contributes −2. Always split at roots and integrate |f(x)| when finding enclosed geometric area.",
    ),
    "math_diffeq_curves": (
        """<svg viewBox="0 0 640 200" role="img" aria-label="Left: exact slope field and solution curve family y equals C e to the x for dy/dx equals y, highlighting the unique particular solution y equals e to the x passing through initial condition (0,1). Right: comparison of general solution family versus particular IVP solution">
                <g font-family="Poppins, sans-serif" font-size="10.2" fill="currentColor">
                  <rect x="12" y="12" width="396" height="176" rx="12" class="diag-out"/>
                  <text x="210" y="30" text-anchor="middle" font-weight="600" fill="var(--blue)">Slope field &amp; solutions of dy/dx = y  (y = Ce&#739;)</text>
                  <g stroke="currentColor" stroke-opacity=".28" stroke-width="1.2" stroke-linecap="round">
                    <line x1="66.1" y1="150.6" x2="78.7" y2="156.6"/>
                    <line x1="65.6" y1="132.2" x2="79.2" y2="135.4"/>
                    <line x1="65.4" y1="114.0" x2="79.4" y2="114.0"/>
                    <line x1="65.6" y1="95.8" x2="79.2" y2="92.6"/>
                    <line x1="66.1" y1="77.4" x2="78.7" y2="71.4"/>
                    <line x1="66.7" y1="58.7" x2="78.1" y2="50.5"/>
                    <line x1="115.3" y1="150.6" x2="127.9" y2="156.6"/>
                    <line x1="114.8" y1="132.2" x2="128.4" y2="135.4"/>
                    <line x1="114.6" y1="114.0" x2="128.6" y2="114.0"/>
                    <line x1="114.8" y1="95.8" x2="128.4" y2="92.6"/>
                    <line x1="115.3" y1="77.4" x2="127.9" y2="71.4"/>
                    <line x1="115.9" y1="58.7" x2="127.3" y2="50.5"/>
                    <line x1="164.5" y1="150.6" x2="177.1" y2="156.6"/>
                    <line x1="164.0" y1="132.2" x2="177.6" y2="135.4"/>
                    <line x1="163.8" y1="114.0" x2="177.8" y2="114.0"/>
                    <line x1="164.0" y1="95.8" x2="177.6" y2="92.6"/>
                    <line x1="164.5" y1="77.4" x2="177.1" y2="71.4"/>
                    <line x1="165.1" y1="58.7" x2="176.5" y2="50.5"/>
                    <line x1="213.7" y1="150.6" x2="226.3" y2="156.6"/>
                    <line x1="213.2" y1="132.2" x2="226.8" y2="135.4"/>
                    <line x1="213.0" y1="114.0" x2="227.0" y2="114.0"/>
                    <line x1="213.2" y1="95.8" x2="226.8" y2="92.6"/>
                    <line x1="213.7" y1="77.4" x2="226.3" y2="71.4"/>
                    <line x1="214.3" y1="58.7" x2="225.7" y2="50.5"/>
                    <line x1="262.9" y1="150.6" x2="275.5" y2="156.6"/>
                    <line x1="262.4" y1="132.2" x2="276.0" y2="135.4"/>
                    <line x1="262.2" y1="114.0" x2="276.2" y2="114.0"/>
                    <line x1="262.4" y1="95.8" x2="276.0" y2="92.6"/>
                    <line x1="262.9" y1="77.4" x2="275.5" y2="71.4"/>
                    <line x1="263.5" y1="58.7" x2="274.9" y2="50.5"/>
                    <line x1="312.1" y1="150.6" x2="324.7" y2="156.6"/>
                    <line x1="311.6" y1="132.2" x2="325.2" y2="135.4"/>
                    <line x1="311.4" y1="114.0" x2="325.4" y2="114.0"/>
                    <line x1="311.6" y1="95.8" x2="325.2" y2="92.6"/>
                    <line x1="312.1" y1="77.4" x2="324.7" y2="71.4"/>
                    <line x1="312.7" y1="58.7" x2="324.1" y2="50.5"/>
                  </g>
                  <path d="M44 114h346M220 174V40" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
                  <!-- Equilibrium y = 0 -->
                  <line x1="56" y1="114" x2="344" y2="114" stroke="var(--sn-red)" stroke-width="1.2" stroke-dasharray="2 3" stroke-opacity=".75"/>
                  <!-- General family curves -->
                  <polyline points="56.0,113.0 66.2,112.9 76.5,112.7 86.8,112.6 97.0,112.4 107.2,112.2 117.5,111.9 127.8,111.7 138.0,111.4 148.2,111.0 158.5,110.6 168.8,110.1 179.0,109.6 189.2,109.1 199.5,108.4 209.8,107.6 220.0,106.8 230.2,105.8 240.5,104.8 250.8,103.5 261.0,102.1 271.2,100.5 281.5,98.8 291.8,96.7 302.0,94.4 312.2,91.8 322.5,88.9 332.8,85.5 343.0,81.7" fill="none" stroke="var(--blue)" stroke-opacity=".4" stroke-width="1.7" stroke-dasharray="5 3"/>
                  <polyline points="56.0,109.1 63.9,108.6 71.8,108.1 79.7,107.5 87.5,106.8 95.4,106.1 103.3,105.3 111.2,104.4 119.1,103.5 127.0,102.4 134.9,101.3 142.8,100.0 150.6,98.5 158.5,97.0 166.4,95.3 174.3,93.4 182.2,91.3 190.1,89.0 198.0,86.5 205.9,83.7 213.7,80.6 221.6,77.3 229.5,73.6 237.4,69.5 245.3,65.0 253.2,60.0 261.1,54.6 269.0,48.6 276.8,42.0" fill="none" stroke="var(--blue)" stroke-opacity=".4" stroke-width="1.7" stroke-dasharray="5 3"/>
                  <polyline points="56.0,115.5 66.2,115.7 76.5,115.9 86.8,116.1 97.0,116.4 107.2,116.7 117.5,117.1 127.8,117.5 138.0,118.0 148.2,118.5 158.5,119.1 168.8,119.8 179.0,120.6 189.2,121.4 199.5,122.4 209.8,123.5 220.0,124.8 230.2,126.2 240.5,127.9 250.8,129.7 261.0,131.8 271.2,134.2 281.5,136.9 291.8,139.9 302.0,143.4 312.2,147.3 322.5,151.7 332.8,156.7 343.0,162.4" fill="none" stroke="var(--sn-red)" stroke-opacity=".5" stroke-width="1.7" stroke-dasharray="5 3"/>
                  <!-- Particular solution C = 1 -->
                  <polyline points="56.0,111.6 65.9,111.3 75.8,110.9 85.8,110.5 95.7,110.0 105.6,109.5 115.5,109.0 125.4,108.3 135.3,107.6 145.3,106.8 155.2,105.8 165.1,104.8 175.0,103.6 184.9,102.3 194.8,100.8 204.8,99.1 214.7,97.1 224.6,95.0 234.5,92.5 244.4,89.8 254.3,86.6 264.3,83.1 274.2,79.2 284.1,74.7 294.0,69.6 303.9,63.9 313.8,57.5 323.8,50.2" fill="none" stroke="var(--sn-green)" stroke-width="2.8"/>
                  <circle cx="220" cy="96" r="4.5" fill="var(--sn-green)"/>
                  <text x="231" y="102" font-size="8.6" fill="var(--sn-green)" font-weight="700">(0, 1)</text>
                  <text x="331" y="47" text-anchor="end" font-size="8.8" fill="var(--sn-green)" font-weight="700">C = 1</text>
                  <text x="348" y="76" font-size="8.2" fill="var(--blue)" opacity=".85">C = 0.4</text>
                  <text x="348" y="160" font-size="8.2" fill="var(--sn-red)" opacity=".85">C = &minus;0.6</text>
                  <text x="210" y="178" text-anchor="middle" font-size="8.5" opacity=".76">Every curve stays tangent to the slope field</text>
                  <!-- Right explanation card -->
                  <rect x="420" y="12" width="208" height="176" rx="12" class="diag-mid"/>
                  <text x="524" y="38" text-anchor="middle" font-weight="700" fill="var(--blue)">General vs Particular</text>
                  <text x="524" y="66" text-anchor="middle" font-size="10" font-weight="600">General solution</text>
                  <text x="524" y="84" text-anchor="middle" font-size="10.4" fill="var(--blue)" font-weight="700">y = C e&#739;</text>
                  <text x="524" y="100" text-anchor="middle" font-size="8.6" opacity=".8">1st order &rArr; 1 constant C</text>
                  <line x1="444" y1="114" x2="604" y2="114" stroke="currentColor" stroke-opacity=".2"/>
                  <text x="524" y="136" text-anchor="middle" font-size="10" font-weight="600">Apply y(0) = 1</text>
                  <text x="524" y="155" text-anchor="middle" font-size="10.6" fill="var(--sn-green)" font-weight="700">y = e&#739;  (unique!)</text>
                  <text x="524" y="173" text-anchor="middle" font-size="8.6" opacity=".8">Always check by plugging back</text>
                </g>
              </svg>""",
        "Exact slope field of dy/dx = y showing the general curve family y = Ceˣ (dashed) and equilibrium y = 0. Supplying one initial condition y(0) = 1 pins down C = 1 and selects the unique solid green curve.",
    ),
}
