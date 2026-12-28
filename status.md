# STATUS — V3.5 / December 29, 2026

**Build state:** Source and static preview generated. **Not production verified.** Based on mountable V3.4 source ZIP (itself a reconstructed repo); original V3.3 archive still needs comparison/merge.

## Implemented
- [x] Hero pinned during scroll handoff; no accidental hero fade.
- [x] Single fixed and aligned Menu/Close button, visible above hero reveal; readable across light/dark scenes.
- [x] Smaller context cursor offset away from actual pointer.
- [x] Pinned `Less talk. / More making.` headline, with all 10 project visuals passing over it; subtle parallax retained; no collapsed experiments list.
- [x] New data-backed skills scene before About, with tactile pseudo-sliders and localized "That’s not how it works" message; keyboard/touch/pointer access.
- [x] Coordinated three-direction left/top/right shutters on sections and route covers, including arrival and departure state, reduced-motion fallback.
- [x] Sharing SEO: per-route canonical and OG/Twitter metadata, 1200×630 preview image, favicon, sitemap, robots, manifest, `llm.txt`, `llms.txt`, Person structured data.
- [x] `public/site.css` and `src/app/globals.css` synchronized; matching static/Next renderer.
- [x] Progress, agent recovery and screenshots documented.

## Verified
- [x] 8/8 Node renderer/source tests.
- [x] Generated 11 HTML routes and validated 197 local references (0 missing).
- [x] Chromium fixture: 320, 390, 768, 1440, 1920 widths with no overflow, menu/hero interaction checks, skills message, sticky work and 0 JS page errors.
- [x] Separate scroll/transition fixture: 390, 1440, 2560 widths; hero remains pinned after 35vh scroll, three panes cover/retract, skills bubble visible.
- [x] KnowledgePulse case at 390: marks enter only after scroll and engineering layer toggles.
- [x] Visual inspection: desktop/mobile hero, work, skills and 3-way route cover.

## Outstanding
- [ ] Real Next.js production build — npm offline install returns ENOTCACHED; dependencies unavailable.
- [ ] Real route/navigation handoff and browser history — test in normal localhost or deployed origin; Chromium environment blocks navigation.
- [ ] Restore details of 4 archive-only projects and merge earlier V3.3 features missing from V3.4 reconstruction.
- [ ] Real-device touch, browser compatibility, profiling and accessibility audit.
- [ ] Verify `NEXT_PUBLIC_SITE_URL` / `profile.origin` is the deployed canonical origin and review external URLs before launch.

See `docs/V35_CHANGES.md`, `docs/v35/qa.json`, `docs/v35/qa-scroll.json`, `docs/v35/qa-case.json`.
