import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Conjuntos } from "@/components/edu/Conjuntos";
import { TabelaVerdade } from "@/components/edu/TabelaVerdade";
import { Quiz } from "@/components/edu/Quiz";
import { Estudo } from "@/components/edu/Estudo";
import { Expressoes } from "@/components/edu/Expressoes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LógicaLab — Lógica e Conjuntos de forma divertida" },
      { name: "description", content: "App educativo e interativo de teoria dos conjuntos, proposições, conectivos e tabelas-verdade." },
      { property: "og:title", content: "LógicaLab — Lógica e Conjuntos" },
      { property: "og:description", content: "Aprenda conjuntos e lógica matemática jogando." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TABS = [
  { id: "estudo", label: "📖 Estudar" },
  { id: "conj", label: "∪ Conjuntos" },
  { id: "tab", label: "∧ Tabela-verdade" },
  { id: "quiz", label: "? Quiz" },
] as const;
type Tab = (typeof TABS)[number]["id"];

function Index() {
  const [tab, setTab] = useState<Tab>("estudo");
  return (
    <div className="min-h-screen bg-background bg-grid">
      <header className="font-arial border-b-2 border-foreground bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-sm uppercase tracking-widest">Modelagem e Simulação Matemática · AV3</p>
          <h1 className="mt-2 text-6xl font-bold md:text-7xl">LógicaLab</h1>
          <p className="mt-4 max-w-2xl text-lg">
            Brinque com conjuntos, monte tabelas-verdade e teste seu raciocínio.
          </p>
        </div>
      </header>
      <nav className="sticky top-0 z-10 border-b-2 border-foreground bg-background">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-3">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-lg border-2 border-foreground px-5 py-2 font-display text-lg ${tab === t.id ? "bg-accent shadow-pop" : "bg-card"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-6 py-10">
        {tab === "estudo" && (<Section t="Material de Estudo" d="Toda a teoria de conjuntos e lógica matemática, com definições, exemplos e técnicas de demonstração."><Estudo /></Section>)}
        {tab === "conj" && (<Section t="Laboratório de Conjuntos" d="Monte A e B, escolha uma operação e veja o diagrama de Venn reagir. Observe pertinência (∈) e inclusão (⊂)."><Conjuntos /></Section>)}
        {tab === "tab" && (<Section t="Conectivos e Tabelas-verdade" d="Gere a tabela de qualquer proposição, verifique equivalências e treine os conectivos."><div className="space-y-12"><Expressoes /><div><h3 className="mb-4 font-display text-3xl">Desafio dos conectivos</h3><TabelaVerdade /></div></div></Section>)}
        {tab === "quiz" && (<Section t="Quiz Relâmpago" d="Frases, proposições, quantificadores, conectivos e conjuntos. Quantas você acerta?"><Quiz /></Section>)}
      </main>
      <footer className="border-t-2 border-foreground py-6 text-center text-sm">LógicaLab · Projeto educativo de lógica matemática e teoria dos conjuntos</footer>
    </div>
  );
}

function Section({ t, d, children }: { t: string; d: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-4xl">{t}</h2>
      <p className="mb-8 mt-2 max-w-2xl text-muted-foreground">{d}</p>
      {children}
    </section>
  );
}
