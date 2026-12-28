import test from "node:test";
import assert from "node:assert/strict";
import { renderHome, renderDetail, projects, slugs } from "../src/lib/site.mjs";
test("homepage has authentic contact and interactivity", () => {
  const s = renderHome();
  for (const part of [
    "Shubham Kumar Singh",
    "shubh.shubhamkrsingh@gmail.com",
    'id="heroSeam"',
    'id="mainMenu"',
    'id="routeCover"',
    "data-parallax",
    'class="under-tile"',
  ])
    assert.ok(s.includes(part), part);
});
test("all JSON projects have working case renderer and meaningful detail", () => {
  assert.equal(slugs.length, projects.length);
  for (const p of projects) {
    const s = renderDetail(p.slug);
    assert.ok(s);
    assert.ok(s.includes(p.title.replace(" (BETA)", "").slice(0, 3)));
    assert.ok(s.includes("case-reveal-toggle"));
    assert.ok(s.includes("What’s underneath"));
  }
});
test("static navigation is relative and Next navigation is rooted", () => {
  const s = renderHome({ staticMode: true });
  assert.match(s, /\.\/work\/knowledgepulse\/index.html/);
  assert.match(renderHome(), /href="\/work\/knowledgepulse"/);
  assert.match(
    renderDetail("knowledgepulse", { staticMode: true, detail: true }),
    /\.\.\/\.\.\/images\/knowledgepulse.webp/,
  );
});
test("unsafe HTML in data is escaped", () => {
  const s = renderHome();
  assert.ok(!s.includes('<script src="http'));
});
