import { useMemo, useState } from "react";
import { parse, evaluate, show, steps, vars, rows, classify, type Ast } from "@/lib/expr";

const SYMS = ["¬", "∧", "∨", "→", "↔", "⊻", "(", ")", "p", "q", "r", "s"];
const PRESETS: [string, string][] = [
  ["¬p", "Negação"], ["p ∧ q", "Conjunção"], ["p ∨ q", "Disjunção"], ["p → q", "Condicional"], ["p ↔ q", "Bicondicional"],
  ["p ∨ ¬p", "Terceiro excluído"], ["p ∧ ¬p", "Contradição"], ["¬(p ∧ q) ↔ (¬p ∨ ¬q)", "De Morgan"],
  ["(p → q) ↔ (¬q → ¬p)", "Contrapositiva"], ["(p → q) ↔ (¬p ∨ q)", "Condicional como ∨"],
  ["((p → q) ∧ p) → q", "Modus ponens"], ["((p → q) ∧ ¬q) → ¬p", "Modus tollens"],
  ["((p → q) ∧ (q → r)) → (p → r)", "Silogismo hipotético"], ["p ∧ (q ∨ r) ↔ (p ∧ q) ∨ (p ∧ r)", "Distributiva"],
  ["(p ∨ q) ∧ ¬r", "Três variáveis"], ["(p → q) → p", "Desafio"],
];
const VF = (b: boolean) => (b ? "V" : "F");

export function Expressoes() {
  const [expr, setExpr] = useState("(p → q) ↔ (¬q → ¬p)");
  const [passos, setPassos] = useState(true);
  const [cmpA, setCmpA] = useState("p → q");
  const [cmpB, setCmpB] = useState("¬p ∨ q");

  const r = useMemo((): { ast: Ast } | { err: string } => {
    try { const ast = parse(expr); return vars(ast).length > 5 ? { err: "Use no máximo 5 variáveis" } : { ast }; }
    catch (e) { return { err: (e as Error).message }; }
  }, [expr]);

  const eq = useMemo(() => {
    try {
      const a = parse(cmpA), b = parse(cmpB);
      const vs = [...new Set([...vars(a), ...vars(b)])].sort();
      const diff = rows(vs).find((e) => evaluate(a, e) !== evaluate(b, e));
      return { ok: !diff, diff, vs };
    } catch (e) { return { err: (e as Error).message }; }
  }, [cmpA, cmpB]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border-2 border-foreground bg-card p-6 shadow-pop">
        <p className="font-display text-2xl">Gerador de tabela-verdade</p>
        <p className="mt-1 text-sm text-muted-foreground">Monte qualquer proposição com até 5 variáveis (p, q, r, s…). Também aceita ~, &amp;, |, -&gt; e &lt;-&gt;.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map(([p, l]) => (
            <button key={p} onClick={() => setExpr(p)} title={p}
              className={`rounded-full border-2 border-foreground px-3 py-1 text-sm font-semibold ${expr === p ? "bg-foreground text-background" : "bg-background"}`}>{l}</button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <input value={expr} onChange={(e) => setExpr(e.target.value)} aria-label="Proposição"
            className="min-w-0 flex-1 rounded-lg border-2 border-foreground bg-background px-4 py-2 font-mono text-lg" />
          <button onClick={() => setExpr(expr.slice(0, -1))} className="rounded-lg border-2 border-foreground px-3 font-semibold">⌫</button>
          <button onClick={() => setExpr("")} className="rounded-lg border-2 border-foreground px-3 font-semibold">Limpar</button>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {SYMS.map((s) => <button key={s} onClick={() => setExpr(expr + s)} className="size-9 rounded-md border-2 border-foreground bg-background font-mono font-bold hover:bg-accent">{s}</button>)}
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={passos} onChange={(e) => setPassos(e.target.checked)} /> Mostrar colunas intermediárias (passo a passo)
        </label>
      </div>

      {"err" in r ? <p className="font-mono text-destructive">{r.err}</p> : <Tabela ast={r.ast} passos={passos} />}

      <div className="rounded-2xl border-2 border-foreground bg-card p-6 shadow-pop">
        <p className="font-display text-2xl">Verificador de equivalência lógica (≡)</p>
        <p className="mt-1 text-sm text-muted-foreground">Duas proposições são equivalentes quando têm a mesma tabela-verdade.</p>
        <div className="mt-4 grid items-center gap-2 md:grid-cols-[1fr_auto_1fr]">
          <input value={cmpA} onChange={(e) => setCmpA(e.target.value)} aria-label="Primeira proposição" className="rounded-lg border-2 border-foreground bg-background px-4 py-2 font-mono" />
          <span className="text-center font-mono text-2xl">≡ ?</span>
          <input value={cmpB} onChange={(e) => setCmpB(e.target.value)} aria-label="Segunda proposição" className="rounded-lg border-2 border-foreground bg-background px-4 py-2 font-mono" />
        </div>
        <p className="mt-4 font-semibold">
          {"err" in eq ? <span className="text-destructive">{eq.err}</span>
            : eq.ok ? "✅ São equivalentes: coincidem em todas as linhas."
            : `❌ Não são equivalentes. Contraexemplo: ${eq.vs.map((v) => `${v} = ${VF(eq.diff![v]!)}`).join(", ")}.`}
        </p>
      </div>
    </div>
  );
}

function Tabela({ ast, passos }: { ast: Ast; passos: boolean }) {
  const vs = vars(ast);
  const cols = passos ? steps(ast) : [ast];
  const env = rows(vs);
  const tipo = classify(ast);
  const nV = env.filter((e) => evaluate(ast, e)).length;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`rounded-full border-2 border-foreground px-4 py-1 font-display text-lg ${tipo === "tautologia" ? "bg-success" : tipo === "contradição" ? "bg-destructive text-destructive-foreground" : "bg-accent"}`}>{tipo}</span>
        <span className="text-sm">{vs.length} variáveis ⇒ 2^{vs.length} = {env.length} linhas · {nV} V e {env.length - nV} F</span>
      </div>
      <div className="overflow-x-auto">
        <table className="border-2 border-foreground bg-card text-center font-mono shadow-pop">
          <thead className="bg-foreground text-background">
            <tr>{vs.map((v) => <th key={v} className="px-4 py-2">{v}</th>)}{cols.map((c, i) => <th key={i} className={`whitespace-nowrap px-4 py-2 ${i === cols.length - 1 ? "bg-primary" : ""}`}>{show(c)}</th>)}</tr>
          </thead>
          <tbody>
            {env.map((e, i) => (
              <tr key={i} className="border-t border-foreground">
                {vs.map((v) => <td key={v} className="px-4 py-1.5">{VF(e[v]!)}</td>)}
                {cols.map((c, j) => { const b = evaluate(c, e); return <td key={j} className={`px-4 py-1.5 ${j === cols.length - 1 ? "font-bold " + (b ? "bg-success/40" : "bg-destructive/20") : ""}`}>{VF(b)}</td>; })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
