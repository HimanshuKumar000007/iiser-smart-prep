"""Build allowlisted static public preview pages for SmartPrep chapters.

Only explicitly allowlisted preview fields from scripts/smart_notes_previews/*.allowlist.json
are rendered into frontend/. Full dashboard datasets under frontend/src/ are never bundled
or copied into public static files.

Usage:
    python scripts/build_smart_notes_preview.py --spec scripts/smart_notes_previews/phy_motion_straight.allowlist.json
    python scripts/build_smart_notes_preview.py --all
"""

from __future__ import annotations

import argparse
import html
import json
import pathlib
import re
import sys
from urllib.parse import unquote

ROOT = pathlib.Path(__file__).resolve().parent.parent
SPEC_DIR = pathlib.Path(__file__).resolve().parent / "smart_notes_previews"
sys.path.insert(0, str(SPEC_DIR))
from diagrams import DIAGRAMS  # noqa: E402

LESSONS_TS = ROOT / "frontend" / "src" / "data" / "lessons.ts"
FORBIDDEN_MARKERS = (
    "siDetailedReadData",
    "VAULT_ENTRIES",
    "quizQuestions",
    "OPENAI_",
    "RAZORPAY_",
    "SUPABASE_SERVICE",
)


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def validate_redirect(url: str) -> None:
    if url.startswith("/dashboard-react/"):
        return
    if url.startswith("/login?redirect="):
        target = url.split("redirect=", 1)[1]
        decoded = unquote(unquote(target))
        if re.search(r"https?://|//|javascript:|\\", decoded, re.I) or not decoded.startswith("/dashboard-react/"):
            raise ValueError(f"Unsafe redirect target: {url}")
        return
    raise ValueError(f"Disallowed CTA destination: {url}")


def verify_sources(spec: dict) -> None:
    cid = spec["chapterId"]
    if not re.fullmatch(r"(phy|chem|math|bio)_[a-z0-9_]+", cid):
        raise ValueError(f"Invalid chapterId: {cid}")

    lessons_text = LESSONS_TS.read_text(encoding="utf-8")
    valid_ids = set(re.findall(r"id:\s*'([^']+)'", lessons_text))
    if cid not in valid_ids:
        raise ValueError(f"chapterId '{cid}' not found in frontend/src/data/lessons.ts")

    out_file = spec["outputFile"].replace("\\", "/")
    if not out_file.startswith("frontend/smart_notes/subjects/") or ".." in out_file:
        raise ValueError(f"Refusing to write outside frontend/smart_notes/subjects/: {out_file}")

    canonical = spec["canonicalUrl"]
    if not canonical.startswith("https://iisersmartprep.space/smart_notes/subjects/"):
        raise ValueError(f"Invalid canonicalUrl: {canonical}")

    dash_url = spec["access"].get("dashboardUrl") or spec["access"].get("dashboardChapterUrl", "")
    validate_redirect(spec["access"]["loginRedirectUrl"])
    validate_redirect(dash_url)

    manifest = spec["sourceManifest"]
    ch_path = ROOT / manifest["chapterDataFile"]
    fv_path = ROOT / manifest["formulaVaultFile"]
    if not ch_path.is_file() or not fv_path.is_file():
        raise FileNotFoundError(f"Missing verified source files: {ch_path}, {fv_path}")
    ch_text = ch_path.read_text(encoding="utf-8")
    fv_text = fv_path.read_text(encoding="utf-8")
    combined_src = ch_text + "\n" + fv_text

    # Backwards compatible with phy_units.allowlist.json (no explicit sourceAnchors)
    anchors = manifest.get("sourceAnchors") or (
        ["Units and Measurements", "cc2_1", "van der Waals Equation Constants", "SI_BASE_QUANTITIES", "Round-Half-to-Even"]
        if cid == "phy_units"
        else []
    )
    if not anchors:
        raise ValueError(f"{cid}: sourceAnchors must be non-empty")
    for anchor in anchors:
        if anchor not in combined_src:
            raise AssertionError(f"{cid}: source anchor missing in maintainable source: {anchor!r}")

    # Mandatory content fields
    for key in ("pageTitle", "metaDescription", "title", "intro", "outcomes", "formulas", "practiceQuestion", "relatedLinks"):
        if not spec.get(key):
            raise ValueError(f"{cid}: missing mandatory field '{key}'")
    pq = spec["practiceQuestion"]
    if len(pq["options"]) != 4 or pq["correct"] not in {o["value"] for o in pq["options"]}:
        raise ValueError(f"{cid}: practiceQuestion must have 4 options and valid correct key")

    # Size & leakage guard
    raw_json = json.dumps(spec, ensure_ascii=False)
    if len(raw_json.encode("utf-8")) > 24_000:
        raise ValueError(f"{cid}: allowlist JSON exceeds 24 KB safety limit ({len(raw_json)} bytes)")
    for marker in FORBIDDEN_MARKERS:
        if marker in raw_json:
            raise ValueError(f"{cid}: forbidden private marker found in allowlist: {marker}")


def render_diagram(diag_id: str) -> str:
    svg, caption = DIAGRAMS[diag_id]
    return f"""            <figure class="ch-diagram">
              {svg}
              <figcaption>{esc(caption)}</figcaption>
            </figure>"""


def render_html(spec: dict) -> str:
    canonical = esc(spec["canonicalUrl"])
    title = esc(spec["pageTitle"])
    desc = esc(spec["metaDescription"])
    ch_title = esc(spec["title"])
    ch_id = esc(spec["chapterId"])
    subject = esc(spec.get("subject", "Physics"))
    class_level = esc(spec.get("classLevel", "Class 11"))
    login_url = esc(spec["access"]["loginRedirectUrl"])
    dash_url = esc(spec["access"].get("dashboardUrl") or spec["access"].get("dashboardChapterUrl", ""))
    cta_label = esc(spec["access"].get("ctaLabel", "Open complete lesson"))
    hero_h1_html = spec.get("heroHeadingHtml") or f"{esc(spec['title'])}"
    hero_note = esc(spec["access"].get("heroNote", "Free public revision preview. Sign in to explore the Smart Lessons library."))
    cta_copy_html = spec["access"].get(
        "ctaCopyHtml",
        f"This public page is a concise revision preview. Inside your dashboard, <strong>{ch_title}</strong> includes complete interactive lessons, Formula Vaults, Concept Maps and scored practice.",
    )
    cta_note = esc(spec["access"].get("ctaNote", "Access to full interactive chapters follows your SmartPrep account plan (first lesson per subject is free after sign-in)."))

    outcomes_html = "\n".join(f"            <li>{esc(item)}</li>" for item in spec["outcomes"])

    # Core concepts (supports 1 or 2 sections, backwards-compatible with single coreConcept)
    concepts = spec.get("coreConcepts") or [spec["coreConcept"]]
    concept_blocks = []
    for idx, c in enumerate(concepts):
        sec_id = "core-concept" if idx == 0 else f"core-concept-{idx + 1}"
        h_id = "core-h" if idx == 0 else f"core-h-{idx + 1}"
        diags = c.get("diagramIds") or ([c["diagramId"]] if c.get("diagramId") else [])
        if idx == 0 and not diags and spec["chapterId"] == "phy_units":
            diags = ["phy_units_dimensions"]
        diags_html = "\n".join(render_diagram(d) for d in diags)
        callout_html = ""
        if c.get("principleTitle"):
            lim_html = f'\n              <p class="ch-note"><strong>Limitation:</strong> {esc(c["limitation"])}</p>' if c.get("limitation") else ""
            callout_html = f"""
            <div class="ch-callout">
              <h3>{esc(c["principleTitle"])}</h3>
              <p>{esc(c["principleText"])}</p>{lim_html}
            </div>"""
        extra_paras = "\n".join(f"            <p>{esc(p)}</p>" for p in c.get("paragraphs", []))
        eyebrow = f'\n            <p class="kicker">{esc(c["eyebrow"])}</p>' if c.get("eyebrow") else ""
        concept_blocks.append(f"""          <section id="{sec_id}" class="ch-section" aria-labelledby="{h_id}">{eyebrow}
            <h2 id="{h_id}">{esc(c["heading"])}</h2>
            <p>{esc(c["summary"])}</p>
{extra_paras}
{diags_html}{callout_html}
          </section>""")
    concepts_html = "\n\n".join(concept_blocks)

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

    # Optional reference table (dimensionTable backwards compat + generic table)
    table_spec = spec.get("table")
    table_id = "reference-table"
    table_toc_label = "Reference table"
    if not table_spec and spec.get("dimensionTable"):
        table_id = "dimensions-table"
        table_toc_label = "Frequent dimensions"
        table_spec = {
            "heading": "High-frequency dimensional formulae",
            "columns": ["Physical quantity", "Dimension", "SI unit"],
            "rows": [[r["quantity"], r["dimension"], r["unit"]] for r in spec["dimensionTable"]],
            "monoCol": 1,
        }
    table_html = ""
    if table_spec:
        th_html = "\n".join(f'                    <th scope="col">{esc(col)}</th>' for col in table_spec["columns"])
        mono_idx = table_spec.get("monoCol", 1)
        tr_parts = []
        for row in table_spec["rows"]:
            cells = [f'                <th scope="row">{esc(row[0])}</th>']
            for ci, cell in enumerate(row[1:], start=1):
                cls = ' class="ch-mono"' if ci == mono_idx else ""
                cells.append(f"                <td{cls}>{esc(cell)}</td>")
            tr_parts.append("              <tr>\n" + "\n".join(cells) + "\n              </tr>")
        table_html = f"""
          <section id="{table_id}" class="ch-section" aria-labelledby="ref-h">
            <h2 id="ref-h">{esc(table_spec["heading"])}</h2>
            <div class="ch-table-wrap">
              <table class="ch-table">
                <thead>
                  <tr>
{th_html}
                  </tr>
                </thead>
                <tbody>
{chr(10).join(tr_parts)}
                </tbody>
              </table>
            </div>
          </section>"""

    # Worked examples (supports 1 or 2, backwards-compat with single workedExample)
    examples = spec.get("workedExamples") or [spec["workedExample"]]
    ex_blocks = []
    for ei, ex in enumerate(examples):
        sec_id = "worked-example" if ei == 0 else f"worked-example-{ei + 1}"
        h_id = "ex-h" if ei == 0 else f"ex-h-{ei + 1}"
        steps_html = "\n".join(f"            <li>{esc(s)}</li>" for s in ex["steps"])
        interp = f'\n            <p class="ch-note"><strong>Interpretation:</strong> {esc(ex["interpretation"])}</p>' if ex.get("interpretation") else ""
        ex_blocks.append(f"""          <section id="{sec_id}" class="ch-section" aria-labelledby="{h_id}">
            <p class="kicker">{esc(ex["tag"])}</p>
            <h2 id="{h_id}">{esc(ex["title"])}</h2>
            <p>{esc(ex["problem"])}</p>
            <ol class="ch-steps">
{steps_html}
            </ol>
            <p class="ch-answer"><strong>Answer:</strong> {esc(ex["answer"])}</p>{interp}
          </section>""")
    examples_html = "\n\n".join(ex_blocks)

    # TOC synced strictly with rendered sections
    toc_items = [
        ("#outcomes", "What you’ll revise"),
        ("#core-concept", concepts[0].get("tocLabel", "Core concept")),
    ]
    for idx, c in enumerate(concepts[1:], start=2):
        toc_items.append((f"#core-concept-{idx}", c.get("tocLabel", c["heading"])))
    toc_items.extend([
        ("#revision-notes", "Key revision points"),
        ("#formulas", "Essential formulas"),
    ])
    if table_spec:
        toc_items.append((f"#{table_id}", table_spec.get("tocLabel", table_toc_label)))
    toc_items.append(("#worked-example", "Worked example" if len(examples) == 1 else "Worked examples"))
    toc_items.extend([
        ("#practice-check", "Practice question"),
        ("#full-lesson", "Complete lesson"),
    ])
    toc_html = "\n".join(f'            <li><a href="{href}">{esc(label)}</a></li>' for href, label in toc_items)

    # Interactive practice question with select -> Check answer -> feedback + Reset (no premature reveal!)
    pq = spec["practiceQuestion"]
    options_html = "\n".join(
        f'              <button type="button" value="{esc(o["value"])}" aria-pressed="false">{esc(o["label"])}</button>'
        for o in pq["options"]
    )
    related_html = "\n".join(
        f'            <li><a href="{esc(r["href"])}"><span>{esc(r["label"])}<small>{esc(r["desc"])}</small></span><svg aria-hidden="true"><use href="#sp-arrow"/></svg></a></li>'
        for r in spec["relatedLinks"]
    )
    feedback_json = json.dumps(pq["feedback"], ensure_ascii=False)
    correct_key = json.dumps(pq["correct"])
    use_check_flow = bool(pq.get("requireCheckButton", False))
    quiz_controls = (
        """            <div class="ch-quiz-controls">
              <button type="button" class="sp-button sn-btn-sm" id="ch-q-check" disabled>Check answer</button>
              <button type="button" class="text-link" id="ch-q-reset" hidden>Reset</button>
            </div>"""
        if use_check_flow
        else ""
    )

    ld_graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": f"{spec['canonicalUrl']}#article",
                "headline": spec.get("articleHeadline", f"{spec['title']} – IAT {spec.get('subject', 'Physics')} Notes"),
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
                "educationalLevel": spec.get("classLevel", "Class 11"),
                "isAccessibleForFree": True,
                "mainEntityOfPage": {"@type": "WebPage", "@id": spec["canonicalUrl"]},
            },
            {
                "@type": "BreadcrumbList",
                "@id": f"{spec['canonicalUrl']}#breadcrumbs",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "IISER SmartPrep", "item": "https://iisersmartprep.space/"},
                    {"@type": "ListItem", "position": 2, "name": "Smart Notes", "item": "https://iisersmartprep.space/smart_notes/smart_notes_home"},
                    {"@type": "ListItem", "position": 3, "name": spec.get("subject", "Physics"), "item": "https://iisersmartprep.space/smart_notes/smart_notes_home#physics"},
                    {"@type": "ListItem", "position": 4, "name": spec["title"], "item": spec["canonicalUrl"]},
                ],
            },
        ],
    }
    ld_json = json.dumps(ld_graph, indent=2, ensure_ascii=False)

    quiz_js = (
        f"""        const btns = [...document.querySelectorAll('.ch-answers button')];
        const fb = document.getElementById('ch-q-feedback');
        const checkBtn = document.getElementById('ch-q-check');
        const resetBtn = document.getElementById('ch-q-reset');
        const map = {feedback_json};
        const correct = {correct_key};
        let chosen = null;
        btns.forEach(btn => btn.addEventListener('click', () => {{
          chosen = btn.value;
          btns.forEach(b => {{
            b.setAttribute('aria-pressed', String(b === btn));
            b.dataset.state = b === btn ? 'selected' : '';
          }});
          checkBtn.disabled = false;
          fb.dataset.state = '';
          fb.textContent = 'Click "Check answer" to see feedback and explanation.';
        }}));
        checkBtn.addEventListener('click', () => {{
          if (!chosen) return;
          const ok = chosen === correct;
          btns.forEach(b => {{
            b.dataset.state = b.value === chosen ? (ok ? 'correct' : 'wrong') : '';
          }});
          fb.textContent = map[chosen];
          fb.dataset.state = ok ? 'correct' : 'wrong';
          resetBtn.hidden = false;
          if (typeof window.gtag === 'function') {{
            window.gtag('event', 'answer_sample_question', {{ chapter_id: '{ch_id}', is_correct: ok }});
          }}
        }});
        resetBtn.addEventListener('click', () => {{
          chosen = null;
          btns.forEach(b => {{
            b.setAttribute('aria-pressed', 'false');
            b.dataset.state = '';
          }});
          checkBtn.disabled = true;
          resetBtn.hidden = true;
          fb.dataset.state = '';
          fb.textContent = 'Select an option, then click "Check answer". No sign-in required.';
        }});"""
        if use_check_flow
        else f"""        const btns = [...document.querySelectorAll('.ch-answers button')];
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
        }}));"""
    )

    prompt_default = (
        'Select an option, then click &ldquo;Check answer&rdquo;. No sign-in required.'
        if use_check_flow
        else "Select an option to check your reasoning. No sign-in required."
    )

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
            <a href="/smart_notes/smart_notes_home#physics">{subject}</a><span aria-hidden="true">/</span>
            <span aria-current="page">{ch_title}</span>
          </nav>
          <p class="edition">{subject} &middot; {class_level} &middot; <span>IAT 2027</span></p>
          <h1 id="chapter-title">{hero_h1_html}</h1>
          <p class="lead">{esc(spec["intro"])}</p>
          <div class="sp-ctas">
            <a class="sp-button" data-cta-dest="{dash_url}" href="{login_url}" rel="nofollow">{cta_label} <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            <a class="text-link" href="#practice-check">Try practice question <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          </div>
          <p class="start-note"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12l6 6L21 6"/></svg>{hero_note}</p>
        </div>
      </section>

      <div class="sp-wrap ch-layout">
        <aside class="ch-toc" aria-label="On this page">
          <p class="kicker">Chapter guide</p>
          <ol>
{toc_html}
          </ol>
        </aside>

        <article class="ch-body">
          <section id="outcomes" class="ch-section" aria-labelledby="outcomes-h">
            <h2 id="outcomes-h">What you&rsquo;ll revise</h2>
            <ul class="ch-checklist">
{outcomes_html}
            </ul>
          </section>

{concepts_html}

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
{table_html}

{examples_html}

          <section id="practice-check" class="ch-section ch-quiz" aria-labelledby="quiz-h">
            <p class="kicker">Check your understanding</p>
            <h2 id="quiz-h">Sample IAT concept check</h2>
            <p id="ch-q-prompt">{esc(pq["prompt"])}</p>
            <div class="sn-answers ch-answers" role="group" aria-labelledby="ch-q-prompt">
{options_html}
            </div>
{quiz_controls}
            <p id="ch-q-feedback" role="status">{prompt_default}</p>
          </section>

          <section id="full-lesson" class="ch-section ch-cta-box" aria-labelledby="cta-h">
            <p class="kicker">Inside the SmartPrep Dashboard</p>
            <h2 id="cta-h">Continue with the complete learning experience</h2>
            <p>{cta_copy_html}</p>
            <div class="sp-ctas">
              <a class="sp-button" data-cta-dest="{dash_url}" href="{login_url}" rel="nofollow">{cta_label} <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
              <a class="text-link" href="/smart_notes/smart_notes_home#chapters">Browse all chapters <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
            <p class="ch-note">{cta_note}</p>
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
          document.querySelectorAll('[data-cta-dest]').forEach(a => {{
            const d = a.dataset.ctaDest || '';
            if (d.startsWith('/dashboard-react/')) a.href = d;
          }});
          document.querySelectorAll('.sp-login').forEach(a => {{
            a.href = '/dashboard-react/';
            a.textContent = 'Dashboard';
          }});
        }}
{quiz_js}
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


def build_spec(spec_path: pathlib.Path) -> None:
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    verify_sources(spec)
    html_out = render_html(spec)
    out_path = ROOT / spec["outputFile"]
    out_path.write_text(html_out, encoding="utf-8")
    body = re.sub(r"<(script|style|svg)[^>]*>.*?</\1>", " ", html_out, flags=re.S | re.I)
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    print(f"Generated {out_path.name} ({len(html_out.encode('utf-8'))} bytes, ~{words} visible words)")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--spec", type=pathlib.Path, help="Single allowlist JSON spec path")
    parser.add_argument("--all", action="store_true", help="Build all allowlist specs")
    args = parser.parse_args()

    if args.spec:
        build_spec(args.spec if args.spec.is_absolute() else ROOT / args.spec)
    else:
        specs = sorted(SPEC_DIR.glob("*.allowlist.json"))
        if not specs:
            raise FileNotFoundError(f"No allowlist specs found in {SPEC_DIR}")
        for sp in specs:
            build_spec(sp)
    return 0


if __name__ == "__main__":
    sys.exit(main())
