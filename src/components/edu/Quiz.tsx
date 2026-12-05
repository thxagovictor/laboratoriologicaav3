import { useEffect, useState } from "react";
import { BANK, pickQuestions, type Q } from "@/lib/quizBank";

export function Quiz() {
  const [QS, setQS] = useState<Q[]>(() => BANK.slice(0, 12));
  useEffect(() => { setQS(pickQuestions()); }, []);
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
        <button onClick={() => { setQS(pickQuestions()); setI(0); setPts(0); setSel(null); }} className="mt-6 rounded-lg border-2 border-foreground bg-primary px-6 py-3 font-bold text-primary-foreground shadow-pop">Jogar de novo</button>
      </div>
    );

  return (
    <div className="max-w-2xl space-y-5">
      <p className="text-sm text-muted-foreground">12 perguntas sorteadas de um banco com {BANK.length} questões.</p>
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
