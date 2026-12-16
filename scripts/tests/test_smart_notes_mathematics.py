"""Maintainable regression suite for SmartPrep Smart Notes Mathematics (14/14 chapters + hub).

Uses Python standard library only and repo-relative paths (zero personal paths).
Includes independent numerical and symbolic verification across all 14 Mathematics chapters,
catalog-safe routing checks (math_sets free after sign-in, 13 others catalog-gated),
SEO metadata guards, legacy URL preservation, and honest scope checks for math_prob.
"""

from __future__ import annotations

import hashlib
import html
import json
import math
import pathlib
import re
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
SCRIPTS_DIR = ROOT / "scripts"
SPEC_DIR = SCRIPTS_DIR / "smart_notes_previews"
HUB_HTML = ROOT / "frontend" / "smart_notes" / "smart_notes_home.html"
LESSONS_TS = ROOT / "frontend" / "src" / "data" / "lessons.ts"

sys.path.insert(0, str(SCRIPTS_DIR))
sys.path.insert(0, str(SPEC_DIR))
import build_smart_notes_preview as preview_builder  # noqa: E402
from diagrams import DIAGRAMS  # noqa: E402

MATH_CATALOG_DEST = "/dashboard-react/index.html?returnTo=smart_lessons%3AMathematics"
MATH_CATALOG_LOGIN = "/login?redirect=%2Fdashboard-react%2Findex.html%3FreturnTo%3Dsmart_lessons%253AMathematics"
FORBIDDEN_HTML_MARKERS = (
    "siDetailedReadData",
    "VAULT_ENTRIES",
    "quizQuestions",
    "OPENAI_",
    "RAZORPAY_",
    "SUPABASE_SERVICE",
    "C:\\Users\\",
)
EXPECTED_LEGACY_TYPOS = (
    "iat-matahematics-complex-numbers,-quadratic-equations-and-linear-inequalities-short-notes.html",
    "iat-trignometric-function-short-notes.html",
    "iat-mathematics-statistics,-robability-&-Llnear-programming.html",
)


def _load_math_specs() -> list[tuple[pathlib.Path, dict]]:
    return [(p, json.loads(p.read_text(encoding="utf-8"))) for p in sorted(SPEC_DIR.glob("math_*.allowlist.json"))]


class TestSmartNotesMathematicsSuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.specs = _load_math_specs()
        cls.hub_raw = HUB_HTML.read_text(encoding="utf-8")
        cls.lessons_ids = set(re.findall(r"id:\s*'([^']+)'", LESSONS_TS.read_text(encoding="utf-8")))

    def test_exact_14_math_specs_and_valid_ids(self) -> None:
        self.assertEqual(len(self.specs), 14, "Expected exactly 14 Mathematics allowlist specs")
        seen_ids = set()
        seen_outputs = set()
        for path, spec in self.specs:
            preview_builder.verify_sources(spec)
            cid = spec["chapterId"]
            self.assertTrue(cid.startswith("math_"))
            self.assertIn(cid, self.lessons_ids, f"{path.name}: missing in lessons.ts")
            self.assertNotIn(cid, seen_ids)
            seen_ids.add(cid)
            out = spec["outputFile"]
            self.assertNotIn(out, seen_outputs)
            seen_outputs.add(out)
            self.assertLessEqual(len(path.read_bytes()), 24_000, f"{path.name} exceeds 24 KB")

        output_names = {pathlib.Path(s["outputFile"]).name for _, s in self.specs}
        for typo in EXPECTED_LEGACY_TYPOS:
            self.assertIn(typo, output_names, f"Legacy typo URL not preserved: {typo}")

    def test_all_generated_pages_match_builder_deterministically(self) -> None:
        for path, spec in self.specs:
            out_path = ROOT / spec["outputFile"]
            self.assertTrue(out_path.is_file(), f"Missing generated HTML: {out_path}")
            rendered_1 = preview_builder.render_html(spec)
            rendered_2 = preview_builder.render_html(spec)
            self.assertEqual(rendered_1, rendered_2, f"Non-deterministic render for {path.name}")
            disk_html = out_path.read_text(encoding="utf-8")
            self.assertEqual(
                hashlib.sha256(disk_html.encode("utf-8")).hexdigest(),
                hashlib.sha256(rendered_1.encode("utf-8")).hexdigest(),
                f"Disk HTML out of sync with allowlist for {spec['chapterId']}",
            )

    def test_all_14_diagrams_registered_and_accessible(self) -> None:
        for _path, spec in self.specs:
            concepts = spec.get("coreConcepts") or [spec["coreConcept"]]
            for c in concepts:
                d_ids = c.get("diagramIds") or ([c["diagramId"]] if c.get("diagramId") else [])
                self.assertTrue(d_ids, f"{spec['chapterId']} missing diagramId")
                for d_id in d_ids:
                    self.assertIn(d_id, DIAGRAMS, f"{spec['chapterId']}: unknown diagramId {d_id}")
                    svg, caption = DIAGRAMS[d_id]
                    self.assertIn('role="img"', svg)
                    self.assertIn('aria-label="', svg)
                    self.assertGreater(len(caption), 20)
                    # Reject HTML-invalid shorthand superscript entities inside inline SVGs
                    for bad in ("&supmin;", "&sup0;", "&sup4;", "&sup5;", "&sup6;", "&sup7;", "&sup8;", "&sup9;"):
                        self.assertNotIn(bad, svg, f"Invalid SVG entity {bad} in {d_id}")

    def test_seo_metadata_maths_breadcrumbs_and_leakage_guards(self) -> None:
        titles_seen = set()
        canonicals_seen = set()
        for _path, spec in self.specs:
            cid = spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            t_m = re.search(r"<title>([^<]+)</title>", page)
            self.assertIsNotNone(t_m)
            title = html.unescape(t_m.group(1)).strip()
            self.assertLessEqual(len(title), 62, f"{cid}: title too long ({len(title)}): {title}")
            self.assertNotIn(title, titles_seen)
            titles_seen.add(title)

            d_m = re.search(r'<meta name="description" content="([^"]+)"', page)
            self.assertIsNotNone(d_m)
            desc = html.unescape(d_m.group(1)).strip()
            self.assertGreaterEqual(len(desc), 110, f"{cid}: desc too short ({len(desc)})")
            self.assertLessEqual(len(desc), 160, f"{cid}: desc too long ({len(desc)}): {desc}")

            c_m = re.search(r'<link rel="canonical" href="([^"]+)"', page)
            self.assertIsNotNone(c_m)
            canon = html.unescape(c_m.group(1))
            self.assertEqual(canon, spec["canonicalUrl"])
            self.assertNotIn(canon, canonicals_seen)
            canonicals_seen.add(canon)

            self.assertEqual(len(re.findall(r"<h1[\s>]", page)), 1)
            self.assertNotIn('content="noindex', page.lower())
            self.assertIn("smart_notes_home#maths", page, f"{cid}: breadcrumb must point to #maths")
            self.assertNotIn("smart_notes_home#physics\">Mathematics", page)
            self.assertIn("https://iisersmartprep.space/assets/smart-notes-og.jpg", page)
            self.assertIn('id="site-header"', page)
            self.assertIn('class="foot-group"', page)
            self.assertNotRegex(page, r"\bIAT\s+20(1[7-9]|2[0-6])\s+(PYQ|Question|Official)\b")
            for marker in FORBIDDEN_HTML_MARKERS:
                self.assertNotIn(marker, page, f"{cid}: forbidden marker {marker!r}")

    def test_catalog_safe_routing_on_math_chapters_and_hub(self) -> None:
        for _path, spec in self.specs:
            cid = spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            if cid == "math_sets":
                self.assertIn("chapter%3Dmath_sets", page)
                self.assertNotIn("returnTo%3Dsmart_lessons%253AMathematics", page)
            else:
                self.assertEqual(spec["access"]["dashboardUrl"], MATH_CATALOG_DEST)
                self.assertEqual(spec["access"]["loginRedirectUrl"], MATH_CATALOG_LOGIN)
                self.assertIn(MATH_CATALOG_LOGIN, page)
                self.assertNotIn(f"chapter%3D{cid}", page)

        math_sec = re.search(r'<section class="sn-group" id="maths".*?</section>', self.hub_raw, re.S)
        self.assertIsNotNone(math_sec, "Hub missing #maths section")
        rows = list(re.finditer(r'<li class="sn-row" data-chapter-id="(math_[a-z0-9_]+)".*?</li>', math_sec.group(0), re.S))
        self.assertEqual(len(rows), 14, f"Expected 14 rows in #maths, found {len(rows)}")
        for m in rows:
            cid, blk = m.group(1), m.group(0)
            if cid == "math_sets":
                self.assertIn("chapter%3Dmath_sets", blk)
            else:
                self.assertIn(MATH_CATALOG_LOGIN, blk, f"Hub row {cid} missing catalog-safe redirect")
                self.assertIn(f'data-cta-dest="{html.escape(MATH_CATALOG_DEST, quote=True)}"', blk)
                self.assertNotIn(f"chapter%3D{cid}", blk)
            if cid == "math_prob":
                low = blk.lower()
                self.assertNotIn("binomial distribution", low)
                self.assertNotIn("linear programming", low)
                self.assertNotIn("lpp", low)

    def test_all_79_hub_links_resolve_on_disk(self) -> None:
        links = re.findall(r'<a class="sn-row-title" href="([^"]+)"', self.hub_raw)
        self.assertEqual(len(links), 79)
        for raw_href in links:
            href = html.unescape(raw_href).split("#", 1)[0].split("?", 1)[0]
            rel = href.lstrip("/")
            candidates = [
                ROOT / "frontend" / f"{rel}.html",
                ROOT / "frontend" / rel / "index.html",
                ROOT / "frontend" / rel,
            ]
            self.assertTrue(any(c.is_file() for c in candidates), f"Dead hub link: {href}")

    def test_independent_mathematics_calculations_all_14_chapters(self) -> None:
        # Ch 1 (math_sets): f(x) = 2x + 3, g(x) = x - 5 -> (g o f)^-1(x) = (x+2)/2; P(4, 3) = 24
        f = lambda x: 2 * x + 3
        g = lambda x: x - 5
        gf_inv = lambda y: (y + 2) / 2
        for x in (-3, 0, 2, 7):
            self.assertAlmostEqual(gf_inv(g(f(x))), x, places=9)
        self.assertEqual(math.perm(4, 3), 24)

        # Ch 2 (math_trig): cos^-1(cos(7pi/6)) + sin^-1(sin(5pi/6)) = pi; tan^-1(-1) + cos^-1(-1/2) = 5pi/12
        self.assertAlmostEqual(math.acos(math.cos(7 * math.pi / 6)) + math.asin(math.sin(5 * math.pi / 6)), math.pi, places=9)
        self.assertAlmostEqual(math.atan(-1) + math.acos(-0.5), 5 * math.pi / 12, places=9)

        # Ch 3 (math_complex): |(3+4i)/(1-i)| = 5/sqrt(2); i^41 = i; sqrt(-4)*sqrt(-9)+i^41 = -6 + i
        self.assertAlmostEqual(abs((3 + 4j) / (1 - 1j)), 5 / math.sqrt(2), places=9)
        self.assertEqual((1j) ** 41, 1j)
        self.assertEqual((2j) * (3j) + (1j) ** 41, -6 + 1j)

        # Ch 4 (math_perm_comb): BANANA = 6!/(3!*2!) = 60; (x^2 + 1/x)^6 x^0 coeff = C(6,4) = 15
        self.assertEqual(math.factorial(6) // (math.factorial(3) * math.factorial(2)), 60)
        self.assertEqual(math.comb(6, 4), 15)

        # Ch 5 (math_seq_series): S_n = 3n^2 + 5n -> a_10 = S_10 - S_9 = 62; min(4x + 9/x) = 12
        S = lambda n: 3 * n * n + 5 * n
        self.assertEqual(S(10) - S(9), 62)
        self.assertAlmostEqual(6 / (1 - 1 / 3), 9.0, places=9)
        self.assertAlmostEqual(4 * 1.5 + 9 / 1.5, 12.0, places=9)

        # Ch 6 (math_straight_lines): 9x^2+25y^2=225 -> a=5,b=3,c=4,e=4/5,LR=18/5; parallel lines d=2
        a, b = 5.0, 3.0
        c = math.sqrt(a * a - b * b)
        self.assertAlmostEqual(c, 4.0, places=9)
        self.assertAlmostEqual(c / a, 0.8, places=9)
        self.assertAlmostEqual(2 * b * b / a, 3.6, places=9)
        self.assertAlmostEqual(abs(5 - (-5)) / math.hypot(3, -4), 2.0, places=9)

        # Ch 7 (math_matrices): A=[[4,7],[2,6]] inverse; |2 adj(B)| = 200; det(3A) = 108
        det_a = 4 * 6 - 7 * 2
        self.assertEqual(det_a, 10)
        inv_a = [[6 / det_a, -7 / det_a], [-2 / det_a, 4 / det_a]]
        self.assertAlmostEqual(4 * inv_a[0][0] + 7 * inv_a[1][0], 1.0, places=9)
        self.assertAlmostEqual(4 * inv_a[0][1] + 7 * inv_a[1][1], 0.0, places=9)
        self.assertEqual((2 ** 3) * (5 ** 2), 200)
        self.assertEqual((3 ** 3) * 4, 108)

        # Ch 8 (math_vec): a=(2,1,-1), b=(1,-2,2) -> proj_b(a)=-2/3, |a x b|=5sqrt(2); Lagrange identity
        va, vb = (2, 1, -1), (1, -2, 2)
        dot_ab = sum(x * y for x, y in zip(va, vb))
        norm_b = math.sqrt(sum(y * y for y in vb))
        self.assertAlmostEqual(dot_ab / norm_b, -2 / 3, places=9)
        cross = (
            va[1] * vb[2] - va[2] * vb[1],
            va[2] * vb[0] - va[0] * vb[2],
            va[0] * vb[1] - va[1] * vb[0],
        )
        self.assertEqual(cross, (0, -5, -5))
        self.assertAlmostEqual(math.sqrt(sum(x * x for x in cross)), 5 * math.sqrt(2), places=9)
        self.assertAlmostEqual(math.sqrt(3 * 3 * 4 * 4 - 6 * 6), 6 * math.sqrt(3), places=9)

        # Ch 9 (math_3d_geo): d(P, plane)=2/3; parallel planes d=2; cos(alpha)=1/sqrt(3)
        self.assertAlmostEqual(abs(2 * 2 - (-1) + 2 * 3 - 9) / math.sqrt(4 + 1 + 4), 2 / 3, places=9)
        self.assertAlmostEqual(abs(9 - 3) / 3, 2.0, places=9)
        self.assertAlmostEqual(3 * (1 / math.sqrt(3)) ** 2, 1.0, places=9)

        # Ch 10 (math_limits_deriv): lim (1-cos 4x)/x^2 -> 8; lim (x^2-9)/(x-3) as x->3 = 6
        x_eps = 1e-5
        self.assertAlmostEqual((1 - math.cos(4 * x_eps)) / (x_eps ** 2), 8.0, places=4)
        self.assertAlmostEqual(((3 + x_eps) ** 2 - 9) / x_eps, 6.0, places=4)

        # Ch 11 (math_diff): f(x)=x^3-6x^2+9x+2 on [0,4]; y=x^2 e^-x slope at x=1 -> 1/e
        poly = lambda x: x ** 3 - 6 * x ** 2 + 9 * x + 2
        self.assertEqual([poly(x) for x in (0, 1, 3, 4)], [2, 6, 2, 6])
        y_fn = lambda x: (x ** 2) * math.exp(-x)
        h = 1e-6
        self.assertAlmostEqual((y_fn(1 + h) - y_fn(1 - h)) / (2 * h), 1 / math.e, places=6)

        # Ch 12 (math_integ_basics): King's integral = pi/4; area of |sin x| on [0, 2pi] = 4
        n = 4000
        dx = (math.pi / 2) / n
        i_king = sum(
            (math.sqrt(math.sin((k + 0.5) * dx)) / (math.sqrt(math.sin((k + 0.5) * dx)) + math.sqrt(math.cos((k + 0.5) * dx)))) * dx
            for k in range(n)
        )
        self.assertAlmostEqual(i_king, math.pi / 4, places=6)
        dx2 = (2 * math.pi) / n
        signed = sum(math.sin((k + 0.5) * dx2) * dx2 for k in range(n))
        geom = sum(abs(math.sin((k + 0.5) * dx2)) * dx2 for k in range(n))
        self.assertAlmostEqual(signed, 0.0, places=5)
        self.assertAlmostEqual(geom, 4.0, places=4)

        # Ch 13 (math_diff_eq): y(x) = x^2/4 + 3/(4x^2) satisfies y' + 2y/x = x and y(1) = 1
        y_sol = lambda x: (x ** 2) / 4 + 3 / (4 * x ** 2)
        dy_sol = lambda x: x / 2 - 3 / (2 * x ** 3)
        self.assertAlmostEqual(y_sol(1.0), 1.0, places=9)
        for xv in (0.5, 1.0, 2.0, 3.5):
            self.assertAlmostEqual(dy_sol(xv) + (2 / xv) * y_sol(xv), xv, places=9)

        # Ch 14 (math_prob): Bayes bag example P(B1|R) = 3/4; P(A)=0.4,P(B)=0.5 disjoint -> dependent
        p_r = 0.5 * (3 / 5) + 0.5 * (1 / 5)
        self.assertAlmostEqual(p_r, 0.4, places=9)
        self.assertAlmostEqual((0.5 * (3 / 5)) / p_r, 0.75, places=9)
        self.assertNotAlmostEqual(0.0, 0.4 * 0.5, places=6)
        self.assertAlmostEqual(0.4 + 0.5, 0.9, places=9)


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSmartNotesMathematicsSuite)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
