#!/usr/bin/env node
/**
 * CLI Calculator
 *
 * Supported operations:
 *   add      (+)  - Addition
 *   subtract (-)  - Subtraction
 *   multiply (*)  - Multiplication
 *   divide   (/)  - Division (errors on division by zero)
 *   modulo   (%)  - Modulo (errors on modulo by zero)
 *   power    (^)  - Exponentiation
 *   sqrt          - Square root (errors on negative numbers)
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

// Modulo: returns a % b; throws on modulo by zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }
  return a % b;
}

// Exponentiation: returns a raised to the power of b
function power(a, b) {
  return a ** b;
}

// Square root: returns the square root of a; throws on negative numbers
function sqrt(a) {
  if (a < 0) {
    throw new Error('Square root of a negative number is not allowed.');
  }
  return Math.sqrt(a);
}

const operations = { add, subtract, multiply, divide, modulo, power, sqrt };
const unaryOperations = new Set(['sqrt']);

function main(argv) {
  const [op, rawA, rawB] = argv;
  const fn = operations[op];
  const a = Number(rawA);
  const b = Number(rawB);
  const isUnary = unaryOperations.has(op);

  if (!fn || rawA === undefined || (!isUnary && rawB === undefined) ||
      Number.isNaN(a) || (!isUnary && Number.isNaN(b))) {
    console.error('Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power|sqrt> <a> [b]');
    process.exit(1);
  }

  try {
    console.log(isUnary ? fn(a) : fn(a, b));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, sqrt };
