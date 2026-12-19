"""Cross-library integration suite for SmartPrep Smart Notes (hub + all 79 pages).

Uses Python standard library only and repository-relative paths.
Usage:
    python scripts/tests/test_smart_notes_integration.py
"""

from __future__ import annotations

import hashlib
import html
import json
import pathlib
import re
import sys
import unittest
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
SCRIPTS_DIR = ROOT / "scripts"
SPEC_DIR = SCRIPTS_DIR / "smart_notes_previews"
HUB_HTML = ROOT / "frontend" / "smart_notes" / "smart_notes_home.html"
SITEMAP_XML = ROOT / "frontend" / "sitemap.xml"

sys.path.insert(0, str(SCRIPTS_DIR))
import build_smart_notes_preview as preview_builder  # noqa: E402

EXPECTED_INTENTIONALLY_EXCLUDED_FROM_SITEMAP = {
    "https://iisersmartprep.space/smart_notes/subjects/biology/diversity-in-the-living-world/home",
    "https://iisersmartprep.space/smart_notes/subjects/biology/strucural-organism-in-plant-and-animal/unit-2-homepage-biology",
}

FORBIDDEN_MARKERS = (
    "themeToggleBtn",
    "sp-moon",
    "sp-sun",
    "OPENAI_",
    "RAZORPAY_",
    "SUPABASE_SERVICE",
    "C:\\Users\\",
)


class TestSmartNotesIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.specs = [
            (p, json.loads(p.read_text(encoding="utf-8")))
            for p in sorted(SPEC_DIR.glob("*.allowlist.json"))
        ]
        cls.hub_raw = HUB_HTML.read_text(encoding="utf-8")
        tree = ET.parse(SITEMAP_XML)
        ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        cls.sitemap_locs = {
            el.text.strip()
            for el in tree.getroot().findall(".//s:url/s:loc", ns)
            if el.text
        }

    def test_exact_79_specs_split(self) -> None:
        self.assertEqual(len(self.specs), 79)
        mapped = [s for _, s in self.specs if s.get("pageKind") != "standalone_guide"]
        guides = [s for _, s in self.specs if s.get("pageKind") == "standalone_guide"]
        self.assertEqual(len(mapped), 71)
        self.assertEqual(len(guides), 8)

    def test_all_79_pages_sync_with_builder(self) -> None:
        for path, spec in self.specs:
            out_path = ROOT / spec["outputFile"]
            self.assertTrue(out_path.is_file(), f"Missing {out_path}")
            rendered = preview_builder.render_html(spec)
            disk = out_path.read_text(encoding="utf-8")
            self.assertEqual(
                hashlib.sha256(disk.encode("utf-8")).hexdigest(),
                hashlib.sha256(rendered.encode("utf-8")).hexdigest(),
                f"Out of sync: {path.name}",
            )

    def test_sitemap_coverage_xml_unescaped(self) -> None:
        all_urls = {"https://iisersmartprep.space/smart_notes/smart_notes_home"}
        all_urls.update(s["canonicalUrl"] for _, s in self.specs)
        self.assertEqual(len(all_urls), 80)
        missing = all_urls - self.sitemap_locs
        self.assertEqual(missing, EXPECTED_INTENTIONALLY_EXCLUDED_FROM_SITEMAP)
        self.assertEqual(len(all_urls & self.sitemap_locs), 78)

    def test_unique_seo_fields_and_single_h1_across_79_pages(self) -> None:
        titles, descs, canonicals = set(), set(), set()
        for _, spec in self.specs:
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            title = html.unescape(re.search(r"<title>([^<]+)</title>", page).group(1)).strip()
            desc = html.unescape(re.search(r'<meta name="description" content="([^"]+)"', page).group(1)).strip()
            canon = re.search(r'<link rel="canonical" href="([^"]+)"', page).group(1)
            self.assertNotIn(title, titles, f"Duplicate title: {title}")
            self.assertNotIn(desc, descs, f"Duplicate description: {spec['outputFile']}")
            self.assertNotIn(canon, canonicals, f"Duplicate canonical: {canon}")
            titles.add(title)
            descs.add(desc)
            canonicals.add(canon)
            self.assertEqual(len(re.findall(r"<h1[\s>]", page)), 1, spec["outputFile"])

    def test_pure_light_mode_lock_on_all_80_pages(self) -> None:
        pages = [HUB_HTML] + [ROOT / s["outputFile"] for _, s in self.specs]
        self.assertEqual(len(pages), 80)
        for p in pages:
            raw = p.read_text(encoding="utf-8")
            self.assertIn('data-theme="light_homepage"', raw, f"{p.name} missing light_homepage")
            self.assertNotIn('class="dark"', raw, f"{p.name} contains .dark class")
            for m in FORBIDDEN_MARKERS:
                self.assertNotIn(m, raw, f"{p.name} contains forbidden marker {m!r}")

    def test_uniform_check_reset_quiz_ux_and_zero_raw_latex_braces(self) -> None:
        for _, spec in self.specs:
            out = ROOT / spec["outputFile"]
            page = out.read_text(encoding="utf-8")
            self.assertIn('id="ch-q-check"', page, f"{out.name} missing Check answer button")
            self.assertIn('id="ch-q-reset"', page, f"{out.name} missing Reset button")
            main = re.search(r"<main\b.*?</main>", page, re.S)
            self.assertIsNotNone(main, out.name)
            stripped = re.sub(r"<script.*?</script>", "", main.group(0), flags=re.S)
            self.assertIsNone(
                re.search(r"[_^]\{[^}]+\}", stripped),
                f"{out.name} contains raw LaTeX braces in <main>",
            )

    def test_all_79_hub_links_match_specs(self) -> None:
        links = [
            html.unescape(h).split("#", 1)[0].split("?", 1)[0]
            for h in re.findall(r'<a class="sn-row-title" href="([^"]+)"', self.hub_raw)
        ]
        self.assertEqual(len(links), 79)
        self.assertEqual(len(set(links)), 79)
        self.assertIn('id="sp-book"', self.hub_raw, "Hub missing #sp-book symbol")
        rows = re.findall(r'<li class="sn-row".*?</li>', self.hub_raw, re.S)
        self.assertEqual(len(rows), 79)
        mapped_rows = 0
        guide_rows = 0
        for row in rows:
            has_lesson = 'class="sn-act-lesson"' in row
            has_notes = 'class="sn-act-notes"' in row
            self.assertTrue(has_notes, "Every hub row must expose Free revision notes")
            self.assertIn("#sp-book", row, "Hub secondary CTA missing book icon")
            if 'data-chapter-id="' in row:
                mapped_rows += 1
                self.assertTrue(has_lesson, "Mapped chapter row missing Complete lesson")
                self.assertIn("#sp-arrow", row)
            else:
                guide_rows += 1
                self.assertFalse(has_lesson, "Standalone guide row must not expose Complete lesson")
        self.assertEqual(mapped_rows, 71)
        self.assertEqual(guide_rows, 8)
        for href in links:
            rel = href.lstrip("/")
            candidates = [
                ROOT / "frontend" / f"{rel}.html",
                ROOT / "frontend" / rel / "index.html",
                ROOT / "frontend" / rel,
            ]
            self.assertTrue(any(c.is_file() for c in candidates), f"Dead hub link: {href}")


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSmartNotesIntegration)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
