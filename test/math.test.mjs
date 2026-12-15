import test from 'node:test';
import assert from 'node:assert/strict';
import { add, sub, mul, div } from '../math.mjs';

for (const [operation, a, b, expected] of [
  [sub, 9, 4, 5],
  [sub, -3, -5, 2],
  [sub, -0, 0, -0],
  [sub, 1.5, 0.25, 1.25],
  [add, -4, 4, 0],
  [add, -0, -0, -0],
  [add, 0.1, 0.2, 0.30000000000000004],
  [mul, -3, -4, 12],
  [mul, 0, -2, -0],
  [mul, 2.5, 3, 7.5],
  [mul, 1e308, 10, Infinity],
  [mul, -1e308, 10, -Infinity],
  [div, 7, -2, -3.5],
  [div, -0, -2, 0],
  [div, 0, -2, -0],
  [div, 1, Number.MIN_VALUE, Infinity],
]) {
  const format = value => Object.is(value, -0) ? '-0' : String(value);
  test(`${operation.name}(${format(a)}, ${format(b)}) returns ${format(expected)}`, () => {
    assert.equal(operation(a, b), expected);
  });
}

const invalidOperands = [
  ['string', '2', TypeError],
  ['BigInt', 2n, TypeError],
  ['null', null, TypeError],
  ['undefined', undefined, TypeError],
  ['object', {}, TypeError],
  ['boxed number', new Number(2), TypeError],
  ['boolean', true, TypeError],
  ['symbol', Symbol(), TypeError],
  ['function', () => 2, TypeError],
  ['NaN', NaN, RangeError],
  ['Infinity', Infinity, RangeError],
  ['-Infinity', -Infinity, RangeError],
];

for (const operation of [add, sub, mul, div]) {
  for (const [label, value, ErrorClass] of invalidOperands) {
    test(`${operation.name} rejects ${label} as first operand`, () => {
      assert.throws(() => operation(value, 2), ErrorClass);
    });
    test(`${operation.name} rejects ${label} as second operand`, () => {
      assert.throws(() => operation(2, value), ErrorClass);
    });
  }

  test(`${operation.name} rejects a missing second operand`, () => {
    assert.throws(() => operation(2), TypeError);
  });
  test(`${operation.name} rejects missing operands`, () => {
    assert.throws(() => operation(), TypeError);
  });
}

test('div rejects zero', () => {
  assert.throws(() => div(1, 0), RangeError);
});

test('div rejects negative zero', () => {
  assert.throws(() => div(1, -0), RangeError);
});
