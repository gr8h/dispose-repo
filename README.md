# Arithmetic

Import the named functions from this dependency-free ES module.

```js
import { add, sub, mul, div, mod, pow, abs } from './math.mjs';

add(2, 3);  // 5
sub(2, 3);  // -1
mul(2, 3);  // 6
div(3, 2);  // 1.5
mod(-7, 3); // -1
pow(2, 10); // 1024
abs(-4);    // 4
```

## Validation

Every operand must be a finite JavaScript Number primitive. No type coercion
occurs.

- Missing or non-number operands (strings, BigInt, `null`, `undefined`,
  objects, boxed `Number`, booleans, symbols, functions) throw `TypeError`.
- `NaN`, `Infinity`, and `-Infinity` operands throw `RangeError`.
- Arguments beyond a function's arity are ignored.

Outputs are not validated. Results follow JavaScript floating-point rounding
and signed-zero behavior and may overflow to ±Infinity or underflow to ±0.
For example, `mul(1e308, 10)` returns `Infinity`.

## API

### `add(a, b)`, `sub(a, b)`, `mul(a, b)`

Apply `a + b`, `a - b`, and `a * b` respectively.

### `div(a, b)`

Applies `a / b`. Throws `RangeError` when `b` is `0` or `-0`.

### `mod(a, b)`

Applies the JavaScript remainder operator `a % b` (truncated division). The
result has the sign of the dividend `a`, not the divisor:

- `mod(7, 3)` → `1`, `mod(-7, 3)` → `-1`, `mod(7, -3)` → `1`
- `mod(-6, 3)` → `-0`, `mod(5.5, 2)` → `1.5`
- Throws `RangeError` when `b` is `0` or `-0` (including `mod(0, 0)`).

This is not floored (Euclidean) modulo, and the module does not provide one.
Callers who need a result with the divisor's sign must handle negative results
themselves, keeping floating-point rounding and overflow in mind.

### `pow(a, b)`

Applies `a ** b`.

- `pow(0, 0)` → `1`; `pow(-0, 3)` → `-0`; `pow(2, -2)` → `0.25`.
- Overflow and underflow are allowed: `pow(10, 400)` → `Infinity`,
  `pow(-10, 401)` → `-Infinity`, `pow(10, -400)` → `0`.
- Throws `RangeError` when `a` is `0` or `-0` and `b` is negative (division by
  zero).
- Throws `RangeError` when `a` is negative and `b` is not an integer, because
  JavaScript's `**` returns `NaN` for every such pair, e.g. `(-8) ** (1 / 3)`
  is `NaN` even though the cube root of -8 is -2. A fractional exponent such
  as `1 / 3` is already a rounded binary approximation, so `pow` does not try
  to compute odd roots of negative numbers.

### `abs(a)`

Returns `Math.abs(a)`. Takes a single operand; `abs(-0)` → `0`. Error messages
refer to "Operand" rather than "Both operands".

## Tests

Run `npm test` from the repository root. This runs `node --test` without
requiring any dependency installation.
