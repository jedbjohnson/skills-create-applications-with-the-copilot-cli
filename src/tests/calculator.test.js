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
  test('returns the remainder', () => expect(modulo(10, 3)).toBe(1));
  test('handles negative dividends', () => expect(modulo(-10, 3)).toBe(-1));
  test('handles decimal operands', () => expect(modulo(5.5, 2)).toBe(1.5));
  test('zero divisor throws', () => expect(() => modulo(5, 0)).toThrow('Modulo by zero'));
  test('negative zero divisor throws', () => expect(() => modulo(0, -0)).toThrow('Modulo by zero'));
});

describe('power', () => {
  test('raises a base to an exponent', () => expect(power(2, 3)).toBe(8));
  test('handles zero and negative exponents', () => {
    expect(power(2, 0)).toBe(1);
    expect(power(2, -2)).toBe(0.25);
  });
  test('handles fractional exponents', () => expect(power(9, 0.5)).toBe(3));
});

describe('squareRoot', () => {
  test('returns the square root', () => expect(squareRoot(9)).toBe(3));
  test('handles zero and non-perfect squares', () => {
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(2)).toBeCloseTo(Math.SQRT2);
  });
  test('negative input throws', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of a negative number');
  });
});

describe('CLI', () => {
  const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['modulo', '10', '3'], '1'],
    [['power', '2', '3'], '8'],
    [['squareRoot', '9'], '3'],
  ])('%j prints %s', (args, expected) => {
    expect(execFileSync('node', [CLI, ...args], { encoding: 'utf8' }).trim()).toBe(expected);
  });

  test('division by zero exits with error message', () => {
    const r = run('divide', '6', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Division by zero');
  });

  test.each([
    [['modulo', '6', '0'], 'Modulo by zero'],
    [['squareRoot', '-1'], 'Square root of a negative number'],
  ])('%j exits with an error message', (args, message) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(message);
  });

  test.each([
    ['squareRoot'],
    ['squareRoot', 'a'],
    ['modulo', '5'],
    ['power', '2'],
  ])('%j shows usage for missing or non-numeric operands', (...args) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Usage');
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
