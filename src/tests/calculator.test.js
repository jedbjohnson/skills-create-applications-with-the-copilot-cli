const { execFileSync, spawnSync } = require('child_process');
const path = require('path');
const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('negative numbers', () => expect(add(-2, -3)).toBe(-5));
  test('mixed signs', () => expect(add(-2, 5)).toBe(3));
  test('zero is identity', () => expect(add(7, 0)).toBe(7));
  test('decimals', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('result can be negative', () => expect(subtract(4, 10)).toBe(-6));
  test('subtracting negative', () => expect(subtract(5, -3)).toBe(8));
  test('zero is identity', () => expect(subtract(7, 0)).toBe(7));
  test('decimals', () => expect(subtract(0.5, 0.25)).toBeCloseTo(0.25));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('negative times positive', () => expect(multiply(-4, 5)).toBe(-20));
  test('negative times negative', () => expect(multiply(-4, -5)).toBe(20));
  test('by zero', () => expect(multiply(9, 0)).toBe(0));
  test('by one', () => expect(multiply(9, 1)).toBe(9));
  test('decimals', () => expect(multiply(1.5, 2)).toBeCloseTo(3));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('non-integer result', () => expect(divide(1, 4)).toBe(0.25));
  test('negative divisor', () => expect(divide(10, -2)).toBe(-5));
  test('zero numerator', () => expect(divide(0, 5)).toBe(0));
  test('division by zero throws', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero is not allowed.');
  });
  test('zero divided by zero throws', () => {
    expect(() => divide(0, 0)).toThrow('Division by zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('evenly divisible gives 0', () => expect(modulo(10, 5)).toBe(0));
  test('dividend smaller than divisor', () => expect(modulo(2, 5)).toBe(2));
  test('negative dividend keeps sign', () => expect(modulo(-5, 2)).toBe(-1));
  test('negative divisor', () => expect(modulo(5, -2)).toBe(1));
  test('decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('zero dividend', () => expect(modulo(0, 3)).toBe(0));
  test('modulo by zero throws', () => {
    expect(() => modulo(5, 0)).toThrow('Modulo by zero is not allowed.');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent of 0 gives 1', () => expect(power(5, 0)).toBe(1));
  test('exponent of 1 gives base', () => expect(power(7, 1)).toBe(7));
  test('zero base', () => expect(power(0, 5)).toBe(0));
  test('0 ^ 0 = 1', () => expect(power(0, 0)).toBe(1));
  test('negative base, odd exponent', () => expect(power(-2, 3)).toBe(-8));
  test('negative base, even exponent', () => expect(power(-2, 2)).toBe(4));
  test('negative exponent', () => expect(power(2, -2)).toBe(0.25));
  test('fractional exponent', () => expect(power(9, 0.5)).toBe(3));
  test('negative base with fractional exponent is NaN', () => {
    expect(power(-4, 0.5)).toBeNaN();
  });
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('non-perfect square', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimal input', () => expect(squareRoot(0.25)).toBe(0.5));
  test('negative number throws', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of a negative number is not allowed.');
  });
  test('large negative number throws', () => {
    expect(() => squareRoot(-1e9)).toThrow('negative number');
  });
});

describe('CLI', () => {
  const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
  ])('%j prints %s', (args, expected) => {
    expect(execFileSync('node', [CLI, ...args], { encoding: 'utf8' }).trim()).toBe(expected);
  });

  test('division by zero exits with error message', () => {
    const r = run('divide', '6', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Division by zero');
  });

  test('invalid operation shows usage', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Usage');
  });

  test('non-numeric input shows usage', () => {
    const r = run('add', 'a', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Usage');
  });
});
