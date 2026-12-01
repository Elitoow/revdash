from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class ReleaseCandidateContract(unittest.TestCase):
    def test_gallery_separates_dashboards_from_engineering_tools(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="dashboard-gallery"', html)
        self.assertIn('id="engineering-tools"', html)

    def test_only_redistribution_cleared_main_modes_are_listed(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for mode in ("OEM", "HYBRID", "DIGITAL", "SPORT", "ECO", "LEG V2", "LEG V3"):
            self.assertIn(mode, html)
        self.assertNotIn('data-mode="rua"', html.lower())

    def test_demo_dashboard_uses_subpath_safe_relative_link(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('src="main-assets/dashboard/index.html?mode=demo&amp;panel=oem"', html)

    def test_heritage_pages_are_present_and_separate(self):
        for rel in (
            "heritage/p0-1.html",
            "heritage/fullscreen-concept.html",
        ):
            self.assertTrue((ROOT / rel).is_file(), rel)

    def test_public_copy_excludes_private_p0_and_uncleared_rua_sprite_pack(self):
        self.assertFalse((ROOT / "heritage/p0.html").exists())
        self.assertFalse((ROOT / "main-assets/dashboard/assets/panels/rua").exists())


if __name__ == "__main__":
    unittest.main()
