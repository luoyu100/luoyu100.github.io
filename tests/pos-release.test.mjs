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
const mainTpl = read("../_includes/homepage-main.html");
const cardTpl = read("../_includes/homepage-card.html");

test("October news announces PoS paper and code below the newer ToolRCA release", () => {
  const entries = home.news;
  const toolrcaIndex = entries.findIndex(entry => entry.date === "2026.10" && /ToolRCA.*2610\.05009/.test(entry.html));
  const posIndex = entries.findIndex(entry => entry.date === "2026.10" && /Progression of States \(PoS\)/.test(entry.html));
  assert.ok(toolrcaIndex >= 0 && posIndex > toolrcaIndex);
  assert.match(entries[posIndex].html, /2610\.01415/);
  assert.match(entries[posIndex].html, /https:\/\/github\.com\/luoyu100\/PoS/);
  assert.equal(entries.filter(entry => /Progression of States \(PoS\)/.test(entry.html)).length, 1);
});

test("media coverage news uses the correct articles and stays in reverse chronological order", () => {
  const entries = home.news;
  assert.equal(entries[0].date, "2026.10");
  assert.match(entries[0].html, /<strong>PoS<\/strong> was featured in <a href="https:\/\/mp\.weixin\.qq\.com\/s\/WKCz1PUKyz510xMQX-5auA"/);

  const gos = entries.find(entry => entry.date === "2026.06" && /Graph of States.*featured in/.test(entry.html));
  assert.ok(gos);
  assert.match(gos.html, /https:\/\/mp\.weixin\.qq\.com\/s\/ZC_-zurf8iV6Kbp39AHgBg/);

  const months = entries.map(entry => entry.date);
  assert.ok(months.every(m => /^202\d\.\d{2}$/.test(m)));
  assert.deepEqual(months, [...months].sort().reverse());
  assert.equal(entries.filter(entry => /was featured in/.test(entry.html)).length, 2);
});

test("Research section retains compatibility anchors for #preprint and #-publications", () => {
  assert.match(mainTpl, /id="research"/);
  assert.match(mainTpl, /id="preprint"/);
  assert.match(mainTpl, /id="-publications"/);
});

test("PoS card keeps project, paper, code, Hugging Face logo, and media links", () => {
  const pos = home.papers.find(p => p.id === "pos");
  assert.ok(pos);
  assert.equal(pos.primary_action.url, "/projects/progression-of-states/project/");
  assert.equal(pos.primary_action.internal, true);

  const byLabel = Object.fromEntries(pos.links.map(l => [l.label, l]));
  assert.equal(byLabel["arXiv"].url, "https://arxiv.org/abs/2610.01415");
  assert.equal(byLabel["Code"].url, "https://github.com/luoyu100/PoS");
  assert.equal(byLabel["Hugging Face"].url, "https://huggingface.co/papers/2610.01415");
  assert.equal(byLabel["Hugging Face"].svg, "/images/hugging-face.svg");
  assert.equal(byLabel["机器之心"].url, "https://mp.weixin.qq.com/s/WKCz1PUKyz510xMQX-5auA");
  assert.match(cardTpl, /class="hp-btn__svg" src="\{\{ link\.svg \| relative_url \}\}"/);
});

test("PoS project shares the Hugging Face URL across its header and resources", () => {
  const data = read("../_data/pos_project.yml");
  const page = read("../_pages/progression-of-states-project.html");
  assert.match(data, /huggingface_url: https:\/\/huggingface\.co\/papers\/2610\.01415/);
  assert.equal((page.match(/href="{{ pos\.huggingface_url }}"/g) || []).length, 2);
  assert.equal((page.match(/hugging-face\.svg/g) || []).length, 2);
  assert.match(page, /Open-source implementation, prompts, and benchmark configurations/);
  assert.doesNotMatch(page, /repository linked in the manuscript/);
});

test("PoS and GoS media links use consistent metadata and distinct article URLs", () => {
  const pos = home.papers.find(p => p.id === "pos");
  const gos = home.papers.find(p => p.id === "gos");
  const posMedia = pos.links.find(l => l.label === "机器之心");
  const gosMedia = gos.links.find(l => l.label === "机器之心");
  assert.ok(posMedia && gosMedia);
  assert.equal(posMedia.icon, gosMedia.icon);
  assert.equal(posMedia.url, "https://mp.weixin.qq.com/s/WKCz1PUKyz510xMQX-5auA");
  assert.equal(gosMedia.url, "https://mp.weixin.qq.com/s/ZC_-zurf8iV6Kbp39AHgBg");
});

test("official Hugging Face icon is self-contained and preserves its square viewBox", () => {
  const svg = read("../images/hugging-face.svg");
  assert.match(svg, /viewBox="0 0 256 256"/);
  assert.match(svg, /<path /);
  assert.doesNotMatch(svg, /<(?:script|foreignObject|image)\b|(?:href|src)=|\bon\w+=/i);
});
