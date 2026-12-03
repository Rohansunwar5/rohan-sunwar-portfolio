import assert from "node:assert/strict";
import { test } from "node:test";
import { DATA } from "./resume.ts";

const json = JSON.stringify(DATA);

test("no phone number", () => {
  assert.ok(!json.includes("7364071493"));
});

test("no template leftovers", () => {
  for (const s of ["dillion.io", "uwaterloo", "buildspace", "nvidia.com", "Confidential"]) {
    assert.ok(!json.includes(s), `found ${s}`);
  }
});

test("Arohance is current", () => {
  assert.equal(DATA.work[0].company, "Arohance");
  assert.equal(DATA.work[0].end, "Present");
});

test("Darkmap named", () => {
  assert.ok(DATA.work.some((r) => r.company === "Darkmap"));
});

test("APM is a target, not a title", () => {
  assert.match(DATA.description, /moving into product/i);
  assert.doesNotMatch(DATA.description, /^Associate Product Manager/);
});

test("projects: featured first, minor client sites left out", () => {
  assert.deepEqual(
    DATA.projects.map((p) => p.slug),
    ["tazmify", "kria", "synthify", "urbanvana"]
  );
  assert.deepEqual(
    DATA.projects.filter((p) => p.featured).map((p) => p.slug),
    ["tazmify", "kria", "synthify"]
  );
});

test("education", () => {
  assert.equal(DATA.education.length, 2);
});
