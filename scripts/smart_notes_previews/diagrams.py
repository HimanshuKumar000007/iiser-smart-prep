"""Academically verified inline SVG diagrams for SmartPrep Physics previews."""

from __future__ import annotations

DIAGRAMS: dict[str, tuple[str, str]] = {
    "phy_units_dimensions": (
        """<svg viewBox="0 0 640 216" role="img" aria-label="Diagram showing how base dimensions mass M, length L and time T combine to form force, energy and pressure">
                <defs>
                  <marker id="ch-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M0 1l8 4-8 4z" fill="currentColor"/>
                  </marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="13" text-anchor="middle">
                  <rect x="20" y="24" width="112" height="44" rx="10" class="diag-base"/>
                  <text x="76" y="51" font-weight="600" fill="currentColor">[M] Mass</text>
                  <rect x="20" y="86" width="112" height="44" rx="10" class="diag-base"/>
                  <text x="76" y="113" font-weight="600" fill="currentColor">[L] Length</text>
                  <rect x="20" y="148" width="112" height="44" rx="10" class="diag-base"/>
                  <text x="76" y="175" font-weight="600" fill="currentColor">[T] Time</text>

                  <path d="M132 46h68v62h24m-92 0h92m-92 62h68v-62" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="1.6"/>
                  <path d="M198 108h36" fill="none" stroke="var(--blue)" stroke-width="2" marker-end="url(#ch-arr)"/>

                  <rect x="242" y="72" width="150" height="72" rx="12" class="diag-mid"/>
                  <text x="317" y="102" font-weight="600" fill="var(--blue)">Force = m &times; a</text>
                  <text x="317" y="126" font-family="Georgia, serif" font-style="italic" font-size="15" fill="currentColor">[M L T&#8315;&#178;]</text>

                  <path d="M392 92h44v-36h26m-70 52h44v48h26" fill="none" stroke="var(--blue)" stroke-width="1.8" marker-end="url(#ch-arr)"/>

                  <rect x="468" y="26" width="152" height="60" rx="10" class="diag-out"/>
                  <text x="544" y="51" font-weight="600" fill="currentColor">Work (F &times; d)</text>
                  <text x="544" y="72" font-family="Georgia, serif" font-style="italic" font-size="14" fill="var(--blue)">[M L&#178; T&#8315;&#178;]</text>

                  <rect x="468" y="126" width="152" height="60" rx="10" class="diag-out"/>
                  <text x="544" y="151" font-weight="600" fill="currentColor">Pressure (F / A)</text>
                  <text x="544" y="172" font-family="Georgia, serif" font-style="italic" font-size="14" fill="var(--blue)">[M L&#8315;&#185; T&#8315;&#178;]</text>
                </g>
              </svg>""",
        "Base dimensions [M], [L] and [T] build every mechanical quantity. Check both sides of any formula term by term before substituting numbers.",
    ),
    "msl_graphs": (
        """<svg viewBox="0 0 660 218" role="img" aria-label="Three synchronised motion graphs for constant positive acceleration starting from rest: parabolic position-time graph, linear velocity-time graph with shaded area equal to displacement, and horizontal acceleration-time graph">
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- x-t -->
                  <rect x="10" y="10" width="202" height="196" rx="10" class="diag-out"/>
                  <text x="111" y="30" text-anchor="middle" font-weight="600" fill="var(--blue)">Position–time (x–t)</text>
                  <path d="M40 166V48M40 166h150" stroke="currentColor" stroke-width="1.5" fill="none"/>
                  <path d="M40 166Q118 162 178 62" stroke="var(--blue)" stroke-width="2.6" fill="none"/>
                  <path d="M126 126l34-46" stroke="var(--sn-red)" stroke-width="1.6" stroke-dasharray="4 3"/>
                  <text x="150" y="122" font-size="10.5" fill="var(--sn-red)" font-weight="600">slope = v</text>
                  <text x="27" y="56" font-style="italic" font-family="Georgia, serif">x</text>
                  <text x="186" y="182" font-style="italic" font-family="Georgia, serif">t</text>
                  <text x="111" y="196" text-anchor="middle" font-size="10.5" opacity=".8">Curved: speed increases</text>
                  <!-- v-t -->
                  <rect x="229" y="10" width="202" height="196" rx="10" class="diag-out"/>
                  <text x="330" y="30" text-anchor="middle" font-weight="600" fill="var(--blue)">Velocity–time (v–t)</text>
                  <path d="M259 166L385 68V166Z" fill="var(--blue)" fill-opacity=".14"/>
                  <path d="M259 166V48M259 166h150" stroke="currentColor" stroke-width="1.5" fill="none"/>
                  <path d="M259 166L385 68" stroke="var(--blue)" stroke-width="2.6" fill="none"/>
                  <text x="342" y="146" text-anchor="middle" font-size="10.5" fill="var(--blue)" font-weight="600">Area = &Delta;x</text>
                  <text x="274" y="84" font-size="10.5" fill="var(--sn-red)" font-weight="600">slope = a</text>
                  <text x="246" y="56" font-style="italic" font-family="Georgia, serif">v</text>
                  <text x="405" y="182" font-style="italic" font-family="Georgia, serif">t</text>
                  <text x="330" y="196" text-anchor="middle" font-size="10.5" opacity=".8">Line: constant a &gt; 0</text>
                  <!-- a-t -->
                  <rect x="448" y="10" width="202" height="196" rx="10" class="diag-out"/>
                  <text x="549" y="30" text-anchor="middle" font-weight="600" fill="var(--blue)">Acceleration–time (a–t)</text>
                  <rect x="478" y="98" width="126" height="68" fill="var(--sn-green)" fill-opacity=".16"/>
                  <path d="M478 166V48M478 166h150" stroke="currentColor" stroke-width="1.5" fill="none"/>
                  <path d="M478 98h126" stroke="var(--sn-green)" stroke-width="2.6" fill="none"/>
                  <text x="541" y="138" text-anchor="middle" font-size="10.5" fill="var(--sn-green)" font-weight="600">Area = &Delta;v</text>
                  <text x="464" y="56" font-style="italic" font-family="Georgia, serif">a</text>
                  <text x="624" y="182" font-style="italic" font-family="Georgia, serif">t</text>
                  <text x="549" y="196" text-anchor="middle" font-size="10.5" opacity=".8">Flat line: a = const</text>
                </g>
              </svg>""",
        "For motion with constant positive acceleration from rest: x–t slope gives instantaneous velocity v, v–t slope gives acceleration a, and the signed area under v–t gives displacement Δx.",
    ),
    "msl_signs": (
        """<svg viewBox="0 0 640 168" role="img" aria-label="One-dimensional coordinate axis comparing speeding up in the negative direction where both velocity and acceleration are negative against slowing down in the positive direction where velocity is positive and acceleration is negative">
                <defs>
                  <marker id="msl-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="msl-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="12" fill="currentColor">
                  <path d="M40 84h560" stroke="currentColor" stroke-width="1.8" stroke-opacity=".55"/>
                  <path d="M594 78l10 6-10 6M46 78l-10 6 10 6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-opacity=".55"/>
                  <circle cx="320" cy="84" r="4" fill="currentColor"/>
                  <text x="320" y="106" text-anchor="middle" font-weight="600">O (x = 0)</text>
                  <text x="580" y="106" text-anchor="end" font-size="11" opacity=".8">+x direction</text>
                  <text x="60" y="106" font-size="11" opacity=".8">&minus;x direction</text>

                  <rect x="64" y="18" width="212" height="50" rx="9" class="diag-base"/>
                  <path d="M198 34H110" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#msl-b)"/>
                  <path d="M198 52H132" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#msl-r)"/>
                  <text x="206" y="38" font-size="11" font-weight="600" fill="var(--blue)">v &lt; 0</text>
                  <text x="206" y="56" font-size="11" font-weight="600" fill="var(--sn-red)">a &lt; 0</text>
                  <text x="170" y="142" text-anchor="middle" font-size="11.5" font-weight="600">Same sign &rArr; Speeding up</text>

                  <rect x="364" y="18" width="212" height="50" rx="9" class="diag-base"/>
                  <path d="M396 34h86" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#msl-b)"/>
                  <path d="M482 52h-64" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#msl-r)"/>
                  <text x="494" y="38" font-size="11" font-weight="600" fill="var(--blue)">v &gt; 0</text>
                  <text x="494" y="56" font-size="11" font-weight="600" fill="var(--sn-red)">a &lt; 0</text>
                  <text x="470" y="142" text-anchor="middle" font-size="11.5" font-weight="600">Opposite signs &rArr; Slowing down</text>
                </g>
              </svg>""",
        "Negative acceleration (a < 0) means acceleration points along −x; it causes slowing down only when velocity points along +x. When v and a share the same sign, speed increases.",
    ),
    "mop_vector_projectile": (
        """<svg viewBox="0 0 640 236" role="img" aria-label="Projectile launched at speed u and angle theta above level ground showing horizontal component u cos theta remaining constant, vertical velocity zero at maximum height H, downward gravity g, and range R">
                <defs>
                  <marker id="mop-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="mop-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="12" fill="currentColor">
                  <path d="M56 184h540M56 184V24" stroke="currentColor" stroke-width="1.6"/>
                  <path d="M56 184Q316 -38 576 184" fill="var(--blue)" fill-opacity=".07" stroke="var(--blue)" stroke-width="2.6" stroke-dasharray="6 6"/>
                  <!-- Launch vector & dashed orthogonal components -->
                  <path d="M56 184h86" stroke="var(--sn-green)" stroke-width="2" stroke-dasharray="4 3"/>
                  <path d="M142 184v-74" stroke="var(--sn-green)" stroke-width="2" stroke-dasharray="4 3"/>
                  <path d="M56 184l86-74" stroke="var(--blue)" stroke-width="2.6" marker-end="url(#mop-b)"/>
                  <!-- Exact circular arc for theta = atan2(74, 86) = 40.7 deg, r = 42 -->
                  <path d="M98 184A42 42 0 0 0 87.8 156.6" fill="none" stroke="var(--sn-green)" stroke-width="1.8"/>
                  <text x="106" y="172" font-family="Georgia, serif" font-style="italic" fill="var(--sn-green)" font-size="14">&theta;</text>
                  <text x="84" y="135" font-family="Georgia, serif" font-style="italic" fill="var(--blue)" font-size="15">u</text>
                  <text x="99" y="201" text-anchor="middle" font-size="11" fill="var(--sn-green)" font-weight="600">u<tspan baseline-shift="sub" font-size="78%">x</tspan> = u cos &theta;</text>
                  <text x="150" y="150" font-size="11" fill="var(--sn-green)" font-weight="600">u<tspan baseline-shift="sub" font-size="78%">y</tspan> = u sin &theta;</text>
                  <!-- Peak -->
                  <path d="M316 74v110" stroke="currentColor" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="4 4"/>
                  <circle cx="316" cy="74" r="7" fill="#ffb015" stroke="#c06608" stroke-width="1.2"/>
                  <path d="M316 74h86" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#mop-b)"/>
                  <text x="360" y="64" text-anchor="middle" font-size="11.5" fill="var(--blue)" font-weight="600">v<tspan baseline-shift="sub" font-size="78%">x</tspan> = u cos &theta;</text>
                  <text x="316" y="42" text-anchor="middle" font-size="11" font-weight="600">Peak: v<tspan baseline-shift="sub" font-size="78%">y</tspan> = 0, a = g (&darr;)</text>
                  <text x="304" y="134" text-anchor="end" font-size="11" opacity=".82">H</text>
                  <!-- g arrow -->
                  <path d="M510 54v44" stroke="var(--sn-green)" stroke-width="2.4" marker-end="url(#mop-g)"/>
                  <text x="522" y="81" font-family="Georgia, serif" font-style="italic" font-size="15" fill="var(--sn-green)">g</text>
                  <!-- Range -->
                  <path d="M56 224h520" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2"/>
                  <path d="M56 218v12M576 218v12" stroke="currentColor" stroke-opacity=".55" stroke-width="1.2"/>
                  <text x="316" y="219" text-anchor="middle" font-size="11" font-weight="600">Range R = u&sup2; sin(2&theta;) / g (level ground only)</text>
                  <text x="40" y="34" font-family="Georgia, serif" font-style="italic" font-size="15">y</text>
                  <text x="604" y="189" font-family="Georgia, serif" font-style="italic" font-size="15">x</text>
                </g>
              </svg>""",
        "With negligible air resistance and uniform downward g, horizontal velocity u cos θ stays constant while vertical velocity changes linearly under g. The level-ground range formula applies only when launch and landing elevations match.",
    ),
    "mop_ucm": (
        """<svg viewBox="0 0 640 202" role="img" aria-label="Uniform circular motion diagram showing radius r, tangential velocity vector v perpendicular to the radius, and centripetal acceleration vector a_c pointing strictly inward toward the centre at two instants">
                <defs>
                  <marker id="ucm-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="ucm-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="12" fill="currentColor">
                  <circle cx="210" cy="102" r="70" fill="var(--blue)" fill-opacity=".06" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 5"/>
                  <circle cx="210" cy="102" r="3.5" fill="currentColor"/>
                  <text x="197" y="118" font-size="11" font-weight="600">O</text>
                  <!-- Right point -->
                  <path d="M210 102h70" stroke="currentColor" stroke-opacity=".4" stroke-width="1.3"/>
                  <text x="245" y="118" text-anchor="middle" font-size="11.5" font-style="italic" font-family="Georgia, serif">r</text>
                  <circle cx="280" cy="102" r="5" fill="var(--blue)"/>
                  <path d="M280 102V44" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#ucm-b)"/>
                  <text x="292" y="54" fill="var(--blue)" font-weight="600">v (tangent)</text>
                  <path d="M280 102H234" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#ucm-r)"/>
                  <text x="250" y="92" text-anchor="middle" fill="var(--sn-red)" font-weight="600" font-size="11.5">a<tspan baseline-shift="sub" font-size="78%">c</tspan></text>
                  <!-- Top point -->
                  <circle cx="210" cy="32" r="5" fill="var(--blue)"/>
                  <path d="M210 32h-54" stroke="var(--blue)" stroke-width="2.4" marker-end="url(#ucm-b)"/>
                  <text x="148" y="25" text-anchor="end" fill="var(--blue)" font-weight="600">v</text>
                  <path d="M210 32v44" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#ucm-r)"/>
                  <text x="220" y="64" fill="var(--sn-red)" font-weight="600" font-size="11.5">a<tspan baseline-shift="sub" font-size="78%">c</tspan></text>
                  <!-- Key box -->
                  <rect x="372" y="34" width="244" height="134" rx="12" class="diag-mid"/>
                  <text x="392" y="64" font-weight="600" fill="var(--blue)">Why a<tspan baseline-shift="sub" font-size="78%">c</tspan> &ne; 0 at constant speed</text>
                  <text x="392" y="90" font-size="11.5">Direction of <tspan font-weight="600">v</tspan> rotates continuously.</text>
                  <text x="392" y="114" font-size="11.5">&bull; a<tspan baseline-shift="sub" font-size="78%">c</tspan> = v&sup2; / r = &omega;&sup2; r (toward centre)</text>
                  <text x="392" y="138" font-size="11.5">&bull; Always perpendicular to v (v &perp; a<tspan baseline-shift="sub" font-size="78%">c</tspan>)</text>
                </g>
              </svg>""",
        "In uniform circular motion, speed |v| is constant but the direction of velocity turns continuously, producing centripetal acceleration a_c = v²/r = ω²r directed radially inward.",
    ),
    "lom_fbd_incline": (
        """<svg viewBox="0 0 640 230" role="img" aria-label="Free-body diagram of a block resting on an inclined plane of angle theta showing normal force N perpendicular to the surface, static friction f_s acting up the incline, and weight mg decomposed into mg sin theta down the incline and mg cos theta perpendicular into the incline">
                <defs>
                  <marker id="lom-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="lom-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="lom-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                  <marker id="lom-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="currentColor"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Wedge (slope = atan2(122, 310) = 21.48 deg) -->
                  <path d="M70 198h310L70 76Z" fill="var(--paper)" stroke="currentColor" stroke-opacity=".5" stroke-width="1.6"/>
                  <path d="M332 198A48 48 0 0 1 335.4 180.4" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>
                  <text x="317" y="191" font-family="Georgia, serif" font-style="italic" font-size="14">&theta;</text>
                  <!-- Block rotated 21.5 deg to sit flush on wedge -->
                  <g transform="translate(205 108) rotate(21.5)">
                    <rect x="-32" y="-36" width="64" height="36" rx="4" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.8"/>
                    <text x="-17" y="-23" text-anchor="middle" font-weight="600" font-size="11.5" fill="var(--blue)">m</text>
                    <circle cx="0" cy="-18" r="2.6" fill="currentColor"/>
                    <!-- Normal N (up perpendicular) -->
                    <path d="M0 -18v-58" stroke="var(--sn-green)" stroke-width="2.4" marker-end="url(#lom-g)"/>
                    <text x="10" y="-66" fill="var(--sn-green)" font-weight="600">N</text>
                    <!-- Friction up plane -->
                    <path d="M-2 -18h-74" stroke="var(--sn-red)" stroke-width="2.4" marker-end="url(#lom-r)"/>
                    <text x="-66" y="-26" text-anchor="middle" fill="var(--sn-red)" font-weight="600">f<tspan baseline-shift="sub" font-size="78%">s</tspan></text>
                    <!-- mg sin theta down plane -->
                    <path d="M0 -18h54" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#lom-b)"/>
                    <text x="60" y="-14" fill="var(--blue)" font-size="10.5" font-weight="600">mg sin &theta;</text>
                    <!-- mg cos theta into plane -->
                    <path d="M0 -18v58" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#lom-b)"/>
                    <text x="-10" y="42" text-anchor="end" fill="var(--blue)" font-size="10.5" font-weight="600">mg cos &theta;</text>
                  </g>
                  <!-- Vertical mg from exact world CM (211.6, 91.3) -->
                  <path d="M211.6 91.3v94" stroke="currentColor" stroke-width="2.2" marker-end="url(#lom-k)"/>
                  <text x="220" y="182" font-weight="600">mg</text>
                  <!-- Summary box -->
                  <rect x="410" y="34" width="212" height="156" rx="12" class="diag-mid"/>
                  <text x="428" y="64" font-weight="600" fill="var(--blue)">Axes along &amp; &perp; plane</text>
                  <text x="428" y="92" font-size="11.5">&perp; plane (no jump):</text>
                  <text x="428" y="112" font-weight="600" font-size="12" fill="var(--sn-green)">N = mg cos &theta; (&ne; mg)</text>
                  <text x="428" y="142" font-size="11.5">Along plane (at rest):</text>
                  <text x="428" y="162" font-weight="600" font-size="12" fill="var(--sn-red)">f<tspan baseline-shift="sub" font-size="78%">s</tspan> = mg sin &theta; &le; &mu;<tspan baseline-shift="sub" font-size="78%">s</tspan> N</text>
                </g>
              </svg>""",
        "Decompose weight mg into components parallel (mg sin θ) and perpendicular (mg cos θ) to the incline. Notice N = mg cos θ is smaller than mg, and static friction f_s adjusts up to μ_s N.",
    ),
    "lom_action_reaction": (
        """<svg viewBox="0 0 640 184" role="img" aria-label="Diagram showing Newton third law action-reaction force pair acting on two distinct bodies: downward contact force by block on table, and equal upward normal force by table on block">
                <defs>
                  <marker id="ar-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                  <marker id="ar-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Separate block FBD -->
                  <rect x="92" y="28" width="110" height="52" rx="8" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.8"/>
                  <text x="147" y="59" text-anchor="middle" font-weight="600" fill="var(--blue)">Block</text>
                  <path d="M147 120V82" stroke="var(--sn-green)" stroke-width="2.5" marker-end="url(#ar-g)"/>
                  <text x="147" y="138" text-anchor="middle" fill="var(--sn-green)" font-weight="600">N (table &rarr; block)</text>
                  <!-- Separate table top FBD -->
                  <rect x="380" y="96" width="160" height="24" rx="5" fill="var(--paper)" stroke="currentColor" stroke-opacity=".55" stroke-width="1.6"/>
                  <text x="460" y="112" text-anchor="middle" font-size="11" font-weight="600">Table surface</text>
                  <path d="M460 56v38" stroke="var(--sn-red)" stroke-width="2.5" marker-end="url(#ar-r)"/>
                  <text x="460" y="42" text-anchor="middle" fill="var(--sn-red)" font-weight="600">N' (block &rarr; table)</text>
                  <!-- Equal opposite label -->
                  <text x="290" y="76" text-anchor="middle" font-weight="600" font-size="12">F<tspan baseline-shift="sub" font-size="78%">12</tspan> = &minus;F<tspan baseline-shift="sub" font-size="78%">21</tspan></text>
                  <text x="290" y="98" text-anchor="middle" font-size="11" opacity=".82">Different bodies</text>
                  <text x="290" y="116" text-anchor="middle" font-size="11" opacity=".82">&rArr; never cancel</text>
                  <text x="320" y="168" text-anchor="middle" font-size="11" opacity=".85">Note: Weight (Earth &rarr; block) and N (table &rarr; block) balance on one body, so they are NOT an action–reaction pair.</text>
                </g>
              </svg>""",
        "Action and reaction forces always act on two different interacting bodies, so they can never cancel each other inside a single free-body diagram.",
    ),
    "wep_fx_graph": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Force versus displacement graph showing work as the signed area under the curve: positive area above the x-axis, negative area below the x-axis, and a separate linear spring force curve F equals minus kx">
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Variable force F-x -->
                  <rect x="14" y="12" width="300" height="182" rx="10" class="diag-out"/>
                  <text x="164" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Variable force: W = &int; F(x) dx</text>
                  <path d="M46 116Q108 40 164 116Z" fill="var(--blue)" fill-opacity=".18"/>
                  <path d="M164 116Q220 176 266 116Z" fill="var(--sn-red)" fill-opacity=".18"/>
                  <path d="M46 48v126M36 116h254" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M46 116Q108 40 164 116T266 116" fill="none" stroke="var(--blue)" stroke-width="2.4"/>
                  <text x="108" y="102" text-anchor="middle" font-size="11" fill="var(--blue)" font-weight="600">+W</text>
                  <text x="218" y="138" text-anchor="middle" font-size="11" fill="var(--sn-red)" font-weight="600">&minus;W</text>
                  <text x="34" y="56" font-style="italic" font-family="Georgia, serif">F</text>
                  <text x="288" y="134" font-style="italic" font-family="Georgia, serif">x</text>
                  <!-- Spring F-x -->
                  <rect x="334" y="12" width="292" height="182" rx="10" class="diag-out"/>
                  <text x="480" y="32" text-anchor="middle" font-weight="600" fill="var(--blue)">Spring magnitude: F<tspan baseline-shift="sub" font-size="78%">s</tspan> = kx</text>
                  <path d="M372 158L552 64V158Z" fill="var(--sn-green)" fill-opacity=".18"/>
                  <path d="M372 48v110h220" fill="none" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M372 158L552 64" stroke="var(--sn-green)" stroke-width="2.5"/>
                  <text x="504" y="140" text-anchor="middle" font-size="11" fill="var(--sn-green)" font-weight="600">Area = &frac12;kx&sup2;</text>
                  <text x="358" y="58" font-style="italic" font-family="Georgia, serif">F</text>
                  <text x="588" y="176" font-style="italic" font-family="Georgia, serif">x</text>
                  <text x="480" y="182" text-anchor="middle" font-size="10.5" opacity=".8">Slope = spring constant k (N/m)</text>
                </g>
              </svg>""",
        "Work equals the signed area under an F–x graph. Areas above the displacement axis add positive work; areas below subtract negative work. Stretching a linear spring stores U = ½kx².",
    ),
    "wep_spring_energy": (
        """<svg viewBox="0 0 640 166" role="img" aria-label="Horizontal ideal spring showing energy exchange between equilibrium x equals 0 where kinetic energy is maximum and full compression x equals minus A where elastic potential energy equals half k A squared">
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <!-- Left: equilibrium -->
                  <rect x="20" y="16" width="286" height="134" rx="12" class="diag-out"/>
                  <text x="163" y="38" text-anchor="middle" font-weight="600" fill="var(--blue)">Equilibrium (x = 0)</text>
                  <path d="M44 76h26l8-12 12 24 12-24 12 24 12-24 8 12h16" fill="none" stroke="currentColor" stroke-width="1.8"/>
                  <rect x="150" y="58" width="42" height="36" rx="5" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.8"/>
                  <text x="171" y="81" text-anchor="middle" font-weight="600" fill="var(--blue)">m</text>
                  <text x="163" y="122" text-anchor="middle" font-size="11">U = 0 &middot; <tspan font-weight="600" fill="var(--sn-green)">K = &frac12;mv&sup2; (max)</tspan></text>
                  <text x="163" y="139" text-anchor="middle" font-size="10.5" opacity=".78">F<tspan baseline-shift="sub" font-size="78%">s</tspan> = 0</text>
                  <!-- Right: compressed -->
                  <rect x="334" y="16" width="286" height="134" rx="12" class="diag-out"/>
                  <text x="477" y="38" text-anchor="middle" font-weight="600" fill="var(--sn-red)">Max compression (x = &minus;A)</text>
                  <path d="M358 76h18l5-14 8 28 8-28 8 28 8-28 5 14h14" fill="none" stroke="currentColor" stroke-width="1.8"/>
                  <rect x="434" y="58" width="42" height="36" rx="5" fill="var(--sn-red-bg)" stroke="var(--sn-red)" stroke-width="1.8"/>
                  <text x="455" y="81" text-anchor="middle" font-weight="600" fill="var(--sn-red-ink)">m</text>
                  <text x="477" y="122" text-anchor="middle" font-size="11">K = 0 &middot; <tspan font-weight="600" fill="var(--sn-red)">U = &frac12;kA&sup2; (max)</tspan></text>
                  <text x="477" y="139" text-anchor="middle" font-size="10.5" opacity=".78">Restoring F<tspan baseline-shift="sub" font-size="78%">s</tspan> = +kA (&rarr;)</text>
                </g>
              </svg>""",
        "Without friction, total mechanical energy E = K + U stays constant: elastic potential energy ½kA² at the turning points converts completely into kinetic energy ½mv_max² at equilibrium.",
    ),
    "rot_torque_lever": (
        """<svg viewBox="0 0 640 218" role="img" aria-label="Torque diagram showing pivot O, position vector r to force application point P, force F applied at angle phi relative to the extension of r, and perpendicular lever arm r_perp equals r sin phi meeting the line of action at a right angle">
                <defs>
                  <marker id="tq-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="tq-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-red)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="12" fill="currentColor">
                  <!-- Pivot O=(90,96), P=(270,96), F at 32 deg above +x: d=(0.8480,-0.5299) -->
                  <circle cx="90" cy="96" r="5.5" fill="var(--blue)"/>
                  <text x="82" y="80" text-anchor="middle" font-weight="600">O (pivot)</text>
                  <!-- Lever position vector r -->
                  <path d="M90 96h178" stroke="var(--blue)" stroke-width="2.6" marker-end="url(#tq-b)"/>
                  <text x="180" y="86" text-anchor="middle" fill="var(--blue)" font-weight="600">r (OP)</text>
                  <!-- Extension of r beyond P for angle phi -->
                  <path d="M270 96h72" stroke="currentColor" stroke-opacity=".42" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <!-- Point P -->
                  <circle cx="270" cy="96" r="4" fill="currentColor"/>
                  <text x="274" y="114" font-weight="600">P</text>
                  <!-- Force F from P to P + 92*d = (348.0, 47.2) -->
                  <path d="M270 96L348 47.2" stroke="var(--sn-red)" stroke-width="2.6" marker-end="url(#tq-r)"/>
                  <text x="357" y="51" fill="var(--sn-red)" font-weight="600">F</text>
                  <!-- Extended line of action backwards through Q=(140.6, 176.9) to (121.6, 188.7) -->
                  <path d="M270 96L121.6 188.7" stroke="var(--sn-red)" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="4 4"/>
                  <!-- Exact perpendicular lever arm r_perp from O(90,96) to Q(140.6, 176.9) -->
                  <path d="M90 96L140.6 176.9" stroke="var(--sn-green)" stroke-width="2.2" stroke-dasharray="5 3"/>
                  <!-- Exact right-angle corner marker at Q -->
                  <path d="M148.2 172.1L143.5 164.5L135.8 169.3" fill="none" stroke="var(--sn-green)" stroke-width="1.5"/>
                  <circle cx="140.6" cy="176.9" r="2.8" fill="var(--sn-green)"/>
                  <text x="104" y="156" text-anchor="end" fill="var(--sn-green)" font-weight="600" font-size="11.5">r&perp; = r sin &phi;</text>
                  <!-- Angle phi arc (radius 36 at P from 0 deg to 32 deg) -->
                  <path d="M306 96A36 36 0 0 0 300.5 76.9" fill="none" stroke="currentColor" stroke-width="1.4"/>
                  <text x="313" y="88" font-family="Georgia, serif" font-style="italic" font-size="14">&phi;</text>
                  <!-- Key box -->
                  <rect x="444" y="46" width="180" height="124" rx="12" class="diag-mid"/>
                  <text x="462" y="75" font-weight="600" fill="var(--blue)">&tau; = r &times; F</text>
                  <text x="462" y="102" font-size="11.5">&tau; = r F sin &phi; = F r&perp;</text>
                  <text x="462" y="128" font-size="11" opacity=".85">Zero if &phi; = 0&deg; or 180&deg;</text>
                  <text x="462" y="148" font-size="11" opacity=".85">Max when F &perp; r (&phi; = 90&deg;)</text>
                </g>
              </svg>""",
        "Torque depends only on the perpendicular lever arm r⊥ = r sin φ (equivalently, the perpendicular force component F⊥ = F sin φ). A force pointing through the pivot produces zero torque.",
    ),
    "rot_rolling": (
        """<svg viewBox="0 0 640 212" role="img" aria-label="Pure rolling without slipping diagram for a wheel of radius R: centre moves forward at v_cm equals omega R, top point moves at 2 v_cm, and bottom contact point has zero instantaneous velocity relative to the ground">
                <defs>
                  <marker id="rl-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--blue)"/></marker>
                  <marker id="rl-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1l8 4-8 4z" fill="var(--sn-green)"/></marker>
                </defs>
                <g font-family="Poppins, sans-serif" font-size="11.5" fill="currentColor">
                  <path d="M40 176h360" stroke="currentColor" stroke-opacity=".6" stroke-width="2"/>
                  <circle cx="190" cy="108" r="68" fill="var(--blue)" fill-opacity=".06" stroke="var(--blue)" stroke-width="2.2"/>
                  <circle cx="190" cy="108" r="4" fill="currentColor"/>
                  <!-- Rotation arrow -->
                  <path d="M168 62a50 50 0 0 1 56 12" fill="none" stroke="var(--sn-green)" stroke-width="2" marker-end="url(#rl-g)"/>
                  <text x="196" y="56" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13.5" fill="var(--sn-green)">&omega;</text>
                  <!-- Top point -->
                  <circle cx="190" cy="40" r="4.5" fill="var(--blue)"/>
                  <path d="M190 40h116" stroke="var(--blue)" stroke-width="2.5" marker-end="url(#rl-b)"/>
                  <text x="316" y="44" fill="var(--blue)" font-weight="600">v<tspan baseline-shift="sub" font-size="78%">top</tspan> = 2v<tspan baseline-shift="sub" font-size="78%">cm</tspan></text>
                  <!-- Centre -->
                  <path d="M190 108h58" stroke="var(--blue)" stroke-width="2.5" marker-end="url(#rl-b)"/>
                  <text x="260" y="112" fill="var(--blue)" font-weight="600">v<tspan baseline-shift="sub" font-size="78%">cm</tspan> = &omega;R</text>
                  <!-- Contact point -->
                  <circle cx="190" cy="176" r="5" fill="var(--sn-red)"/>
                  <text x="190" y="198" text-anchor="middle" fill="var(--sn-red)" font-weight="600">Contact point: v = 0 (instantaneous)</text>
                  <!-- Radius -->
                  <path d="M190 108v68" stroke="currentColor" stroke-opacity=".4" stroke-width="1.3" stroke-dasharray="4 3"/>
                  <text x="180" y="146" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="13">R</text>
                  <!-- Summary box -->
                  <rect x="424" y="40" width="200" height="132" rx="12" class="diag-mid"/>
                  <text x="442" y="68" font-weight="600" fill="var(--blue)">Rolling constraint</text>
                  <text x="442" y="96" font-size="11.5">v<tspan baseline-shift="sub" font-size="78%">cm</tspan> = &omega;R &nbsp;and&nbsp; a<tspan baseline-shift="sub" font-size="78%">cm</tspan> = &alpha;R</text>
                  <text x="442" y="124" font-size="11.5">Total KE = &frac12;mv<tspan baseline-shift="sub" font-size="78%">cm</tspan>&sup2; + &frac12;I<tspan baseline-shift="sub" font-size="78%">cm</tspan>&omega;&sup2;</text>
                  <text x="442" y="148" font-size="10.5" opacity=".82">No slipping on fixed ground.</text>
                </g>
              </svg>""",
        "In pure rolling without slipping over stationary ground, translational speed v_cm equals ωR, so the contact point is momentarily at rest while the top moves at 2v_cm.",
    ),
}

# Merge modular Phase 3 (Physics), Phase 4 (Chemistry) and Phase 5 (Mathematics) batch diagrams cleanly.
for _mod_name, _attr in (
    ("diagrams_batch_a", "BATCH_A_DIAGRAMS"),
    ("diagrams_batch_b", "BATCH_B_DIAGRAMS"),
    ("diagrams_batch_c", "BATCH_C_DIAGRAMS"),
    ("diagrams_batch_d", "BATCH_D_DIAGRAMS"),
    ("diagrams_chem_a", "CHEM_A_DIAGRAMS"),
    ("diagrams_chem_b", "CHEM_B_DIAGRAMS"),
    ("diagrams_chem_c", "CHEM_C_DIAGRAMS"),
    ("diagrams_chem_d", "CHEM_D_DIAGRAMS"),
    ("diagrams_math_a", "MATH_A_DIAGRAMS"),
    ("diagrams_math_b", "MATH_B_DIAGRAMS"),
    ("diagrams_math_c", "MATH_C_DIAGRAMS"),
    ("diagrams_math_d", "MATH_D_DIAGRAMS"),
    ("diagrams_bio_a", "BIO_A_DIAGRAMS"),
    ("diagrams_bio_b", "BIO_B_DIAGRAMS"),
    ("diagrams_bio_c", "BIO_C_DIAGRAMS"),
    ("diagrams_bio_d", "BIO_D_DIAGRAMS"),
):
    try:
        _mod = __import__(_mod_name)
        DIAGRAMS.update(getattr(_mod, _attr))
    except ImportError:
        pass
