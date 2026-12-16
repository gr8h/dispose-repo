import { test } from "node:test";
import assert from "node:assert/strict";
import { isEven } from "../is-even.mjs";

test("zero is even", () => {
  assert.equal(isEven(0), true);
  assert.equal(isEven(-0), true);
});

test("positive even numbers are even", () => {
  assert.equal(isEven(2), true);
  assert.equal(isEven(1024), true);
});

test("positive odd numbers are not even", () => {
  assert.equal(isEven(1), false);
  assert.equal(isEven(999), false);
});

test("negative even numbers are even", () => {
  assert.equal(isEven(-2), true);
  assert.equal(isEven(-1024), true);
});

test("negative odd numbers are not even", () => {
  assert.equal(isEven(-1), false);
  assert.equal(isEven(-999), false);
});

test("safe integer limits are handled", () => {
  assert.equal(isEven(Number.MAX_SAFE_INTEGER), false);
  assert.equal(isEven(Number.MIN_SAFE_INTEGER), false);
  assert.equal(isEven(Number.MAX_SAFE_INTEGER - 1), true);
  assert.equal(isEven(Number.MIN_SAFE_INTEGER + 1), true);
});

test("fractions throw TypeError", () => {
  assert.throws(() => isEven(1.5), TypeError);
  assert.throws(() => isEven(-0.5), TypeError);
});

test("non-finite numbers throw TypeError", () => {
  assert.throws(() => isEven(NaN), TypeError);
  assert.throws(() => isEven(Infinity), TypeError);
  assert.throws(() => isEven(-Infinity), TypeError);
});

test("strings throw TypeError", () => {
  assert.throws(() => isEven("2"), TypeError);
  assert.throws(() => isEven(""), TypeError);
});

test("unsafe integers throw TypeError", () => {
  assert.throws(() => isEven(Number.MAX_SAFE_INTEGER + 1), TypeError);
  assert.throws(() => isEven(Number.MIN_SAFE_INTEGER - 1), TypeError);
  assert.throws(() => isEven(2 ** 60), TypeError);
});

test("other non-number types throw TypeError", () => {
  assert.throws(() => isEven(2n), TypeError);
  assert.throws(() => isEven(null), TypeError);
  assert.throws(() => isEven(undefined), TypeError);
});
