"""Single shared website shell (SVG symbols, navbar, dialogs, footer) for Smart Notes.

Imported by both scripts/build_smart_notes_hub.py and scripts/build_smart_notes_preview.py
so the hub and all 79 chapter pages inherit identical, crawlable static HTML navigation.
"""

from __future__ import annotations


def render_symbols() -> str:
    return """    <svg class="sp-symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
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
    </svg>"""


def render_header(context: str = "chapter") -> str:
    is_hub = context == "hub"
    notes_href = "#chapters" if is_hub else "/smart_notes/smart_notes_home#chapters"
    dash_href = "#dashboard-notes" if is_hub else "/smart_notes/smart_notes_home#dashboard-notes"
    notes_current = ' aria-current="page"' if is_hub else ' aria-current="true"'
    return f"""    <header class="masthead" id="site-header">
      <div class="sp-head sp-wrap">
        <a class="sp-brand" href="/"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></a>
        <nav class="sp-nav" aria-label="Main navigation">
          <a class="sp-button sp-mobile sp-drawer-cta" href="/onboarding">Get started <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          <details>
            <summary class="is-current">Learn <svg aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <div class="sp-list">
              <a href="{notes_href}"{notes_current}>Smart Notes</a>
              <a href="{dash_href}">Dashboard preview</a>
              <span>Subject formula sheets</span>
              <a href="/news/iiser-iat-formula-sheet?subject=physics#physics-formulas">Physics</a>
              <a href="/news/iiser-iat-formula-sheet?subject=chemistry#chemistry-formulas">Chemistry</a>
              <a href="/news/iiser-iat-formula-sheet?subject=math#mathematics-formulas">Mathematics</a>
              <a href="/news/iiser-iat-formula-sheet?subject=biology#biology-formulas">Biology</a>
            </div>
          </details>
          <details>
            <summary>Mock Tests <svg aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <div class="sp-list">
              <a href="/#mock-tests">Exam preview</a>
              <a href="/mock_test/full_mock_test_homepage">Full-length mock tests</a>
              <a href="/mock_test/quick_mock_homepage?filter=misc#library-workspace">Quick mocks</a>
              <a href="/mock_test/quick_mock_homepage#topicsList">Chapter-wise practice</a>
              <a data-free-mock href="/login?mode=signup&amp;redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1">Free Mock Test 01 <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
            </div>
          </details>
          <a href="/pyqs/pyq">PYQs</a>
          <details>
            <summary>Resources <svg aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <div class="sp-list">
              <a href="/iiser-iat-college-predictor">College Predictor</a>
              <a href="/news/iiser-iat-marks-vs-rank-2026">Marks vs Rank</a>
              <a href="/news/iiser-iat-formula-sheet">Formula Sheet</a>
              <a href="/news/iat-syllabus-2026-checklist">Syllabus Checklist</a>
              <a href="/news/iiser-iat-2027-preparation-strategy">Preparation Strategy</a>
              <a href="/news-and-announcements">Preparation guides</a>
            </div>
          </details>
          <a href="/#pricing">Pricing</a>
          <a class="sp-login sp-mobile sp-drawer-login" href="/login">Log in</a>
        </nav>
        <div class="sp-head-end">
          <button class="sp-icon" id="themeToggleBtn" type="button" aria-label="Switch to dark theme">
            <svg class="sp-moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.8 14.2A8.8 8.8 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z"/></svg>
            <svg class="sp-sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>
          </button>
          <a class="sp-login sp-desktop" href="/login">Log in</a>
          <a class="sp-button sp-head-cta" href="/onboarding">Get started <svg aria-hidden="true"><use href="#sp-arrow"/></svg></a>
          <button class="sp-icon sp-mobile" id="open-menu" type="button" hidden aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" aria-haspopup="dialog">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
    </header>
    <dialog id="mobile-menu" aria-labelledby="menu-title">
      <div class="sp-menu-top">
        <a class="sp-brand" href="/"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></a>
        <span class="sr-only" id="menu-title">Menu</span>
        <button type="button" class="sp-icon" id="close-menu" aria-label="Close menu" autofocus>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg>
        </button>
      </div>
    </dialog>
    <dialog id="mock-notice" aria-labelledby="notice-title" aria-describedby="notice-reason">
      <strong id="notice-title">Before you start Mock 01</strong>
      <p id="notice-reason"></p>
      <form method="dialog"><button class="sp-button" autofocus>Back to preparation</button></form>
    </dialog>"""


def render_footer(context: str = "chapter") -> str:
    notes_href = "#chapters" if context == "hub" else "/smart_notes/smart_notes_home#chapters"
    return f"""    <footer class="sp-footer">
      <div class="sp-wrap">
        <div class="foot-links">
          <div class="foot-brand">
            <a class="sp-brand" href="/"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></a>
            <p>IISER SmartPrep helps science aspirants prepare for the IISER Aptitude Test through structured learning, revision, practice and examination preparation.</p>
            <p><a href="/news/sciprep-nest-study-material-launch">Explore NEST resources</a> or visit <a class="foot-ext" href="https://sciprep.in">SciPrep.in&nbsp;&#8599;</a>.</p>
          </div>
          <details class="foot-group" open>
            <summary class="foot-sum"><h2>Learn</h2><svg class="foot-chev" aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <nav aria-label="Learn links">
              <a href="{notes_href}">Smart Notes</a>
              <a href="/smart_notes/smart_notes_home#physics">Physics</a>
              <a href="/smart_notes/smart_notes_home#chemistry">Chemistry</a>
              <a href="/smart_notes/smart_notes_home#maths">Mathematics</a>
              <a href="/smart_notes/smart_notes_home#biology">Biology</a>
            </nav>
          </details>
          <details class="foot-group" open>
            <summary class="foot-sum"><h2>Practise</h2><svg class="foot-chev" aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <nav aria-label="Practise links">
              <a href="/mock_test/full_mock_test_homepage">Full Mock Tests</a>
              <a href="/mock_test/quick_mock_homepage">Quick Mock Tests</a>
              <a href="/pyqs/pyq">Previous Year Questions</a>
              <a href="/pyqs/pyq-download">Download Past Papers</a>
              <a href="/#mock-tests">Exam Preview</a>
            </nav>
          </details>
          <details class="foot-group" open>
            <summary class="foot-sum"><h2>Preparation Resources</h2><svg class="foot-chev" aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <nav aria-label="Preparation resources links">
              <a href="/news/iiser-iat-formula-sheet">Master Formula Sheet</a>
              <a href="/iiser-iat-college-predictor">IISER College Predictor</a>
              <a href="/news/iiser-iat-marks-vs-rank-2026">Marks vs Rank</a>
              <a href="/news/iat-syllabus-2026-checklist">Syllabus Checklist</a>
              <a href="/news/iiser-iat-2027-preparation-strategy">Preparation Strategy</a>
              <a href="/news-and-announcements">All Preparation Guides</a>
            </nav>
          </details>
          <details class="foot-group" open>
            <summary class="foot-sum"><h2>Company &amp; Support</h2><svg class="foot-chev" aria-hidden="true"><use href="#sp-chevron"/></svg></summary>
            <nav aria-label="Company and support links">
              <a href="/about">About Us</a>
              <a href="/#pricing">Pricing</a>
              <a href="/contact-us">Contact</a>
              <a href="/#faqs">Preparation FAQs</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms &amp; Refund Policy</a>
            </nav>
          </details>
        </div>
        <div class="foot-legal">
          <p>&copy; <span id="copyright-year">2026</span> IISER SmartPrep. All rights reserved.</p>
          <p>SmartPrep is an independent preparation platform and is not officially affiliated with IISER institutions or their admissions authorities.</p>
          <a href="#top">Back to top &uarr;</a>
        </div>
      </div>
    </footer>"""
