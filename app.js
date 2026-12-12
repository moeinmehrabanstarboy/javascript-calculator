const display = document.querySelector("#display");
const history = document.querySelector("#history");
const keys = document.querySelector("#keys");

let expression = "0";
let justCalculated = false;

function pretty(value) {
  return value.replaceAll("*", "×").replaceAll("/", "÷");
}

function render() {
  display.textContent = pretty(expression);
}

function append(value) {
  const startsNew = /^[0-9.(]$/.test(value);
  if (justCalculated && startsNew) expression = "0";
  justCalculated = false;

  if (value === ".") {
    const match = expression.match(/(?:^|[+*/( -])([0-9]*\.?[0-9]*)$/);
    if (match && match[1].includes(".")) return;
    if (match && match[1] === "") expression += "0";
    if (!match) return;
  }

  if (value === "(") {
    if (expression === "0") expression = "(";
    else if (/[0-9)]$/.test(expression)) expression += "*(";
    else expression += "(";
    render();
    return;
  }

  if (value === ")") {
    const opens = (expression.match(/\(/g) || []).length;
    const closes = (expression.match(/\)/g) || []).length;
    if (opens > closes && /[0-9)]$/.test(expression)) expression += ")";
    render();
    return;
  }

  if (value === "%") {
    if (/[0-9)]$/.test(expression)) expression += "%";
    render();
    return;
  }

  if (/^[+*/-]$/.test(value)) {
    if (expression === "0" && value !== "-") return;
    if (/[+*/-]$/.test(expression)) {
      if (value === "-" && !expression.endsWith("-")) expression += value;
      else expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
    render();
    return;
  }

  if (/^[0-9]$/.test(value)) {
    expression = expression === "0" ? value : expression + value;
    render();
    return;
  }

  if (value === ".") {
    expression += value;
    render();
  }
}

function calculate() {
  try {
    const result = window.CalculatorCore.evaluate(expression);
    history.textContent = pretty(expression) + " =";
    expression = String(result);
    justCalculated = true;
    render();
    display.dataset.state = "result";
  } catch {
    display.textContent = "عبارت نامعتبر";
    display.dataset.state = "error";
    justCalculated = true;
  }
}

function clear() {
  expression = "0";
  history.textContent = "";
  justCalculated = false;
  delete display.dataset.state;
  render();
}

function removeLast() {
  expression = expression.length > 1 ? expression.slice(0, -1) : "0";
  justCalculated = false;
  delete display.dataset.state;
  render();
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { action, value } = button.dataset;
  if (action === "clear") clear();
  else if (action === "delete") removeLast();
  else if (action === "equals") calculate();
  else if (value) append(value);
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.+*/%()\-]$/.test(event.key)) append(event.key);
  else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  } else if (event.key === "Backspace") {
    removeLast();
  } else if (event.key === "Escape") {
    clear();
  }
});

render();
