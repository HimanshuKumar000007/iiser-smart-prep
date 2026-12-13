# IISER SmartPrep homepage · Phase 01

The release baseline is `ed3ca6520d4d492f8bc79fdefaa1ab5181ee23e0`, verified on remote main.
This branch changes the public homepage only. Cloudflare serves `frontend/` as static files.
Keep screenshots, reports and test fixtures outside that directory.

## Design and reference

The [reference](https://388ca3d7.iiser-smart-prep.pages.dev/) matches the HTML at
`c873f77b89c4a54d09e66167243c09a7f33aebca` before Cloudflare's injected analytics snippet.
Chrome inspection covered 1440, 768 and 390 px. The floating white header, outlined hexagon,
Plus Jakarta Sans, left-aligned type and indigo actions make the product recognizable.
The pale lavender and cyan background makes room for a white workspace. Further down, the
interactive exam, paired problems and solutions, navy mock panel and resource links give the
page a useful change of pace.

The reference hides the dashboard at narrow widths. On desktop its overlays obscure scores.
It repeats unverified outcomes and advertises a past exam, expired countdown, ₹399 price
and exact interface equivalence. Phase 01 keeps the visual identity and gives the space to
a working example. The older lower sections on current main retain their layout, copy,
pricing, mock interface, question palette, guides, FAQ and footer. Their typography and
theme inherit homepage tokens for continuity. Review legacy claims and the footer's IS
monogram when those sections reach their own phases.

## File and dependency boundaries

| File | Responsibility |
| --- | --- |
| `frontend/index.html` | Initial landmarks, links, SEO, theme initialization, reusable SVG symbols, sample data and all existing lower sections |
| `frontend/assets/css/homepage.css` | Homepage-only tokens, header, preview, responsive rules and existing lower styles |
| `frontend/assets/css/index.css` | Existing base styles and legacy layouts. Loaded first, unchanged |
| `frontend/assets/js/homepage.js` | Deferred navigation, theme, preview tabs and selection guard. No API, charting package, framework or build step |
| `frontend/assets/fonts/plus-jakarta-sans-latin.woff2` and adjacent license | Self-hosted Latin variable font, weight 200–800, Fontsource variable 5.3.1, SIL OFL 1.1 |
| `frontend/config.js`, `assets/js/mixpanel-tracker.js` | Shared configuration and analytics, unchanged. The inline loader explicitly uses HTTPS and retains its custom URL override |
| `frontend/login.html`, `mock_test/full_mock_test_homepage.html`, `mock_test/start_test.html` | Existing account flow, selected-test confirmation and runner. No changes |
| `frontend/src/`, `dashboard-react/`, `backend/` | Product and entitlement boundaries. No changes |
| `wrangler.toml`, `frontend/_headers`, `_redirects`, robots and sitemaps | Existing serving, canonicalization and preview indexing rules. No changes |

### Reusable choices

- Use the `sp-home` root and `sp-` component names. Keep legacy aliases on this page only.
  The primary, hover and active shades are #5046E5, #4238CB and #3830B0. Cyan #089DB7
  is decorative. The stronger #04758E supports meaningful labels. Dark mode uses a
  #0B1020 canvas, #111A2F surface, #AAA4FF actions and dark action text.
- Type is Plus Jakarta Sans with an Arial fallback and swap loading. Use 780 for the H1,
  650–750 for controls and headings, normal weight for reading, and tabular scores and counts.
  At 1440px the headline is 68.4px and supporting text is 18px. At 320px they are 36px and 16px.
- Standard, wide and reading widths are 1280, 1360 and 760px. Use the four-pixel spacing scale,
  `sp-wrap`, `sp-split`, `sp-section` and `sp-divider`. The hero stacks below 1024px.
  At 560px the actions stack. Preview container queries at 460 and 335px reflow the score,
  chart and subject rows. At 320px the score still uses all four individual rows.
- Use `sp-button`, `sp-secondary`, `sp-link` and `sp-icon` with visible focus and at least
  44px targets. Use the shared SVG symbols with hidden decorative icons and named controls.
  Keep focus rings outside normal controls and inset inside scrolling lists.
- Use native disclosures for groups and a modal dialog on mobile. The same anchors move
  between layouts. Escape dismisses a disclosure before the dialog. Tab panels use arrow,
  Home and End navigation with a single tab stop. The tallest panel reserves the space.
  The preview remains local and the performance view is readable without script.
- Use 120/200/300/450ms motion tokens for feedback and short reveals. Reduced motion
  disables transitions and entrance effects. Avoid automatic tab changes and counters.
- Read `theme` before paint and preserve `theme` and `dashboard_theme` on toggle.
  The existing values remain light/light_homepage and dark/dark_premium.

### Evidence for public claims

| What the page displays | Evidence under frontend | Scope |
| --- | --- | --- |
| 45 full-length mocks | `mock_test/data/mock01.json` through `mock45.json`, 60 questions each, plus library cards | 01 free, 02–45 Pro |
| 319 quick and chapter-wise tests | `mock_test/quick_mocks_config.js`, 319 distinct IDs with existing files | 40 mixed and 279 chapter drills. 18 free. No unique-question claim |
| 344 Formula Sheet items | `news/iiser-iat-formula-sheet.html`, 344 formula-item list entries | Public sheet. Items include relations and notes |
| Four subjects | Mock 01 question subjects and four formula groups | Physics, chemistry, mathematics and biology |
| Sample dashboard | `src/components/dashboard/MockTestPerformance.tsx`, `MockAnalytics.tsx`, `MockTestPlayer.tsx`, `src/components/layout/Sidebar.tsx` | Illustrative progression and marks, 46 + 37 + 41 + 44 = 168 out of 240. No student data |
| Notes and formulas tabs | Public catalog titles in `smart_notes/smart_notes_home.html` and the sheet's `phy-kinematics-dynamics` section | Titles and a level-ground projectile example only. Access rules remain in the library |

Study Material offers Smart Notes and supported Formula Sheet subject filters. The Smart Notes
page uses click handlers and has no subject URL contract. Quick mocks use the library's misc
filter. Chapter-wise practice targets its rendered topics list.

## Free Mock 01 integration

Both anchors provide a signup link with an encoded return to
`/mock_test/full_mock_test_homepage?pendingMock=1`. The existing auth form supports both
login and signup. Select `CURRENT_MOCK=1` and `CURRENT_MOCK_TYPE=FULL` only on activation.
With a stored token, link directly to the selected library. The former homepage auto-redirect
would have intercepted the CTA, so signed-in visitors now see a Dashboard link.
Only the library and backend decide access. Never infer Pro status from browser storage.

The library consumes the query, shows Start or Resume and waits for user action. No attempt,
timer or answers originate on the homepage. Storage failures show a message. A conflicting
selected attempt stops the switch. The existing login page clears local progress when signing
in, so the new CTA stops before sign-in if it finds signed-out session data. It never transfers
a previous account's work. This safeguard is local to the JavaScript CTA. Direct visits to
login and no-script account flows still use the existing policy.

## Search baseline

| Field | Before and after |
| --- | --- |
| Title | IISER IAT 2027 Preparation &#124; Mock Tests, PYQs & Study Plans |
| One H1 | IISER IAT prep with a clear plan. |
| Canonical | https://iisersmartprep.space/ |
| Description | Prepare for IISER IAT 2027 with 45+ full-length mock tests, previous year papers, concept notes, and a personalized study plan. |
| Robots | index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1 |
| Structured data | WebSite, EducationalOrganization and FAQPage unchanged |

All 18 meta tags, including Open Graph and Twitter, matched the public response. The first H2
changes from Study overview to SmartPrep Dashboard. The other 11 H2s are unchanged.
The lower sections through the footer match the original HTML after line ending normalization.
Anchor count goes from 51 to 68, with 29 to 38 distinct destinations. Every original destination
remains. The 109 sitemap entries and preview noindex rules are unchanged.

## Verification and next phases

Run `node --test tests/*.test.js` at repository root. To run the optional browser suite, serve
`frontend/` locally with extensionless HTML routes and run
`node tests/homepage.browser.cjs http://127.0.0.1:4188/` with Playwright and Chromium available.
Use CHROME_PATH to select an installed Chrome. The test intercepts external calls, supplies fake
account responses and fails on runner or payment requests. It needs no real accounts.

Target mobile performance 90+, accessibility, best practices and SEO 95+, LCP at most 2.5s,
CLS at most 0.1 and field INP at most 200ms. Keep first-load font transfer below 35KB and
homepage interaction code below 10KB uncompressed. Measure after changes. Automated checks
do not establish full accessibility or field performance.

- Phase 02 can reuse the shell, keyboard tabs, chart, subject rows and contrast tokens for
  exam practice, full and quick mocks, PCMB lessons, analytics and study challenges.
- Phase 03 covers tools, PYQs, academic links, pricing, trust, FAQs, closing action and footer.
- Phase 04 covers mobile refinement, accessibility and performance review, SEO and release checks.

Stop at Phase 01 for owner review.
