export function parse(p) {
  let pos = 0;
  function skip() {
    while (true) {
      while (pos < p.length && /\s/.test(p[pos])) pos++;
      if (p[pos] !== "#") break;
      while (pos < p.length && p[pos] !== "\n") pos++;
    }
  }
  function expr() {
    skip();
    if (p[pos] === '"') {
      let value = "";
      pos++;
      while (pos < p.length && p[pos] !== '"') value += p[pos++];
      if (pos >= p.length) throw new SyntaxError("Unclosed string");
      pos++;
      return { type: "value", value };
    }
    const number = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)/.exec(p.slice(pos));
    if (number) {
      pos += number[0].length;
      return { type: "value", value: Number(number[0]) };
    }
    const word = /^[^\s(),#"]+/.exec(p.slice(pos));
    if (!word) throw new SyntaxError("Unexpected syntax");
    pos += word[0].length;
    return { type: "word", name: word[0] };
  }
  function apply(e) {
    skip();
    if (p[pos] !== "(") return e;
    pos++;
    const args = [];
    skip();
    if (p[pos] === ")") pos++;
    else
      while (true) {
        args.push(apply(expr()));
        skip();
        if (p[pos] === ")") {
          pos++;
          break;
        }
        if (p[pos++] !== ",") throw new SyntaxError("Expected ',' or ')'");
      }
    return apply({ type: "apply", operator: e, args });
  }
  const result = apply(expr());
  skip();
  if (pos !== p.length) throw new SyntaxError("Unexpected text");
  return result;
}
export const specialForms = Object.create(null);
specialForms.if = (args, scope) => {
  if (args.length !== 3) throw new SyntaxError("Bad number of args");
  return evaluate(args[0], scope) !== false
    ? evaluate(args[1], scope)
    : evaluate(args[2], scope);
};
specialForms.while = (args, scope) => {
  if (args.length !== 2) throw new SyntaxError("Bad number of args");
  while (evaluate(args[0], scope) !== false) evaluate(args[1], scope);
  return false;
};
specialForms.do = (args, scope) => {
  let value = false;
  for (const arg of args) value = evaluate(arg, scope);
  return value;
};
specialForms.define = (args, scope) => {
  if (args.length !== 2 || args[0].type !== "word")
    throw new SyntaxError("Bad define");
  const value = evaluate(args[1], scope);
  scope[args[0].name] = value;
  return value;
};
specialForms.set = (args, scope) => {
  if (args.length !== 2 || args[0].type !== "word")
    throw new SyntaxError("Bad set");
  const name = args[0].name,
    value = evaluate(args[1], scope);
  for (let s = scope; s; s = Object.getPrototypeOf(s))
    if (Object.hasOwn(s, name)) {
      s[name] = value;
      return s[name];
    }
  throw new ReferenceError(`Undefined binding: ${name}`);
};
specialForms.fun = (args, scope) => {
  const body = args[args.length - 1],
    params = args.slice(0, -1);
  return (...values) => {
    if (params.length !== values.length)
      throw new TypeError("Wrong number of arguments");
    const local = Object.create(scope);
    params.forEach((arg, i) => {
      local[arg.name] = values[i];
    });
    return evaluate(body, local);
  };
};
export const topScope = Object.create(null);
Object.assign(topScope, {
  true: true,
  false: false,
  print: (value) => (console.log(value), value),
  array: (...values) => values,
  length: (array) => array.length,
  element: (array, n) => array[n],
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
  "==": (a, b) => a === b,
  "<": (a, b) => a < b,
  ">": (a, b) => a > b,
});
export function evaluate(e, scope) {
  if (e.type === "value") return e.value;
  if (e.type === "word") {
    if (!(e.name in scope))
      throw new ReferenceError(`Undefined binding: ${e.name}`);
    return scope[e.name];
  }
  if (e.type === "apply") {
    if (
      e.operator.type === "word" &&
      Object.hasOwn(specialForms, e.operator.name)
    )
      return specialForms[e.operator.name](e.args, scope);
    const func = evaluate(e.operator, scope);
    return func(...e.args.map((arg) => evaluate(arg, scope)));
  }
}
export const runEgg = (program) => evaluate(parse(program), topScope);
