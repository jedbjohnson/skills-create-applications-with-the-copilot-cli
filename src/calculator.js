#!/usr/bin/env node
/**
 * CLI Calculator
 *
 * Supported operations:
 *   add      (+)  - Addition
 *   subtract (-)  - Subtraction
 *   multiply (*)  - Multiplication
 *   divide   (/)  - Division (errors on division by zero)
 *   modulo   (%)  - Remainder (errors on division by zero)
 *   power    (**) - Exponentiation
 *   squareRoot    - Square root (errors on negative numbers)
 *
 * Usage: node src/calculator.js <operation> <a> [b]
 * Example: node src/calculator.js add 2 3
 */

// Addition: returns a + b
function add(a, b) {
  return a + b;
}

// Subtraction: returns a - b
function subtract(a, b) {
  return a - b;
}

// Multiplication: returns a * b
function multiply(a, b) {
  return a * b;
}

// Division: returns a / b; throws on division by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }
  return a / b;
}

// Modulo: returns the remainder of a / b; throws on division by zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }
  return a % b;
}

// Exponentiation: returns base raised to exponent
function power(base, exponent) {
  return base ** exponent;
}

// Square root: throws for negative numbers
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Square root of a negative number is not allowed.');
  }
  return Math.sqrt(n);
}

const operations = { add, subtract, multiply, divide, modulo, power, squareRoot };

function main(argv) {
  const [op, rawA, rawB] = argv;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);

  if (!fn || rawA === undefined || Number.isNaN(a) ||
      (op !== 'squareRoot' && (rawB === undefined || Number.isNaN(b)))) {
    console.error('Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b> | squareRoot <a>');
    process.exit(1);
  }

  try {
    console.log(fn(a, b));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
