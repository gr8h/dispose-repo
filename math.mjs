function validateOperands(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both operands must be numbers');
  }
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError('Both operands must be finite');
  }
}

function validateOperand(a) {
  if (typeof a !== 'number') {
    throw new TypeError('Operand must be a number');
  }
  if (!Number.isFinite(a)) {
    throw new RangeError('Operand must be finite');
  }
}

export const sub = (a, b) => {
  validateOperands(a, b);
  return a - b;
};

export const add = (a, b) => {
  validateOperands(a, b);
  return a + b;
};

export const mul = (a, b) => {
  validateOperands(a, b);
  return a * b;
};

export const div = (a, b) => {
  validateOperands(a, b);
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a / b;
};

export const mod = (a, b) => {
  validateOperands(a, b);
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a % b;
};

export const pow = (a, b) => {
  validateOperands(a, b);
  if (a === 0 && b < 0) {
    throw new RangeError('Cannot raise zero to a negative exponent');
  }
  if (a < 0 && !Number.isInteger(b)) {
    throw new RangeError('Cannot raise a negative base to a non-integer exponent');
  }
  return a ** b;
};

export const abs = a => {
  validateOperand(a);
  return Math.abs(a);
};
