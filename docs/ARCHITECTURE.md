# RevDash architecture

## Static collection shell

`index.html` is the collection entry point. `gallery.js` loads the selected main dashboard in an iframe with a panel identifier. All paths are relative so the site can run at `/revdash/`. The shell stores the selected panel in browser `localStorage`.

## Main dashboard runtime

`main-assets/dashboard/index.html` contains the historical canvas dashboard and its local simulated telemetry. The public build has a constant DEMO mode, no endpoint setting, and no network transport. Saved settings are read through a small allowlist (`smooth`, `rpmMax`, `overlay`), so stale endpoint values from older local storage are ignored. A `?mode=live` query parameter does not change this behavior.

Seven main views share the same simulated state. Diagnostics and Datalog are limited visual views. Dashboard Studio/Modular is a view-only historical layout preview; layout editing, instrument placement, property editing, and layout save/restore are not implemented or validated.

## Heritage collection

PAVI Dash P0.1 Standalone and Fullscreen Concept remain isolated historical pages and do not share the main telemetry state. Dash Demo Orbit is withheld from this distribution: its 29 unique embedded PNG images (165×165) have no identifiable license, attribution, or provenance notice. Its source and assets remain in the preserved private archive.

## Excluded material

RUA sprites, P0 Road, desktop/Android builds, private map captures, PAVI Dash 2.0 Concept A, Figma/Penpot source files, and any unclear third-party material are excluded. This repository is static; Python is only an optional local file server.
