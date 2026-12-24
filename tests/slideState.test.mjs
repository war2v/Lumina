import test from "node:test";
import assert from "node:assert/strict";
import { resourceIndex, wrapSlideIndex, normalizeResourceId, orderResourcesById } from "../src/lib/slideState.ts";

test("resource IDs are resolved independently of array position", () => {
  const slides = [{ id: "42" }, { id: "7" }, { id: "901" }];
  assert.equal(resourceIndex(slides, "7"), 1);
  assert.equal(resourceIndex(slides, "901"), 2);
  assert.equal(resourceIndex(slides, null), -1);
  assert.equal(resourceIndex([], "42"), -1);
  assert.equal(resourceIndex(slides, "missing"), -1);
});

test("navigation wraps at both ends and handles empty lists", () => {
  assert.equal(wrapSlideIndex(3, 3), 0);
  assert.equal(wrapSlideIndex(-1, 3), 2);
  assert.equal(wrapSlideIndex(0, 0), -1);
});

test("realtime IDs accept numeric and string values and clear missing values", () => {
  assert.equal(normalizeResourceId(42), "42");
  assert.equal(normalizeResourceId("abc"), "abc");
  assert.equal(normalizeResourceId(null), null);
  assert.equal(normalizeResourceId({}), null);
});

test("stored association order is preserved when resource rows arrive out of order", () => {
  const rows = [{ id: "7" }, { id: "42" }, { id: "901" }];
  assert.deepEqual(orderResourcesById(rows, ["901", "42", "missing", "7"]), [rows[2], rows[1], rows[0]]);
});
