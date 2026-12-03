import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { resolveAsset } from "./assets.ts";

function publicDir(files: string[]) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "assets-"));
  for (const f of files) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.writeFileSync(path.join(dir, f), "");
  }
  return dir;
}

test("returns null when nothing exists", () => {
  assert.equal(resolveAsset("art/hero", publicDir([])), null);
});

test("prefers webp over png", () => {
  const dir = publicDir(["art/hero.webp", "art/hero.png"]);
  assert.deepEqual(resolveAsset("art/hero", dir), { kind: "image", src: "/art/hero.webp" });
});

test("falls back to png", () => {
  const dir = publicDir(["projects/x.png"]);
  assert.deepEqual(resolveAsset("projects/x", dir), { kind: "image", src: "/projects/x.png" });
});

test("video wins with webm and poster", () => {
  const dir = publicDir(["a.mp4", "a.webm", "a.webp"]);
  assert.deepEqual(resolveAsset("a", dir), {
    kind: "video",
    src: "/a.mp4",
    webm: "/a.webm",
    poster: "/a.webp",
  });
});
