export function isEven(n) {
  if (!Number.isSafeInteger(n)) {
    throw new TypeError("isEven expects a safe integer");
  }
  return n % 2 === 0;
}
