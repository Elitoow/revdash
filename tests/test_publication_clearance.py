from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
DASH = ROOT / "main-assets" / "dashboard" / "index.html"


class PublicationClearance(unittest.TestCase):
    def test_dashboard_is_demo_only_and_contains_no_transport(self):
        source = DASH.read_text(encoding="utf-8").lower()
        for forbidden in ("fetch(", "xmlhttprequest", "websocket", "/api/telemetry", "cfg.endpoint"):
            self.assertNotIn(forbidden, source)

    def test_endpoint_and_live_switch_controls_are_absent(self):
        source = DASH.read_text(encoding="utf-8").lower()
        for forbidden in ('id="endpoint"', 'id="togglemode"', "demo / live", "get('mode')!=='live'"):
            self.assertNotIn(forbidden, source)
        self.assertIn("const demo=true", source)

    def test_orbit_prototype_with_uncleared_embedded_art_is_excluded(self):
        self.assertFalse((ROOT / "heritage" / "orbit-demo" / "index.html").exists())
        gallery = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("heritage/orbit-demo/index.html", gallery)
        self.assertIn("HIST-07", gallery)

    def test_mit_license_uses_project_owner_notice(self):
        license_text = (ROOT / "LICENSE").read_text(encoding="utf-8")
        self.assertIn("MIT License", license_text)
        self.assertIn("Copyright (c) 2026 Elito Pavi", license_text)


if __name__ == "__main__":
    unittest.main()
