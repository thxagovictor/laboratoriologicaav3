import { useState } from "react";

export type Con = "e" | "ou" | "se" | "sse" | "xor";
export const CONS: { id: Con; sym: string; nome: string; leitura: string }[] = [
  { id: "e", sym: "∧", nome: "Conjunção", leitura: "p e q — só é V quando ambas são V" },
  { id: "ou", sym: "∨", nome: "Disjunção", leitura: "p ou q — é F só quando ambas são F" },
  { id: "se", sym: "→", nome: "Condicional", leitura: "se p então q — é F só em V → F" },
  { id: "sse", sym: "↔", nome: "Bicondicional", leitura: "p se e somente se q — V quando iguais" },
  { id: "xor", sym: "⊻", nome: "Disjunção exclusiva", leitura: "ou p ou q — V quando diferentes" },
];
export function aplica(c: Con, p: boolean, q: boolean) {
  return c === "e" ? p && q : c === "ou" ? p || q : c === "se" ? !p || q : c === "sse" ? p === q : p !== q;
}
const ROWS: [boolean, boolean][] = [[true, true], [true, false], [false, true], [false, false]];
const VF = (b: boolean) => (b ? "V" : "F");

export function TabelaVerdade() {
  const [c, setC] = useState<Con>("e");
  const [guess, setGuess] = useState<(boolean | null)[]>([null, null, null, null]);
  const [checked, setChecked] = useState(false);
  const info = CONS.find((x) => x.id === c)!;
  const pick = (id: Con) => { setC(id); setGuess([null, null, null, null]); setChecked(false); };
  const acertos = ROWS.filter(([p, q], i) => guess[i] === aplica(c, p, q)).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {CONS.map((x) => (
          <button key={x.id} onClick={() => pick(x.id)}
            className={`rounded-full border-2 border-foreground px-4 py-2 font-semibold ${c === x.id ? "bg-foreground text-background" : "bg-card"}`}>
            <span className="font-mono text-lg">{x.sym}</span> {x.nome}
          </button>
        ))}
      </div>
      <p className="text-lg">{info.leitura}. <strong>Desafio:</strong> preencha a última coluna e confira!</p>
      <table className="w-full max-w-lg border-2 border-foreground bg-card text-center font-mono text-lg shadow-pop">
        <thead className="bg-foreground text-background">
          <tr><th className="p-3">p</th><th>q</th><th>p {info.sym} q</th></tr>
        </thead>
        <tbody>
          {ROWS.map(([p, q], i) => {
            const ok = guess[i] === aplica(c, p, q);
            return (
              <tr key={i} className="border-t-2 border-foreground">
                <td className="p-3">{VF(p)}</td><td>{VF(q)}</td>
                <td className="p-2">
                  <div className="inline-flex gap-1">
                    {[true, false].map((v) => (
                      <button key={String(v)} aria-label={`Linha ${i + 1}: ${VF(v)}`}
                        onClick={() => { const g = [...guess]; g[i] = v; setGuess(g); setChecked(false); }}
                        className={`size-10 rounded-md border-2 border-foreground font-bold ${guess[i] === v ? (checked ? (ok ? "bg-success" : "bg-destructive text-destructive-foreground") : "bg-set-a") : "bg-background"}`}>
                        {VF(v)}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="flex items-center gap-4">
        <button onClick={() => setChecked(true)} disabled={guess.includes(null)}
          className="rounded-lg border-2 border-foreground bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop disabled:opacity-40">
          Conferir
        </button>
        {checked && <p className="font-display text-2xl">{acertos}/4 {acertos === 4 ? "— perfeito! 🎉" : "— tente de novo"}</p>}
      </div>
      <div className="rounded-xl border-2 border-dashed border-foreground p-4">
        <p className="font-display text-xl">Equivalências que vale lembrar</p>
        <ul className="mt-2 space-y-1 font-mono text-sm">
          <li>p → q ≡ ¬p ∨ q</li>
          <li>p → q ≡ ¬q → ¬p (contrapositiva)</li>
          <li>¬(p ∧ q) ≡ ¬p ∨ ¬q (De Morgan)</li>
          <li>¬(p ∨ q) ≡ ¬p ∧ ¬q (De Morgan)</li>
        </ul>
      </div>
    </div>
  );
}
