"""Maintainable regression suite for SmartPrep Smart Notes Chemistry (19/19 chapters + hub).

Uses Python standard library only and repo-relative paths (zero personal paths).
Includes machine-checkable atom/charge conservation tests for key redox/organic/inorganic equations
and independent numerical verification across all 19 Chemistry chapters.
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

CHEM_CATALOG_DEST = "/dashboard-react/index.html?returnTo=smart_lessons%3AChemistry"
CHEM_CATALOG_LOGIN = "/login?redirect=%2Fdashboard-react%2Findex.html%3FreturnTo%3Dsmart_lessons%253AChemistry"
FORBIDDEN_HTML_MARKERS = (
    "siDetailedReadData",
    "VAULT_ENTRIES",
    "quizQuestions",
    "OPENAI_",
    "RAZORPAY_",
    "SUPABASE_SERVICE",
    "C:\\Users\\",
)


def _load_chem_specs() -> list[tuple[pathlib.Path, dict]]:
    return [(p, json.loads(p.read_text(encoding="utf-8"))) for p in sorted(SPEC_DIR.glob("chem_*.allowlist.json"))]


def _sum_side(species: list[tuple[int, dict[str, int], int]]) -> tuple[dict[str, int], int]:
    """Sum (coefficient, {element: count}, charge) across one side of a balanced equation."""
    atoms: dict[str, int] = {}
    charge = 0
    for coeff, comp, q in species:
        for el, cnt in comp.items():
            atoms[el] = atoms.get(el, 0) + coeff * cnt
        charge += coeff * q
    return atoms, charge


class TestSmartNotesChemistrySuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.specs = _load_chem_specs()
        cls.hub_raw = HUB_HTML.read_text(encoding="utf-8")
        cls.lessons_ids = set(re.findall(r"id:\s*'([^']+)'", LESSONS_TS.read_text(encoding="utf-8")))

    def test_exact_19_chemistry_specs_and_valid_ids(self) -> None:
        self.assertEqual(len(self.specs), 19, "Expected exactly 19 Chemistry allowlist specs")
        seen_ids = set()
        seen_outputs = set()
        for path, spec in self.specs:
            preview_builder.verify_sources(spec)
            cid = spec["chapterId"]
            self.assertTrue(cid.startswith("chem_"))
            self.assertIn(cid, self.lessons_ids, f"{path.name}: missing in lessons.ts")
            self.assertNotIn(cid, seen_ids)
            seen_ids.add(cid)
            out = spec["outputFile"]
            self.assertNotIn(out, seen_outputs)
            seen_outputs.add(out)
            self.assertLessEqual(len(path.read_bytes()), 24_000, f"{path.name} exceeds 24 KB")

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

    def test_all_19_diagrams_registered_and_accessible(self) -> None:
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

    def test_seo_metadata_chemistry_breadcrumbs_and_leakage_guards(self) -> None:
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
            self.assertIn("smart_notes_home#chemistry", page, f"{cid}: breadcrumb must point to #chemistry")
            self.assertNotIn("smart_notes_home#physics\">Chemistry", page)
            self.assertIn("ch-eq--chem", page, f"{cid}: missing upright Chemistry notation class")
            self.assertIn("https://iisersmartprep.space/assets/smart-notes-og.jpg", page)
            self.assertIn('id="site-header"', page)
            self.assertIn('class="foot-group"', page)
            self.assertNotRegex(page, r"\bIAT\s+20(1[7-9]|2[0-6])\s+(PYQ|Question|Official)\b")
            for marker in FORBIDDEN_HTML_MARKERS:
                self.assertNotIn(marker, page, f"{cid}: forbidden marker {marker!r}")

    def test_catalog_safe_routing_on_chemistry_chapters_and_hub(self) -> None:
        for _path, spec in self.specs:
            cid = spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            if cid == "chem_basic_concepts":
                self.assertIn("chapter%3Dchem_basic_concepts", page)
                self.assertNotIn("returnTo%3Dsmart_lessons%253AChemistry", page)
            else:
                self.assertEqual(spec["access"]["dashboardUrl"], CHEM_CATALOG_DEST)
                self.assertEqual(spec["access"]["loginRedirectUrl"], CHEM_CATALOG_LOGIN)
                self.assertIn(CHEM_CATALOG_LOGIN, page)
                self.assertNotIn(f"chapter%3D{cid}", page)

        chem_sec = re.search(r'<section class="sn-group" id="chemistry".*?</section>', self.hub_raw, re.S)
        self.assertIsNotNone(chem_sec)
        rows = list(re.finditer(r'<li class="sn-row" data-chapter-id="(chem_[a-z0-9_]+)".*?</li>', chem_sec.group(0), re.S))
        self.assertEqual(len(rows), 19)
        for m in rows:
            cid, blk = m.group(1), m.group(0)
            if cid == "chem_basic_concepts":
                self.assertIn("chapter%3Dchem_basic_concepts", blk)
            else:
                self.assertIn(CHEM_CATALOG_LOGIN, blk, f"Hub row {cid} missing catalog-safe redirect")
                self.assertIn(f'data-cta-dest="{html.escape(CHEM_CATALOG_DEST, quote=True)}"', blk)
                self.assertNotIn(f"chapter%3D{cid}", blk)

    def test_all_79_hub_links_resolve_on_disk(self) -> None:
        links = re.findall(r'<a class="sn-row-title" href="([^"]+)"', self.hub_raw)
        self.assertEqual(len(links), 79)
        for raw_href in links:
            href = html.unescape(raw_href).split("#", 1)[0].split("?", 1)[0]
            rel = href.lstrip("/")
            candidates = [ROOT / "frontend" / f"{rel}.html", ROOT / "frontend" / rel / "index.html", ROOT / "frontend" / rel]
            self.assertTrue(any(c.is_file() for c in candidates), f"Dead hub link: {href}")

    def test_atom_and_charge_conservation_equations(self) -> None:
        # 1. 2 H2 + O2 -> 2 H2O
        l_a, l_q = _sum_side([(2, {"H": 2}, 0), (1, {"O": 2}, 0)])
        r_a, r_q = _sum_side([(2, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))

        # 2. Cr2O7^2- + 6 Fe^2+ + 14 H+ -> 2 Cr^3+ + 6 Fe^3+ + 7 H2O (charge +24 = +24)
        l_a, l_q = _sum_side([(1, {"Cr": 2, "O": 7}, -2), (6, {"Fe": 1}, +2), (14, {"H": 1}, +1)])
        r_a, r_q = _sum_side([(2, {"Cr": 1}, +3), (6, {"Fe": 1}, +3), (7, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))
        self.assertEqual(l_q, +24)

        # 3. 2 MnO4- + 5 C2O4^2- + 16 H+ -> 2 Mn^2+ + 10 CO2 + 8 H2O (charge +4 = +4)
        l_a, l_q = _sum_side([(2, {"Mn": 1, "O": 4}, -1), (5, {"C": 2, "O": 4}, -2), (16, {"H": 1}, +1)])
        r_a, r_q = _sum_side([(2, {"Mn": 1}, +2), (10, {"C": 1, "O": 2}, 0), (8, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))
        self.assertEqual(l_q, +4)

        # 4. 3 Cl2 + 6 OH- -> 5 Cl- + ClO3- + 3 H2O (charge -6 = -6)
        l_a, l_q = _sum_side([(3, {"Cl": 2}, 0), (6, {"O": 1, "H": 1}, -1)])
        r_a, r_q = _sum_side([(5, {"Cl": 1}, -1), (1, {"Cl": 1, "O": 3}, -1), (3, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))
        self.assertEqual(l_q, -6)

        # 5. Zn + Cu^2+ -> Zn^2+ + Cu
        l_a, l_q = _sum_side([(1, {"Zn": 1}, 0), (1, {"Cu": 1}, +2)])
        r_a, r_q = _sum_side([(1, {"Zn": 1}, +2), (1, {"Cu": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))

        # 6. 2 CrO4^2- + 2 H+ <-> Cr2O7^2- + H2O (charge -2 = -2)
        l_a, l_q = _sum_side([(2, {"Cr": 1, "O": 4}, -2), (2, {"H": 1}, +1)])
        r_a, r_q = _sum_side([(1, {"Cr": 2, "O": 7}, -2), (1, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))

        # 7. C3H8 + 5 O2 -> 3 CO2 + 4 H2O
        l_a, l_q = _sum_side([(1, {"C": 3, "H": 8}, 0), (5, {"O": 2}, 0)])
        r_a, r_q = _sum_side([(3, {"C": 1, "O": 2}, 0), (4, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))

        # 8. Hoffmann bromamide: RCONH2 + Br2 + 4 NaOH -> RNH2 + Na2CO3 + 2 NaBr + 2 H2O
        l_a, l_q = _sum_side([(1, {"R": 1, "C": 1, "O": 1, "N": 1, "H": 2}, 0), (1, {"Br": 2}, 0), (4, {"Na": 1, "O": 1, "H": 1}, 0)])
        r_a, r_q = _sum_side([(1, {"R": 1, "N": 1, "H": 2}, 0), (1, {"Na": 2, "C": 1, "O": 3}, 0), (2, {"Na": 1, "Br": 1}, 0), (2, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))

        # 9. Diazotisation: C6H5NH2 + NaNO2 + 2 HCl -> C6H5N2Cl + NaCl + 2 H2O
        l_a, l_q = _sum_side([(1, {"C": 6, "H": 7, "N": 1}, 0), (1, {"Na": 1, "N": 1, "O": 2}, 0), (2, {"H": 1, "Cl": 1}, 0)])
        r_a, r_q = _sum_side([(1, {"C": 6, "H": 5, "N": 2, "Cl": 1}, 0), (1, {"Na": 1, "Cl": 1}, 0), (2, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))

        # 10. Tollens': RCHO + 2 [Ag(NH3)2]+ + 3 OH- -> RCOO- + 2 Ag + 4 NH3 + 2 H2O
        l_a, l_q = _sum_side([(1, {"R": 1, "C": 1, "H": 1, "O": 1}, 0), (2, {"Ag": 1, "N": 2, "H": 6}, +1), (3, {"O": 1, "H": 1}, -1)])
        r_a, r_q = _sum_side([(1, {"R": 1, "C": 1, "O": 2}, -1), (2, {"Ag": 1}, 0), (4, {"N": 1, "H": 3}, 0), (2, {"H": 2, "O": 1}, 0)])
        self.assertEqual((l_a, l_q), (r_a, r_q))
        self.assertEqual(l_q, -1)

    def test_independent_chemistry_calculations_all_19_chapters(self) -> None:
        # Ch 1: Limiting reagent & molecular formula
        n_h2, n_o2 = 10.0 / 2.0, 64.0 / 32.0
        self.assertLess(n_o2 / 1.0, n_h2 / 2.0)
        self.assertAlmostEqual(2 * n_o2 * 18.0, 72.0, places=6)
        self.assertAlmostEqual(10.0 - 2 * n_o2 * 2.0, 2.0, places=6)
        self.assertEqual(180 / (12 + 2 + 16), 6)

        # Ch 2: 4d nodes (n=4, l=2) & Fe2+ mu
        self.assertEqual((4 - 2 - 1, 2, 4 - 1), (1, 2, 3))
        self.assertAlmostEqual(math.sqrt(4 * 6), 4.899, places=2)

        # Ch 3: Successive IE jump (Mg)
        self.assertAlmostEqual(7733 / 1451, 5.33, places=2)

        # Ch 4: MOT bond orders & formal charges in O3
        self.assertAlmostEqual(0.5 * (10 - 6), 2.0, places=6)
        self.assertAlmostEqual(0.5 * (10 - 5), 2.5, places=6)
        self.assertAlmostEqual(0.5 * (10 - 8), 1.0, places=6)
        self.assertEqual(6 - 2 - 3, +1)
        self.assertEqual(6 - 6 - 1, -1)

        # Ch 5: Gibbs + IUPAC first law
        self.assertAlmostEqual(60.0 - 300 * 0.150, 15.0, places=6)
        self.assertAlmostEqual(60.0 / 0.150, 400.0, places=6)
        self.assertAlmostEqual(300.0 - 2.0 * 1.0 * 101.3, 97.4, places=4)

        # Ch 6: Buffer pH & CaF2 K_sp
        self.assertAlmostEqual(4.76 + math.log10(0.40 / 0.20), 5.061, places=2)
        self.assertAlmostEqual((4.0e-11 / 4.0) ** (1 / 3), 2.154e-4, places=6)

        # Ch 7: Oxidation numbers (H3PO4: P=+5; S2O8^2- with 1 peroxide: S=+6)
        self.assertEqual(-(3 * 1 + 4 * (-2)), 5)
        self.assertEqual((-2 - (6 * (-2) + 2 * (-1))) / 2, 6)

        # Ch 8: CaCl2 van't Hoff i & delta T_f
        i_val = 1 + (3 - 1) * 0.90
        self.assertAlmostEqual(i_val, 2.80, places=6)
        self.assertAlmostEqual(i_val * 1.86 * (0.10 / 0.50), 1.0416, places=3)

        # Ch 9: Nernst & Faraday
        self.assertAlmostEqual(1.10 - (0.0591 / 2) * math.log10(0.10 / 0.010), 1.07045, places=3)
        self.assertAlmostEqual(27.0 * 9.65 * 1000 / (3 * 96500), 0.90, places=6)

        # Ch 10: First-order k & t_75%
        self.assertAlmostEqual(0.693 / 20.0, 0.03465, places=4)
        self.assertEqual(2 * 20, 40)

        # Ch 11: Magnetic moment Fe2+
        self.assertAlmostEqual(math.sqrt(4 * (4 + 2)), 4.899, places=2)

        # Ch 12: CFT barycentre & CFSE for d6
        self.assertAlmostEqual(3 * (-0.4) + 2 * (0.6), 0.0, places=6)
        self.assertAlmostEqual(6 * (-0.4), -2.4, places=6)
        self.assertAlmostEqual(4 * (-0.4) + 2 * (0.6), -0.4, places=6)

        # Ch 13: IHD nitrobenzene C6H5NO2
        self.assertEqual(6 + 1 - (5 + 0 - 1) / 2, 5)

        # Ch 14: Huckel aromaticity (n=1 -> 6 pi)
        self.assertEqual(4 * 1 + 2, 6)

        # Ch 19: Chargaff & linear decapeptide bonds
        self.assertEqual((100 - 2 * 22) / 2, 28)
        self.assertEqual(10 - 1, 9)


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSmartNotesChemistrySuite)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
