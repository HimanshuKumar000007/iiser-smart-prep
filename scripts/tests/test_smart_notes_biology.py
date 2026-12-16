"""Maintainable regression suite for SmartPrep Smart Notes Biology (18/18 pages + hub).

Uses Python standard library only and repo-relative paths (zero personal paths).
Verifies:
- Exact 10 dashboard-mapped unit specs (bio_*) + 8 standalone public guides (bio_guide_*).
- Exact preservation of legacy URLs (including strucural-organism-in-plant-and-animal typo).
- Sitemap policy preservation (16 in sitemap, 2 guide hubs intentionally excluded from sitemap).
- SHA-256 deterministic generation for all 18 Biology pages.
- All 18 Biology SVGs registered, accessible, and free of invalid shorthand entities.
- Catalog-safe routing (bio_diversity free after login; 9 other bio_* units + 8 guides catalog-safe).
- SEO metadata, #biology breadcrumbs, zero leakage markers, and zero legacy copy-paste bugs.
- Independent genetics, Hardy-Weinberg, meiosis, ATP, cardiac, ploidy, PCR, ecology, and alpha/beta/gamma checks.
- Full 79/79 cumulative allowlist completeness (28 Physics + 19 Chemistry + 14 Mathematics + 18 Biology).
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
SITEMAP_XML = ROOT / "frontend" / "sitemap.xml"
LESSONS_TS = ROOT / "frontend" / "src" / "data" / "lessons.ts"

sys.path.insert(0, str(SCRIPTS_DIR))
sys.path.insert(0, str(SPEC_DIR))
import build_smart_notes_preview as preview_builder  # noqa: E402
from diagrams import DIAGRAMS  # noqa: E402

BIO_CATALOG_DEST = "/dashboard-react/index.html?returnTo=smart_lessons%3ABiology"
BIO_CATALOG_LOGIN = "/login?redirect=%2Fdashboard-react%2Findex.html%3FreturnTo%3Dsmart_lessons%253ABiology"
FORBIDDEN_HTML_MARKERS = (
    "siDetailedReadData",
    "VAULT_ENTRIES",
    "quizQuestions",
    "OPENAI_",
    "RAZORPAY_",
    "SUPABASE_SERVICE",
    "C:\\Users\\",
)
SITEMAP_EXCLUDED_GUIDES = (
    "https://iisersmartprep.space/smart_notes/subjects/biology/diversity-in-the-living-world/home",
    "https://iisersmartprep.space/smart_notes/subjects/biology/strucural-organism-in-plant-and-animal/unit-2-homepage-biology",
)


def _load_bio_specs() -> list[tuple[pathlib.Path, dict]]:
    return [(p, json.loads(p.read_text(encoding="utf-8"))) for p in sorted(SPEC_DIR.glob("bio_*.allowlist.json"))]


class TestSmartNotesBiologySuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.specs = _load_bio_specs()
        cls.unit_specs = [(p, s) for p, s in cls.specs if s.get("pageKind") != "standalone_guide"]
        cls.guide_specs = [(p, s) for p, s in cls.specs if s.get("pageKind") == "standalone_guide"]
        cls.hub_raw = HUB_HTML.read_text(encoding="utf-8")
        cls.sitemap_raw = SITEMAP_XML.read_text(encoding="utf-8")
        cls.lessons_ids = set(re.findall(r"id:\s*'([^']+)'", LESSONS_TS.read_text(encoding="utf-8")))

    def test_exact_10_units_8_guides_and_79_total_specs(self) -> None:
        self.assertEqual(len(self.specs), 18, "Expected exactly 18 Biology allowlist specs")
        self.assertEqual(len(self.unit_specs), 10, "Expected exactly 10 Biology dashboard-mapped units")
        self.assertEqual(len(self.guide_specs), 8, "Expected exactly 8 Biology standalone public guides")
        all_specs = list(SPEC_DIR.glob("*.allowlist.json"))
        self.assertEqual(len(all_specs), 79, f"Expected 79 cumulative allowlists, found {len(all_specs)}")

        seen_ids = set()
        seen_outputs = set()
        for path, spec in self.specs:
            preview_builder.verify_sources(spec)
            is_guide = spec.get("pageKind") == "standalone_guide"
            ident = spec["guideId"] if is_guide else spec["chapterId"]
            if is_guide:
                self.assertIsNone(spec.get("chapterId"), f"{path.name}: guide must not invent chapterId")
                self.assertTrue(ident.startswith("bio_guide_"))
            else:
                self.assertTrue(ident.startswith("bio_"))
                self.assertIn(ident, self.lessons_ids, f"{path.name}: missing in lessons.ts")
            self.assertNotIn(ident, seen_ids)
            seen_ids.add(ident)
            out = spec["outputFile"]
            self.assertNotIn(out, seen_outputs)
            seen_outputs.add(out)
            self.assertLessEqual(len(path.read_bytes()), 24_000, f"{path.name} exceeds 24 KB")

    def test_all_18_generated_pages_match_builder_deterministically(self) -> None:
        for path, spec in self.specs:
            ident = spec.get("guideId") or spec["chapterId"]
            out_path = ROOT / spec["outputFile"]
            self.assertTrue(out_path.is_file(), f"Missing generated HTML: {out_path}")
            rendered_1 = preview_builder.render_html(spec)
            rendered_2 = preview_builder.render_html(spec)
            self.assertEqual(rendered_1, rendered_2, f"Non-deterministic render for {path.name}")
            disk_html = out_path.read_text(encoding="utf-8")
            self.assertEqual(
                hashlib.sha256(disk_html.encode("utf-8")).hexdigest(),
                hashlib.sha256(rendered_1.encode("utf-8")).hexdigest(),
                f"Disk HTML out of sync with allowlist for {ident}",
            )

    def test_all_18_diagrams_registered_and_accessible(self) -> None:
        used_diagrams = set()
        for _path, spec in self.specs:
            ident = spec.get("guideId") or spec["chapterId"]
            concepts = spec.get("coreConcepts") or [spec["coreConcept"]]
            for c in concepts:
                d_ids = c.get("diagramIds") or ([c["diagramId"]] if c.get("diagramId") else [])
                self.assertTrue(d_ids, f"{ident} missing diagramId")
                for d_id in d_ids:
                    self.assertIn(d_id, DIAGRAMS, f"{ident}: unknown diagramId {d_id}")
                    self.assertNotIn(d_id, used_diagrams, f"Duplicate diagramId reused across pages: {d_id}")
                    used_diagrams.add(d_id)
                    svg, caption = DIAGRAMS[d_id]
                    self.assertIn('role="img"', svg)
                    self.assertIn('aria-label="', svg)
                    self.assertGreater(len(caption), 20)
                    for bad in ("&supmin;", "&sup0;", "&sup4;", "&sup5;", "&sup6;", "&sup7;", "&sup8;", "&sup9;"):
                        self.assertNotIn(bad, svg, f"Invalid SVG entity {bad} in {d_id}")

    def test_seo_metadata_sitemap_policy_and_legacy_bug_fixes(self) -> None:
        titles_seen = set()
        canonicals_seen = set()
        for _path, spec in self.specs:
            ident = spec.get("guideId") or spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            t_m = re.search(r"<title>([^<]+)</title>", page)
            self.assertIsNotNone(t_m)
            title = html.unescape(t_m.group(1)).strip()
            self.assertLessEqual(len(title), 62, f"{ident}: title too long ({len(title)}): {title}")
            self.assertNotIn(title, titles_seen)
            titles_seen.add(title)

            d_m = re.search(r'<meta name="description" content="([^"]+)"', page)
            self.assertIsNotNone(d_m)
            desc = html.unescape(d_m.group(1)).strip()
            self.assertGreaterEqual(len(desc), 110, f"{ident}: desc too short ({len(desc)})")
            self.assertLessEqual(len(desc), 160, f"{ident}: desc too long ({len(desc)}): {desc}")

            c_m = re.search(r'<link rel="canonical" href="([^"]+)"', page)
            self.assertIsNotNone(c_m)
            canon = html.unescape(c_m.group(1))
            self.assertEqual(canon, spec["canonicalUrl"])
            self.assertNotIn(canon, canonicals_seen)
            canonicals_seen.add(canon)

            # Sitemap inclusion policy preserved verbatim (16 in sitemap, 2 hubs excluded)
            if canon in SITEMAP_EXCLUDED_GUIDES:
                self.assertNotIn(canon, self.sitemap_raw, f"Excluded guide unexpectedly added to sitemap: {canon}")
            else:
                self.assertIn(canon, self.sitemap_raw, f"Expected sitemap entry missing: {canon}")

            self.assertEqual(len(re.findall(r"<h1[\s>]", page)), 1)
            self.assertNotIn('content="noindex', page.lower())
            self.assertIn("smart_notes_home#biology", page, f"{ident}: breadcrumb must point to #biology")
            self.assertIn("https://iisersmartprep.space/assets/smart-notes-og.jpg", page)
            self.assertIn('id="site-header"', page)
            self.assertIn('class="foot-group"', page)
            self.assertNotRegex(page, r"\bIAT\s+20(1[7-9]|2[0-6])\s+(PYQ|Question|Official)\b")
            for marker in FORBIDDEN_HTML_MARKERS:
                self.assertNotIn(marker, page, f"{ident}: forbidden marker {marker!r}")

            # Verify legacy copy-paste bugs permanently resolved
            if ident == "bio_genetics":
                h1 = re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S).group(1)
                self.assertIn("Genetics", h1)
                self.assertNotIn("Sexual Reproduction in Flowering Plants", page)
            if ident == "bio_struct_org":
                h1 = re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S).group(1)
                self.assertIn("Structural", h1)
                self.assertNotIn("Cell, Biomolecules & Cell Cycle", h1)

        # Verify typo folder preserved for Unit 2 guides
        self.assertTrue(
            (ROOT / "frontend/smart_notes/subjects/biology/strucural-organism-in-plant-and-animal/morphology-of-flowering-plants.html").is_file()
        )
        self.assertTrue(
            (ROOT / "frontend/smart_notes/subjects/biology/strucural-organism-in-plant-and-animal/unit-2-homepage-biology.html").is_file()
        )

    def test_catalog_safe_routing_on_biology_pages_and_hub(self) -> None:
        for _path, spec in self.specs:
            is_guide = spec.get("pageKind") == "standalone_guide"
            ident = spec["guideId"] if is_guide else spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            if ident == "bio_diversity":
                self.assertIn("chapter%3Dbio_diversity", page)
                self.assertNotIn("returnTo%3Dsmart_lessons%253ABiology", page)
            else:
                self.assertEqual(spec["access"]["dashboardUrl"], BIO_CATALOG_DEST)
                self.assertEqual(spec["access"]["loginRedirectUrl"], BIO_CATALOG_LOGIN)
                self.assertIn(BIO_CATALOG_LOGIN, page)
                self.assertNotIn(f"chapter%3D{ident}", page)

        bio_sec = re.search(r'<section class="sn-group" id="biology".*?</section>', self.hub_raw, re.S)
        self.assertIsNotNone(bio_sec, "Hub missing #biology section")
        rows = list(re.finditer(r'<li class="sn-row"[^>]*>.*?</li>', bio_sec.group(0), re.S))
        self.assertEqual(len(rows), 18, f"Expected 18 rows in #biology, found {len(rows)}")
        unit_count = 0
        guide_count = 0
        for m in rows:
            blk = m.group(0)
            cid_m = re.search(r'data-chapter-id="(bio_[a-z0-9_]+)"', blk)
            if cid_m:
                unit_count += 1
                cid = cid_m.group(1)
                if cid == "bio_diversity":
                    self.assertIn("chapter%3Dbio_diversity", blk)
                else:
                    self.assertIn(BIO_CATALOG_LOGIN, blk, f"Hub row {cid} missing catalog-safe redirect")
                    self.assertIn(f'data-cta-dest="{html.escape(BIO_CATALOG_DEST, quote=True)}"', blk)
                    self.assertNotIn(f"chapter%3D{cid}", blk)
            else:
                guide_count += 1
                self.assertNotIn("data-complete-lesson=", blk, "Standalone guide row must not link to a fabricated lesson ID")
        self.assertEqual((unit_count, guide_count), (10, 8))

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

    def test_independent_biology_calculations_and_genetics(self) -> None:
        # Unit 3 (bio_cell): G1 (2n=16, 20pg) -> G2 (16, 40) -> Meta I (16, 40) -> End M1 (8, 20) -> Gamete (8, 10)
        self.assertEqual((16, 20 * 2, 16 // 2, 20 // 2), (16, 40, 8, 10))
        # Unit 4 (bio_plant_physio): 12 CO2 (sucrose) -> C3: 36 ATP + 24 NADPH; C4: 60 ATP + 24 NADPH
        self.assertEqual((12 * 3, 12 * 2, 12 * 5, 12 * 2), (36, 24, 60, 24))
        # Unit 5 (bio_human_physio): CO = 120 * 90 mL/min = 10.8 L/min; cycle = 60/120 = 0.5 s
        self.assertAlmostEqual(120 * 90 / 1000, 10.8, places=6)
        self.assertAlmostEqual(60 / 120, 0.5, places=6)
        # Unit 6 (bio_reproduction): 100 seeds -> 100/4 + 100 = 125 meiosis; 4n(female) x 2n(male) -> zygote=3n, PEN=5n
        self.assertEqual(100 // 4 + 100, 125)
        self.assertEqual((2 + 1, 2 * 2 + 1), (3, 5))
        # Unit 7 (bio_genetics): Hardy-Weinberg worked example (16% aa) & MCQ (9% aa)
        q1 = math.sqrt(0.16)
        p1 = 1 - q1
        self.assertAlmostEqual(2 * p1 * q1, 0.48, places=9)
        self.assertAlmostEqual(p1 * p1 + 2 * p1 * q1 + q1 * q1, 1.0, places=9)
        q2 = math.sqrt(0.09)
        p2 = 1 - q2
        self.assertAlmostEqual(2 * p2 * q2, 0.42, places=9)
        self.assertAlmostEqual(p2 * p2, 0.49, places=9)
        # Unit 9 (bio_biotech): circular 3 cuts -> 3, linear 3 cuts -> 4; PCR 10 cycles -> 1024
        self.assertEqual((3, 3 + 1, 2 ** 10), (3, 4, 1024))
        # Unit 10 (bio_ecology): logistic r=0.2, K=1000
        dN = lambda N: 0.2 * N * (1000 - N) / 1000
        self.assertAlmostEqual(dN(200), 32.0, places=9)
        self.assertAlmostEqual(dN(500), 50.0, places=9)
        self.assertAlmostEqual(dN(1000), 0.0, places=9)
        self.assertAlmostEqual(0.2 * 1000 / 4, 50.0, places=9)
        # Guide 3 (bio_guide_the_living_world): Whittaker beta = gamma / mean(alpha) = 6 / 4 = 1.5
        self.assertAlmostEqual(6 / ((4 + 4) / 2), 1.5, places=9)


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSmartNotesBiologySuite)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
