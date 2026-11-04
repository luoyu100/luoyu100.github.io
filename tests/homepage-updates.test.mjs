import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const about = readFileSync(new URL("../_pages/about.md", import.meta.url), "utf8");

test("Services groups ARR reviewing by cycle and retains the ICML award", () => {
  const services = about.split("# ⛪ Services")[1].split("# Visitors")[0];
  assert.match(services, /ICML26 \(Gold Reviewer\)/);
  assert.match(services, /ARR \(Reviewer\): EMNLP \(May 2026 cycle\); NAACL and COLING \(October 2026 cycle\)/);
  assert.doesNotMatch(services, /EMNLP26 \(Reviewer\)/);
});

test("PAGE thumbnail and title use the November PDF without changing the acceptance date", () => {
  const pdf = readFileSync(new URL("../assets/papers/2026/11/PAGE.pdf", import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.equal((about.match(/\/assets\/papers\/2026\/11\/PAGE\.pdf/g) || []).length, 2);
  assert.doesNotMatch(about, /uploads\/2026\/08\/PAGE\.pdf/);
  assert.match(about, /PDF updated: November 2026/);
  assert.match(about, /2026\.08.*Our paper “PAGE” is accepted by EMNLP 2026/);
  assert.match(about, /https:\/\/github\.com\/ZQlQZ\/PAGE/);
});
