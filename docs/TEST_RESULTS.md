# F.03 validation results

## Candidate and checks

The final publication copy was assembled from the approved C.03 public candidate and verified against its SHA-256 manifest before the F.03 adjustments. Historical snapshots, C.03, and private materials remain preserved.

Environment used for local checks: Windows 11, Python 3.12.10, Node.js 26.13.0, Google Chrome 158.0.8127.88, Playwright 1.65.1.

- Python unittest: 12/12 passed.
- `node --check gallery.js`: passed.
- `node --check scripts/validate_browser.cjs`: passed.
- Static inspection: the public runtime contains no fetch, XMLHttpRequest, WebSocket, endpoint setting, or telemetry route. `?mode=live` cannot enable LIVE mode.

## Local Chromium validation

The candidate was served at `http://127.0.0.1:8766/revdash/` and opened in installed Google Chrome (Chromium engine).

- Main dashboards: 7/7 loaded.
- Engineering tools: 3/3 opened.
- Included Heritage prototypes: 2/2 loaded.
- Responsive viewports without outer horizontal overflow: 6/6 (1920×1080, 1366×768, 1280×720, 800×480, 844×390, 390×844).
- DEMO animation advanced; `?mode=live` remained DEMO.
- A stale, synthetic endpoint in localStorage was ignored; no endpoint controls are present.
- External requests: 0; telemetry API requests: 0; JavaScript/page errors: 0; failed HTTP responses: 0.
- Selected dashboard persisted across reload (`legacy3`).

## Public GitHub Pages validation

The hosted URL `https://elitoow.github.io/revdash/` was opened with real Chrome and the same browser validation suite. The page loaded over HTTPS beneath `/revdash/`; all 7 dashboards, 3 tools, and 2 Heritage prototypes loaded; all six viewport sizes passed the overflow check; DEMO advanced; selection persisted; and there were zero external requests, telemetry requests, JavaScript/page errors, or failed HTTP responses. Fresh public captures are in `captures/`.

## GitHub Actions

Static CI run #3 on commit `38f707e9de54ebfe5f12eeb2271c31c706732b85` completed successfully (GitHub Actions run `46551934422`). It ran the repository's Python checks, JavaScript syntax validation and browser workflow. The first CI attempt was cancelled after the test server was found to serve the wrong root; the workflow was corrected and subsequent run #2 and run #3 passed. GitHub emitted a non-blocking notice that setup actions target Node 20 while the runner forces Node 24.

The first Pages deployment succeeded (`46551488566`). A subsequent rerun of that same workflow run failed because two artifacts named `github-pages` existed in the run; it was not a site failure. A fresh manual dispatch was run as `46552434680`. Artifact upload succeeded (artifact ID `15442190426`, digest `sha256:4d6016ac6b66a938bc4c50bbccd27fe92e809461ff2ce8f059d369d3aff297b2`), but `actions/deploy-pages` failed because its Pages API lookup returned zero artifacts. The upload is visible in the GitHub Actions artifact list. The first deployment remains successful and the public site is live and browser-validated. This points to a GitHub Pages artifact metadata/service issue; the failed run is not represented as a successful deploy.

## Limits

No ECU, PFW Bridge, vehicle, hardware, live telemetry, Android package, physical display, CSV export, calibration writing, or real-time PaviBus integration was tested. Diagnostics, Datalog, and Dashboard Studio are limited engineering views. Dashboard Studio does not have a validated layout-editing, save, or restore workflow. The Tune historical tool is read-only. Browser checks do not establish device certification, physical-instrument accuracy, or automotive safety.

