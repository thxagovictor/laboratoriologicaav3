import { useMemo, useState } from "react";
import { parse, evaluate, show, type Ast } from "@/lib/expr";

const NAMES = ["A", "B", "C"] as const;
type N = (typeof NAMES)[number];
const BG: Record<N, string> = { A: "bg-set-a", B: "bg-set-b", C: "bg-set-c" };
const PRESETS = ["A ∪ B", "A ∩ B", "A − B", "B − A", "A Δ B", "Aᶜ", "(A ∪ B)ᶜ", "Aᶜ ∩ Bᶜ", "A ∩ B ∩ C", "A ∪ B ∪ C", "(A ∪ B) − C", "A ∩ (B ∪ C)", "(A ∩ B) ∪ (A ∩ C)", "(A − B) ∪ (B − A)"];
const SYMS = ["∪", "∩", "−", "Δ", "ᶜ", "(", ")", "A", "B", "C"];

const fmt = (xs: (number | string)[]) => (xs.length ? `{ ${xs.join(", ")} }` : "∅");
const sorted = (s: Set<number>) => [...s].sort((a, b) => a - b);

function partes(xs: number[]) {
  const out: number[][] = [];
  for (let m = 0; m < 2 ** xs.length; m++) out.push(xs.filter((_, i) => (m >> i) & 1));
  return out.sort((a, b) => a.length - b.length);
}

// Region centers: key = "ABC" membership bits
const CENTERS: Record<string, [number, number]> = {
  "100": [112, 110], "010": [288, 110], "001": [200, 280], "110": [200, 92],
  "101": [146, 200], "011": [254, 200], "111": [200, 160], "000": [30, 330],
};
const CIRC: Record<N, [number, number]> = { A: [150, 135], B: [250, 135], C: [200, 220] };

export function Conjuntos() {
  const [size, setSize] = useState(12);
  const [sets, setSets] = useState<Record<N, Set<number>>>({
    A: new Set([1, 2, 3, 4, 5, 6]), B: new Set([4, 5, 6, 7, 8]), C: new Set([2, 5, 8, 9, 10]),
  });
  const [usarC, setUsarC] = useState(true);
  const [expr, setExpr] = useState("A ∩ B");
  const U = useMemo(() => Array.from({ length: size }, (_, i) => i + 1), [size]);
  const active = usarC ? NAMES : (["A", "B"] as const);

  const parsed = useMemo((): { ast: Ast } | { err: string } => {
    try {
      const ast = parse(expr);
      const bad = JSON.stringify(ast).match(/"n":"([^ABC])"/);
      if (bad) return { err: `Use só os conjuntos A, B${usarC ? " e C" : ""}` };
      if (!usarC && expr.includes("C")) return { err: "Ative o conjunto C para usá-lo" };
      return { ast };
    } catch (e) { return { err: (e as Error).message }; }
  }, [expr, usarC]);

  const env = (x: number) => ({ A: sets.A.has(x), B: sets.B.has(x), C: usarC && sets.C.has(x) });
  const res = "ast" in parsed ? U.filter((x) => evaluate(parsed.ast, env(x))) : [];
  const regionOn = (k: string) =>
    "ast" in parsed && evaluate(parsed.ast, { A: k[0] === "1", B: k[1] === "1", C: k[2] === "1" });

  const toggle = (n: N, x: number) => {
    const s = new Set(sets[n]);
    if (s.has(x)) s.delete(x); else s.add(x);
    setSets({ ...sets, [n]: s });
  };
  const changeSize = (v: number) => {
    setSize(v);
    setSets({ A: new Set(sorted(sets.A).filter((x) => x <= v)), B: new Set(sorted(sets.B).filter((x) => x <= v)), C: new Set(sorted(sets.C).filter((x) => x <= v)) });
  };
  const sA = sorted(sets.A), sB = sorted(sets.B);
  const rel = (a: N, b: N) => {
    const x = sorted(sets[a]), y = sets[b];
    if (x.length === y.size && x.every((e) => y.has(e))) return `${a} = ${b}`;
    if (x.every((e) => y.has(e))) return `${a} ⊂ ${b}`;
    if (x.every((e) => !y.has(e))) return `${a} e ${b} são disjuntos (${a} ∩ ${b} = ∅)`;
    return `${a} ⊄ ${b}`;
  };
  const regionKeys = Object.keys(CENTERS).filter((k) => usarC || k[2] === "0");
  const elemsIn = (k: string) =>
    U.filter((x) => NAMES.every((n, i) => (n === "C" && !usarC ? k[i] === "0" : sets[n].has(x) === (k[i] === "1"))));

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 font-semibold">
              Universo U = {"{1, …, "}{size}{"}"}
              <input type="range" min={5} max={20} value={size} onChange={(e) => changeSize(Number(e.target.value))} aria-label="Tamanho do universo" />
            </label>
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" checked={usarC} onChange={(e) => setUsarC(e.target.checked)} className="size-5" /> Usar conjunto C
            </label>
          </div>
          {active.map((n) => (
            <div key={n}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <p className="font-display text-xl">Conjunto {n}</p>
                {[["Pares", (x: number) => x % 2 === 0], ["Ímpares", (x: number) => x % 2 === 1], ["Primos", (x: number) => x > 1 && [...Array(x).keys()].slice(2).every((d) => x % d)], ["Todos", () => true], ["Vazio", () => false]].map(([l, f]) => (
                  <button key={l as string} onClick={() => setSets({ ...sets, [n]: new Set(U.filter(f as (x: number) => boolean)) })}
                    className="rounded-full border border-foreground bg-card px-2 py-0.5 text-xs font-semibold hover:bg-accent">{l as string}</button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {U.map((x) => (
                  <button key={x} onClick={() => toggle(n, x)} aria-label={`${n}: ${x}`}
                    className={`size-10 rounded-lg border-2 border-foreground font-bold transition-transform active:scale-90 ${sets[n].has(x) ? BG[n] + " shadow-pop" : "bg-card"}`}>{x}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 400 345" className="w-full self-start rounded-xl border-2 border-foreground bg-card shadow-pop">
          <defs>
            {NAMES.map((n) => <clipPath key={n} id={`c${n}`}><circle cx={CIRC[n][0]} cy={CIRC[n][1]} r="88" /></clipPath>)}
            {regionKeys.map((k) => (
              <mask key={k} id={`m${k}`}>
                <rect width="400" height="345" fill="white" />
                {NAMES.map((n, i) => k[i] === "0" && (n !== "C" || usarC) && <circle key={n} cx={CIRC[n][0]} cy={CIRC[n][1]} r="88" fill="black" />)}
              </mask>
            ))}
          </defs>
          {regionKeys.map((k) => {
            let el = <rect width="400" height="345" mask={`url(#m${k})`} className={regionOn(k) ? "fill-highlight" : "fill-card"} />;
            NAMES.forEach((n, i) => { if (k[i] === "1") el = <g clipPath={`url(#c${n})`}>{el}</g>; });
            return <g key={k}>{el}</g>;
          })}
          {active.map((n) => <circle key={n} cx={CIRC[n][0]} cy={CIRC[n][1]} r="88" className="fill-none stroke-foreground" strokeWidth="3" />)}
          <text x="14" y="26" className="fill-foreground font-display text-lg">U</text>
          <text x="58" y="70" className="fill-foreground font-display text-2xl">A</text>
          <text x="328" y="70" className="fill-foreground font-display text-2xl">B</text>
          {usarC && <text x="292" y="316" className="fill-foreground font-display text-2xl">C</text>}
          {regionKeys.map((k) => {
            const [cx, cy] = CENTERS[k]!;
            const pos: [number, number] = !usarC && k === "100" ? [112, 140] : !usarC && k === "010" ? [288, 140] : !usarC && k === "110" ? [200, 140] : [cx, cy];
            return <text key={k} x={pos[0]} y={pos[1]} textAnchor={k === "000" ? "start" : "middle"} className="fill-foreground font-mono text-[11px] font-bold">{elemsIn(k).join(" ")}</text>;
          })}
        </svg>
      </div>

      <div className="rounded-2xl border-2 border-foreground bg-card p-6 shadow-pop">
        <p className="font-display text-2xl">Calculadora de operações</p>
        <p className="mt-1 text-sm text-muted-foreground">Escolha um exemplo ou escreva sua própria expressão. O diagrama acima pinta a região do resultado.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.filter((p) => usarC || !p.includes("C")).map((p) => (
            <button key={p} onClick={() => setExpr(p)} className={`rounded-full border-2 border-foreground px-3 py-1 font-mono text-sm ${expr === p ? "bg-foreground text-background" : "bg-background"}`}>{p}</button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <input value={expr} onChange={(e) => setExpr(e.target.value)} aria-label="Expressão de conjuntos"
            className="min-w-0 flex-1 rounded-lg border-2 border-foreground bg-background px-4 py-2 font-mono text-lg" />
          <button onClick={() => setExpr("")} className="rounded-lg border-2 border-foreground px-3 font-semibold">Limpar</button>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {SYMS.map((s) => <button key={s} onClick={() => setExpr(expr + s)} className="size-9 rounded-md border-2 border-foreground bg-background font-mono font-bold hover:bg-accent">{s}</button>)}
        </div>
        <div className="mt-4 font-mono">
          {"err" in parsed ? <p className="text-destructive">{parsed.err}</p> : (
            <p className="text-xl font-bold">{show(parsed.ast, true)} = {fmt(res)} <span className="text-base font-normal">· n = {res.length}</span></p>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Info t="Listagem e cardinalidade">
          <p>U = {fmt(U)}</p>
          {active.map((n) => <p key={n}>{n} = {fmt(sorted(sets[n]))} · n({n}) = {sets[n].size}</p>)}
        </Info>
        <Info t="Relações de inclusão">
          <p>{rel("A", "B")}</p><p>{rel("B", "A")}</p>
          {usarC && <><p>{rel("A", "C")}</p><p>{rel("B", "C")}</p></>}
          <p>∅ ⊂ A e A ⊂ U sempre</p>
        </Info>
        <Info t="Inclusão-exclusão">
          <p>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</p>
          <p>{sA.length + sB.length - sA.filter((x) => sets.B.has(x)).length} = {sA.length} + {sB.length} − {sA.filter((x) => sets.B.has(x)).length}</p>
        </Info>
        <Info t="Conjunto das partes de A">
          <p>A tem {sA.length} elementos ⇒ P(A) tem 2^{sA.length} = {2 ** sA.length} subconjuntos</p>
          {sA.length <= 4 ? <p className="break-words">P(A) = {"{ "}{partes(sA).map((p) => fmt(p)).join(", ")}{" }"}</p> : <p className="text-muted-foreground">Deixe A com até 4 elementos para listar P(A).</p>}
        </Info>
        <Info t="Produto cartesiano A × B" wide>
          <p>n(A × B) = n(A) · n(B) = {sA.length * sB.length}</p>
          {sA.length * sB.length <= 24 ? <p className="break-words">{fmt(sA.flatMap((a) => sB.map((b) => `(${a},${b})`)))}</p> : <p className="text-muted-foreground">Diminua A ou B (até 24 pares) para listar todos os pares.</p>}
        </Info>
      </div>
    </div>
  );
}

function Info({ t, children, wide }: { t: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={`rounded-xl border-2 border-foreground bg-card p-4 font-mono text-sm ${wide ? "md:col-span-2" : ""}`}>
      <p className="mb-2 font-display text-lg font-normal">{t}</p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
