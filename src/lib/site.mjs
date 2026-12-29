import profile from "../data/profile.json" with { type: "json" };
import raw from "../data/projects.json" with { type: "json" };
import rawSocial from "../data/social.json" with { type: "json" };
import archive from "../data/archive.json" with { type: "json" };
const social = rawSocial.filter((x) => x.url);
const pic = [
  "knowledgepulse.webp",
  "utsav.webp",
  "neuroshield.webp",
  "vault.webp",
  null,
  null,
];
const projects = [...raw, ...archive].map((p, i) => {
  const slug =
    p.title === "Utsav (BETA)"
      ? "utsav"
      : p.title === "Portfolio archive"
        ? "portfolio-archive"
        : p.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/-$/, "");
  return {
    ...p,
    slug,
    art: pic[i],
    wheelArt: pic[i] ?? `covers/${slug}.svg`,
    color: [
      "#d6e2f3",
      "#dfc7a2",
      "#d3dfe0",
      "#dec5ca",
      "#d0dbbe",
      "#d4cad5",
      "#e1dadd",
      "#d7dce0",
      "#dbcfcb",
      "#d5e1d2",
    ][i],
  };
});
const safe = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        x
      ],
  );
const ctx = ({ staticMode = false, detail = false } = {}) => ({
  staticMode,
  detail,
  asset: (f) => `${staticMode ? (detail ? "../../" : "./") : "/"}${f}`,
  home: (hash = "") =>
    staticMode ? `${detail ? "../../" : "./"}index.html${hash}` : `/${hash}`,
  page: (slug) =>
    staticMode
      ? `${detail ? "../" : "./work/"}${slug}/index.html`
      : `/work/${slug}`,
});
const mark = (s) =>
  safe(s).replace(
    /(tenant|retrieval|firebase|access|permission|data|question|patient|answer|capacity|architecture|model)/gi,
    "<mark>$1</mark>",
  );
function header(c) {
  return `<a class="skip-link" href="#main">Skip to content</a><header class="topbar ${c.detail ? "topbar-light" : ""}" id="topbar"><a class="wordmark" href="${c.home()}" aria-label="Shubh home">s<span class="cherry">↗</span></a><nav class="quicknav" aria-label="Main"><a href="${c.home("#work")}">Work</a><a href="${c.home("#about")}">About</a><a href="${c.home("#contact")}">Contact</a></nav><button id="menuToggle" type="button" class="menu-toggle" aria-expanded="false" aria-controls="mainMenu"><span class="menu-state">Menu</span><span class="menu-glyph" aria-hidden="true"><i></i><i></i></span></button></header><div class="full-menu" id="mainMenu" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Navigation"><div class="menu-inner"><span class="menu-note">A few places to get lost.</span><nav class="menu-links"><a href="${c.home("#work")}">Work <span>↗</span></a><a href="${c.home("#about")}">About <span>↗</span></a><a href="${c.home("#contact")}">Contact <span>↗</span></a><a href="${c.asset("resume.pdf")}" target="_blank" rel="noopener">Résumé <span>↗</span></a></nav><div class="menu-extras"><button id="motionControl" type="button" aria-pressed="false">Motion: on</button><button id="musicControl" type="button" aria-pressed="false">Music: off <span aria-hidden="true">♫</span></button><div class="menu-social">${social
    .slice(0, 3)
    .map(
      (x) =>
        `<a href="${safe(x.url)}" target="_blank" rel="noopener noreferrer">${safe(x.title)} ↗</a>`,
    )
    .join("")}</div></div></div></div>`;
}
function flower(name = "flower") {
  return `<svg class="${name}" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="50" cy="28" rx="11" ry="23" transform="rotate(${i * 36} 50 50)"/>`).join("")}<circle cx="50" cy="50" r="8" fill="currentColor"/></g></svg>`;
}
function projectTile(p, i, c) {
  return `<article class="work-tile" data-inview data-parallax="${i % 2 ? "0.09" : "-0.09"}" style="--project-ink:${p.color};--tile-order:${i}"><a class="tile-image magnetic" data-cursor="View" href="${c.page(p.slug)}" aria-label="Read about ${safe(p.title)}"><div class="tile-image-inner">${p.art ? `<img loading="lazy" src="${c.asset("images/" + p.art)}" alt="${safe(p.imageAlt ?? p.title + " project")}">` : `<span class="no-image">${safe(p.title)}</span>`}</div><span class="tile-open" aria-hidden="true">↗</span></a><div class="tile-details"><a href="${c.page(p.slug)}" class="tile-title">${safe(p.title.replace(" (BETA)", ""))}</a><span>${safe(p.summary ?? p.category)}</span></div></article>`;
}
function heroUnderHeader() {
  return `<span>Behind the obvious.</span><h2>There’s a little more underneath.</h2>`;
}
function heroUnderBottom() {
  return `${flower("under-flower")}<span>Choose something. Follow the question.</span>`;
}
function heroFront(c) {
  return `<div class="hero-small" data-entrance>Software engineering <span>·</span> Artificial intelligence</div><div class="hero-name" aria-label="SHUBH"><span class="hero-word">${"SHUBH"
    .split("")
    .map(
      (ch, i) =>
        `<span class="name-char n${i + 1}" data-letter="${ch}" aria-hidden="true">${ch}</span>`,
    )
    .join(
      "",
    )}</span><span class="name-dot" aria-hidden="true">.</span></div><img class="portrait" id="portrait" src="${c.asset("images/portrait.webp")}" alt="Portrait illustration of Shubham Kumar Singh" fetchpriority="high" draggable="false"><div class="hero-identity" data-entrance><strong>${safe(profile.name)}</strong><span>Engineer, curious about how things work.</span></div><a class="hero-scroll-tip" href="#work" aria-label="Scroll down to explore projects"><span>Scroll to explore</span><i aria-hidden="true">↓</i></a><a class="hero-next" href="#work" aria-label="Explore projects">↓</a>`;
}
function heroSeam() {
  return `<button class="seam-handle magnetic" id="heroSeam" type="button" aria-label="Drag or click to reveal more" aria-valuemin="0" aria-valuemax="100" aria-valuenow="12" role="slider" tabindex="0"><span>↔</span></button><div class="seam-caption">Pull to look closer</div>`;
}
function hero(c) {
  return `<section class="hero scene" id="hero" aria-label="Introduction"><div class="hero-under" id="heroUnder"><div class="under-header" data-inview>${heroUnderHeader()}</div><div class="under-wall" aria-label="Explore projects from the reveal">${projects
    .slice(0, 5)
    .map(
      (p, i) =>
        `<a class="under-tile" href="${c.page(p.slug)}" style="--u:${i}" data-cursor="Open"><span class="under-n">0${i + 1}</span><strong>${safe(p.title)}</strong><span aria-hidden="true">↗</span></a>`,
    )
    .join(
      "",
    )}</div><div class="under-bottom">${heroUnderBottom()}</div></div><div class="hero-front" id="heroFront">${heroFront(c)}</div>${heroSeam()}</section>`;
}
function workThreshold() {
  return `<p>Selected work and experiments</p><h2>Less talk.<br><em>More making.</em></h2><div class="work-oddity"><button class="bloom-button magnetic" type="button" aria-label="Spin the flower" data-cursor="Spin">${flower("bloom")}</button><a href="#work-gallery">Keep scrolling <span>↓</span></a></div>`;
}
function work(c) {
  return `<section class="work scene" id="work"><div class="work-threshold" data-inview>${workThreshold()}</div><div class="work-gallery" id="work-gallery" aria-label="All projects">${projects.map((p, i) => projectTile(p, i, c)).join("")}</div></section>`;
}
function skills(c) {
  const defaultSlug = projects[0]?.slug || "knowledgepulse";
  const rawSkills = Array.isArray(profile.skills)
    ? profile.skills
    : (profile.tools || []).map((t) =>
        typeof t === "string" ? { name: t, level: 7, slug: defaultSlug } : t,
      );
  const items = rawSkills.map((item) => {
    const name = item?.name ?? String(item);
    const level = Math.max(0, Math.min(10, Number(item?.level ?? 5)));
    const slug = item?.slug || defaultSlug;
    return { name, level, percent: level * 10, slug };
  });
  return `<section class="skills scene" id="skills" aria-labelledby="skillsHeading"><div class="skills-heading" data-inview><span>Things I work with</span><h2 id="skillsHeading">Tools for the <em>curious.</em></h2><p>Looks like a slider. There’s only one way to find out.</p></div><div class="skill-rack">${items.map(({ name, level, percent, slug }, i) => `<div class="skill-row" data-inview style="--skill-i:${i}"><a href="${c.page(slug)}" class="skill-title" aria-label="See ${safe(name)} in a project">${safe(name)} <span aria-hidden="true">↗</span></a><div class="skill-play" data-skill="${safe(name)}" data-level="${level}" style="--skill-level:${percent}%"><div class="skill-track-wrap"><span class="skill-track" aria-hidden="true"><span class="skill-track-line"></span></span><button class="skill-knob" type="button" role="slider" aria-label="${safe(name)} skill level ${level} out of 10" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${level}" aria-valuetext="${level} out of 10" data-cursor="Slide" aria-describedby="skillsHint"><span aria-hidden="true">↔</span></button><span class="skill-bubble" role="status" aria-live="polite">That’s not how it works.</span></div><span class="skill-level" aria-hidden="true">${level}/10</span></div></div>`).join("")}</div><p class="skills-hint" id="skillsHint">Click a skill to see where I used it.</p></section>`;
}
function about(c) {
  return `<section class="about scene" id="about"><div class="about-marquee" aria-hidden="true"><div>CURIOUS BY DEFAULT&nbsp; · &nbsp;CURIOUS BY DEFAULT&nbsp; · &nbsp;</div></div><div class="about-grid"><div class="about-image-zone" data-inview data-parallax="0.08"><div class="about-photo"><img src="${c.asset("images/portrait.webp")}" loading="lazy" alt="Shubham illustrated portrait"></div><button type="button" class="orbit-seal magnetic" data-cursor="Turn" aria-label="Turn the orbiting emblem"><span>still figuring it out ↗</span></button></div><div class="about-copy" data-inview><h2>I like finding the <i>interesting bit.</i></h2><p>I'm studying Computer Science at the National Institute of Engineering, Mysuru. Between classes, I build software and help organize things at Anveshan.</p><div class="about-reveal"><button type="button" class="about-flip" aria-expanded="false" aria-controls="about-flip-panel">One more thing <span>↗</span></button><div class="about-flip-panel" id="about-flip-panel" hidden>Most projects start with a question. The fun part is finding out what the first answer missed.</div></div><a class="text-link" href="${c.asset("resume.pdf")}" target="_blank" rel="noopener">The official version ↗</a></div></div></section>`;
}
function socialLinks() {
  return social
    .slice(0, 4)
    .map(
      (x, i) =>
        `<a class="social-link magnetic" data-cursor="Visit" href="${safe(x.url)}" target="_blank" rel="noopener noreferrer" style="--i:${i}"><span class="social-icon" aria-hidden="true">${["↗", "in", "◌", "◎"][i]}</span>${safe(x.title)} <span>↗</span></a>`,
    )
    .join("");
}
function contact(c) {
  return `<section class="contact scene" id="contact"><div class="contact-intro" data-inview><span>One last question.</span><h2>What should we<br><em>figure out next?</em></h2></div><div class="contact-coin" aria-hidden="true"><span>✳</span></div><div class="contact-action" data-inview><a class="email-link magnetic" href="mailto:${safe(profile.email)}" data-cursor="Email">${safe(profile.email)} <span>↗</span></a><button class="copy-email" type="button" data-email="${safe(profile.email)}" aria-live="polite">Copy address</button></div><footer class="real-footer"><p class="footer-quote" data-inview>“I make computers do things. Usually on purpose.”</p><div class="footer-social" data-inview>${socialLinks()}</div><div class="footer-brand" data-cursor="Play" tabindex="0" aria-label="Interactive word Shubh"><span>${"SHUBH."
    .split("")
    .map((s) => `<i>${s}</i>`)
    .join(
      "",
    )}</span></div><div class="footer-base"><span>© ${new Date().getFullYear()} Shubham Kumar Singh</span><a href="#hero">Back to the top ↑</a></div></footer></section>`;
}
export function renderHeader(o = {}) {
  return header(ctx(o));
}
export function renderHeroUnderHeader() {
  return heroUnderHeader();
}
export function renderHeroUnderBottom() {
  return heroUnderBottom();
}
export function renderHeroFront(o = {}) {
  return heroFront(ctx(o));
}
export function renderHeroSeam() {
  return heroSeam();
}
export function topFiveCards(o = {}) {
  const c = ctx(o);
  return projects.slice(0, 5).map((p, i) => {
    const name = p.title.replace(" (BETA)", "");
    return {
      idx: i + 1,
      wordmark: name,
      title: name,
      img: c.asset(`images/${p.wheelArt}`),
      href: c.page(p.slug),
    };
  });
}
export function renderHero(o = {}) {
  return hero(ctx(o));
}
export function renderWorkThreshold() {
  return workThreshold();
}
export function renderSkills(o = {}) {
  return skills(ctx(o));
}
export function renderAbout(o = {}) {
  return about(ctx(o));
}
export function renderContact(o = {}) {
  return contact(ctx(o));
}
export function renderExtras() {
  return extras();
}
export function workWheelItems(o = {}) {
  const c = ctx(o);
  return projects.map((p) => ({
    title: p.title.replace(" (BETA)", ""),
    image: c.asset(`images/${p.wheelArt}`),
    href: c.page(p.slug),
  }));
}
export function renderHome(o = {}) {
  const c = ctx(o);
  return `${header(c)}<main id="main"><div class="hero-stage">${hero(c)}</div>${work(c)}${skills(c)}${about(c)}${contact(c)}</main>${extras()}`;
}
function architecture(p) {
  const details = p.caseStudy;
  const answer =
    p.decision?.answer || details?.implementation || p.summary || p.description;
  return `<div class="engineering-content"><span class="eyebrow">What’s underneath</span><h3>${safe(p.decision?.question ?? "The decisions behind it.")}</h3><p>${mark(answer)}</p>${
    details?.challenges?.length
      ? `<div class="engineering-facts">${details.challenges
          .slice(0, 2)
          .map(
            ([a, b]) =>
              `<div><strong>${safe(a)}</strong><p>${mark(b)}</p></div>`,
          )
          .join("")}</div>`
      : ""
  }</div>`;
}
export function renderDetail(slug, o = {}) {
  const c = ctx({ ...o, detail: true });
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;
  const p = projects[idx],
    next = projects[(idx + 1) % projects.length],
    details = p.caseStudy || {};
  const links = [
    p.url
      ? `<a href="${safe(p.url)}" target="_blank" rel="noopener noreferrer">Live project ↗</a>`
      : "",
    p.github
      ? `<a href="${safe(p.github)}" target="_blank" rel="noopener noreferrer">Source code ↗</a>`
      : "",
  ]
    .filter(Boolean)
    .join("");
  return `${header(c)}<main class="case-main" id="main"><section class="case-cover scene" style="--case-color:${p.color}"><a class="back-work" href="${c.home("#work")}">← All work</a><div class="case-cover-inner" data-inview><h1>${safe(p.title.replace(" (BETA)", "")).replace(/([a-z])([A-Z])/g, "$1<wbr>$2")}</h1><p>${safe(p.summary || p.description)}</p><div class="case-links">${links}</div></div><div class="case-cover-art" data-parallax=".06">${p.art ? `<img src="${c.asset("images/" + p.art)}" alt="${safe(p.imageAlt ?? p.title)}">` : `<span>${safe(p.title)}</span>`}</div><span class="case-scroll">Keep exploring ↓</span></section><section class="case-story scene"><div class="case-problem" data-inview><span>Why it exists</span><h2>${safe(details.subtitle || p.summary || p.title)}</h2><p>${mark(details.about || p.description)}</p></div><div class="case-pull" data-inview><div class="case-pull-art" data-parallax="-0.06">${p.art ? `<img loading="lazy" src="${c.asset("images/" + p.art)}" alt="${safe(p.title)} interface">` : `<div class="case-abstract">${safe(p.title)}</div>`}</div><div class="case-pull-copy"><span>The interesting part</span><h2>There’s more<br><em>behind it.</em></h2><p>${mark(details.implementation || p.decision?.answer || p.summary)}</p><button class="case-reveal-toggle" type="button" aria-expanded="false" aria-controls="case-under">Show the engineering <span>↗</span></button></div></div><div class="case-under" id="case-under" aria-hidden="true">${architecture(p)}</div><div class="case-outro" data-inview>${details.nextIdea ? `<div><span>Next time</span><p>${safe(details.nextIdea)}</p></div>` : ""}<a href="${c.page(next.slug)}">Up next <strong>${safe(next.title)}</strong> <span>↗</span></a></div></section>${contact(c)}</main>${extras()}`;
}
function extras() {
  return `<div class="intro-cover" id="introCover" aria-hidden="true"><div class="intro-half intro-a"></div><div class="intro-half intro-top"></div><div class="intro-half intro-b"></div><div class="intro-sign">shubh<span>.</span></div></div><div class="route-cover" id="routeCover" aria-hidden="true"><div class="route-left"></div><div class="route-top"></div><div class="route-right"></div><span class="route-mark">↗</span></div><div class="cursor-art" id="cursorArt" aria-hidden="true"><span id="cursorLabel">↗</span></div><div class="click-spark" id="clickSpark" aria-hidden="true">✶</div>`;
}
export const slugs = projects.map((p) => p.slug);
export { projects, profile };
