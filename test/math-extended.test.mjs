import test from 'node:test';
import assert from 'node:assert/strict';
// Namespace import so this file loads (and fails per test) even before the
// exports exist, instead of failing the whole module at link time.
import * as math from '../math.mjs';

const format = value => Object.is(value, -0) ? '-0' : String(value);

// --- Successful results -----------------------------------------------------

for (const [name, a, b, expected] of [
  // mod: JavaScript `%` remainder; the sign follows the dividend.
  ['mod', 7, 3, 1],
  ['mod', -7, 3, -1],
  ['mod', 7, -3, 1],
  ['mod', -7, -3, -1],
  ['mod', 6, 3, 0],
  ['mod', -6, 3, -0],
  ['mod', 0, 5, 0],
  ['mod', -0, 5, -0],
  ['mod', 2, 5, 2],
  ['mod', 5.5, 2, 1.5],
  ['mod', -5.5, 2, -1.5],
  ['mod', 1e308, 3, 2],
  // pow: JavaScript `**`.
  ['pow', 2, 10, 1024],
  ['pow', -2, 3, -8],
  ['pow', -2, 2, 4],
  ['pow', 5, 0, 1],
  ['pow', 0, 0, 1],
  ['pow', 0, 5, 0],
  ['pow', -0, 3, -0],
  ['pow', -0, 2, 0],
  ['pow', 2, -2, 0.25],
  ['pow', 4, 0.5, 2],
  ['pow', 1.5, 2, 2.25],
  ['pow', -8, -1, -0.125],
  ['pow', 10, 400, Infinity],
  ['pow', -10, 401, -Infinity],
  ['pow', 10, -400, 0],
]) {
  test(`${name}(${format(a)}, ${format(b)}) returns ${format(expected)}`, () => {
    assert.equal(math[name](a, b), expected);
  });
}

for (const [a, expected] of [
  [5, 5],
  [-5, 5],
  [0, 0],
  [-0, 0],
  [-2.5, 2.5],
  [-Number.MAX_VALUE, Number.MAX_VALUE],
  [-Number.MIN_VALUE, Number.MIN_VALUE],
]) {
  test(`abs(${format(a)}) returns ${format(expected)}`, () => {
    assert.equal(math.abs(a), expected);
  });
}

test('abs ignores extra arguments', () => {
  assert.equal(math.abs(-3, 'ignored'), 3);
});

// --- Operand validation -----------------------------------------------------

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

// Match the validator's own message so a missing function (which also throws
// TypeError) cannot satisfy these assertions.
const expectedError = ErrorClass => error =>
  error instanceof ErrorClass && /operands? must be/i.test(error.message);

for (const name of ['mod', 'pow']) {
  for (const [label, value, ErrorClass] of invalidOperands) {
    test(`${name} rejects ${label} as first operand`, () => {
      assert.throws(() => math[name](value, 2), expectedError(ErrorClass));
    });
    test(`${name} rejects ${label} as second operand`, () => {
      assert.throws(() => math[name](2, value), expectedError(ErrorClass));
    });
  }

  test(`${name} rejects a missing second operand`, () => {
    assert.throws(() => math[name](2), expectedError(TypeError));
  });
  test(`${name} rejects missing operands`, () => {
    assert.throws(() => math[name](), expectedError(TypeError));
  });
}

for (const [label, value, ErrorClass] of invalidOperands) {
  test(`abs rejects ${label}`, () => {
    assert.throws(() => math.abs(value), expectedError(ErrorClass));
  });
}

test('abs rejects a missing operand', () => {
  assert.throws(() => math.abs(), expectedError(TypeError));
});

// --- Domain errors ----------------------------------------------------------

test('mod rejects zero divisor', () => {
  assert.throws(() => math.mod(1, 0), { name: 'RangeError', message: 'Cannot divide by zero' });
});

test('mod rejects negative zero divisor', () => {
  assert.throws(() => math.mod(1, -0), RangeError);
});

test('mod rejects zero divisor even with zero dividend', () => {
  assert.throws(() => math.mod(0, 0), RangeError);
});

for (const [base, exponent] of [[0, -1], [-0, -1], [0, -0.5], [-0, -2]]) {
  test(`pow rejects zero base ${format(base)} with negative exponent ${exponent}`, () => {
    assert.throws(() => math.pow(base, exponent), RangeError);
  });
}

for (const [base, exponent] of [[-8, 1 / 3], [-4, 0.5], [-1, -1.5]]) {
  test(`pow rejects negative base ${base} with non-integer exponent ${exponent}`, () => {
    assert.throws(() => math.pow(base, exponent), RangeError);
  });
}

// --- Module surface ---------------------------------------------------------

test('new functions are named exports with the expected arity', () => {
  assert.equal(typeof math.mod, 'function');
  assert.equal(typeof math.pow, 'function');
  assert.equal(typeof math.abs, 'function');
  assert.equal(math.mod.length, 2);
  assert.equal(math.pow.length, 2);
  assert.equal(math.abs.length, 1);
});

test('new functions do not mutate or coerce operands', () => {
  let coerced = false;
  const tricky = { valueOf() { coerced = true; return 2; } };
  assert.throws(() => math.mod(tricky, 2), expectedError(TypeError));
  assert.throws(() => math.pow(2, tricky), expectedError(TypeError));
  assert.throws(() => math.abs(tricky), expectedError(TypeError));
  assert.equal(coerced, false);
});
