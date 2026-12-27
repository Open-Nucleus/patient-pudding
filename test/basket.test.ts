import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { subtotal, total } from "../src/basket.ts";

const pudding = { name: "Christmas pudding", pence: 500, quantity: 2 };
const cream = { name: "Brandy cream", pence: 250, quantity: 1 };

describe("basket", () => {
  test("adds up the items", () => {
    assert.equal(subtotal([pudding, cream]), 1250);
  });

  test("adds VAT to the total", () => {
    assert.equal(total([pudding, cream]), 1500);
  });

  test("costs nothing when empty", () => {
    assert.equal(total([]), 0);
  });
});
