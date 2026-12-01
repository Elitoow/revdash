# F.03 validation results

## Local source checks

Environment: Windows 11, Python 3.12.10, Node.js 26.13.0, Google Chrome 158.0.8127.88, Playwright 1.65.1 from the existing isolated VirtualECU validation workspace. The release candidate's own npm lock pins Playwright 1.65.1 for CI.

- Python unittest: 12/12 passed.
- `node --check gallery.js`: passed.
- `node --check scripts/validate_browser.cjs`: passed.
- Static scan of the public app runtime: no `fetch`, XMLHttpRequest, WebSocket, endpoint setting, or telemetry route.

## Chromium browser run

Served the isolated F.03 candidate at `http://127.0.0.1:8766/revdash/`; browser used installed Google Chrome (Chromium engine). This is local validation, not a public GitHub Pages deployment.

| Check | Result |
|---|---:|
| Main dashboards loaded | 7/7 |
| Engineering views opened | 3/3 |
| Included Heritage prototypes loaded | 2/2 |
| Target viewport sizes without outer horizontal overflow | 6/6 |
| Frames advanced during DEMO | Yes, counter advanced from 1 to 3 |
| `?mode=live` remained DEMO | Yes |
| Stale saved endpoint attempted | No; synthetic invalid endpoint was ignored |
| Endpoint/toggle controls in app | 0 |
| External network requests | 0 |
| Telemetry API requests | 0 |
| Console/page errors | 0 |
| Failed HTTP responses | 0 |
| Selected panel persisted after reload | `legacy3` restored |

Viewports: 1920×1080, 1366×768, 1280×720, 800×480, 844×390, and 390×844. Fresh screenshots were captured for the gallery, all seven dashboards, all three engineering views, and both included Heritage prototypes (13 files).

## Scope limits

No ECU, PFW Bridge, vehicle, hardware, live telemetry, Android package, physical display, CSV export, calibration writing, or real-time PaviBus integration was tested. Diagnostics, Datalog, and Dashboard Studio remain limited visual surfaces. Dashboard Studio has no validated layout-editing workflow. The browser test does not constitute device certification or a detailed physical-instrument accuracy assessment. GitHub CI, public Pages, and release workflows remain pending until repository creation and actual remote runs.
