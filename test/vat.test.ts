import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { vatOn } from "../src/vat.ts";

describe("VAT", () => {
  test("is 20% of the price", () => {
    assert.equal(vatOn(1000), 200);
  });

  test("is rounded to the nearest penny", () => {
    // 20% of 599p is 119.8p, and 20% of 601p is 120.2p.
    assert.equal(vatOn(599), 120);
    assert.equal(vatOn(601), 120);
  });
});
