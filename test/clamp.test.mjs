import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../clamp.mjs';

test('returns value unchanged when strictly inside range', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(0.5, 0, 1), 0.5);
});

test('clamps value below min up to min', () => {
  assert.equal(clamp(-3, 0, 10), 0);
});

test('clamps value above max down to max', () => {
  assert.equal(clamp(42, 0, 10), 10);
});

test('bounds are inclusive', () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('equal bounds collapse to that bound', () => {
  assert.equal(clamp(7, 3, 3), 3);
  assert.equal(clamp(-1, 3, 3), 3);
  assert.equal(clamp(3, 3, 3), 3);
});

test('handles negative bounds', () => {
  assert.equal(clamp(-5, -10, -1), -5);
  assert.equal(clamp(-20, -10, -1), -10);
  assert.equal(clamp(0, -10, -1), -1);
});

test('throws RangeError when min > max', () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
  assert.throws(() => clamp(0, -1, -2), RangeError);
});

test('throws TypeError for non-number inputs in any position', () => {
  const bad = ['5', null, undefined, true, 5n, {}, [], Object(5)];
  for (const b of bad) {
    assert.throws(() => clamp(b, 0, 10), TypeError);
    assert.throws(() => clamp(5, b, 10), TypeError);
    assert.throws(() => clamp(5, 0, b), TypeError);
  }
});

test('throws TypeError for NaN and infinities in any position', () => {
  for (const b of [NaN, Infinity, -Infinity]) {
    assert.throws(() => clamp(b, 0, 10), TypeError);
    assert.throws(() => clamp(5, b, 10), TypeError);
    assert.throws(() => clamp(5, 0, b), TypeError);
  }
});

test('TypeError takes precedence over RangeError for invalid reversed inputs', () => {
  assert.throws(() => clamp(5, 10, NaN), TypeError);
  assert.throws(() => clamp(5, '10', 0), TypeError);
});
