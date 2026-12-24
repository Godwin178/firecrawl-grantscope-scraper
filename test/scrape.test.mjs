import test from "node:test";
import assert from "node:assert/strict";
import { extractGrant } from "../src/scrape.mjs";
test("extracts title amount deadline", () => {
  const g = extractGrant("# Test Grant\nApply for $2,500. Deadline: Jan 7, 2027.", "https://example.com");
  assert.equal(g.title, "Test Grant");
  assert.match(g.amount, /2,500/);
  assert.match(g.deadline, /Jan 7/);
});
