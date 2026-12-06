import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const loadYaml = path =>
  JSON.parse(
    execFileSync(
      "ruby",
      ["-W0", "-ryaml", "-rjson", "-e", "puts JSON.generate(YAML.load_file(ARGV[0]))", new URL(path, import.meta.url).pathname],
      { encoding: "utf8" }
    )
  );

const home = loadYaml("../_data/homepage.yml");
const nav = loadYaml("../_data/navigation.yml");
const about = read("../_pages/about.md");
const mainTpl = read("../_includes/homepage-main.html");
const cardTpl = read("../_includes/homepage-card.html");
const homepageJs = read("../assets/js/homepage.js");

test("homepage organizes 8 agent papers into 3 clusters, highlights 5 representative works, and removes author-order labels", () => {
  assert.deepEqual(
    home.threads.map(t => [t.id, t.roman, t.paper_ids]),
    [
      ["belief-states", "CLUSTER I", ["pos", "gos"]],
      ["tools-collaboration", "CLUSTER II", ["toolrca", "trioxpert", "krca"]],
      ["memory-evolution", "CLUSTER III", ["opsagent", "opsmem", "flowxpert"]]
    ]
  );

  const repIds = home.papers.filter(p => p.representative).map(p => p.id);
  assert.deepEqual(repIds, ["toolrca", "pos", "gos", "opsagent", "trioxpert"]);

  const collabIds = home.papers.filter(p => p.tier === "collaboration").map(p => p.id);
  assert.deepEqual(collabIds, ["page", "why-transformers", "dynamicregress", "pipcell"]);

  for (const p of home.papers) {
    assert.equal(p.role, undefined, `Unexpected author rank on ${p.id}`);
    assert.match(p.authors, /<strong>Yu Luo<\/strong>/);
    assert.ok(p.gx > 0 && p.gx < 1 && p.gy > 0 && p.gy < 1, `Invalid galaxy coords for ${p.id}`);
  }

  assert.doesNotMatch(
    JSON.stringify(home) + mainTpl + cardTpl + homepageJs,
    /1st Author|Student 1st|Co-authored/
  );
});

test("homepage uses top-down full-width profile layout, Research Interests list, and draggable Galaxy", () => {
  assert.match(about, /^author_profile:\s*false$/m);
  assert.match(mainTpl, /class="hp-profile-header"/);
  assert.match(mainTpl, /class="hp-interests"/);
  assert.match(mainTpl, /data-galaxy-canvas/);
  assert.match(mainTpl, /data-galaxy-reset/);

  assert.equal(home.hero.interests.length, 3);
  assert.deepEqual(
    home.hero.interests.map(i => i.topic),
    ["Long-Horizon Agent Reasoning", "Agent Harness Engineering", "Agent Memory & Self-Evolution"]
  );

  const order = ["news", "research", "experience", "educations", "honors", "talks", "services"].map(id =>
    mainTpl.indexOf(`id="${id}"`)
  );
  for (let i = 0; i < order.length; i++) {
    assert.ok(order[i] > 0, `Missing section index ${i}`);
    if (i > 0) assert.ok(order[i] > order[i - 1], `Out-of-order section at ${i}`);
  }

  for (const entry of [...home.experience.education, ...home.experience.internships]) {
    const diskUrl = new URL(`..${entry.logo}`, import.meta.url);
    assert.ok(existsSync(diskUrl), `Missing logo file ${entry.logo}`);
  }

  assert.doesNotMatch(about + mainTpl, /mapmyvisitors|# Visitors/);

  for (const anchor of ["about-me", "-news", "preprint", "-publications", "-educations", "-internships", "-honors-and-awards", "-invited-talks", "-services"]) {
    assert.match(mainTpl, new RegExp(`id="${anchor}"`));
  }

  assert.deepEqual(nav.main.map(item => item.title), ["About", "News", "Research", "Experience"]);
  assert.match(cardTpl, /target="\{\{ primary_target \}\}"/);
});

test("Services groups ARR reviewing by cycle and retains the ICML Gold Reviewer award", () => {
  const [icml, arr] = home.experience.services;
  assert.equal(icml.role, "ICML 2026");
  assert.equal(icml.detail, "Gold Reviewer");
  assert.equal(icml.highlight, true);
  assert.equal(arr.role, "ACL Rolling Review (ARR)");
  assert.equal(arr.detail, "EMNLP (May 2026 cycle); NAACL and COLING (October 2026 cycle)");
});

test("PAGE uses the November PDF in collaborations without changing its August acceptance news", () => {
  const pdf = readFileSync(new URL("../assets/papers/2026/11/PAGE.pdf", import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");

  const pagePaper = home.papers.find(p => p.id === "page");
  assert.ok(pagePaper);
  assert.equal(pagePaper.tier, "collaboration");
  assert.equal(pagePaper.title_url, "/assets/papers/2026/11/PAGE.pdf");
  assert.equal(pagePaper.note, "PDF updated: November 2026");
  assert.deepEqual(
    pagePaper.links.map(l => l.url),
    ["/assets/papers/2026/11/PAGE.pdf", "https://github.com/ZQlQZ/PAGE"]
  );

  const pageNews = home.news.find(item => item.html.includes("PAGE"));
  assert.ok(pageNews);
  assert.equal(pageNews.date, "2026.08");
  assert.match(pageNews.html, /EMNLP 2026/);
});
