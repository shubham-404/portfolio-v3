import { mkdir, writeFile, copyFile, cp } from "node:fs/promises";
import {
  renderHome,
  renderDetail,
  slugs,
  projects,
  profile,
} from "../src/lib/site.mjs";
const dir = new URL("../preview/", import.meta.url);
await mkdir(dir, { recursive: true });
const origin = (process.env.NEXT_PUBLIC_SITE_URL || profile.origin).replace(
  /\/$/,
  "",
);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const description =
  "Software engineering, AI systems and the decisions behind the projects by Shubham Kumar Singh.";
const doc = (content, opts = {}) => {
  const {
    detail = false,
    title = "Shubh — Under the Surface",
    slug = "",
    summary = description,
  } = opts;
  const prefix = detail ? "../../" : "./";
  const canonical = origin + (detail ? `/work/${slug}` : "");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#151b1d"><title>${esc(title)}</title><meta name="description" content="${esc(summary)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${esc(canonical)}"><link rel="icon" type="image/x-icon" href="${prefix}favicon.ico"><link rel="manifest" href="${prefix}manifest.webmanifest"><meta property="og:type" content="${detail ? "article" : "website"}"><meta property="og:site_name" content="Shubh"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(summary)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(origin)}/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="SHUBH — portfolio with software engineering and AI projects"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(summary)}"><meta name="twitter:image" content="${esc(origin)}/og-image.png"><link rel="stylesheet" href="${prefix}site.css"></head><body><noscript><style>.intro-cover,.scene-curtain{display:none!important}</style></noscript>${content}<script src="${prefix}interaction.js" defer></script></body></html>`;
};
await writeFile(
  new URL("index.html", dir),
  doc(renderHome({ staticMode: true })),
);
for (const [i, slug] of slugs.entries()) {
  const path = new URL(`work/${slug}/`, dir);
  await mkdir(path, { recursive: true });
  const p = projects[i];
  await writeFile(
    new URL("index.html", path),
    doc(renderDetail(slug, { staticMode: true }), {
      detail: true,
      slug,
      title: `${p.title} — Behind the Build | Shubh`,
      summary: p.summary || p.description || description,
    }),
  );
}
for (const item of [
  "site.css",
  "interaction.js",
  "resume.pdf",
  "og-image.png",
  "favicon.ico",
  "manifest.webmanifest",
  "llm.txt",
  "llms.txt",
])
  await copyFile(
    new URL("../public/" + item, import.meta.url),
    new URL(item, dir),
  );
await cp(
  new URL("../public/images/", import.meta.url),
  new URL("images/", dir),
  { recursive: true },
);
const routes = ["", ...slugs.map((s) => "/work/" + s)];
const xml = `<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map((s) => `<url><loc>${esc(origin + s)}</loc></url>`).join("")}</urlset>`;
await writeFile(
  new URL("robots.txt", dir),
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
);
await writeFile(new URL("sitemap.xml", dir), xml);
console.log(
  "Built static preview:",
  slugs.length,
  "project pages, OG metadata and crawler files",
);
