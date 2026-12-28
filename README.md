# SHUBH — Under the Surface / V3.5

A JSON-driven portfolio implementation with a matching static browser preview. Built from the original project data and visual assets because the V3.3 source archive was not available as an editable file in this session.

**Important:** This is a compatible reconstructed implementation, **not a verified incremental patch** against the earlier V3.3 repository. Keep the V3.3 archive until you compare and merge. Four previously referenced archive projects have title/route placeholders only because their original detailed records were absent. Do not publish those placeholder case studies without restoring their actual content.

## Run the site

```bash
npm install
npm run dev
# http://localhost:3000
```

Run checks:

```bash
npm test
npm run preview:build
python scripts/validate_preview.py
npm run build
```

The `npm run build` step is **not verified here** because npm dependencies could not be installed; the registry was unavailable and the local npm cache does not contain Next.js/types.

## Try the static preview

The `preview/` folder is self-contained. Open `preview/index.html` in a normal browser, or serve it with `python -m http.server 8080` from the preview folder. Local relative links resolve, including project details and the résumé. For the most reliable browser transitions, use the local HTTP server.

## What is new

- Sticky hero-to-work handoff and three-direction left/top/right section shutter as each scene enters.
- Full-screen three-way departure cover and incoming left/top/right reveal for document-route navigation. Same-page anchor links remain native.
- Subtle requestAnimationFrame parallax on the hero portrait and project imagery, scoped using IntersectionObserver.
- Sticky work headline with all ten source-backed/archive projects moving over it, with media parallax.
- The reveal's inner wall contains actual links and is hidden from keyboard traversal until opened.
- Six real tools presented as playful, non-numeric pseudo-sliders that respond "That’s not how it works" near the attempted drag.
- One menu/close control at precisely the same position with keyboard navigation and Escape support.
- A playful closing sequence with short humorous line, actual social links, responsive SHUBH lettering, and direct email.
- Extra micro-interactions: scroll-rotating flower, clickable orbit seal, gentle contact emblem, responsive media tilt and click spark.
- Optional ambient music (original browser-synthesized sound, **off by default**) and motion toggle.
- Reduced-motion and touch alternatives. Text stays selectable, keyboard focus is visible, and direct contact is not behind a puzzle.

## File map

- `src/lib/site.mjs` — shared server-rendered HTML view functions, escapers and data-driven routes.
- `src/data/` — real profile, projects and social links; `archive.json` contains explicitly limited archive stubs.
- `src/app/` — Next.js App Router pages and metadata.
- `public/site.css` / `src/app/globals.css` — identical composed styles for static and Next.
- `public/interaction.js` — progressive animation and interaction controller, no per-frame React rerender.
- `scripts/build-preview.mjs` — generates static pages plus social metadata and crawler resources.
- `docs/V35_CHANGES.md` — V3.5 details and browser QA evidence.
- `public/og-image.png`, `llms.txt`, `llm.txt`, `favicon.ico` — share/search assets.
- `scripts/validate_preview.py` and `scripts/qa_fast.py` — path and Chromium checks.
- `AGENTS.md`, `status.md`, `PROGRESS.md`, `RESUME.md` — state and continuation instructions.

## Before production

1. Recover and compare the original V3.3 source ZIP. Merge any missing integrations, content and animation libraries rather than overwriting them blindly.
2. Replace the four archive stubs with their verified descriptions and links from the original V3.3 data. Verify that the six other case pages match the approved content.
3. Run `npm install && npm run build` in a connected environment and test Next route navigation and back/forward history.
4. Test Chrome/Safari/Firefox and actual touch devices, including email-app handoff and reduced motion.
5. Verify `NEXT_PUBLIC_SITE_URL` against the production origin (fallback from `src/data/profile.json`), inspect Open Graph cards and robots/sitemap; see `.env.example`.
