const exprEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypad = document.querySelector(".ban-phim");

let expr = "";

const formatExpr = (s) => s.replace(/\*/g, "×").replace(/\//g, "÷");

function render(resultText = "0") {
  exprEl.textContent = formatExpr(expr);
  resultEl.textContent = resultText;
}

function evalSafe(raw) {
  const normalized = raw.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
  if (!/^[0-9+\-*/().%\s]+$/.test(normalized)) throw new Error("Invalid");

  const tokens = normalized.match(/\d+(\.\d+)?|[+\-*/()%]/g);
  if (!tokens) throw new Error("Empty");

  // Shunting-yard -> RPN (không dùng eval/Function)
  const prec = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2 };
  const output = [];
  const ops = [];
  let prevToken = null;

  for (const t of tokens) {
    if (/^\d+(\.\d+)?$/.test(t)) {
      output.push(Number(t));
    } else if (t === "(") {
      ops.push(t);
    } else if (t === ")") {
      while (ops.length && ops[ops.length - 1] !== "(") output.push(ops.pop());
      if (!ops.length) throw new Error("Paren");
      ops.pop();
    } else {
      const isUnaryMinus =
        t === "-" && (prevToken === null || prevToken === "(" || prevToken in prec);
      if (isUnaryMinus) output.push(0);

      while (
        ops.length &&
        ops[ops.length - 1] !== "(" &&
        prec[ops[ops.length - 1]] >= prec[t]
      ) {
        output.push(ops.pop());
      }
      ops.push(t);
    }
    prevToken = t;
  }
  while (ops.length) {
    const op = ops.pop();
    if (op === "(") throw new Error("Paren");
    output.push(op);
  }

  const stack = [];
  for (const item of output) {
    if (typeof item === "number") {
      stack.push(item);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) throw new Error("Expr");
      if (item === "+") stack.push(a + b);
      if (item === "-") stack.push(a - b);
      if (item === "*") stack.push(a * b);
      if (item === "/") {
        if (b === 0) throw new Error("Div0");
        stack.push(a / b);
      }
      if (item === "%") stack.push(a % b);
    }
  }
  if (stack.length !== 1 || !Number.isFinite(stack[0])) throw new Error("Err");
  return Number(stack[0].toPrecision(12));
}

function handleAction(action, value) {
  if (action === "clear") {
    expr = "";
    render("0");
    return;
  }
  if (action === "eval") {
    if (!expr) return;
    try {
      const val = evalSafe(expr);
      render(String(val));
      expr = String(val);
    } catch {
      render("Error");
      expr = "";
    }
    return;
  }
  if (value) {
    expr += value;
    render(resultEl.textContent === "Error" ? "0" : resultEl.textContent);
  }
}

keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  handleAction(btn.dataset.action, btn.dataset.value);
});

document.addEventListener("keydown", (e) => {
  if (/^[0-9+\-*/().%]$/.test(e.key)) {
    handleAction(null, e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    handleAction("eval");
  } else if (e.key === "Backspace") {
    expr = expr.slice(0, -1);
    render(resultEl.textContent);
  } else if (e.key === "Escape") {
    handleAction("clear");
  }
});