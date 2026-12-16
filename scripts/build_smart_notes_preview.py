"""Build an allowlisted static public preview page for a SmartPrep chapter.

Only explicitly allowlisted preview fields from scripts/smart_notes_previews/*.allowlist.json
are rendered into frontend/. Full dashboard datasets under frontend/src/ are never bundled
or copied into public static files.
"""

from __future__ import annotations

import html
import json
import pathlib
import sys

ROOT = pathlib.Path(r"C:\Users\human\.codex\worktrees\smartprep-v3\IISER_MISSION_MILLIONAIRE_AT_THE_AGE_OF_22")
ALLOWLIST_PATH = ROOT / "scripts" / "smart_notes_previews" / "phy_units.allowlist.json"


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def verify_sources(spec: dict) -> None:
    manifest = spec["sourceManifest"]
    ch_path = ROOT / manifest["chapterDataFile"]
    fv_path = ROOT / manifest["formulaVaultFile"]
    if not ch_path.is_file() or not fv_path.is_file():
        raise FileNotFoundError(f"Missing verified source files: {ch_path}, {fv_path}")
    ch_text = ch_path.read_text(encoding="utf-8")
    fv_text = fv_path.read_text(encoding="utf-8")

    # Sanity-verify allowlisted anchors exist in real maintainable source.
    assert "Units and Measurements" in ch_text
    assert "cc2_1" in ch_text
    assert "van der Waals Equation Constants" in ch_text
    assert "SI_BASE_QUANTITIES" in fv_text
    assert "Round-Half-to-Even" in fv_text

    # Ensure no full source payload is accidentally embedded.
    out_bytes_estimate = len(json.dumps(spec))
    assert out_bytes_estimate < 16_000, f"Allowlist payload too large ({out_bytes_estimate} bytes)"


def render_html(spec: dict) -> str:
    canonical = esc(spec["canonicalUrl"])
    title = esc(spec["pageTitle"])
    desc = esc(spec["metaDescription"])
    ch_title = esc(spec["title"])
    ch_id = esc(spec["chapterId"])
    login_url = esc(spec["access"]["loginRedirectUrl"])
    dash_url = esc(spec["access"]["dashboardChapterUrl"])

    outcomes_html = "\n".join(f"            <li>{esc(item)}</li>" for item in spec["outcomes"])
    highlights_html = "\n".join(
        f'            <li><strong>{esc(h["label"])}:</strong> {esc(h["text"])}</li>'
        for h in spec["revisionHighlights"]
    )
    mistakes_html = "\n".join(
        f'            <li><strong>{esc(m["title"])}.</strong> {esc(m["detail"])}</li>'
        for m in spec["commonMistakes"]
    )
    formulas_html = "\n".join(
        f"""            <div class="ch-formula-row">
              <dt>{esc(f["name"])}</dt>
              <dd class="ch-eq">{esc(f["expression"])}</dd>
              <dd class="ch-meta"><span>{esc(f["variables"])}</span> <em>{esc(f["condition"])}</em></dd>
            </div>"""
        for f in spec["formulas"]
    )
    dim_rows_html = "\n".join(
        f"""              <tr>
                <th scope="row">{esc(r["quantity"])}</th>
                <td class="ch-mono">{esc(r["dimension"])}</td>
                <td>{esc(r["unit"])}</td>
              </tr>"""
        for r in spec["dimensionTable"]
    )
    steps_html = "\n".join(f"            <li>{esc(s)}</li>" for s in spec["workedExample"]["steps"])
    options_html = "\n".join(
        f'              <button type="button" value="{esc(o["value"])}">{esc(o["label"])}</button>'
        for o in spec["practiceQuestion"]["options"]
    )
    related_html = "\n".join(
        f'            <li><a href="{esc(r["href"])}"><span>{esc(r["label"])}<small>{esc(r["desc"])}</small></span><svg aria-hidden="true"><use href="#sp-arrow"/></svg></a></li>'
        for r in spec["relatedLinks"]
    )

    feedback_json = json.dumps(spec["practiceQuestion"]["feedback"], ensure_ascii=False)
    correct_key = json.dumps(spec["practiceQuestion"]["correct"])

    ld_graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": f"{spec['canonicalUrl']}#article",
                "headline": "Units, Measurements and Error Analysis – IAT Physics Notes",
                "description": spec["metaDescription"],
                "inLanguage": "en-IN",
                "datePublished": spec["datePublished"],
                "dateModified": spec["dateModified"],
                "author": {
                    "@type": "Organization",
                    "name": "IISER SmartPrep Editorial Team",
                    "url": "https://iisersmartprep.space/about",
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "IISER SmartPrep",
                    "url": "https://iisersmartprep.space/",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://iisersmartprep.space/apple-touch-icon.png",
                        "width": 180,
                        "height": 180,
                    },
                },
                "image": "https://iisersmartprep.space/assets/smart-notes-og.jpg",
                "educationalLevel": spec["classLevel"],
                "isAccessibleForFree": True,
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": spec["canonicalUrl"],
                },
            },
            {
                "@type": "BreadcrumbList",
                "@id": f"{spec['canonicalUrl']}#breadcrumbs",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "IISER SmartPrep", "item": "https://iisersmartprep.space/"},
                    {"@type": "ListItem", "position": 2, "name": "Smart Notes", "item": "https://iisersmartprep.space/smart_notes/smart_notes_home"},
                    {"@type": "ListItem", "position": 3, "name": "Physics", "item": "https://iisersmartprep.space/smart_notes/smart_notes_home#physics"},
                    {"@type": "ListItem", "position": 4, "name": spec["title"], "item": spec["canonicalUrl"]},
                ],
            },
        ],
    }
    ld_json = json.dumps(ld_graph, indent=2, ensure_ascii=False)

    return f"""<!doctype html>
<html class="sp-home light" lang="en" data-type="software">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="/favicon-96x96.png" type="image/png" />
    <script>
      (() => {{
        const root = document.documentElement;
        let saved;
        try {{ saved = localStorage.getItem('theme'); }} catch {{}}
        const theme = saved === 'dark' ? 'dark' : 'light';
        root.classList.toggle('light', theme === 'light');
        root.classList.toggle('dark', theme === 'dark');
        root.dataset.theme = theme === 'light' ? 'light_homepage' : 'dark_premium';
      }})();
    </script>
    <title>{title}</title>
    <meta name="description" content="{desc}" />
    <meta name="author" content="IISER SmartPrep Editorial Team" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="{canonical}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="IISER SmartPrep" />
    <meta property="og:title" content="{title}" />
    <meta property="og:description" content="{desc}" />
    <meta property="og:url" content="{canonical}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:image" content="https://iisersmartprep.space/assets/smart-notes-og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="{title}" />
    <meta name="twitter:description" content="{desc}" />
    <meta name="twitter:image" content="https://iisersmartprep.space/assets/smart-notes-og.jpg" />
    <script type="application/ld+json">
{ld_json}
    </script>
    <link rel="preload" href="/assets/fonts/poppins-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/assets/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/assets/fonts/instrument-serif-italic.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/assets/css/smart-notes-shell.css" />
    <link rel="stylesheet" href="/assets/css/smart-notes.css" />
    <script defer src="/config.js"></script>
  </head>
  <body id="top">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <svg class="sp-symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="sp-mark" viewBox="0 0 32 32">
          <path d="M14 1.6a4 4 0 0 1 4 0l10 5.7a4 4 0 0 1 2 3.5v10.4a4 4 0 0 1-2 3.5l-10 5.7a4 4 0 0 1-4 0l-10-5.7a4 4 0 0 1-2-3.5V10.8a4 4 0 0 1 2-3.5z" fill="currentColor" stroke="none"/>
          <path d="M6 12q6-.4 10 3.3Q20 11.6 26 12v9q-6-.5-10 3-4-3.5-10-3Z" fill="#fff" stroke="none"/>
          <path d="M16 16v7" stroke="currentColor" stroke-width="1.5"/>
          <path d="M16 4q.7 4 4.5 4.5Q16.7 9 16 13q-.7-4-4.5-4.5Q15.3 8 16 4Z" stroke="none" fill="#fff"/>
        </symbol>
        <symbol id="sp-arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
        <symbol id="sp-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
      </defs>
    </svg>

    <header class="masthead">
      <div class="sp-head sp-wrap">
        <a class="sp-brand" href="/"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></a>
        <a class="sp-login sp-mobile" href="/login">Log in</a>
        <div class="sp-nav-simple">
          <a href="/smart_notes/smart_notes_home">Smart Notes</a>
          <a href="/mock_test/full_mock_test_homepage">Mock Tests</a>
          <a href="/pyqs/pyq">PYQs</a>
          <a href="/news/iiser-iat-formula-sheet">Formula Sheet</a>
          <div class="sp-actions">
            <button class="sp-icon" id="themeToggleBtn" type="button" aria-label="Switch to dark theme">
              <svg class="sp-moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.8 14.2A8.8 8.8 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z"/></svg>
              <svg class="sp-sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>
            </button>
            <a class="sp-login" href="/login">Log in</a>
          </div>
        </div>
      </div>
    </header>

    <main id="main-content" tabindex="-1">
      <section class="ch-hero" aria-labelledby="chapter-title">
        <div class="sp-wrap ch-hero-inner">
          <nav class="ch-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span>
            <a href="/smart_notes/smart_notes_home">Smart Notes</a><span aria-hidden="true">/</span>
            <a href="/smart_notes/smart_notes_home#physics">Physics</a><span aria-hidden="true">/</span>
            <span aria-current="page">{ch_title}</span>
          </nav>
          <p class="edition">Physics &middot; Class 11 &middot; <span>IAT 2027</span></p>
          <h1 id="chapter-title">Units, Measurements <span><em>&amp; Error Analysis</em></span></h1>
          <p class="lead">{esc(spec["intro"])}</p>
          <div class="sp-ctas">
            <a class="sp-button" data-complete-lesson="{ch_id}" href="{login_url}" rel="nofollow">Open complete lesson <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            <a class="text-link" href="#practice-check">Try practice question <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          </div>
          <p class="start-note"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12l6 6L21 6"/></svg>Free public revision preview. Sign in to unlock the full interactive chapter (first Physics lesson is free).</p>
        </div>
      </section>

      <div class="sp-wrap ch-layout">
        <aside class="ch-toc" aria-label="On this page">
          <p class="kicker">Chapter guide</p>
          <ol>
            <li><a href="#outcomes">What you&rsquo;ll revise</a></li>
            <li><a href="#core-concept">Dimensional homogeneity</a></li>
            <li><a href="#revision-notes">Key revision points</a></li>
            <li><a href="#formulas">Essential formulas</a></li>
            <li><a href="#dimensions-table">Frequent dimensions</a></li>
            <li><a href="#worked-example">Worked example</a></li>
            <li><a href="#practice-check">Practice question</a></li>
            <li><a href="#full-lesson">Complete lesson</a></li>
          </ol>
        </aside>

        <article class="ch-body">
          <section id="outcomes" class="ch-section" aria-labelledby="outcomes-h">
            <h2 id="outcomes-h">What you&rsquo;ll revise</h2>
            <ul class="ch-checklist">
{outcomes_html}
            </ul>
          </section>

          <section id="core-concept" class="ch-section" aria-labelledby="core-h">
            <p class="kicker">{esc(spec["coreConcept"]["eyebrow"])}</p>
            <h2 id="core-h">{esc(spec["coreConcept"]["heading"])}</h2>
            <p>{esc(spec["coreConcept"]["summary"])}</p>

            <figure class="ch-diagram">
              <svg viewBox="0 0 640 216" role="img" aria-label="Diagram showing how base dimensions mass M, length L and time T combine to form force, energy and pressure">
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
              </svg>
              <figcaption>Base dimensions [M], [L] and [T] build every mechanical quantity. Check both sides of any formula term by term before substituting numbers.</figcaption>
            </figure>

            <div class="ch-callout">
              <h3>{esc(spec["coreConcept"]["principleTitle"])}</h3>
              <p>{esc(spec["coreConcept"]["principleText"])}</p>
              <p class="ch-note"><strong>Limitation:</strong> {esc(spec["coreConcept"]["limitation"])}</p>
            </div>
          </section>

          <section id="revision-notes" class="ch-section" aria-labelledby="revise-h">
            <h2 id="revise-h">Key revision points &amp; common mistakes</h2>
            <ul class="ch-points">
{highlights_html}
            </ul>
            <h3>Common exam mistakes to avoid</h3>
            <ul class="ch-traps">
{mistakes_html}
            </ul>
          </section>

          <section id="formulas" class="ch-section" aria-labelledby="formulas-h">
            <h2 id="formulas-h">Essential formulas</h2>
            <dl class="ch-formulas">
{formulas_html}
            </dl>
          </section>

          <section id="dimensions-table" class="ch-section" aria-labelledby="dim-h">
            <h2 id="dim-h">High-frequency dimensional formulae</h2>
            <div class="ch-table-wrap">
              <table class="ch-table">
                <thead>
                  <tr>
                    <th scope="col">Physical quantity</th>
                    <th scope="col">Dimension</th>
                    <th scope="col">SI unit</th>
                  </tr>
                </thead>
                <tbody>
{dim_rows_html}
                </tbody>
              </table>
            </div>
          </section>

          <section id="worked-example" class="ch-section" aria-labelledby="ex-h">
            <p class="kicker">{esc(spec["workedExample"]["tag"])}</p>
            <h2 id="ex-h">{esc(spec["workedExample"]["title"])}</h2>
            <p>{esc(spec["workedExample"]["problem"])}</p>
            <ol class="ch-steps">
{steps_html}
            </ol>
            <p class="ch-answer"><strong>Answer:</strong> {esc(spec["workedExample"]["answer"])}</p>
          </section>

          <section id="practice-check" class="ch-section ch-quiz" aria-labelledby="quiz-h">
            <p class="kicker">Check your understanding</p>
            <h2 id="quiz-h">Sample IAT concept check</h2>
            <p id="ch-q-prompt">{esc(spec["practiceQuestion"]["prompt"])}</p>
            <div class="sn-answers ch-answers" role="group" aria-labelledby="ch-q-prompt">
{options_html}
            </div>
            <p id="ch-q-feedback" role="status">Select an option to check your reasoning. No sign-in required.</p>
          </section>

          <section id="full-lesson" class="ch-section ch-cta-box" aria-labelledby="cta-h">
            <p class="kicker">Inside the SmartPrep Dashboard</p>
            <h2 id="cta-h">Continue with the complete interactive lesson</h2>
            <p>This public page is a concise revision preview. Inside your dashboard, <strong>Units and Measurements</strong> includes the full 5-module Detailed Read, interactive Vernier calliper and screw gauge simulators, the Formula Vault, a 30-branch Concept Map and a scored chapter quiz.</p>
            <div class="sp-ctas">
              <a class="sp-button" data-complete-lesson="{ch_id}" href="{login_url}" rel="nofollow">Open complete lesson <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
              <a class="text-link" href="/smart_notes/smart_notes_home#chapters">Browse all chapters <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
            <p class="ch-note">Units and Measurements is the first Physics chapter, so it is free to open after signing in. Other chapters may require a Pro Pass.</p>
          </section>

          <section class="ch-section" aria-labelledby="related-h">
            <h2 id="related-h">Related chapters &amp; resources</h2>
            <ul class="sn-links ch-related">
{related_html}
            </ul>
          </section>
        </article>
      </div>
    </main>

    <footer class="sp-footer">
      <div class="sp-wrap">
        <div class="foot-legal">
          <p>&copy; 2026 IISER SmartPrep. Independent IAT preparation platform; not officially affiliated with any IISER.</p>
          <p><a href="/smart_notes/smart_notes_home">Smart Notes library</a> &middot; <a href="/about">Editorial methodology</a> &middot; <a href="/contact-us">Report a correction</a></p>
          <a href="#top">Back to top &uarr;</a>
        </div>
      </div>
    </footer>

    <script>
      (() => {{
        const root = document.documentElement;
        const theme = document.getElementById('themeToggleBtn');
        if (theme) {{
          const sync = () => theme.setAttribute('aria-label', 'Switch to ' + (root.classList.contains('dark') ? 'light' : 'dark') + ' theme');
          sync();
          theme.addEventListener('click', () => {{
            const dark = root.classList.toggle('dark');
            root.classList.toggle('light', !dark);
            root.dataset.theme = dark ? 'dark_premium' : 'light_homepage';
            sync();
            try {{ localStorage.setItem('theme', dark ? 'dark' : 'light'); }} catch {{}}
          }});
        }}
        let signedIn = false;
        try {{
          const token = localStorage.getItem('IAT_TOKEN')?.trim();
          signedIn = Boolean(token && token !== 'null' && token !== 'undefined');
        }} catch {{}}
        if (signedIn) {{
          document.querySelectorAll('[data-complete-lesson]').forEach(a => {{
            a.href = '{dash_url}';
          }});
          document.querySelectorAll('.sp-login').forEach(a => {{
            a.href = '/dashboard-react/';
            a.textContent = 'Dashboard';
          }});
        }}
        const btns = [...document.querySelectorAll('.ch-answers button')];
        const fb = document.getElementById('ch-q-feedback');
        const map = {feedback_json};
        const correct = {correct_key};
        btns.forEach(btn => btn.addEventListener('click', () => {{
          btns.forEach(b => {{
            b.setAttribute('aria-pressed', String(b === btn));
            b.dataset.state = b === btn ? (b.value === correct ? 'correct' : 'wrong') : '';
          }});
          fb.textContent = map[btn.value];
          fb.dataset.state = btn.value === correct ? 'correct' : 'wrong';
          if (typeof window.gtag === 'function') {{
            window.gtag('event', 'answer_sample_question', {{ chapter_id: '{ch_id}', is_correct: btn.value === correct }});
          }}
        }}));
      }})();
    </script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag() {{ window.dataLayer.push(arguments); }}
      gtag('js', new Date());
      gtag('config', 'G-WHHM4FTNHG', {{ send_page_view: false }});
      gtag('event', 'page_view', {{ page_title: document.title, page_location: location.href, content_type: 'smart_notes_preview' }});
    </script>
  </body>
</html>
"""


def main() -> int:
    spec = json.loads(ALLOWLIST_PATH.read_text(encoding="utf-8"))
    verify_sources(spec)
    html_out = render_html(spec)
    out_path = ROOT / spec["outputFile"]
    out_path.write_text(html_out, encoding="utf-8")
    words = len(html.unescape(html_out).split())
    print(f"Generated {out_path} ({len(html_out.encode('utf-8'))} bytes, ~{words} raw tokens)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
