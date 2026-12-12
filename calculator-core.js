(function (root) {
  "use strict";

  function evaluate(source) {
    const input = String(source).replace(/\s+/g, "");
    const tokens = input.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g) || [];
    if (!input || tokens.join("") !== input) throw new SyntaxError("Invalid token");

    let cursor = 0;
    const peek = () => tokens[cursor];
    const take = () => tokens[cursor++];

    function primary() {
      const token = take();
      if (token === "(") {
        const value = expression();
        if (take() !== ")") throw new SyntaxError("Missing closing parenthesis");
        return value;
      }
      if (token === undefined || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
        throw new SyntaxError("Expected a number");
      }
      const value = Number(token);
      if (!Number.isFinite(value)) throw new RangeError("Number out of range");
      return value;
    }

    function postfix() {
      let value = primary();
      while (peek() === "%") {
        take();
        value /= 100;
      }
      return value;
    }

    function unary() {
      if (peek() === "+") { take(); return unary(); }
      if (peek() === "-") { take(); return -unary(); }
      return postfix();
    }

    function term() {
      let value = unary();
      while (peek() === "*" || peek() === "/") {
        const operator = take();
        const right = unary();
        if (operator === "/" && right === 0) throw new RangeError("Division by zero");
        value = operator === "*" ? value * right : value / right;
      }
      return value;
    }

    function expression() {
      let value = term();
      while (peek() === "+" || peek() === "-") {
        const operator = take();
        const right = term();
        value = operator === "+" ? value + right : value - right;
      }
      return value;
    }

    const result = expression();
    if (cursor !== tokens.length) throw new SyntaxError("Unexpected token");
    if (!Number.isFinite(result)) throw new RangeError("Result out of range");
    return Number(result.toPrecision(12));
  }

  const api = Object.freeze({ evaluate });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalculatorCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
