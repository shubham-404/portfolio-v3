# Resume work from V3.5

1. Read `status.md`, `AGENTS.md`, and `docs/V35_CHANGES.md`.
2. The working source is this folder. Run `pnpm test`, `pnpm preview:build`, `python scripts/validate_preview.py`; screenshots are in `docs/v35`.
3. The Next.js 16.5.3 production build is verified with `pnpm build`; rerun it after source or dependency changes. `public/site.css` must match `src/app/globals.css`.
4. Serve the generated preview on a normal local origin. Check all 10 case page navigation links, back/forward, scroll restoration, and same-page anchors, including route cover exit and incoming opening. The sandbox Chromium cannot navigate to localhost here.
5. Test on iOS Safari/Android Chrome, a keyboard, and reduced-motion. Verify hero seam, skills drag, full-screen menu, contextual cursor, and other effects at lower-power frame rates.
6. Set `NEXT_PUBLIC_SITE_URL` to the verified public origin; inspect actual social preview and Search Console indexing after deployment. Rebuild canonical/sitemap metadata using that origin.
7. Recover original V3.3 source and four missing case study records before treating this reconstructed portfolio as a fully lossless upgrade.

Do not misreport the Next build or real routing as passed; those remain unresolved.
