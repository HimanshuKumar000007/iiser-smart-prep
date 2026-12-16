"""Modular SVG diagrams for SmartPrep Phase 4 Batch C Chemistry (Ch 11–12)."""

from __future__ import annotations

CHEM_C_DIAGRAMS: dict[str, tuple[str, str]] = {
    "chem_df_contraction": (
        """<svg viewBox="0 0 640 198" role="img" aria-label="Atomic radii chart comparing 4d series zirconium and 5d series hafnium showing how lanthanoid contraction from poor 4f shielding makes 4d and 5d radii nearly identical despite an extra shell, alongside transition metal spin-only magnetic moment formula">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Left panel: Radius Zr vs Hf (schematic bar comparison) -->
                  <rect x="12" y="14" width="336" height="170" rx="12" class="diag-out"/>
                  <text x="180" y="34" text-anchor="middle" font-weight="600" fill="var(--blue)">Effect of lanthanoid contraction (pm)</text>
                  <path d="M52 150V52M52 150h272" stroke="currentColor" stroke-width="1.4"/>
                  <!-- 3d Ti (147), 4d Zr (160), 5d Hf (159) -->
                  <rect x="86" y="76" width="44" height="74" rx="4" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.6"/>
                  <text x="108" y="70" text-anchor="middle" font-size="10" font-weight="600">147</text>
                  <text x="108" y="168" text-anchor="middle" font-size="10" font-weight="600">Ti (3d)</text>
                  <rect x="158" y="64" width="44" height="86" rx="4" fill="var(--blue)" fill-opacity=".25" stroke="var(--blue)" stroke-width="1.8"/>
                  <text x="180" y="58" text-anchor="middle" font-size="10" font-weight="600" fill="var(--blue)">160</text>
                  <text x="180" y="168" text-anchor="middle" font-size="10" font-weight="600" fill="var(--blue)">Zr (4d)</text>
                  <rect x="230" y="65" width="44" height="85" rx="4" fill="var(--sn-green)" fill-opacity=".25" stroke="var(--sn-green)" stroke-width="1.8"/>
                  <text x="252" y="58" text-anchor="middle" font-size="10" font-weight="600" fill="var(--sn-green)">159</text>
                  <text x="252" y="168" text-anchor="middle" font-size="10" font-weight="600" fill="var(--sn-green)">Hf (5d)</text>
                  <path d="M180 48h72" stroke="var(--sn-red)" stroke-width="1.4" stroke-dasharray="3 2"/>
                  <text x="216" y="45" text-anchor="middle" font-size="8.8" fill="var(--sn-red)" font-weight="600">Zr &approx; Hf</text>
                  <!-- Right panel: Why? -->
                  <rect x="364" y="14" width="264" height="170" rx="12" class="diag-mid"/>
                  <text x="496" y="44" text-anchor="middle" font-weight="600" fill="var(--blue)">Key d- &amp; f-block rules</text>
                  <text x="382" y="74" font-size="10.4">&bull; 4f shielding is very poor &rarr; Z<tspan baseline-shift="sub" font-size="78%">eff</tspan> &uarr;</text>
                  <text x="382" y="98" font-size="10.4">&bull; 4d &amp; 5d twins (Zr/Hf, Nb/Ta)</text>
                  <text x="394" y="114" font-size="10" opacity=".82">share nearly identical radii.</text>
                  <text x="382" y="140" font-size="10.6" font-weight="600" fill="var(--sn-green)">&mu; = &radic;[n(n + 2)] BM</text>
                  <text x="382" y="160" font-size="9.6" opacity=".8">Spin-only (n = unpaired d e&minus;)</text>
                </g>
              </svg>""",
        "Adding 14 poorly shielding 4f electrons across the lanthanoids pulls the 5d shells inward—making Zr (4d, 160 pm) and Hf (5d, 159 pm) almost identical in size and hard to separate chemically.",
    ),
    "chem_cft_octahedral": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Octahedral crystal field splitting diagram showing five degenerate d orbitals splitting into a lower triply degenerate t_2g set at minus 0.4 Delta_o and an upper doubly degenerate e_g set at plus 0.6 Delta_o separated by crystal field splitting energy Delta_o">
                <g font-family="Poppins, sans-serif" font-size="10.8" fill="currentColor">
                  <!-- Free ion / spherical barycentre -->
                  <path d="M56 108h118" stroke="currentColor" stroke-width="2.2"/>
                  <text x="115" y="128" text-anchor="middle" font-size="10" opacity=".84">5 degenerate d orbitals</text>
                  <text x="115" y="142" text-anchor="middle" font-size="9.4" opacity=".76">(average energy = 0)</text>
                  <!-- Dashed barycentre -->
                  <path d="M174 108h266" stroke="currentColor" stroke-opacity=".35" stroke-width="1.3" stroke-dasharray="4 4"/>
                  <!-- e_g upper (2 orbitals: dx2-y2, dz2) -->
                  <path d="M266 54h40M318 54h40" stroke="var(--sn-red)" stroke-width="3"/>
                  <text x="312" y="42" text-anchor="middle" font-weight="700" fill="var(--sn-red)">e<tspan baseline-shift="sub" font-size="78%">g</tspan> (d<tspan baseline-shift="sub" font-size="75%">x&sup2;&minus;y&sup2;</tspan>, d<tspan baseline-shift="sub" font-size="75%">z&sup2;</tspan>)</text>
                  <text x="372" y="58" font-size="10" fill="var(--sn-red)" font-weight="600">+0.6 &Delta;<tspan baseline-shift="sub" font-size="78%">o</tspan></text>
                  <!-- t_2g lower (3 orbitals: dxy, dyz, dxz) -->
                  <path d="M242 144h36M294 144h36M346 144h36" stroke="var(--sn-green)" stroke-width="3"/>
                  <text x="312" y="166" text-anchor="middle" font-weight="700" fill="var(--sn-green)">t<tspan baseline-shift="sub" font-size="78%">2g</tspan> (d<tspan baseline-shift="sub" font-size="75%">xy</tspan>, d<tspan baseline-shift="sub" font-size="75%">yz</tspan>, d<tspan baseline-shift="sub" font-size="75%">xz</tspan>)</text>
                  <text x="386" y="148" font-size="10" fill="var(--sn-green)" font-weight="600">&minus;0.4 &Delta;<tspan baseline-shift="sub" font-size="78%">o</tspan></text>
                  <!-- Split connectors -->
                  <path d="M174 108L264 54M174 108L240 144" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="3 3"/>
                  <!-- Delta_o bracket -->
                  <path d="M446 54v90" stroke="var(--blue)" stroke-width="1.8"/>
                  <path d="M440 54h12M440 144h12" stroke="var(--blue)" stroke-width="1.5"/>
                  <text x="456" y="104" font-weight="700" fill="var(--blue)">&Delta;<tspan baseline-shift="sub" font-size="78%">o</tspan></text>
                  <!-- Right rule box -->
                  <rect x="484" y="34" width="144" height="138" rx="12" class="diag-mid"/>
                  <text x="556" y="60" text-anchor="middle" font-weight="600" fill="var(--blue)">Spin-state rule</text>
                  <text x="496" y="88" font-size="9.6">&Delta;<tspan baseline-shift="sub" font-size="78%">o</tspan> &lt; P (weak ligand):</text>
                  <text x="496" y="104" font-size="9.6" opacity=".84">High-spin (t<tspan baseline-shift="sub" font-size="75%">2g</tspan>&sup3; e<tspan baseline-shift="sub" font-size="75%">g</tspan>&sup1;)</text>
                  <text x="496" y="130" font-size="9.6">&Delta;<tspan baseline-shift="sub" font-size="78%">o</tspan> &gt; P (strong ligand):</text>
                  <text x="496" y="146" font-size="9.6" opacity=".84">Low-spin (t<tspan baseline-shift="sub" font-size="75%">2g</tspan>&#8308; e<tspan baseline-shift="sub" font-size="75%">g</tspan>&#8304;)</text>
                  <text x="320" y="194" text-anchor="middle" font-size="10" opacity=".82">CFSE = (&minus;0.4 x + 0.6 y) &Delta;<tspan baseline-shift="sub" font-size="78%">o</tspan> (+ n<tspan baseline-shift="sub" font-size="78%">p</tspan>P) &nbsp;|&nbsp; Ligands on &plusmn;x, &plusmn;y, &plusmn;z axes repel e<tspan baseline-shift="sub" font-size="78%">g</tspan> most.</text>
                </g>
              </svg>""",
        "In an octahedral field, ligands approach directly along the x, y and z axes, raising e_g (d_{x²−y²}, d_{z²}) by +0.6 Δ_o and lowering t_{2g} (d_{xy}, d_{yz}, d_{xz}) by −0.4 Δ_o. Notice the energy barycentre stays zero: 2(+0.6) + 3(−0.4) = 0.",
    ),
}
