import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

test("homepage organizes 8 agent papers into 3 threads and keeps PAGE in collaborations", () => {
  assert.deepEqual(
    home.threads.map(t => [t.id, t.paper_ids]),
    [
      ["belief-states", ["pos", "gos"]],
      ["tools-collaboration", ["toolrca", "trioxpert", "krca"]],
      ["memory-evolution", ["opsagent", "opsmem", "flowxpert"]]
    ]
  );

  const collabIds = home.papers.filter(p => p.tier === "collaboration").map(p => p.id);
  assert.deepEqual(collabIds, ["page", "why-transformers", "dynamicregress", "pipcell"]);

  const firstAuthorIds = home.papers.filter(p => p.first_author).map(p => p.id);
  assert.deepEqual(firstAuthorIds, ["toolrca", "pos", "gos", "opsagent"]);
});

test("homepage places Selected News before Research, removes Visitors widget, and preserves legacy anchors", () => {
  const newsIdx = mainTpl.indexOf('id="news"');
  const researchIdx = mainTpl.indexOf('id="research"');
  const expIdx = mainTpl.indexOf('id="experience"');
  assert.ok(newsIdx > 0 && researchIdx > newsIdx && expIdx > researchIdx);

  assert.doesNotMatch(about + mainTpl, /mapmyvisitors|# Visitors/);

  for (const anchor of ["about-me", "-news", "preprint", "-publications", "-educations", "-internships", "-honors-and-awards", "-services"]) {
    assert.match(mainTpl, new RegExp(`id="${anchor}"`));
  }

  assert.deepEqual(
    nav.main.map(item => item.title),
    ["About", "News", "Research", "Experience"]
  );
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
