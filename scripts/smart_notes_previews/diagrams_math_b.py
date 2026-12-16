"""Modular SVG diagrams for SmartPrep Phase 5 Batch B Mathematics (Ch 6–9)."""

from __future__ import annotations

MATH_B_DIAGRAMS: dict[str, tuple[str, str]] = {
    "math_coord_conics": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: parabola y squared equals 4ax with vertex at origin, focus S at (a,0), latus rectum length 4a and directrix line x equals minus a. Right: standard ellipse x squared over a squared plus y squared over b squared equals 1 with semi-major axis a, semi-minor axis b, and two foci at plus or minus c where c equals root(a squared minus b squared)">
                <g font-family="Poppins, sans-serif" font-size="10.4" fill="currentColor">
                  <!-- Left: Parabola y^2 = 4ax (a = 30px, vertex (130, 108), focus (160, 108), directrix x=100, latus rectum x=160, y=108 +- 60) -->
                  <rect x="12" y="12" width="290" height="178" rx="12" class="diag-out"/>
                  <text x="157" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Parabola: y&sup2; = 4ax  (a &gt; 0)</text>
                  <path d="M40 108h244M130 176V42" stroke="currentColor" stroke-opacity=".5" stroke-width="1.3"/>
                  <!-- Directrix x = 100 -->
                  <path d="M100 46v126" stroke="var(--sn-red)" stroke-width="1.7" stroke-dasharray="4 3"/>
                  <text x="94" y="58" text-anchor="end" font-size="9.2" fill="var(--sn-red)" font-weight="600">x = &minus;a</text>
                  <!-- Exact parabola y^2 = 4*30*x => x = y^2/120; at y=+-60, x=30 (160, 48 & 168); at y=+-75? let x_max=90 => y=+-sqrt(10800)=104 clip. Use x=75 -> y=+-95 -> wait: better Q bezier from (205, 48) -> control (55, 108) -> (205, 168)? Verify! t=0.5: x=0.25*205+0.5*55+0.25*205 = 130 (exact vertex!). At t=0.25: x=0.5625*205+0.375*55+0.0625*205=148.75, y=78 -> (y-108)^2=900, 4*30*18.75=2250. Exact parabola bezier for (130,108) to (190,48): control is (130,78)! Wait: x = 130 + 60*t^2, y = 108 - 60*t => ctrl = (130, 108 - 30) = (130, 78)!! -->
                  <!-- Exact parabola with a=20px: at t=1, (130+80, 108+-80)? No, x=y^2/(4a)=y^2/80. For y=+-60: x=3600/80=45 -> (175, 48..168). Better: a=15px -> 4a=60 -> y=+-60 => x=60 -> (190, 48 & 168), ctrl (130, 48)?? No: P0=(130,108), P2=(190,48): dy=-60, dx=60. Tangent at vertex is VERTICAL -> P1=(130, 78)! Check t=0.5: x=130+0.25*60=145, y=108-30=78 => (30)^2/15=60 exact! -->
                  <path d="M190 48Q130 78 130 108Q130 138 190 168" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
                  <!-- Focus at x = 130 + 15 = 145, latus rectum x=145, y=108+-30=(78..138) -->
                  <path d="M145 78v60" stroke="var(--sn-green)" stroke-width="1.8" stroke-dasharray="3 2"/>
                  <circle cx="145" cy="108" r="3.8" fill="var(--sn-green)"/>
                  <text x="151" y="121" font-size="9" fill="var(--sn-green)" font-weight="600">S(a, 0)</text>
                  <text x="151" y="83" font-size="8.8" fill="var(--sn-green)">LR = 4a</text>
                  <text x="124" y="121" text-anchor="end" font-size="8.8">V(0,0)</text>
                  <text x="157" y="182" text-anchor="middle" font-size="9.2" opacity=".82">Eccentricity e = 1 (PS = PM)</text>
                  <!-- Right: Ellipse x^2/a^2 + y^2/b^2 = 1 (a=100, b=55 -> c=sqrt(10000-3025)=83.5) -->
                  <rect x="318" y="12" width="310" height="178" rx="12" class="diag-out"/>
                  <text x="473" y="31" text-anchor="middle" font-weight="600" fill="var(--blue)">Ellipse: x&sup2;/a&sup2; + y&sup2;/b&sup2; = 1  (a &gt; b)</text>
                  <path d="M342 106h262M473 176V42" stroke="currentColor" stroke-opacity=".5" stroke-width="1.3"/>
                  <ellipse cx="473" cy="106" rx="100" ry="52" fill="var(--blue)" fill-opacity=".08" stroke="var(--blue)" stroke-width="2.4"/>
                  <!-- Exact c = sqrt(100^2 - 52^2) = 85.4 -->
                  <circle cx="388" cy="106" r="3.8" fill="var(--sn-red)"/>
                  <circle cx="558" cy="106" r="3.8" fill="var(--sn-red)"/>
                  <text x="394" y="122" text-anchor="start" font-size="8.6" fill="var(--sn-red)" font-weight="600">F&#8321;(&minus;c,0)</text>
                  <text x="552" y="122" text-anchor="end" font-size="8.6" fill="var(--sn-red)" font-weight="600">F&#8322;(c,0)</text>
                  <text x="480" y="66" font-size="9" font-weight="600">(0, b)</text>
                  <text x="577" y="102" font-size="8.8" font-weight="600">(a, 0)</text>
                  <text x="473" y="178" text-anchor="middle" font-size="9.4" opacity=".84">c&sup2; = a&sup2; &minus; b&sup2; &nbsp;|&nbsp; e = c/a &lt; 1 &nbsp;|&nbsp; PF&#8321; + PF&#8322; = 2a</text>
                </g>
              </svg>""",
        "Exact conic geometry: on y² = 4ax (e = 1) every point stays equidistant from focus S(a, 0) and directrix x = −a. On the ellipse (e < 1), foci lie at c² = a² − b² (for a hyperbola, c² = a² + b² and e > 1!).",
    ),
    "math_matrix_mult": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Dimensional compatibility schematic for matrix multiplication (m by k) times (k by n) yielding an (m by n) matrix showing inner dimensions k must match, alongside an exact 2 by 2 numerical product and inverse condition determinant A not equal to zero">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor" text-anchor="middle">
                  <!-- Top: Dimension compatibility -->
                  <rect x="12" y="14" width="616" height="66" rx="12" class="diag-mid"/>
                  <text x="320" y="34" font-size="10.2" font-weight="700" fill="var(--blue)">Dimension compatibility rule: inner dimensions MUST match</text>
                  <text x="320" y="60" font-size="14" font-weight="700">A<tspan baseline-shift="sub" font-size="72%">(m &times; <tspan fill="var(--sn-red)">k</tspan>)</tspan> &nbsp;&middot;&nbsp; B<tspan baseline-shift="sub" font-size="72%">(<tspan fill="var(--sn-red)">k</tspan> &times; n)</tspan> &nbsp;=&nbsp; C<tspan baseline-shift="sub" font-size="72%" fill="var(--sn-green)">(m &times; n)</tspan></text>
                  <!-- Bottom Left: Exact 2x2 Matrix Product -->
                  <rect x="12" y="92" width="356" height="94" rx="12" class="diag-out"/>
                  <text x="190" y="112" font-size="10" font-weight="600" fill="var(--blue)">Row &times; Column product (NOT entrywise!)</text>
                  <!-- Matrix A = [1 2; 3 4] -->
                  <path d="M56 126h-6v44h6M106 126h6v44h-6" fill="none" stroke="currentColor" stroke-width="1.8"/>
                  <text x="69" y="144" font-weight="600">1</text><text x="93" y="144" font-weight="600">2</text>
                  <text x="69" y="164" font-weight="600">3</text><text x="93" y="164" font-weight="600">4</text>
                  <text x="126" y="154" font-size="14" font-weight="700">&middot;</text>
                  <!-- Matrix B = [5 6; 7 8] -->
                  <path d="M148 126h-6v44h6M198 126h6v44h-6" fill="none" stroke="currentColor" stroke-width="1.8"/>
                  <text x="161" y="144" font-weight="600">5</text><text x="185" y="144" font-weight="600">6</text>
                  <text x="161" y="164" font-weight="600">7</text><text x="185" y="164" font-weight="600">8</text>
                  <text x="218" y="154" font-size="14" font-weight="700">=</text>
                  <!-- Matrix C = [19 22; 43 50] -->
                  <path d="M242 126h-6v44h6M304 126h6v44h-6" fill="none" stroke="var(--sn-green)" stroke-width="2"/>
                  <text x="259" y="144" font-weight="700" fill="var(--sn-green)">19</text><text x="287" y="144" font-weight="700" fill="var(--sn-green)">22</text>
                  <text x="259" y="164" font-weight="700" fill="var(--sn-green)">43</text><text x="287" y="164" font-weight="700" fill="var(--sn-green)">50</text>
                  <text x="334" y="144" font-size="8.6" opacity=".76">1&middot;5+2&middot;7</text>
                  <text x="334" y="156" font-size="8.6" opacity=".76">= 19</text>
                  <!-- Bottom Right: Invertibility -->
                  <rect x="382" y="92" width="246" height="94" rx="12" class="diag-out"/>
                  <text x="505" y="116" font-size="10.2" font-weight="700" fill="var(--blue)">Matrix Inverse Condition</text>
                  <text x="505" y="142" font-size="12" font-weight="700">A&#8315;&sup1; = adj(A) / |A|</text>
                  <text x="505" y="166" font-size="10" fill="var(--sn-red)" font-weight="600">Exists iff det(A) = |A| &ne; 0</text>
                </g>
              </svg>""",
        "Matrix multiplication is generally non-commutative (AB ≠ BA). Entry Cᵢⱼ equals the dot product of row i of A with column j of B. A square matrix is invertible (non-singular) if and only if det(A) ≠ 0.",
    ),
    "math_vector_proj": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Left: vector projection of vector a onto vector b showing perpendicular drop and signed scalar projection a dot b over |b|. Right: parallelogram spanned by vectors a and b whose area equals |a cross b| with cross product vector pointing perpendicular to the plane by right-hand rule">
                <defs>
                  <marker id="mv-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="mv-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="mv-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Left: Dot Product & Projection -->
                  <rect x="12" y="12" width="300" height="174" rx="12" class="diag-out"/>
                  <text x="162" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Dot product &amp; scalar projection</text>
                  <!-- Vector b along bottom -->
                  <path d="M52 138h212" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#mv-b)"/>
                  <text x="272" y="142" fill="var(--blue)" font-weight="700">b</text>
                  <!-- Vector a -->
                  <path d="M52 138L164 62" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#mv-r)"/>
                  <text x="108" y="88" fill="var(--sn-red)" font-weight="700">a</text>
                  <!-- Perpendicular drop -->
                  <path d="M164 62V138" stroke="currentColor" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="4 3"/>
                  <path d="M155 138v-9h9" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-width="1.3"/>
                  <!-- Highlighted projection -->
                  <path d="M52 138h112" stroke="var(--sn-green)" stroke-width="4.2" stroke-opacity=".55"/>
                  <text x="108" y="158" text-anchor="middle" font-size="9.8" fill="var(--sn-green)" font-weight="700">proj = (a &middot; b) / |b|</text>
                  <text x="86" y="128" font-size="9.8" opacity=".84">&theta;</text>
                  <text x="162" y="176" text-anchor="middle" font-size="9.2" opacity=".8">Scalar output &nbsp;|&nbsp; a &perp; b &hArr; a &middot; b = 0</text>
                  <!-- Right: Cross Product & Parallelogram Area -->
                  <rect x="328" y="12" width="300" height="174" rx="12" class="diag-out"/>
                  <text x="478" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Cross product: vector &amp; area</text>
                  <!-- Parallelogram (base=132, slanted=54) -->
                  <polygon points="374,142 506,142 548,96 416,96" fill="var(--blue)" fill-opacity=".12" stroke="currentColor" stroke-opacity=".4" stroke-width="1.4"/>
                  <path d="M374 142h130" stroke="var(--blue)" stroke-width="2.3" marker-end="url(#mv-b)"/>
                  <path d="M374 142L414 98" stroke="var(--sn-red)" stroke-width="2.3" marker-end="url(#mv-r)"/>
                  <path d="M374 142V54" stroke="var(--sn-green)" stroke-width="2.4" marker-end="url(#mv-g)"/>
                  <text x="384" y="64" font-size="9.6" fill="var(--sn-green)" font-weight="700">a &times; b (&perp; plane)</text>
                  <text x="478" y="124" text-anchor="middle" font-size="9.6" font-weight="600">Area = |a &times; b|</text>
                  <text x="514" y="148" fill="var(--blue)" font-weight="700">a</text>
                  <text x="424" y="92" fill="var(--sn-red)" font-weight="700">b</text>
                  <text x="478" y="176" text-anchor="middle" font-size="9.2" opacity=".8">Vector output &nbsp;|&nbsp; b &times; a = &minus;(a &times; b)</text>
                </g>
              </svg>""",
        "Dot product produces a SCALAR (zero iff vectors are perpendicular); cross product produces a VECTOR perpendicular to both a and b via the right-hand rule (anti-commutative: b × a = −a × b; area of triangle = ½|a × b|).",
    ),
    "math_3d_axes": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Right-handed 3D Cartesian axes x, y, z showing a rectangular box from origin O(0,0,0) to point P(x,y,z) with space diagonal r equals root(x squared plus y squared plus z squared), direction angles alpha, beta, gamma and identity cos squared alpha plus cos squared beta plus cos squared gamma equals 1">
                <defs>
                  <marker id="m3-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="currentColor"/></marker>
                  <marker id="m3-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.6" fill="currentColor">
                  <!-- Origin O(146, 134); +y right, +z up, +x down-left (right-handed!) -->
                  <path d="M146 134h164" stroke="currentColor" stroke-width="1.5" marker-end="url(#m3-k)"/>
                  <path d="M146 134V32" stroke="currentColor" stroke-width="1.5" marker-end="url(#m3-k)"/>
                  <path d="M146 134l-78 44" stroke="currentColor" stroke-width="1.5" marker-end="url(#m3-k)"/>
                  <text x="318" y="138" font-weight="700">y</text>
                  <text x="134" y="34" font-weight="700">z</text>
                  <text x="54" y="184" font-weight="700">x</text>
                  <!-- Cuboid edges to P(x=36, y=104, z=70) -> P=(146+104-36, 134-70+20)=(214, 84) -->
                  <path d="M146 134L110 154h104l36-20" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 3"/>
                  <path d="M110 154V84h104V154M214 84l36-20v70M146 64h104M146 64l-36 20" fill="none" stroke="currentColor" stroke-opacity=".42" stroke-width="1.2" stroke-dasharray="4 3"/>
                  <!-- Position vector OP -->
                  <path d="M146 134L214 84" stroke="var(--blue)" stroke-width="2.6" marker-end="url(#m3-b)"/>
                  <circle cx="214" cy="84" r="4.2" fill="var(--sn-red)"/>
                  <text x="255" y="88" font-weight="700" fill="var(--sn-red)">P(x, y, z)</text>
                  <text x="140" y="150" text-anchor="end" font-size="9.4" opacity=".82">O</text>
                  <!-- Right summary box -->
                  <rect x="352" y="20" width="274" height="162" rx="12" class="diag-mid"/>
                  <text x="489" y="46" text-anchor="middle" font-weight="700" fill="var(--blue)">3D Direction Cosines &amp; Lines</text>
                  <text x="370" y="74" font-size="10.4">r = |OP| = &radic;(x&sup2; + y&sup2; + z&sup2;)</text>
                  <text x="370" y="98" font-size="10.4">l = cos&alpha;, m = cos&beta;, n = cos&gamma;</text>
                  <text x="370" y="122" font-size="10.6" font-weight="700" fill="var(--sn-green)">l&sup2; + m&sup2; + n&sup2; = 1</text>
                  <text x="370" y="148" font-size="9.8" opacity=".85">Line: r = a + &lambda;b</text>
                  <text x="370" y="166" font-size="9.8" opacity=".85">Plane: r &middot; n = d &nbsp;(Ax+By+Cz = d)</text>
                </g>
              </svg>""",
        "Perspective projection shows connectivity, NOT exact screen angles. Always verify orthogonality, skew-line separation and dihedral plane angles algebraically using direction vectors and normals (a₁a₂ + b₁b₂ + c₁c₂ = 0).",
    ),
}
