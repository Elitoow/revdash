# Provenance and license review

## Scope and method

The release candidate was created from the Phase 01-C.03 public candidate ZIP, after integrity was checked against its 129-entry SHA-256 manifest. This F.03 tree is a separate copy. Original archives and earlier candidates remain unchanged.

Static review covered the selected HTML, JavaScript, CSS, assets, tests, workflows, historical references, dependency declarations, and available project records. No third-party dependency is bundled by the static runtime. Playwright is used only for automated validation and is not shipped as application code.

## Material decisions

| Material | Release decision | Basis and limitation |
|---|---|---|
| Main Web dashboard and collection shell | Included under MIT | Owner authorized MIT for material whose redistribution is cleared. Available records do not provide line-by-line authorship attribution. |
| OEM, HYBRID, DIGITAL, SPORT, ECO, LEG V2, LEG V3 | Included | Selected historical local visuals/code; no explicit third-party license marker was identified in the selected material. Owner's release authorization applies to material controlled by the project. |
| PAVI Dash P0.1 Standalone | Included as isolated historical prototype | No remote service or credential marker was identified in the selected page. |
| Fullscreen Concept | Included as isolated historical prototype | No remote service or credential marker was identified in the selected page. |
| Dash Demo Orbit | Withheld | 29 unique embedded PNG data images, each 165×165; no license, attribution, or provenance notice identified. The entire prototype is omitted to avoid redistributing uncertain assets. |
| RUA sprite sets | Excluded | Redistribution authorization unresolved. |
| P0 Road | Excluded | Historical private network configuration and telemetry transport. |
| Desktop/Android, maps, Concept A, Figma/Penpot | Excluded | Validation, privacy, or redistribution rights remain unresolved. |
| Third-party runtime dependencies | None bundled | Static runtime uses browser APIs and local assets only. Playwright is test-only. |

## AI assistance and attribution

The owner reports that RevDash was developed predominantly by Codex under the owner's direction. The available history supports AI-assisted integration and documentation, but does not establish individual authorship for every recovered line or asset. This limitation is disclosed rather than converted into a claim of line-by-line originality. Owner authorization does not grant rights to third-party material; uncertain Orbit assets and other uncleared material are excluded.

## License boundary

The owner explicitly authorized MIT for material in this public candidate whose redistribution is authorized. The root `LICENSE` contains the full MIT text and the same copyright notice used in the owner's other released projects. It does not purport to license excluded or unidentified third-party material. Any third-party notice found in future review must be preserved and its terms followed.

## Static security review

The public dashboard transport was removed: no `fetch`, XMLHttpRequest, WebSocket, telemetry endpoint, or endpoint setting remains in the selected main runtime. Demo mode is constant, and legacy settings are loaded through an allowlist. The Orbit data-URI assets are absent from this release. A separate final scan is recorded in `FINAL_ASSET_LICENSE_REVIEW.md`.

## Project History

- **Public release:** repository created 2026-12-01.
- **Lineage:** This release includes an isolated historical prototype, PAVI Dash P0.1. The reported July 2026 date is not yet verified.
- **Last verified push:** 2026-12-16. Status: experimental.
- **Development and AI assistance:** Most code was generated with AI coding assistants (including Codex, ChatGPT and Claude) under the owner's direction; some parts were written by the owner. Line-by-line authorship is not claimed. Owner's contribution: requirements, technical direction, domain knowledge, testing, quality evaluation, integration and decisions.
- **Limits:** Experimental; limitations and negative results are kept in the docs.
