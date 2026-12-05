export type Q = { tema: string; p: string; ops: string[]; c: number; exp: string };
export const QUIZ_SIZE = 12;

export const BANK: Q[] = [
  { tema: "Frase × Proposição", p: "“Que dia lindo!” é uma proposição?", ops: ["Sim", "Não"], c: 1, exp: "Exclamações não podem ser julgadas como V ou F, então não são proposições." },
  { tema: "Frase × Proposição", p: "“Brasília é a capital do Brasil.” é uma proposição?", ops: ["Sim", "Não"], c: 0, exp: "É uma sentença declarativa que pode ser julgada: é verdadeira." },
  { tema: "Frase × Proposição", p: "“x + 2 = 5” é…", ops: ["Proposição", "Sentença aberta"], c: 1, exp: "Depende do valor de x — é uma sentença aberta. Vira proposição com um quantificador." },
  { tema: "Frase × Proposição", p: "“Feche a porta.” é uma proposição?", ops: ["Sim", "Não"], c: 1, exp: "Ordens (imperativas) não têm valor lógico." },
  { tema: "Frase × Proposição", p: "“Que horas são?” é uma proposição?", ops: ["Sim", "Não"], c: 1, exp: "Perguntas não podem ser julgadas como V ou F." },
  { tema: "Frase × Proposição", p: "“2 + 2 = 5” é uma proposição?", ops: ["Sim, falsa", "Não"], c: 0, exp: "Uma proposição pode ser falsa; o importante é poder ser julgada." },
  { tema: "Princípios", p: "Qual princípio diz que uma proposição não pode ser V e F ao mesmo tempo?", ops: ["Terceiro excluído", "Não contradição", "Identidade"], c: 1, exp: "Princípio da não contradição." },
  { tema: "Princípios", p: "“Toda proposição é V ou F, sem terceira opção” é o princípio…", ops: ["do terceiro excluído", "da não contradição"], c: 0, exp: "Princípio do terceiro excluído." },
  { tema: "Quantificadores", p: "“∀x ∈ ℕ, x + 0 = x” é:", ops: ["Verdadeira", "Falsa"], c: 0, exp: "O quantificador universal (∀, ‘para todo’) vale para todo natural." },
  { tema: "Quantificadores", p: "“∃x ∈ ℕ tal que x < 0” é:", ops: ["Verdadeira", "Falsa"], c: 1, exp: "Não existe (∃) natural negativo." },
  { tema: "Quantificadores", p: "A negação de “Todo aluno estudou” é:", ops: ["Nenhum aluno estudou", "Algum aluno não estudou"], c: 1, exp: "¬(∀x P(x)) ≡ ∃x ¬P(x)." },
  { tema: "Quantificadores", p: "A negação de “Existe um número primo par” é:", ops: ["Todo número primo é ímpar", "Existe primo ímpar"], c: 0, exp: "¬(∃x P(x)) ≡ ∀x ¬P(x)." },
  { tema: "Quantificadores", p: "“∀x ∈ ℝ, x² ≥ 0” é:", ops: ["Verdadeira", "Falsa"], c: 0, exp: "Todo quadrado real é não negativo." },
  { tema: "Conectivos", p: "Se p é V e q é F, qual o valor de p → q?", ops: ["V", "F"], c: 1, exp: "O condicional só é falso quando o antecedente é V e o consequente é F." },
  { tema: "Conectivos", p: "A negação de “Chove e faz frio” é:", ops: ["Não chove e não faz frio", "Não chove ou não faz frio"], c: 1, exp: "Lei de De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q." },
  { tema: "Conectivos", p: "Se p é F e q é F, p → q vale:", ops: ["V", "F"], c: 0, exp: "Antecedente falso torna o condicional verdadeiro." },
  { tema: "Conectivos", p: "p ∨ q é falsa quando…", ops: ["p ou q é F", "p e q são F"], c: 1, exp: "A disjunção só é falsa se as duas forem falsas." },
  { tema: "Conectivos", p: "p ↔ q é verdadeira quando…", ops: ["p e q têm o mesmo valor", "p e q são diferentes"], c: 0, exp: "O bicondicional é V quando os valores coincidem." },
  { tema: "Conectivos", p: "A negação de “Se estudo, passo” é:", ops: ["Se não estudo, não passo", "Estudo e não passo"], c: 1, exp: "¬(p → q) ≡ p ∧ ¬q." },
  { tema: "Conectivos", p: "A contrapositiva de p → q é:", ops: ["q → p", "¬q → ¬p", "¬p → ¬q"], c: 1, exp: "A contrapositiva ¬q → ¬p é equivalente a p → q." },
  { tema: "Tabela-verdade", p: "Quantas linhas tem a tabela-verdade com 3 proposições simples?", ops: ["6", "8", "9"], c: 1, exp: "São 2ⁿ linhas: 2³ = 8." },
  { tema: "Tabela-verdade", p: "p ∨ ¬p é uma…", ops: ["Tautologia", "Contradição", "Contingência"], c: 0, exp: "É sempre verdadeira." },
  { tema: "Tabela-verdade", p: "p ∧ ¬p é uma…", ops: ["Tautologia", "Contradição", "Contingência"], c: 1, exp: "É sempre falsa." },
  { tema: "Tabela-verdade", p: "p → q é uma…", ops: ["Tautologia", "Contradição", "Contingência"], c: 2, exp: "Às vezes V, às vezes F." },
  { tema: "Conjuntos", p: "A = {1,2,3}, B = {2,3,4}. A ∩ B = ?", ops: ["{1,4}", "{2,3}", "{1,2,3,4}"], c: 1, exp: "A interseção contém os elementos comuns aos dois." },
  { tema: "Conjuntos", p: "n(A)=10, n(B)=8, n(A∩B)=3. n(A∪B) = ?", ops: ["18", "15", "21"], c: 1, exp: "n(A∪B) = n(A) + n(B) − n(A∩B) = 10 + 8 − 3 = 15." },
  { tema: "Conjuntos", p: "Quantos subconjuntos tem {a, b, c}?", ops: ["6", "8", "9"], c: 1, exp: "Um conjunto com n elementos tem 2ⁿ subconjuntos: 2³ = 8." },
  { tema: "Conjuntos", p: "A = {1,2,3}, B = {2,3,4}. A − B = ?", ops: ["{1}", "{4}", "{1,4}"], c: 0, exp: "A − B tem o que está em A e não em B." },
  { tema: "Conjuntos", p: "A = {1,2,3}, B = {2,3,4}. A Δ B = ?", ops: ["{2,3}", "{1,4}", "∅"], c: 1, exp: "Diferença simétrica: elementos em só um dos conjuntos." },
  { tema: "Conjuntos", p: "O conjunto vazio é subconjunto de qualquer conjunto?", ops: ["Sim", "Não"], c: 0, exp: "∅ ⊂ A para todo A." },
  { tema: "Conjuntos", p: "Se A ⊂ B, então A ∪ B = ?", ops: ["A", "B", "∅"], c: 1, exp: "Juntar A a B não acrescenta nada novo." },
  { tema: "Conjuntos", p: "Se A ⊂ B, então A ∩ B = ?", ops: ["A", "B", "∅"], c: 0, exp: "Os elementos comuns são exatamente os de A." },
  { tema: "Conjuntos", p: "(A ∪ B)ᶜ é igual a:", ops: ["Aᶜ ∪ Bᶜ", "Aᶜ ∩ Bᶜ"], c: 1, exp: "Lei de De Morgan para conjuntos." },
  { tema: "Pertinência", p: "Qual símbolo relaciona elemento e conjunto?", ops: ["∈", "⊂"], c: 0, exp: "∈ (pertence) liga elemento a conjunto; ⊂ (contido) liga conjunto a conjunto." },
  { tema: "Pertinência", p: "Sendo A = {1, {2}}, é correto que {2} ∈ A?", ops: ["Sim", "Não"], c: 0, exp: "{2} é um elemento de A." },
  { tema: "Conjuntos numéricos", p: "√2 pertence a qual conjunto?", ops: ["ℚ", "Irracionais", "ℤ"], c: 1, exp: "√2 não pode ser escrito como fração." },
  { tema: "Conjuntos numéricos", p: "−3 pertence a ℕ?", ops: ["Sim", "Não"], c: 1, exp: "−3 é inteiro (ℤ), mas não natural." },
  { tema: "Conjuntos numéricos", p: "0,333… pertence a ℚ?", ops: ["Sim", "Não"], c: 0, exp: "Dízima periódica: 0,333… = 1/3." },
  { tema: "Computação", p: "Existem mais problemas computacionais do que programas?", ops: ["Sim", "Não"], c: 0, exp: "Programas ↔ inteiros; problemas ↔ reais, que têm cardinalidade maior. Ex.: o problema da parada." },
  { tema: "Computação", p: "O problema da parada é…", ops: ["Decidível", "Indecidível"], c: 1, exp: "Turing provou que nenhum programa decide se qualquer programa para." },
];

/** Picks `n` distinct random questions from the bank (Fisher–Yates). */
export function pickQuestions(bank: Q[] = BANK, n = QUIZ_SIZE, rand = Math.random): Q[] {
  const a = [...bank];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a.slice(0, Math.min(n, a.length));
}
