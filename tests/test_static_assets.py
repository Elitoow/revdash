from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]


class StaticSiteSafety(unittest.TestCase):
    def test_gallery_local_image_assets_exist(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for src in re.findall(r'<img[^>]+src="([^"]+)"', html):
            self.assertFalse(src.startswith(("http://", "https://", "/")), src)
            self.assertTrue((ROOT / src).is_file(), src)

    def test_selected_heritage_routes_exist(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for route in re.findall(r'data-heritage="([^"]+)"', html):
            self.assertTrue((ROOT / route).is_file(), route)

    def test_public_candidate_has_no_private_ip_or_obvious_credential_marker(self):
        for path in ROOT.rglob("*"):
            if not path.is_file() or any(part in {".validation-site", "captures", "reports", "node_modules", ".git", "__pycache__"} for part in path.parts):
                continue
            if path.suffix.lower() not in {".html", ".js", ".json", ".md", ".csv", ".svg", ".yml"}:
                continue
            content = path.read_text(encoding="utf-8", errors="ignore").lower()
            for candidate_ip in re.findall(r"\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b", content):
                self.fail(f"Private IPv4 address present in {path}")
            self.assertNotIn("[redacted secret]", content, str(path))


if __name__ == "__main__":
    unittest.main()
