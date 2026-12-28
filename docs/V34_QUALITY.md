# V3.4 quality and implementation notes

## Creative changes

The original V3.3 *visual direction* is reconstructed from prior screenshots, not recreated pixel-perfectly: oversized SHUBH letterforms, illustrated transparent portrait, dark material with neon lime cutaway and cherry punctuations.

The previous homepage had too many minor labels and auxiliary actions. This iteration keeps the essential routes and a small content hierarchy: strong identity, four featured products, one personal note and a direct way to connect. Additional products live behind an intentional index toggle.

## New interactive scenes

1. **Hero**: split seam uncovers four real destination links; cursor and drag are tactile, with keyboard arrow controls and `aria-valuenow`.
2. **Work**: colored real product images occupy different scales; a rotating bloom indicates exploration; project media tilts subtly and scrolls at a different speed.
3. **About**: large portrait collage, a clickable rotating seal and an optional personal note, not an oversized generic biography.
4. **Contact**: simple email and copy control, a gentle drift emblem, four real social links and massive pointer-reactive typography.
5. **Projects**: large typographic cover, project visual, human explanation, optional engineering reveal and next-project action. Technical highlights appear only on scrolling or after the engineering layer opens.

## Animation design

- Entrance shutters clear the previous scene in a physical upward movement.
- A route link closes a full-screen lime material, then the destination opens a coordinated lime split cover.
- IntersectionObserver drives reveal events and visibility for perpetual decoration. Passive scroll + one rAF loop drives only visible parallax elements.
- CSS composited transforms, clip-path and transform-friendly media tilts avoid layout thrashing. The React tree never receives high-frequency pointer positions.
- `prefers-reduced-motion` and user-controlled Motion: off suppress decorative movement, and content stays visible without JS where practical.

## Verification

`npm test`: 4/4. Static generator: 11 HTML documents / 10 project detail routes. Path audit: 163 local refs, none missing.

Chromium `set_content` in-memory fixture at 320, 390, 768, 1440, 1920: no horizontal overflow, no uncaught script errors; menu opens and closes with same button, case engineering reveal opens, mobile seam works when menu close transition has finished. Key interactive controls are present and semantic.

Blocked: user-provided V3.3 source code unavailable; Next dependencies cannot install from npm offline; no real navigation across origin could be tested. Four archive pages deliberately preserve only titles and an honest missing-detail notice. Do not infer real architecture.

The 5-width QA report is in `docs/QA_RESULTS.json`. Screenshot captures are in `docs/screens/`.
