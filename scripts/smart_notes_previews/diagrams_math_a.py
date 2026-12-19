"""Modular SVG diagrams for SmartPrep Phase 5 Batch A Mathematics (Ch 1–5)."""

from __future__ import annotations

MATH_A_DIAGRAMS: dict[str, tuple[str, str]] = {
    "math_sets_venn": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: Venn diagram inside universal set U showing overlapping sets A and B with intersection A cap B shaded and inclusion-exclusion formula. Right: mapping diagram showing domain X, codomain Y and range f(X) subset of Y illustrating one-one onto bijective invertibility">
                <defs>
                  <marker id="ms-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Left: Venn Diagram -->
                  <rect x="12" y="14" width="298" height="174" rx="12" class="diag-out"/>
                  <text x="161" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Inclusion–Exclusion (Venn)</text>
                  <rect x="34" y="46" width="254" height="114" rx="8" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <text x="48" y="61" font-size="9.8" font-weight="600" opacity=".8">U</text>
                  <circle cx="132" cy="103" r="44" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="2"/>
                  <circle cx="190" cy="103" r="44" fill="var(--sn-green)" fill-opacity=".14" stroke="var(--sn-green)" stroke-width="2"/>
                  <text x="108" y="107" text-anchor="middle" font-weight="700" fill="var(--blue)">A</text>
                  <text x="214" y="107" text-anchor="middle" font-weight="700" fill="var(--sn-green)">B</text>
                  <text x="161" y="107" text-anchor="middle" font-size="9.6" font-weight="700">A&cap;B</text>
                  <text x="161" y="177" text-anchor="middle" font-size="9.6" opacity=".84">n(A&cup;B) = n(A) + n(B) &minus; n(A&cap;B)</text>
                  <!-- Right: Domain / Codomain / Range -->
                  <rect x="326" y="14" width="302" height="174" rx="12" class="diag-out"/>
                  <text x="477" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Function mapping &amp; Range &sube; Codomain</text>
                  <!-- Domain oval X -->
                  <ellipse cx="394" cy="104" rx="34" ry="50" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.8"/>
                  <text x="394" y="48" text-anchor="middle" font-size="9.6" font-weight="600" fill="var(--blue)">Domain X</text>
                  <circle cx="394" cy="78" r="3" fill="currentColor"/>
                  <circle cx="394" cy="104" r="3" fill="currentColor"/>
                  <circle cx="394" cy="130" r="3" fill="currentColor"/>
                  <!-- Codomain oval Y + Range inner -->
                  <ellipse cx="556" cy="104" rx="40" ry="54" fill="var(--blue)" fill-opacity=".06" stroke="currentColor" stroke-opacity=".55" stroke-width="1.6"/>
                  <ellipse cx="556" cy="96" rx="28" ry="34" fill="var(--sn-green)" fill-opacity=".18" stroke="var(--sn-green)" stroke-width="1.5" stroke-dasharray="3 2"/>
                  <text x="556" y="44" text-anchor="middle" font-size="9.6" font-weight="600">Codomain Y</text>
                  <text x="556" y="146" text-anchor="middle" font-size="8.6" fill="var(--sn-green)" font-weight="600">Range f(X)</text>
                  <circle cx="556" cy="76" r="3" fill="var(--sn-green)"/>
                  <circle cx="556" cy="98" r="3" fill="var(--sn-green)"/>
                  <circle cx="556" cy="116" r="3" fill="var(--sn-green)"/>
                  <!-- Arrows (one-one) -->
                  <path d="M398 78L550 76" stroke="var(--blue)" stroke-width="1.7" marker-end="url(#ms-b)"/>
                  <path d="M398 104L550 98" stroke="var(--blue)" stroke-width="1.7" marker-end="url(#ms-b)"/>
                  <path d="M398 130L550 116" stroke="var(--blue)" stroke-width="1.7" marker-end="url(#ms-b)"/>
                  <text x="477" y="177" text-anchor="middle" font-size="9.4" opacity=".84">Invertible iff Bijective (One-One + Onto: Range = Y)</text>
                </g>
              </svg>""",
        "Inclusion–exclusion prevents double-counting A ∩ B. A function f: X → Y possesses an inverse f⁻¹: Y → X if and only if it is both injective (distinct inputs → distinct outputs) and surjective (range equals full codomain).",
    ),
    "math_trig_circle": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Unit circle of radius 1 centred at origin showing angle theta, point P at (cos theta, sin theta), and ASTC quadrant sign chart alongside inverse trigonometric principal-value range summary">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Left: Unit Circle -->
                  <rect x="12" y="12" width="290" height="178" rx="12" class="diag-out"/>
                  <text x="157" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Unit circle (x&sup2; + y&sup2; = 1)</text>
                  <path d="M68 108h178M157 176V40" stroke="currentColor" stroke-opacity=".55" stroke-width="1.3"/>
                  <circle cx="157" cy="108" r="58" fill="var(--blue)" fill-opacity=".06" stroke="var(--blue)" stroke-width="2"/>
                  <!-- Point P at theta = 37 deg (cos=0.8, sin=0.6): (157+46.4, 108-34.8) = (203.4, 73.2) -->
                  <path d="M157 108L203 73" stroke="var(--sn-red)" stroke-width="2.2"/>
                  <path d="M203 73V108" stroke="var(--sn-green)" stroke-width="1.8" stroke-dasharray="3 2"/>
                  <path d="M157 108h46" stroke="var(--blue)" stroke-width="2"/>
                  <circle cx="203" cy="73" r="4" fill="var(--sn-red)"/>
                  <text x="210" y="69" font-size="9.6" font-weight="700" fill="var(--sn-red)">P(cos&theta;, sin&theta;)</text>
                  <text x="180" y="121" text-anchor="middle" font-size="9" fill="var(--blue)" font-weight="600">cos &theta;</text>
                  <text x="211" y="94" font-size="9" fill="var(--sn-green)" font-weight="600">sin &theta;</text>
                  <!-- ASTC quadrant hints -->
                  <text x="195" y="159" font-size="9.2" font-weight="700" opacity=".78">C (+)</text>
                  <text x="90" y="159" font-size="9.2" font-weight="700" opacity=".78">T (+)</text>
                  <text x="88" y="66" font-size="9.2" font-weight="700" opacity=".78">S (+)</text>
                  <text x="176" y="79" font-size="9" font-weight="700" opacity=".68">&theta;</text>
                  <!-- Right: Principal value branches -->
                  <rect x="318" y="12" width="310" height="178" rx="12" class="diag-mid"/>
                  <text x="473" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Principal-value branches (ITF)</text>
                  <text x="336" y="64" font-size="10.4" font-weight="600">sin&#8315;&sup1; x : [&minus;1, 1] &rarr; [&minus;&pi;/2, &pi;/2]</text>
                  <text x="336" y="88" font-size="10.4" font-weight="600">cos&#8315;&sup1; x : [&minus;1, 1] &rarr; [0, &pi;]</text>
                  <text x="336" y="112" font-size="10.4" font-weight="600">tan&#8315;&sup1; x : (&minus;&infin;, &infin;) &rarr; (&minus;&pi;/2, &pi;/2)</text>
                  <text x="336" y="142" font-size="9.8" fill="var(--sn-red)" font-weight="600">Warning: sin&#8315;&sup1; x &ne; (sin x)&#8315;&sup1; = csc x!</text>
                  <text x="336" y="164" font-size="9.5" opacity=".84">Use sin&#8315;&sup1;(sin &theta;) = &theta; ONLY for &theta; &isin; [&minus;&pi;/2, &pi;/2].</text>
                </g>
              </svg>""",
        "Every point on the unit circle encodes (cos θ, sin θ), with tan θ = y/x (undefined where cos θ = 0). Inverse trig functions return angles strictly inside their principal-value branch—NEVER treat sin⁻¹ x as 1/sin x.",
    ),
    "math_complex_argand": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: Argand complex plane plotting z equals 3 plus 4i with modulus r equals 5 and principal argument theta, alongside its conjugate z bar equals 3 minus 4i reflected across the real axis. Right: wavy-curve sign chart for quadratic inequality (x minus 1)(x minus 4) less than 0">
                <defs>
                  <marker id="mc-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.6" fill="currentColor">
                  <!-- Left: Argand Plane -->
                  <rect x="12" y="12" width="298" height="178" rx="12" class="diag-out"/>
                  <text x="161" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Argand plane (z = 3 + 4i)</text>
                  <path d="M44 114h236M88 176V44" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
                  <text x="272" y="129" font-size="9.2" opacity=".8">Re</text>
                  <text x="74" y="52" font-size="9.2" opacity=".8">Im</text>
                  <!-- z = (3,4) scaled 20px/unit from (88,114): (148, 34)? Scale 14px/unit -> (88+42=130, 114-56=58) -->
                  <path d="M88 114L130 58" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#mc-b)"/>
                  <path d="M130 58V170" stroke="currentColor" stroke-opacity=".3" stroke-width="1.2" stroke-dasharray="3 3"/>
                  <path d="M88 114L130 170" stroke="var(--sn-red)" stroke-width="1.9" stroke-dasharray="4 3"/>
                  <circle cx="130" cy="58" r="4" fill="var(--blue)"/>
                  <circle cx="130" cy="170" r="4" fill="var(--sn-red)"/>
                  <text x="140" y="61" font-size="9.8" font-weight="700" fill="var(--blue)">z = 3 + 4i</text>
                  <text x="140" y="172" font-size="9.6" font-weight="600" fill="var(--sn-red)">z&#772; = 3 &minus; 4i</text>
                  <text x="101" y="80" text-anchor="end" font-size="9.4" fill="var(--blue)" font-weight="600">|z|=5</text>
                  <text x="115" y="108" font-size="9.2" opacity=".85">&theta;</text>
                  <text x="228" y="96" text-anchor="middle" font-size="9.2" opacity=".82">z &middot; z&#772; = |z|&sup2; = 25</text>
                  <!-- Right: Wavy-curve inequality -->
                  <rect x="326" y="12" width="302" height="178" rx="12" class="diag-out"/>
                  <text x="477" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Sign chart: (x &minus; 1)(x &minus; 4) &lt; 0</text>
                  <line x1="358" y1="106" x2="596" y2="106" stroke="currentColor" stroke-width="1.8"/>
                  <!-- Wavy curve: + on left of 1, - between 1 and 4, + right of 4 -->
                  <path d="M366 64Q396 104 426 106Q477 146 528 106Q558 104 588 64" fill="none" stroke="var(--sn-green)" stroke-width="2.4"/>
                  <rect x="426" y="101" width="102" height="10" fill="var(--sn-red)" fill-opacity=".28"/>
                  <circle cx="426" cy="106" r="4.5" fill="var(--surface)" stroke="var(--sn-red)" stroke-width="2"/>
                  <circle cx="528" cy="106" r="4.5" fill="var(--surface)" stroke="var(--sn-red)" stroke-width="2"/>
                  <text x="394" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--sn-green)">+</text>
                  <text x="477" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="var(--sn-red)">&minus;</text>
                  <text x="560" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--sn-green)">+</text>
                  <text x="426" y="122" text-anchor="middle" font-size="10" font-weight="600">1</text>
                  <text x="528" y="122" text-anchor="middle" font-size="10" font-weight="600">4</text>
                  <text x="477" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="var(--sn-red)">Solution: x &isin; (1, 4)</text>
                  <text x="477" y="176" text-anchor="middle" font-size="9.1" opacity=".78">Open circles exclude roots for strict &lt; sign.</text>
                </g>
              </svg>""",
        "In the Argand plane, multiplying by the conjugate z̄ reflects z across the real axis and yields real modulus squared |z|² = a² + b². On sign charts, open circles exclude roots for strict (<, >) inequalities.",
    ),
    "math_counting_pascal": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Pascal's triangle for rows n equals 0 through 5 showing binomial coefficients n choose r, sum of row n equals 2 to the power n, and highlighted symmetric identity C(5,2) equals C(5,3) equals 10">
                <g font-family="Poppins, sans-serif" font-size="11.2" fill="currentColor" text-anchor="middle">
                  <rect x="12" y="12" width="380" height="178" rx="12" class="diag-out"/>
                  <text x="202" y="32" font-weight="600" fill="var(--blue)">Pascal&rsquo;s Triangle: C(n, r) coefficients</text>
                  <!-- Rows 0..5 -->
                  <text x="202" y="56" font-weight="600">1</text><text x="46" y="56" font-size="9" opacity=".7" text-anchor="start">n=0</text>
                  <text x="178" y="80" font-weight="600">1</text><text x="226" y="80" font-weight="600">1</text><text x="46" y="80" font-size="9" opacity=".7" text-anchor="start">n=1</text>
                  <text x="154" y="104" font-weight="600">1</text><text x="202" y="104" font-weight="600">2</text><text x="250" y="104" font-weight="600">1</text><text x="46" y="104" font-size="9" opacity=".7" text-anchor="start">n=2</text>
                  <text x="130" y="128" font-weight="600">1</text><text x="178" y="128" font-weight="600">3</text><text x="226" y="128" font-weight="600">3</text><text x="274" y="128" font-weight="600">1</text><text x="46" y="128" font-size="9" opacity=".7" text-anchor="start">n=3</text>
                  <text x="106" y="152" font-weight="600">1</text><text x="154" y="152" font-weight="600">4</text><text x="202" y="152" font-weight="600" fill="var(--blue)">6</text><text x="250" y="152" font-weight="600">4</text><text x="298" y="152" font-weight="600">1</text><text x="46" y="152" font-size="9" opacity=".7" text-anchor="start">n=4</text>
                  <rect x="164" y="162" width="28" height="20" rx="5" fill="var(--sn-green)" fill-opacity=".22"/>
                  <rect x="212" y="162" width="28" height="20" rx="5" fill="var(--sn-green)" fill-opacity=".22"/>
                  <text x="82" y="176" font-weight="600">1</text><text x="130" y="176" font-weight="600">5</text><text x="178" y="176" font-weight="700" fill="var(--sn-green)">10</text><text x="226" y="176" font-weight="700" fill="var(--sn-green)">10</text><text x="274" y="176" font-weight="600">5</text><text x="322" y="176" font-weight="600">1</text><text x="46" y="176" font-size="9" opacity=".7" text-anchor="start">n=5</text>
                  <!-- Right rules -->
                  <rect x="408" y="12" width="220" height="178" rx="12" class="diag-mid"/>
                  <text x="518" y="38" font-weight="600" fill="var(--blue)">Core binomial rules</text>
                  <text x="518" y="68" font-size="10.2">Row sum = 2&#8319;</text>
                  <text x="518" y="92" font-size="10.2">(e.g. n=5: 32)</text>
                  <text x="518" y="120" font-size="10.2" fill="var(--sn-green)" font-weight="600">C(5,2) = C(5,3) = 10</text>
                  <text x="518" y="146" font-size="9.6" opacity=".84">Order matters &rarr; P(n, r)</text>
                  <text x="518" y="164" font-size="9.6" opacity=".84">Order ignored &rarr; C(n, r)</text>
                </g>
              </svg>""",
        "Each interior entry equals the sum of the two entries directly above it (Pascal's rule: C(n,r) = C(n−1,r−1) + C(n−1,r)). Row n sums to 2ⁿ, and (a + b)ⁿ always has exactly (n + 1) terms.",
    ),
    "math_seq_gp": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: linear growth of arithmetic progression terms a_n equals 1 plus 2(n minus 1) versus exponential growth of geometric progression terms 2 to the power n minus 1. Right: infinite geometric series converging sum a over (1 minus r) illustrated for 1 plus 1/2 plus 1/4 plus 1/8 approaching 2">
                <g font-family="Poppins, sans-serif" font-size="10.6" fill="currentColor">
                  <!-- Left: AP vs GP discrete points -->
                  <rect x="12" y="12" width="318" height="178" rx="12" class="diag-out"/>
                  <text x="171" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Discrete sequences: AP vs GP</text>
                  <path d="M48 160V48M48 160h258" stroke="currentColor" stroke-width="1.4"/>
                  <!-- n=1..5 at x=80,130,180,230,280 -->
                  <!-- AP: 1, 3, 5, 7, 9 -> y = 160 - val*6.2 => 154,141,129,117,104 -->
                  <polyline points="80,154 130,141 180,129 230,117 280,104" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="4 3"/>
                  <circle cx="80" cy="154" r="4" fill="var(--blue)"/><circle cx="130" cy="141" r="4" fill="var(--blue)"/><circle cx="180" cy="129" r="4" fill="var(--blue)"/><circle cx="230" cy="117" r="4" fill="var(--blue)"/><circle cx="280" cy="104" r="4" fill="var(--blue)"/>
                  <!-- GP: 1, 2, 4, 8, 16 -> y = 160 - val*6.2 => 154,148,135,110,61 -->
                  <polyline points="80,154 130,148 180,135 230,110 280,61" fill="none" stroke="var(--sn-red)" stroke-width="2"/>
                  <circle cx="80" cy="154" r="4" fill="var(--sn-red)"/><circle cx="130" cy="148" r="4" fill="var(--sn-red)"/><circle cx="180" cy="135" r="4" fill="var(--sn-red)"/><circle cx="230" cy="110" r="4" fill="var(--sn-red)"/><circle cx="280" cy="61" r="4" fill="var(--sn-red)"/>
                  <text x="272" y="54" text-anchor="end" font-size="9.4" fill="var(--sn-red)" font-weight="600">GP: 2&#8319;&#8315;&sup1;</text>
                  <text x="284" y="122" text-anchor="end" font-size="9.4" fill="var(--blue)" font-weight="600">AP: 2n&minus;1</text>
                  <text x="180" y="178" text-anchor="middle" font-size="9.6" opacity=".82">Index n = 1, 2, 3, 4, 5 (discrete terms)</text>
                  <!-- Right: Infinite GP convergence bar (1 + 1/2 + 1/4 + 1/8 + ... = 2) -->
                  <rect x="344" y="12" width="284" height="178" rx="12" class="diag-mid"/>
                  <text x="486" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Infinite GP sum (|r| &lt; 1 only!)</text>
                  <!-- Total bar width 220 represents 2 -->
                  <rect x="376" y="76" width="110" height="36" fill="var(--blue)" fill-opacity=".35" stroke="var(--blue)" stroke-width="1.4"/>
                  <rect x="486" y="76" width="55" height="36" fill="var(--sn-green)" fill-opacity=".35" stroke="var(--sn-green)" stroke-width="1.4"/>
                  <rect x="541" y="76" width="27.5" height="36" fill="#f59e0b" fill-opacity=".35" stroke="#d97706" stroke-width="1.4"/>
                  <rect x="568.5" y="76" width="27.5" height="36" fill="var(--sn-red)" fill-opacity=".18" stroke="var(--sn-red)" stroke-width="1.2" stroke-dasharray="3 2"/>
                  <text x="431" y="99" text-anchor="middle" font-size="10.2" font-weight="700">1</text>
                  <text x="513" y="99" text-anchor="middle" font-size="9.8" font-weight="700">&frac12;</text>
                  <text x="555" y="99" text-anchor="middle" font-size="9" font-weight="700">&frac14;</text>
                  <text x="582" y="99" text-anchor="middle" font-size="8.6">&hellip;</text>
                  <text x="486" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="var(--sn-green)">S<tspan baseline-shift="sub" font-size="78%">&infin;</tspan> = a / (1 &minus; r) = 2</text>
                  <text x="486" y="160" text-anchor="middle" font-size="9.5" opacity=".82">Diverges whenever |r| &ge; 1 (e.g. r = 1 or 2).</text>
                </g>
              </svg>""",
        "A sequence is an ordered list of terms; a series is their sum. An infinite geometric series converges to a/(1 − r) strictly when |r| < 1—applying this formula for |r| ≥ 1 produces nonsense!",
    ),
}
