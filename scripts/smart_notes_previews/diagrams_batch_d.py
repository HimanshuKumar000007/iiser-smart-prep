"""Modular SVG diagrams for SmartPrep Batch D Physics chapters (Ch 23–28)."""

from __future__ import annotations

BATCH_D_DIAGRAMS: dict[str, tuple[str, str]] = {
    "ray_convex_lens": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Ray diagram for a thin convex lens of focal length f forming a real inverted image between F_2 and 2F_2 on the right for an object placed beyond 2F_1 on the left, showing parallel ray refracting through F_2 and central ray passing undeviated through the optical centre O">
                <defs>
                  <marker id="ry-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="ry-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Optical axis -->
                  <path d="M36 108h568" stroke="currentColor" stroke-opacity=".55" stroke-width="1.4"/>
                  <!-- Thin convex lens at x=320, O=(320,108), f=96 -> F1=224, 2F1=128, F2=416, 2F2=512 -->
                  <path d="M320 26Q334 108 320 190Q306 108 320 26Z" fill="var(--soft)" stroke="var(--blue)" stroke-width="2"/>
                  <!-- Focal ticks -->
                  <circle cx="128" cy="108" r="3" fill="currentColor"/><text x="128" y="126" text-anchor="middle" opacity=".8">2F<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <circle cx="224" cy="108" r="3" fill="currentColor"/><text x="224" y="126" text-anchor="middle" opacity=".8">F<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <text x="308" y="126" text-anchor="end" font-weight="600">O</text>
                  <circle cx="416" cy="108" r="3" fill="currentColor"/><path d="M416 111v15" stroke="currentColor" stroke-opacity=".4" stroke-width="1"/><text x="412" y="142" text-anchor="middle" opacity=".85">F<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <circle cx="512" cy="108" r="3" fill="currentColor"/><text x="512" y="126" text-anchor="middle" opacity=".8">2F<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <!-- Exact thin-lens geometry: u=-240 (x=80), h_o=48 (top at y=60), f=96 => 1/v = 1/96 - 1/240 = 3/480 = 1/160 => v=+160 (x=480), h_i = -48*(160/240) = -32 (tip at y=140)! -->
                  <!-- Object arrow at x=80, height 48 up -->
                  <path d="M80 108V62" stroke="var(--sn-red)" stroke-width="2.6" marker-end="url(#ry-r)"/>
                  <text x="80" y="50" text-anchor="middle" fill="var(--sn-red)" font-weight="600">Object</text>
                  <!-- Ray 1: parallel (80,60)->(320,60) then through F2(416,108) to (480,140) -->
                  <path d="M80 60H320L480 140" fill="none" stroke="var(--sn-green)" stroke-width="1.9"/>
                  <!-- Ray 2: straight through O(320,108) from (80,60) to (480,140) (slope = 48/240 = 0.2, at x=480: 108 + 160*0.2 = 140 EXACT!) -->
                  <path d="M80 60L480 140" fill="none" stroke="var(--blue)" stroke-width="1.9" stroke-dasharray="5 3"/>
                  <!-- Image arrow at x=480, height 32 down -->
                  <path d="M480 108v30" stroke="var(--sn-green)" stroke-width="2.6" marker-end="url(#ry-g)"/>
                  <text x="492" y="154" fill="var(--sn-green)" font-weight="600">Real inverted image</text>
                  <text x="320" y="198" text-anchor="middle" font-size="10.4" opacity=".82">Cartesian sign convention: light travels +x &nbsp;|&nbsp; u &lt; 0, v &gt; 0, f &gt; 0 &nbsp;|&nbsp; 1/v &minus; 1/u = 1/f</text>
                </g>
              </svg>""",
        "Exact paraxial thin-lens check (f = 96 px, u = −240 px): both principal rays converge precisely at v = +160 px (between F₂ and 2F₂) with magnification m = v/u = −2/3 (real, inverted, diminished).",
    ),
    "wave_ydse": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Young's double-slit experiment showing two coherent slits S_1 and S_2 separated by distance d, screen at distance D much greater than d, path difference delta equals d sin theta, and fringe spacing beta equals lambda D over d">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Barrier with two slits at x=120: S1(120,66), S2(120,136), d=70 -->
                  <path d="M120 20v38M120 74v54M120 144v38" stroke="currentColor" stroke-width="4"/>
                  <text x="108" y="69" text-anchor="end" font-weight="600">S<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <text x="108" y="139" text-anchor="end" font-weight="600">S<tspan baseline-shift="sub" font-size="78%">2</tspan></text>
                  <!-- Separation d -->
                  <path d="M78 66v70" stroke="var(--sn-green)" stroke-width="1.6"/>
                  <path d="M73 66h10M73 136h10" stroke="var(--sn-green)" stroke-width="1.4"/>
                  <text x="67" y="105" text-anchor="end" fill="var(--sn-green)" font-weight="600">d</text>
                  <!-- Screen at x=364 -->
                  <path d="M364 20v162" stroke="var(--blue)" stroke-width="3"/>
                  <!-- Rays to point P(364, 52) -->
                  <path d="M120 66L364 52" stroke="var(--blue)" stroke-width="1.7"/>
                  <path d="M120 136L364 52" stroke="var(--sn-red)" stroke-width="1.7"/>
                  <!-- Central axis -->
                  <path d="M120 101h244" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 3"/>
                  <circle cx="364" cy="52" r="4" fill="var(--sn-red)"/>
                  <text x="372" y="56" font-weight="600" fill="var(--sn-red)">P (y<tspan baseline-shift="sub" font-size="78%">n</tspan>)</text>
                  <text x="372" y="105" font-size="10.2" opacity=".8">Central max</text>
                  <!-- Distance D -->
                  <path d="M120 176h244" stroke="currentColor" stroke-opacity=".5" stroke-width="1.2"/>
                  <text x="242" y="191" text-anchor="middle" font-size="10.5" opacity=".85">Screen distance D (&Gt; d)</text>
                  <!-- Summary box -->
                  <rect x="444" y="30" width="182" height="142" rx="12" class="diag-mid"/>
                  <text x="460" y="58" font-weight="600" fill="var(--blue)">YDSE (D &Gt; d)</text>
                  <text x="460" y="84" font-size="10.8">&Delta;x = d sin &theta; &approx; yd / D</text>
                  <text x="460" y="110" font-size="10.8" fill="var(--sn-green)" font-weight="600">Bright: &Delta;x = n&lambda;</text>
                  <text x="460" y="132" font-size="10.8" fill="var(--sn-red)" font-weight="600">Dark: (n + &frac12;)&lambda;</text>
                  <text x="460" y="156" font-size="11" font-weight="700">&beta; = &lambda; D / d</text>
                </g>
              </svg>""",
        "Coherent waves from S₁ and S₂ interfere constructively when path difference Δx = nλ and destructively at (n + ½)λ. In the small-angle far-field limit (D ≫ d ≫ λ), bright and dark fringes share uniform spacing β = λD/d.",
    ),
    "dual_photoelectric": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Left: photocurrent versus collector potential showing two intensities at fixed frequency converging to the same stopping potential minus V_0 while saturation current scales with intensity. Right: stopping potential V_0 versus frequency f showing parallel straight lines of slope h over e starting at metal threshold frequency f_0">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Left: I vs V (same frequency, diff intensity) -->
                  <rect x="12" y="12" width="302" height="178" rx="12" class="diag-out"/>
                  <text x="163" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Fixed f: effect of intensity I</text>
                  <path d="M52 156h236M146 48v120" stroke="currentColor" stroke-width="1.4"/>
                  <path d="M84 156Q118 96 168 88H276" fill="none" stroke="var(--sn-red)" stroke-width="2.2"/>
                  <path d="M84 156Q118 122 168 118H276" fill="none" stroke="var(--blue)" stroke-width="2.2"/>
                  <circle cx="84" cy="156" r="3.5" fill="currentColor"/>
                  <text x="84" y="172" text-anchor="middle" font-size="10">&minus;V<tspan baseline-shift="sub" font-size="78%">0</tspan></text>
                  <text x="242" y="80" font-size="10" fill="var(--sn-red)" font-weight="600">I<tspan baseline-shift="sub" font-size="78%">2</tspan> &gt; I<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <text x="242" y="112" font-size="10" fill="var(--blue)" font-weight="600">I<tspan baseline-shift="sub" font-size="78%">1</tspan></text>
                  <text x="190" y="174" text-anchor="middle" font-size="9.8" opacity=".82">Same stopping potential V<tspan baseline-shift="sub" font-size="78%">0</tspan></text>
                  <!-- Right: V_0 vs f (diff metals) -->
                  <rect x="328" y="12" width="300" height="178" rx="12" class="diag-out"/>
                  <text x="478" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Stopping V<tspan baseline-shift="sub" font-size="78%">0</tspan> vs frequency f</text>
                  <path d="M366 156h236M366 48v116" stroke="currentColor" stroke-width="1.4"/>
                  <path d="M406 156L504 62" stroke="var(--sn-green)" stroke-width="2.3"/>
                  <path d="M466 156L564 62" stroke="var(--blue)" stroke-width="2.3"/>
                  <text x="406" y="172" text-anchor="middle" font-size="10" fill="var(--sn-green)" font-weight="600">f<tspan baseline-shift="sub" font-size="78%">01</tspan></text>
                  <text x="466" y="172" text-anchor="middle" font-size="10" fill="var(--blue)" font-weight="600">f<tspan baseline-shift="sub" font-size="78%">02</tspan></text>
                  <text x="556" y="124" text-anchor="middle" font-size="10.2" font-weight="600">Slope = h / e</text>
                  <text x="556" y="138" text-anchor="middle" font-size="9.5" opacity=".8">(same for all metals)</text>
                </g>
              </svg>""",
        "Intensity controls the photon arrival rate (saturation photocurrent), NOT the maximum electron kinetic energy. Frequency f sets V₀ linearly above the threshold f₀ = φ₀/h, with universal slope h/e.",
    ),
    "atoms_bohr_levels": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Hydrogen atom Bohr energy level diagram from n equals 1 ground state at minus 13.6 eV up to n equals infinity ionization at 0 eV showing Lyman ultraviolet transitions to n=1, Balmer visible transitions to n=2, and Paschen infrared transitions to n=3">
                <defs>
                  <marker id="at-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                  <marker id="at-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="at-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Horizontal energy levels (compressed spacing for legibility, labeled exact) -->
                  <path d="M112 34h316" stroke="currentColor" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <text x="104" y="38" text-anchor="end">n = &infin;</text><text x="438" y="38">0.00 eV</text>
                  <path d="M112 64h316" stroke="currentColor" stroke-width="1.6"/>
                  <text x="104" y="68" text-anchor="end">n = 4</text><text x="438" y="68">&minus;0.85 eV</text>
                  <path d="M112 88h316" stroke="currentColor" stroke-width="1.6"/>
                  <text x="104" y="92" text-anchor="end">n = 3</text><text x="438" y="92">&minus;1.51 eV</text>
                  <path d="M112 122h316" stroke="currentColor" stroke-width="1.8"/>
                  <text x="104" y="126" text-anchor="end">n = 2</text><text x="438" y="126">&minus;3.40 eV</text>
                  <path d="M112 174h316" stroke="var(--blue)" stroke-width="2.4"/>
                  <text x="104" y="178" text-anchor="end" font-weight="700" fill="var(--blue)">n = 1</text><text x="438" y="178" font-weight="700" fill="var(--blue)">&minus;13.6 eV</text>
                  <!-- Transitions -->
                  <path d="M168 122v50" stroke="var(--blue)" stroke-width="2" marker-end="url(#at-b)"/>
                  <path d="M196 88v84" stroke="var(--blue)" stroke-width="2" marker-end="url(#at-b)"/>
                  <text x="182" y="194" text-anchor="middle" fill="var(--blue)" font-weight="600">Lyman (UV)</text>
                  <path d="M270 88v32" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#at-g)"/>
                  <path d="M298 64v56" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#at-g)"/>
                  <text x="284" y="140" text-anchor="middle" fill="var(--sn-green)" font-weight="600">Balmer (Visible)</text>
                  <path d="M372 64v22" stroke="var(--sn-red)" stroke-width="2" marker-end="url(#at-r)"/>
                  <text x="372" y="106" text-anchor="middle" fill="var(--sn-red)" font-weight="600">Paschen (IR)</text>
                  <text x="562" y="112" text-anchor="middle" font-size="10.2" opacity=".82">E<tspan baseline-shift="sub" font-size="78%">n</tspan> = &minus;13.6 Z&sup2;/n&sup2;</text>
                  <text x="562" y="128" text-anchor="middle" font-size="10" opacity=".76">(single-e&minus; only)</text>
                </g>
              </svg>""",
        "Bohr's formula E_n = −13.6 Z²/n² eV applies strictly to hydrogen-like single-electron ions (H, He⁺, Li²⁺). Level spacing is drawn compressed vertically for clarity; transitions to n = 1 emit UV (Lyman), to n = 2 emit visible (Balmer), and to n = 3 emit IR (Paschen).",
    ),
    "nuclei_be_curve": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Nuclear binding energy per nucleon versus mass number A peaking near iron-56 at about 8.75 MeV per nucleon, showing fusion energy gain for light nuclei moving up the left slope and fission energy gain for heavy nuclei moving up from uranium-238 toward medium mass numbers">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <path d="M68 166V26M68 166h528" stroke="currentColor" stroke-width="1.6"/>
                  <!-- BE/A curve: H-2 low, sharp rise to Fe-56 peak (~x=218, y=42), gradual fall to U-238 (~x=518, y=72) -->
                  <path d="M84 150Q114 48 162 56Q194 42 222 42Q340 44 522 76" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
                  <!-- Peak marker Fe-56 -->
                  <path d="M222 42v124" stroke="var(--sn-green)" stroke-width="1.4" stroke-dasharray="4 3"/>
                  <circle cx="222" cy="42" r="4.5" fill="var(--sn-green)"/>
                  <text x="222" y="32" text-anchor="middle" font-weight="600" fill="var(--sn-green)"><tspan baseline-shift="super" font-size="78%">56</tspan>Fe (~8.8 MeV)</text>
                  <!-- Fusion / Fission hints -->
                  <text x="128" y="130" text-anchor="middle" font-size="10.2" fill="var(--sn-red)" font-weight="600">Fusion &rarr;</text>
                  <text x="128" y="144" text-anchor="middle" font-size="9.6" opacity=".78">(light nuclei)</text>
                  <text x="418" y="102" text-anchor="middle" font-size="10.2" fill="var(--sn-red)" font-weight="600">&larr; Fission</text>
                  <text x="418" y="116" text-anchor="middle" font-size="9.6" opacity=".78">(heavy &rarr; medium)</text>
                  <text x="522" y="64" text-anchor="middle" font-size="10">U-238 (~7.6)</text>
                  <text x="56" y="46" text-anchor="end" font-size="10">8.8</text>
                  <text x="42" y="32" text-anchor="middle" font-size="10.2" font-weight="600">BE/A</text>
                  <text x="222" y="184" text-anchor="middle" font-size="10">56</text>
                  <text x="522" y="184" text-anchor="middle" font-size="10">238</text>
                  <text x="564" y="184" font-size="10.5" font-weight="600">A</text>
                </g>
              </svg>""",
        "Binding energy per nucleon peaks near A = 56 (⁵⁶Fe ≈ 8.75 MeV/nucleon). Both fusing light nuclei together and splitting heavy nuclei (like ²³⁵U) move products upward toward higher BE/A, releasing net nuclear energy.",
    ),
    "semi_diode_iv": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Silicon p-n junction diode I-V characteristic curve showing steep exponential rise in forward bias above knee voltage 0.7 V, tiny flat reverse saturation current in reverse bias, and sharp breakdown at minus V_BR">
                <g font-family="Poppins, sans-serif" font-size="11" fill="currentColor">
                  <!-- Axes crossed at (320, 128) -->
                  <path d="M56 128h536M320 26v160" stroke="currentColor" stroke-width="1.5"/>
                  <!-- Forward bias (mA scale) -->
                  <path d="M320 128H396Q424 128 438 112T472 34" fill="none" stroke="var(--sn-green)" stroke-width="2.6"/>
                  <!-- Reverse bias (µA scale exaggerated) -->
                  <path d="M320 128L134 134V180" fill="none" stroke="var(--sn-red)" stroke-width="2.4"/>
                  <text x="416" y="146" text-anchor="middle" font-size="10.2" fill="var(--sn-green)" font-weight="600">Knee ~0.7 V (Si)</text>
                  <text x="488" y="48" fill="var(--sn-green)" font-weight="600">Forward (mA)</text>
                  <text x="210" y="118" text-anchor="middle" font-size="10" fill="var(--sn-red)" font-weight="600">Tiny reverse current (&mu;A)</text>
                  <text x="134" y="194" text-anchor="middle" font-size="10" fill="var(--sn-red)" font-weight="600">&minus;V<tspan baseline-shift="sub" font-size="78%">BR</tspan> (breakdown)</text>
                  <text x="580" y="144" font-weight="600">+V</text>
                  <text x="330" y="34" font-weight="600">+I</text>
                  <text x="72" y="144" font-weight="600">&minus;V</text>
                </g>
              </svg>""",
        "Forward bias (p-side positive) narrows the depletion layer, turning the diode sharply ON above ~0.7 V (Si) or ~0.3 V (Ge). Reverse bias widens the depletion region, passing only a tiny leakage current (µA) until breakdown voltage −V_BR.",
    ),
}
