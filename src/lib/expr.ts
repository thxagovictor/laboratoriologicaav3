// Parser/evaluator shared by truth tables (p,q,r) and set expressions (A,B,C).
export type Op = "and" | "or" | "imp" | "iff" | "xor" | "diff";
export type Ast = { t: "var"; n: string } | { t: "not"; a: Ast } | { t: "bin"; op: Op; a: Ast; b: Ast };
type Tok = { k: "var"; v: string } | { k: "op"; v: Op } | { k: "not" } | { k: "post" } | { k: "(" } | { k: ")" };

function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i]!;
    const two = src.slice(i, i + 2), three = src.slice(i, i + 3);
    if (/\s/.test(c)) { i++; continue; }
    if (three === "<->") { out.push({ k: "op", v: "iff" }); i += 3; continue; }
    if (two === "->") { out.push({ k: "op", v: "imp" }); i += 2; continue; }
    if ("¬~!".includes(c)) out.push({ k: "not" });
    else if ("∧&∩^".includes(c)) out.push({ k: "op", v: "and" });
    else if ("∨|∪+".includes(c)) out.push({ k: "op", v: "or" });
    else if (c === "→") out.push({ k: "op", v: "imp" });
    else if (c === "↔") out.push({ k: "op", v: "iff" });
    else if ("⊻Δ⊕".includes(c)) out.push({ k: "op", v: "xor" });
    else if ("−-\\".includes(c)) out.push({ k: "op", v: "diff" });
    else if ("'ᶜ".includes(c)) out.push({ k: "post" });
    else if (c === "(") out.push({ k: "(" });
    else if (c === ")") out.push({ k: ")" });
    else if (/[A-Za-z]/.test(c)) out.push({ k: "var", v: c });
    else throw new Error(`Símbolo desconhecido: “${c}”`);
    i++;
  }
  return out;
}

export function parse(src: string): Ast {
  const toks = tokenize(src);
  if (!toks.length) throw new Error("Digite uma expressão");
  let pos = 0;
  const peek = () => toks[pos];
  const isOp = (...ops: Op[]) => { const t = peek(); return t?.k === "op" && ops.includes(t.v); };
  const take = () => (toks[pos++] as Extract<Tok, { k: "op" }>).v;
  const iff = (): Ast => { let a = imp(); while (isOp("iff")) { take(); a = { t: "bin", op: "iff", a, b: imp() }; } return a; };
  const imp = (): Ast => { const a = or(); if (isOp("imp")) { take(); return { t: "bin", op: "imp", a, b: imp() }; } return a; };
  const or = (): Ast => { let a = and(); while (isOp("or", "xor", "diff")) { const op = take(); a = { t: "bin", op, a, b: and() }; } return a; };
  const and = (): Ast => { let a = un(); while (isOp("and")) { take(); a = { t: "bin", op: "and", a, b: un() }; } return a; };
  const un = (): Ast => {
    const t = peek();
    let a: Ast;
    if (t?.k === "not") { pos++; a = { t: "not", a: un() }; }
    else if (t?.k === "var") { pos++; a = { t: "var", n: t.v }; }
    else if (t?.k === "(") { pos++; a = iff(); if (peek()?.k !== ")") throw new Error("Falta fechar parêntese “)”"); pos++; }
    else throw new Error("Expressão incompleta");
    while (peek()?.k === "post") { pos++; a = { t: "not", a }; }
    return a;
  };
  const ast = iff();
  if (pos < toks.length) throw new Error("Há símbolos sobrando na expressão");
  return ast;
}

export function evaluate(ast: Ast, env: Record<string, boolean>): boolean {
  if (ast.t === "var") return env[ast.n] ?? false;
  if (ast.t === "not") return !evaluate(ast.a, env);
  const a = evaluate(ast.a, env), b = evaluate(ast.b, env);
  switch (ast.op) {
    case "and": return a && b;
    case "or": return a || b;
    case "imp": return !a || b;
    case "iff": return a === b;
    case "xor": return a !== b;
    case "diff": return a && !b;
  }
}

export function vars(ast: Ast, acc = new Set<string>()): string[] {
  if (ast.t === "var") acc.add(ast.n);
  else if (ast.t === "not") vars(ast.a, acc);
  else { vars(ast.a, acc); vars(ast.b, acc); }
  return [...acc].sort();
}

const LOGIC: Record<Op, string> = { and: "∧", or: "∨", imp: "→", iff: "↔", xor: "⊻", diff: "−" };
const SETS: Record<Op, string> = { and: "∩", or: "∪", imp: "→", iff: "↔", xor: "Δ", diff: "−" };

export function show(ast: Ast, sets = false, top = true): string {
  if (ast.t === "var") return ast.n;
  if (ast.t === "not") return sets ? `${show(ast.a, true, false)}ᶜ` : `¬${show(ast.a, false, false)}`;
  const s = `${show(ast.a, sets, false)} ${(sets ? SETS : LOGIC)[ast.op]} ${show(ast.b, sets, false)}`;
  return top ? s : `(${s})`;
}

/** Subformulas in evaluation order (variables excluded, duplicates removed). */
export function steps(ast: Ast): Ast[] {
  const out: Ast[] = [], seen = new Set<string>();
  const walk = (n: Ast) => {
    if (n.t === "var") return;
    if (n.t === "not") walk(n.a); else { walk(n.a); walk(n.b); }
    const k = show(n);
    if (!seen.has(k)) { seen.add(k); out.push(n); }
  };
  walk(ast);
  return out;
}

export function rows(vs: string[]): Record<string, boolean>[] {
  const n = vs.length, out: Record<string, boolean>[] = [];
  for (let i = 0; i < 2 ** n; i++) {
    const env: Record<string, boolean> = {};
    vs.forEach((v, j) => { env[v] = ((i >> (n - 1 - j)) & 1) === 0; });
    out.push(env);
  }
  return out;
}

export function classify(ast: Ast): "tautologia" | "contradição" | "contingência" {
  const r = rows(vars(ast)).map((e) => evaluate(ast, e));
  return r.every(Boolean) ? "tautologia" : r.some(Boolean) ? "contingência" : "contradição";
}
