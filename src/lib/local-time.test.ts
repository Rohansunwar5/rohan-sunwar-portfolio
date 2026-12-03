import assert from "node:assert/strict";
import { test } from "node:test";
import { formatLocalTime } from "./local-time.ts";

test("formats Bangalore time from UTC", () => {
  assert.equal(formatLocalTime(new Date("2026-12-03T05:06:00Z")), "BLR 10:36 AM");
});

test("midnight in Bangalore", () => {
  assert.equal(formatLocalTime(new Date("2026-12-03T18:30:00Z")), "BLR 12:00 AM");
});
