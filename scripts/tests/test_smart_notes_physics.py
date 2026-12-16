"""Maintainable regression suite for SmartPrep Smart Notes Physics (28/28 chapters + hub).

Runs using Python standard library only and repo-relative paths (zero personal paths).
Usage:
    python scripts/tests/test_smart_notes_physics.py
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

CATALOG_DEST = "/dashboard-react/index.html?returnTo=smart_lessons%3APhysics"
CATALOG_LOGIN = "/login?redirect=%2Fdashboard-react%2Findex.html%3FreturnTo%3Dsmart_lessons%253APhysics"
FORBIDDEN_HTML_MARKERS = (
    "siDetailedReadData",
    "VAULT_ENTRIES",
    "quizQuestions",
    "OPENAI_",
    "RAZORPAY_",
    "SUPABASE_SERVICE",
    "C:\\Users\\",
)


def _load_specs() -> list[tuple[pathlib.Path, dict]]:
    items = []
    for p in sorted(SPEC_DIR.glob("phy_*.allowlist.json")):
        items.append((p, json.loads(p.read_text(encoding="utf-8"))))
    return items


class TestSmartNotesPhysicsSuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.specs = _load_specs()
        cls.hub_raw = HUB_HTML.read_text(encoding="utf-8")
        cls.lessons_ids = set(re.findall(r"id:\s*'([^']+)'", LESSONS_TS.read_text(encoding="utf-8")))

    def test_exact_28_physics_specs_and_valid_ids(self) -> None:
        self.assertEqual(len(self.specs), 28, "Expected exactly 28 Physics allowlist specs")
        seen_ids = set()
        seen_outputs = set()
        for path, spec in self.specs:
            preview_builder.verify_sources(spec)
            cid = spec["chapterId"]
            self.assertIn(cid, self.lessons_ids, f"{path.name}: missing in lessons.ts")
            self.assertNotIn(cid, seen_ids, f"Duplicate chapterId {cid}")
            seen_ids.add(cid)
            out = spec["outputFile"]
            self.assertNotIn(out, seen_outputs, f"Duplicate outputFile {out}")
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
                f"Disk HTML out of sync with allowlist for {spec['chapterId']} (re-run --all)",
            )

    def test_all_28_diagrams_registered_and_accessible(self) -> None:
        for _path, spec in self.specs:
            concepts = spec.get("coreConcepts") or [spec["coreConcept"]]
            for c in concepts:
                d_ids = c.get("diagramIds") or ([c["diagramId"]] if c.get("diagramId") else [])
                for d_id in d_ids:
                    self.assertIn(d_id, DIAGRAMS, f"{spec['chapterId']}: unknown diagramId {d_id}")
                    svg, caption = DIAGRAMS[d_id]
                    self.assertIn('role="img"', svg, f"{d_id} missing role='img'")
                    self.assertIn('aria-label="', svg, f"{d_id} missing aria-label")
                    self.assertGreater(len(caption), 20, f"{d_id} caption too short")

    def test_seo_metadata_structure_and_leakage_guards(self) -> None:
        titles_seen = set()
        canonicals_seen = set()
        for _path, spec in self.specs:
            cid = spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            t_m = re.search(r"<title>([^<]+)</title>", page)
            self.assertIsNotNone(t_m, f"{cid}: missing <title>")
            title = html.unescape(t_m.group(1)).strip()
            self.assertLessEqual(len(title), 62, f"{cid}: title too long ({len(title)}): {title}")
            self.assertNotIn(title, titles_seen, f"Duplicate title: {title}")
            titles_seen.add(title)

            d_m = re.search(r'<meta name="description" content="([^"]+)"', page)
            self.assertIsNotNone(d_m, f"{cid}: missing meta description")
            desc = html.unescape(d_m.group(1)).strip()
            self.assertGreaterEqual(len(desc), 110, f"{cid}: meta description too short ({len(desc)})")
            self.assertLessEqual(len(desc), 160, f"{cid}: meta description too long ({len(desc)}): {desc}")

            c_m = re.search(r'<link rel="canonical" href="([^"]+)"', page)
            self.assertIsNotNone(c_m, f"{cid}: missing canonical")
            canon = c_m.group(1)
            self.assertEqual(canon, spec["canonicalUrl"])
            self.assertNotIn(canon, canonicals_seen)
            canonicals_seen.add(canon)

            self.assertEqual(len(re.findall(r"<h1[\s>]", page)), 1, f"{cid}: must have exactly 1 <h1>")
            self.assertNotIn('content="noindex', page.lower(), f"{cid}: unexpected noindex meta tag")
            self.assertIn("https://iisersmartprep.space/assets/smart-notes-og.jpg", page)
            self.assertIn('id="site-header"', page)
            self.assertIn('class="foot-group"', page)
            self.assertIn('class="skip-link"', page)
            self.assertNotRegex(page, r"\bIAT\s+20(1[7-9]|2[0-6])\s+(PYQ|Question|Official)\b")

            for marker in FORBIDDEN_HTML_MARKERS:
                self.assertNotIn(marker, page, f"{cid}: forbidden marker {marker!r} in public HTML")

    def test_catalog_safe_routing_on_chapters_and_hub(self) -> None:
        # 27 disputed Physics chapter pages must use catalog-safe redirect; phy_units stays direct
        for _path, spec in self.specs:
            cid = spec["chapterId"]
            page = (ROOT / spec["outputFile"]).read_text(encoding="utf-8")
            if cid == "phy_units":
                self.assertIn("chapter%3Dphy_units", page)
                self.assertNotIn("returnTo%3Dsmart_lessons%253APhysics", page)
            else:
                self.assertEqual(spec["access"]["dashboardUrl"], CATALOG_DEST, f"{cid}: unexpected dashboardUrl")
                self.assertEqual(spec["access"]["loginRedirectUrl"], CATALOG_LOGIN, f"{cid}: unexpected loginRedirectUrl")
                self.assertIn(CATALOG_LOGIN, page, f"{cid}: missing catalog-safe login link")
                self.assertNotIn(f"chapter%3D{cid}", page, f"{cid}: direct chapter deep link leaked")

        # Hub physics section must match the exact same policy
        phy_sec = re.search(r'<section class="sn-group" id="physics".*?</section>', self.hub_raw, re.S)
        self.assertIsNotNone(phy_sec, "Hub missing #physics section")
        rows = re.findall(r'<li class="sn-row" data-chapter-id="(phy_[a-z0-9_]+)".*?</li>', phy_sec.group(0), re.S)
        self.assertEqual(len(rows), 28, f"Expected 28 Physics hub rows, found {len(rows)}")
        for m in re.finditer(r'<li class="sn-row" data-chapter-id="(phy_[a-z0-9_]+)".*?</li>', phy_sec.group(0), re.S):
            cid, block = m.group(1), m.group(0)
            if cid == "phy_units":
                self.assertIn("chapter%3Dphy_units", block)
            else:
                self.assertIn(CATALOG_LOGIN, block, f"Hub row {cid} missing catalog-safe redirect")
                self.assertIn(f'data-cta-dest="{html.escape(CATALOG_DEST, quote=True)}"', block)
                self.assertNotIn(f"chapter%3D{cid}", block, f"Hub row {cid} leaks direct chapter redirect")

        # Non-physics hub sections remain untouched (direct chapter links)
        for gid in ("chemistry", "maths"):
            sec = re.search(rf'<section class="sn-group" id="{gid}".*?</section>', self.hub_raw, re.S)
            self.assertIsNotNone(sec)
            self.assertNotIn("returnTo%3Dsmart_lessons%253APhysics", sec.group(0))

    def test_all_79_hub_links_resolve_on_disk(self) -> None:
        links = re.findall(r'<a class="sn-row-title" href="([^"]+)"', self.hub_raw)
        self.assertEqual(len(links), 79, f"Expected 79 hub public links, found {len(links)}")
        for raw_href in links:
            href = html.unescape(raw_href).split("#", 1)[0].split("?", 1)[0]
            rel = href.lstrip("/")
            candidates = [ROOT / "frontend" / f"{rel}.html", ROOT / "frontend" / rel / "index.html", ROOT / "frontend" / rel]
            self.assertTrue(any(c.is_file() for c in candidates), f"Dead hub link: {href}")

    def test_redirect_security_negative_guards(self) -> None:
        bad_urls = (
            "https://evil.example/steal",
            "//evil.example/steal",
            "/login?redirect=https://evil.example",
            "/login?redirect=%2F%2Fevil.example",
            "/login?redirect=%252f%252fevil.example",
            "/login?redirect=javascript:alert(1)",
            "/login?redirect=\\evil\\path",
            "/other/page",
        )
        for bad in bad_urls:
            with self.assertRaises(ValueError, msg=f"Should reject unsafe redirect: {bad}"):
                preview_builder.validate_redirect(bad)

    def test_independent_physics_calculations_all_28_chapters(self) -> None:
        # Ch 1: Units (dimensional check: [a] = [P V^2], [b] = [V])
        # P = M L^-1 T^-2, V = L^3 => a = M L^5 T^-2, b = L^3 (verified symbolically via exponents)
        dim_p = (1, -1, -2)
        dim_v = (0, 3, 0)
        dim_a = tuple(dim_p[i] + 2 * dim_v[i] for i in range(3))
        self.assertEqual(dim_a, (1, 5, -2))
        self.assertEqual(dim_v, (0, 3, 0))

        # Ch 2: Motion in a Straight Line — x(t) = 2t^3 - 9t^2 + 12t + 4 on [0, 3]
        x = lambda t: 2 * t**3 - 9 * t**2 + 12 * t + 4
        self.assertEqual(x(3) - x(0), 9)
        self.assertEqual(abs(x(1) - x(0)) + abs(x(2) - x(1)) + abs(x(3) - x(2)), 11)
        self.assertEqual(360 / (20 + 16), 10)
        self.assertEqual(20 * 10, 200)

        # Ch 3: Motion in a Plane — u=20, theta=30 deg, g=10
        u, th, g = 20.0, math.radians(30.0), 10.0
        self.assertAlmostEqual(2 * u * math.sin(th) / g, 2.0, places=6)
        self.assertAlmostEqual((u * math.sin(th)) ** 2 / (2 * g), 5.0, places=6)
        self.assertAlmostEqual(u**2 * math.sin(2 * th) / g, 20 * math.sqrt(3), places=6)
        self.assertAlmostEqual(u * math.cos(th), 10 * math.sqrt(3), places=6)

        # Ch 4: Laws of Motion — 5 kg on 30 deg incline, mu_s=0.70, g=10
        m, inc, mu_s, g4 = 5.0, math.radians(30.0), 0.70, 10.0
        self.assertLess(m * g4 * math.sin(inc), mu_s * m * g4 * math.cos(inc))
        self.assertAlmostEqual(m * g4 * math.sin(inc), 25.0, places=6)
        self.assertAlmostEqual(2.0 * (9.8 - 3.0), 13.6, places=6)

        # Ch 5: Work, Energy and Power — 20 kg crate, 5 m, F=80 N at 37 deg, mu_k=0.20, g=9.8
        n_force = 20.0 * 9.8 - 80.0 * 0.60
        w_net = (80.0 * 0.80 - 0.20 * n_force) * 5.0
        self.assertAlmostEqual(w_net, 172.0, places=6)
        self.assertAlmostEqual(math.sqrt(2.0 * 4.0**2 / 200.0), 0.40, places=6)

        # Ch 6: Rotation — x_cm, turntable, rolling solid cylinder
        self.assertAlmostEqual((2 * 2 + 6 * 10) / 8, 8.0, places=6)
        self.assertAlmostEqual(6.0 * 2.0 / 4.0, 3.0, places=6)
        self.assertAlmostEqual((0.5 * 4 * 3**2) / (0.5 * 6 * 2**2), 1.5, places=6)
        self.assertAlmostEqual(0.5 / 1.5, 1 / 3, places=6)

        # Ch 7: Gravitation — g_h = g_d => 2h = d => h = 80 km; v_e sqrt(2GM/2R) = v_e
        self.assertEqual(160 / 2, 80)
        self.assertAlmostEqual(math.sqrt(2 / 2), 1.0, places=6)

        # Ch 8: Solids — steel wire dL = FL/(AY), U = 1/2 F dL; scaling (2L)/(4A) = 1/2
        dl = 200 * 2.0 / (1e-6 * 2e11)
        self.assertAlmostEqual(dl, 2.0e-3, places=9)
        self.assertAlmostEqual(0.5 * 200 * dl, 0.20, places=6)
        self.assertAlmostEqual(2.0 / 2.0**2, 0.5, places=6)

        # Ch 9: Fluids — Venturi + buoyancy
        v2 = 2.0 * (4.0 / 2.0)
        p2 = 1.50e5 + 0.5 * 1000 * (2.0**2 - v2**2)
        self.assertAlmostEqual(v2, 4.0, places=6)
        self.assertAlmostEqual(p2, 1.44e5, places=3)
        self.assertAlmostEqual(1.0 - 600 / 1000, 0.40, places=6)

        # Ch 10: Thermal — ice + water calorimetry + Stefan-Boltzmann
        t_eq = (200 * 4.2 * 60 - 100 * 336) / ((100 + 200) * 4.2)
        self.assertAlmostEqual(t_eq, 13.3333, places=2)
        self.assertEqual(2**4, 16)

        # Ch 11: Thermodynamics — Carnot + cyclic 1st law
        eta = 1 - (27 + 273) / (327 + 273)
        self.assertAlmostEqual(eta, 0.5, places=6)
        self.assertAlmostEqual(eta * 1200, 600, places=6)
        self.assertAlmostEqual(450 - 290, 160, places=6)

        # Ch 12: KTG — T_N2 = T_H2 * (28/2); C_v,mix = (1.5R + 2.5R)/2 = 2.0R
        self.assertEqual(300 * (28 / 2), 4200)
        self.assertAlmostEqual((1.5 + 2.5) / 2, 2.0, places=6)

        # Ch 13: Oscillations — L2/L1 = (T2/T1)^2, K = 3/4 E at x = A/2, f_K = 2f
        self.assertAlmostEqual((1.0 / 2.0) ** 2, 0.25, places=6)
        self.assertAlmostEqual(1.0 - 0.5**2, 0.75, places=6)
        self.assertEqual(2 * 2.0, 4.0)

        # Ch 14: Waves — y = 0.04 sin(20pi t - 4pi x)
        self.assertAlmostEqual(2 * math.pi / (4 * math.pi), 0.50, places=6)
        self.assertAlmostEqual(20 * math.pi / (2 * math.pi), 10.0, places=6)
        self.assertAlmostEqual(0.50 * 10.0, 5.0, places=6)
        self.assertAlmostEqual((1 / 4) / (1 / 2), 0.5, places=6)

        # Ch 15: Electrostatics — cube flux
        phi_tot = 8.854e-10 / 8.854e-12
        self.assertAlmostEqual(phi_tot, 100.0, places=6)
        self.assertAlmostEqual(phi_tot / 6.0, 16.6667, places=3)

        # Ch 16: Potential & Capacitance — (4 ||_s 12) + 5 = 3 + 5 = 8 uF
        c_eq = (4 * 12) / (4 + 12) + 5
        self.assertAlmostEqual(c_eq, 8.0, places=6)
        self.assertAlmostEqual(0.5 * c_eq * 1e-6 * 10**2, 4.0e-4, places=9)

        # Ch 17: Current Electricity — real cell + wire stretch
        i_cur = 12.0 / (5.0 + 1.0)
        self.assertAlmostEqual(i_cur, 2.0, places=6)
        self.assertAlmostEqual(12.0 - i_cur * 1.0, 10.0, places=6)
        self.assertAlmostEqual(i_cur**2 * 5.0, 20.0, places=6)
        self.assertEqual(3**2, 9)

        # Ch 18: Moving Charges — proton cyclotron radius & r_alpha/r_p
        r_p = 1.67e-27 * 4.0e6 / (1.60e-19 * 0.20)
        self.assertAlmostEqual(r_p, 0.20875, places=4)
        self.assertAlmostEqual((4 / 2), 2.0, places=6)

        # Ch 19: Magnetism & Matter — H = nI, chi = mu_r - 1, B = mu0 mu_r H
        h_field = 1000 * 2.0
        self.assertEqual(h_field, 2000)
        self.assertEqual(400 - 1, 399)
        self.assertAlmostEqual(4 * math.pi * 1e-7 * 400 * h_field, 1.0053, places=3)

        # Ch 20: EM Induction — Faraday EMF + inductor energy
        emf = 50 * 0.020 * abs(0.20 - 0.80) / 0.10
        self.assertAlmostEqual(emf, 6.0, places=6)
        self.assertAlmostEqual(emf / 5.0, 1.2, places=6)
        self.assertAlmostEqual(0.5 * 0.40 * (4.0**2 - 2.0**2), 2.40, places=6)

        # Ch 21: AC — LCR + peak mains
        z = math.sqrt(30**2 + (90 - 50) ** 2)
        self.assertAlmostEqual(z, 50.0, places=6)
        i_rms = 200 / z
        self.assertAlmostEqual(i_rms, 4.0, places=6)
        self.assertAlmostEqual(30 / z, 0.60, places=6)
        self.assertAlmostEqual(200 * i_rms * (30 / z), 480.0, places=6)
        self.assertAlmostEqual(220 * math.sqrt(2), 311.127, places=2)

        # Ch 22: EM Waves — B0 = E0 / c
        self.assertAlmostEqual(90 / 3.0e8, 3.0e-7, places=12)

        # Ch 23: Ray Optics — thin lens matching SVG + lens contact
        v = 1.0 / (1.0 / 9.6 + 1.0 / (-24.0))
        self.assertAlmostEqual(v, 16.0, places=6)
        self.assertAlmostEqual(v / (-24.0), -2.0 / 3.0, places=6)
        self.assertAlmostEqual((-2.0 / 3.0) * 4.8, -3.2, places=6)
        self.assertAlmostEqual(100.0 / (6.0 - 2.0), 25.0, places=6)

        # Ch 24: Wave Optics — YDSE + Malus
        beta_air = 600e-9 * 1.5 / 0.50e-3
        self.assertAlmostEqual(beta_air, 1.8e-3, places=6)
        self.assertAlmostEqual(beta_air / (4 / 3), 1.35e-3, places=6)
        self.assertAlmostEqual(0.5 * math.cos(math.radians(60)) ** 2, 0.125, places=6)

        # Ch 25: Dual Nature — Einstein photoelectric + de Broglie
        self.assertAlmostEqual(1240 / 310 - 2.20, 1.80, places=6)
        self.assertGreater(math.sqrt(1836), 40)

        # Ch 26: Atoms — Balmer H_alpha + He+ ground state
        de = -13.6 / 9 - (-13.6 / 4)
        self.assertAlmostEqual(de, 1.8889, places=3)
        self.assertAlmostEqual(1240 / de, 656.5, places=0)
        self.assertAlmostEqual(-13.6 * 2**2, -54.4, places=6)

        # Ch 27: Nuclei — He-4 mass defect & half-life
        dm = (2 * 1.00728 + 2 * 1.00866) - 4.00150
        be = dm * 931.5
        self.assertAlmostEqual(be, 28.30, places=1)
        self.assertAlmostEqual(be / 4, 7.075, places=2)
        self.assertAlmostEqual(0.5 ** (60 / 20), 0.125, places=6)

        # Ch 28: Semiconductors — mass action & full-wave rectifier
        self.assertAlmostEqual((1.5e16) ** 2 / 4.5e22, 5.0e9, places=2)
        self.assertEqual(2 * 50, 100)


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSmartNotesPhysicsSuite)
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
