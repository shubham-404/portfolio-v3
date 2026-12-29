import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  renderHome,
  projects,
  slugs,
  profile,
  workWheelItems,
} from "../src/lib/site.mjs";
const root = new URL("../", import.meta.url);
const read = (s) => readFileSync(new URL(s, root), "utf8");
test("All ten projects exposed to WorksWheel and pinned work threshold", () => {
  const html = renderHome();
  assert.match(html, /class="work-threshold"/);
  assert.doesNotMatch(html, /more-work-trigger/);
  assert.equal(projects.length, 10);
  const wheelItems = workWheelItems();
  assert.equal(wheelItems.length, 10);
  for (const item of wheelItems) {
    assert.ok(item.title);
    assert.ok(item.image.startsWith("/images/"));
    assert.ok(item.href.startsWith("/work/"));
    assert.ok(existsSync(new URL("public" + item.image, root)), item.image);
  }
});
test("Skills interactions read level out of 10 from profile.json and stay keyboard accessible", () => {
  const html = renderHome();
  assert.equal(
    (html.match(/class="skill-knob"/g) || []).length,
    profile.skills.length,
  );
  assert.match(html, /That’s not how it works/);
  assert.match(html, /aria-describedby="skillsHint"/);
  assert.match(html, /href="\/work\/knowledgepulse"/);
  for (const s of profile.skills) {
    assert.ok(
      html.includes(`--skill-level:${s.level * 10}%`),
      `${s.name} level percentage`,
    );
    assert.ok(html.includes(`${s.level}/10`), `${s.name} level readout`);
  }
});
test("Three directional entry and route curtains", () => {
  const html = renderHome();
  assert.match(html, /class="route-top"/);
  assert.match(html, /class="intro-half intro-top"/);
  const code = read("public/interaction.js");
  assert.match(code, /curtain-top/);
  assert.match(code, /is-arriving/);
  assert.match(code, /is-opening/);
});
test("Social sharing and crawler resources are present and project metadata is independent", () => {
  const doc = read("src/app/layout.tsx");
  for (const key of [
    "openGraph",
    "twitter",
    "canonical",
    "metadataBase",
    "manifest",
  ])
    assert.ok(doc.includes(key));
  for (const path of [
    "public/og-image.png",
    "public/favicon.ico",
    "public/llms.txt",
    "public/llm.txt",
    "src/app/robots.ts",
    "src/app/sitemap.ts",
    "src/app/work/[slug]/page.tsx",
  ])
    assert.ok(existsSync(new URL(path, root)), path);
  assert.equal(slugs.length, 10);
});
