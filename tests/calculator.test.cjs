const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluate } = require("../calculator-core.js");

test("respects multiplication precedence", () => assert.equal(evaluate("2+3*4"), 14));
test("supports grouped expressions", () => assert.equal(evaluate("(2+3)*4"), 20));
test("supports unary signs", () => assert.equal(evaluate("-3 + +5"), 2));
test("treats percent as a postfix percentage", () => assert.equal(evaluate("200*10%"), 20));
test("handles decimals", () => assert.equal(evaluate("0.1+0.2"), 0.3));
test("rejects division by zero", () => assert.throws(() => evaluate("10/0"), /Division by zero/));
test("rejects arbitrary JavaScript", () => assert.throws(() => evaluate("globalThis.process.exit()")));
test("rejects unbalanced parentheses", () => assert.throws(() => evaluate("(2+3")));
