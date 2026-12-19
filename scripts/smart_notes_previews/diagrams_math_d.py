"""Modular SVG diagrams for SmartPrep Phase 5 Batch D Mathematics (Ch 14)."""

from __future__ import annotations

MATH_D_DIAGRAMS: dict[str, tuple[str, str]] = {
    "math_prob_tree": (
        """<svg viewBox="0 0 640 206" role="img" aria-label="Probability tree diagram for Bayes theorem worked example: uniform choice between Bag I (probability 1/2, containing 3 red and 2 blue balls) and Bag II (probability 1/2, containing 1 red and 4 blue balls), showing joint branch products summing to 1, total probability P(Red) equals 4/10, and posterior P(Bag I given Red) equals 3/4">
                <g font-family="Poppins, sans-serif" font-size="10" fill="currentColor">
                  <rect x="12" y="12" width="438" height="182" rx="12" class="diag-out"/>
                  <text x="231" y="30" text-anchor="middle" font-weight="600" fill="var(--blue)">Partition &amp; conditional branches (joint probabilities sum to 1)</text>
                  <!-- First level edges -->
                  <line x1="78" y1="106" x2="150" y2="62" stroke="currentColor" stroke-opacity=".55" stroke-width="1.8"/>
                  <line x1="78" y1="106" x2="150" y2="150" stroke="currentColor" stroke-opacity=".55" stroke-width="1.8"/>
                  <!-- Second level edges -->
                  <line x1="234" y1="62" x2="314" y2="46" stroke="var(--sn-green)" stroke-width="2.2"/>
                  <line x1="234" y1="62" x2="314" y2="82" stroke="currentColor" stroke-opacity=".42" stroke-width="1.5"/>
                  <line x1="234" y1="150" x2="314" y2="132" stroke="var(--blue)" stroke-width="2.2"/>
                  <line x1="234" y1="150" x2="314" y2="168" stroke="currentColor" stroke-opacity=".42" stroke-width="1.5"/>
                  <!-- Root node -->
                  <rect x="24" y="92" width="54" height="28" rx="7" class="diag-mid"/>
                  <text x="51" y="110" text-anchor="middle" font-size="9.2" font-weight="700">Start</text>
                  <!-- Branch 1 labels -->
                  <text x="108" y="75" text-anchor="middle" font-size="9.2" font-weight="600">&frac12;</text>
                  <text x="108" y="143" text-anchor="middle" font-size="9.2" font-weight="600">&frac12;</text>
                  <!-- Bag nodes -->
                  <rect x="150" y="46" width="84" height="32" rx="8" class="diag-mid"/>
                  <text x="192" y="60" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--blue)">Bag I (B&#8321;)</text>
                  <text x="192" y="72" text-anchor="middle" font-size="8.2" opacity=".82">3 Red, 2 Blue</text>
                  <rect x="150" y="134" width="84" height="32" rx="8" class="diag-mid"/>
                  <text x="192" y="148" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--blue)">Bag II (B&#8322;)</text>
                  <text x="192" y="160" text-anchor="middle" font-size="8.2" opacity=".82">1 Red, 4 Blue</text>
                  <!-- Second edge probabilities -->
                  <text x="274" y="47" text-anchor="middle" font-size="8.8" fill="var(--sn-green)" font-weight="600">R: 3/5</text>
                  <text x="274" y="85" text-anchor="middle" font-size="8.6" opacity=".76">B: 2/5</text>
                  <text x="274" y="132" text-anchor="middle" font-size="8.8" fill="var(--blue)" font-weight="600">R: 1/5</text>
                  <text x="274" y="172" text-anchor="middle" font-size="8.6" opacity=".76">B: 4/5</text>
                  <!-- Joint leaf boxes -->
                  <rect x="316" y="34" width="122" height="24" rx="6" fill="var(--sn-green)" fill-opacity=".16" stroke="var(--sn-green)" stroke-width="1.2"/>
                  <text x="377" y="50" text-anchor="middle" font-size="9.1" font-weight="700" fill="var(--sn-green)">P(B&#8321;&cap;R) = 3/10</text>
                  <text x="377" y="86" text-anchor="middle" font-size="8.9" opacity=".78">P(B&#8321;&cap;B) = 2/10</text>
                  <rect x="316" y="120" width="122" height="24" rx="6" fill="var(--blue)" fill-opacity=".14" stroke="var(--blue)" stroke-width="1.2"/>
                  <text x="377" y="136" text-anchor="middle" font-size="9.1" font-weight="700" fill="var(--blue)">P(B&#8322;&cap;R) = 1/10</text>
                  <text x="377" y="172" text-anchor="middle" font-size="8.9" opacity=".78">P(B&#8322;&cap;B) = 4/10</text>
                  <!-- Right Bayes panel -->
                  <rect x="462" y="12" width="166" height="182" rx="12" class="diag-mid"/>
                  <text x="545" y="35" text-anchor="middle" font-weight="700" fill="var(--blue)">Bayes&prime; Update</text>
                  <text x="545" y="59" text-anchor="middle" font-size="9.1" font-weight="600">Total P(Red)</text>
                  <text x="545" y="76" text-anchor="middle" font-size="9.8" font-weight="700">3/10 + 1/10 = 4/10</text>
                  <line x1="482" y1="92" x2="608" y2="92" stroke="currentColor" stroke-opacity=".22"/>
                  <text x="545" y="114" text-anchor="middle" font-size="9.1" font-weight="600">Posterior P(B&#8321; | R)</text>
                  <text x="545" y="134" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--sn-green)">(3/10) / (4/10) = 3/4</text>
                  <text x="545" y="156" text-anchor="middle" font-size="8.4" opacity=".82">Check: P(B&#8322; | R) = 1/4</text>
                  <text x="545" y="176" text-anchor="middle" font-size="8.6" font-weight="600">Sum: 3/4 + 1/4 = 1</text>
                </g>
              </svg>""",
        "Multiply along a branch for joint probability P(Bᵢ ∩ R), sum matching outcomes for Total Probability P(R) = 4/10, then divide the target branch by that sum to get Bayes' posterior P(B₁ | R) = 3/4.",
    ),
}
