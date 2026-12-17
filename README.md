# RevDash

![RevDash Automotive Dashboard Library](assets/revdash-preview.png)

RevDash is an experimental library of historical automotive dashboard designs. Its public demonstration uses simulated telemetry only. It is not an ECU, firmware, certified instrument cluster, or vehicle validated system.

## What is included

- Seven main dashboards: OEM, HYBRID, DIGITAL, SPORT, ECO, LEG V2, and LEG V3.
- Three engineering views: Diagnostics (simulated, read-only), Datalog (local visual history; CSV export is not implemented), and Dashboard Studio (a view-only historical layout preview).
- Two isolated historical prototypes: PAVI Dash P0.1 Standalone and Fullscreen Concept.
- A shared simulated telemetry stream for compatible main dashboards, plus local browser persistence for the selected panel and visual settings.

The 25 historical compositions catalogued during archaeology are not the number of dashboards in this release. HIST-07, Dash Demo Orbit, is withheld because the redistribution rights for its 29 embedded image assets could not be verified. RUA sprites, P0 Road, desktop and unvalidated Android builds, map imagery, PAVI Dash 2.0 Concept A, Figma/Penpot material, private data, and other uncleared components are excluded.

## Run locally

Serve this folder as static files. Python is optional and only serves the files; the app has no Python backend requirement.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. The public app remains in DEMO mode even if opened with `?mode=live`. The public source contains no telemetry endpoint or transport code and makes no ECU, PFW Bridge, or external service connections.

## GitHub Pages

Live demo: [https://elitoow.github.io/revdash/](https://elitoow.github.io/revdash/).

The site uses relative paths and runs under `/revdash/` as a static GitHub Pages project site. `.github/workflows/pages-manual.yml` contains a manual deployment workflow, separate from CI.

## Checks

```sh
python -m unittest discover -s tests -v
node --check gallery.js
```

Browser validation uses Chromium with Playwright; see `docs/TEST_RESULTS.md` for the actual run results. The Dashboard Studio preview does not implement adding/removing instruments, repositioning, property editing, or save/restore of layouts.

## Provenance, AI assistance, and license

The project was developed predominantly with Codex under the owner's direction, according to the owner. Available records do not assign every historical line or asset individually. The MIT license in this repository applies only to the included material authorized for redistribution. See `docs/PROVENANCE_AND_LICENSE_REVIEW.md` and `docs/FINAL_ASSET_LICENSE_REVIEW.md`; withheld and excluded material is not covered.

## Project History

- **Public release:** repository created 2026-12-01.
- **Lineage:** This release includes an isolated historical prototype, PAVI Dash P0.1. The reported July 2026 date is not yet verified.
- **Last verified push:** 2026-12-16. Status: experimental.
- **Development and AI assistance:** Most code was generated with AI coding assistants (including Codex, ChatGPT and Claude) under the owner's direction; some parts were written by the owner. Line-by-line authorship is not claimed. Owner's contribution: requirements, technical direction, domain knowledge, testing, quality evaluation, integration and decisions.
- **Limits:** Experimental; limitations and negative results are kept in the docs.

## Language

Brazilian Portuguese: [README.pt-BR.md](README.pt-BR.md).
