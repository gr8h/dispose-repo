const assertFiniteNumber = (name, n) => {
  if (typeof n !== 'number' || !Number.isFinite(n)) {
    throw new TypeError(`${name} must be a finite number`);
  }
};

export const clamp = (value, min, max) => {
  assertFiniteNumber('value', value);
  assertFiniteNumber('min', min);
  assertFiniteNumber('max', max);
  if (min > max) {
    throw new RangeError('min must be less than or equal to max');
  }
  return Math.min(Math.max(value, min), max);
};
