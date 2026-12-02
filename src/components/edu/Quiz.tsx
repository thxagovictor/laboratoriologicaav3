import { useState } from "react";

type Q = { tema: string; p: string; ops: string[]; c: number; exp: string };
const QS: Q[] = [
  { tema: "Frase × Proposição", p: "“Que dia lindo!” é uma proposição?", ops: ["Sim", "Não"], c: 1, exp: "Exclamações não podem ser julgadas como V ou F, então não são proposições." },
  { tema: "Frase × Proposição", p: "“Brasília é a capital do Brasil.” é uma proposição?", ops: ["Sim", "Não"], c: 0, exp: "É uma sentença declarativa que pode ser julgada: é verdadeira." },
  { tema: "Frase × Proposição", p: "“x + 2 = 5” é…", ops: ["Proposição", "Sentença aberta"], c: 1, exp: "Depende do valor de x — é uma sentença aberta. Vira proposição com um quantificador." },
  { tema: "Quantificadores", p: "“∀x ∈ ℕ, x + 0 = x” é:", ops: ["Verdadeira", "Falsa"], c: 0, exp: "O quantificador universal (∀, ‘para todo’) vale para todo natural." },
  { tema: "Quantificadores", p: "“∃x ∈ ℕ tal que x < 0” é:", ops: ["Verdadeira", "Falsa"], c: 1, exp: "Não existe (∃) natural negativo." },
  { tema: "Conectivos", p: "Se p é V e q é F, qual o valor de p → q?", ops: ["V", "F"], c: 1, exp: "O condicional só é falso quando o antecedente é V e o consequente é F." },
  { tema: "Conectivos", p: "A negação de “Chove e faz frio” é:", ops: ["Não chove e não faz frio", "Não chove ou não faz frio"], c: 1, exp: "Lei de De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q." },
  { tema: "Conjuntos", p: "A = {1,2,3}, B = {2,3,4}. A ∩ B = ?", ops: ["{1,4}", "{2,3}", "{1,2,3,4}"], c: 1, exp: "A interseção contém os elementos comuns aos dois." },
  { tema: "Conjuntos", p: "n(A)=10, n(B)=8, n(A∩B)=3. n(A∪B) = ?", ops: ["18", "15", "21"], c: 1, exp: "n(A∪B) = n(A) + n(B) − n(A∩B) = 10 + 8 − 3 = 15." },
  { tema: "Conjuntos", p: "Quantos subconjuntos tem {a, b, c}?", ops: ["6", "8", "9"], c: 1, exp: "Um conjunto com n elementos tem 2ⁿ subconjuntos: 2³ = 8." },
  { tema: "Pertinência", p: "Qual símbolo relaciona elemento e conjunto?", ops: ["∈", "⊂"], c: 0, exp: "∈ (pertence) liga elemento a conjunto; ⊂ (contido) liga conjunto a conjunto." },
  { tema: "Computação", p: "Existem mais problemas computacionais do que programas?", ops: ["Sim", "Não"], c: 0, exp: "Programas ↔ inteiros; problemas ↔ reais, que têm cardinalidade maior. Ex.: o problema da parada." },
];

export function Quiz() {
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [pts, setPts] = useState(0);
  const fim = i >= QS.length;
  const q = QS[i];

  if (fim || !q)
    return (
      <div className="rounded-2xl border-2 border-foreground bg-card p-10 text-center shadow-pop">
        <p className="font-display text-5xl">{pts}/{QS.length}</p>
        <p className="mt-2 text-lg">{pts >= 10 ? "Mestre da lógica! 🏆" : pts >= 6 ? "Mandou bem! Continue praticando." : "Revise os módulos e tente de novo."}</p>
        <button onClick={() => { setI(0); setPts(0); setSel(null); }} className="mt-6 rounded-lg border-2 border-foreground bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop">Jogar de novo</button>
      </div>
    );

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between text-sm font-semibold">
        <span className="rounded-full bg-set-b px-3 py-1 border-2 border-foreground">{q.tema}</span>
        <span>Pergunta {i + 1}/{QS.length} · ⭐ {pts}</span>
      </div>
      <div className="h-3 rounded-full border-2 border-foreground bg-card overflow-hidden">
        <div className="h-full bg-primary transition-all" style={{ width: `${(i / QS.length) * 100}%` }} />
      </div>
      <p className="font-display text-3xl">{q.p}</p>
      <div className="grid gap-3">
        {q.ops.map((o, k) => {
          const st = sel === null ? "bg-card hover:bg-set-a" : k === q.c ? "bg-success" : k === sel ? "bg-destructive text-destructive-foreground" : "bg-card opacity-60";
          return (
            <button key={o} disabled={sel !== null} onClick={() => { setSel(k); if (k === q.c) setPts(pts + 1); }}
              className={`rounded-xl border-2 border-foreground p-4 text-left text-lg font-semibold shadow-pop ${st}`}>{o}</button>
          );
        })}
      </div>
      {sel !== null && (
        <div className="rounded-xl border-2 border-dashed border-foreground p-4">
          <p><strong>{sel === q.c ? "Acertou!" : "Quase!"}</strong> {q.exp}</p>
          <button onClick={() => { setI(i + 1); setSel(null); }} className="mt-3 rounded-lg border-2 border-foreground bg-foreground px-5 py-2 font-bold text-background">Próxima →</button>
        </div>
      )}
    </div>
  );
}
