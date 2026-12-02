import type { ReactNode } from "react";

type Topico = { id: string; t: string; body: ReactNode };

const Ex = ({ children }: { children: ReactNode }) => (
  <div className="my-3 rounded-lg border-2 border-dashed border-foreground bg-background p-3 font-mono text-sm">{children}</div>
);
const Def = ({ children }: { children: ReactNode }) => (
  <div className="my-3 rounded-lg border-l-4 border-primary bg-secondary p-3">{children}</div>
);
const T = ({ h, r }: { h: string[]; r: string[][] }) => (
  <div className="my-3 overflow-x-auto">
    <table className="border-2 border-foreground text-sm">
      <thead className="bg-foreground text-background"><tr>{h.map((x) => <th key={x} className="px-3 py-1.5 text-left">{x}</th>)}</tr></thead>
      <tbody>{r.map((row, i) => <tr key={i} className="border-t border-foreground">{row.map((c, j) => <td key={j} className="px-3 py-1.5 font-mono">{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

const CONJ: Topico[] = [
  { id: "c1", t: "1. O que é um conjunto", body: <>
    <p>Um <strong>conjunto</strong> é uma coleção bem definida de objetos, chamados <strong>elementos</strong>. “Bem definida” significa que, para qualquer objeto, conseguimos dizer se ele pertence ou não ao conjunto. Conjuntos são nomeados com letras maiúsculas (A, B, C) e elementos com minúsculas.</p>
    <p className="mt-2">Formas de representar:</p>
    <ul className="ml-5 list-disc space-y-1">
      <li><strong>Listagem (enumeração):</strong> A = {"{1, 2, 3, 4}"}</li>
      <li><strong>Propriedade (compreensão):</strong> A = {"{x ∈ ℕ | 1 ≤ x ≤ 4}"} — lê-se “x natural tal que…”</li>
      <li><strong>Diagrama de Venn:</strong> uma região fechada com os elementos dentro.</li>
    </ul>
    <Ex>V = {"{a, e, i, o, u}"} = {"{x | x é vogal}"}</Ex>
    <p>A ordem e a repetição não importam: {"{1, 2, 2, 3}"} = {"{3, 1, 2}"}.</p>
  </> },
  { id: "c2", t: "2. Pertinência (∈) e inclusão (⊂)", body: <>
    <Def><strong>Pertinência</strong> relaciona <em>elemento</em> e <em>conjunto</em>: 2 ∈ A (pertence), 7 ∉ A (não pertence).</Def>
    <Def><strong>Inclusão</strong> relaciona <em>conjunto</em> e <em>conjunto</em>: A ⊂ B (A está contido em B) quando todo elemento de A também está em B. B ⊃ A lê-se “B contém A”.</Def>
    <Ex>A = {"{1, 2}"}, B = {"{1, 2, 3}"}<br />1 ∈ A · {"{1}"} ⊂ A · A ⊂ B · B ⊄ A</Ex>
    <p>Propriedades: o vazio está contido em qualquer conjunto (∅ ⊂ A); todo conjunto está contido em si mesmo (A ⊂ A); se A ⊂ B e B ⊂ C, então A ⊂ C (transitividade).</p>
    <p className="mt-2"><strong>Igualdade:</strong> A = B ⇔ A ⊂ B e B ⊂ A. Essa é a técnica padrão para provar que dois conjuntos são iguais.</p>
  </> },
  { id: "c3", t: "3. Tipos de conjunto", body: <>
    <T h={["Tipo", "Definição", "Exemplo"]} r={[
      ["Vazio", "não tem elementos", "∅ ou { }"],
      ["Unitário", "tem um único elemento", "{7}"],
      ["Finito", "número limitado de elementos", "{x ∈ ℕ | x < 10}"],
      ["Infinito", "não pode ser contado até o fim", "ℕ = {0, 1, 2, …}"],
      ["Universo (U)", "contém todos os elementos do contexto", "U = {1, …, 12}"],
      ["Disjuntos", "não têm elementos em comum", "A ∩ B = ∅"],
    ]} />
    <p>Atenção: {"{∅}"} <strong>não</strong> é vazio — é um conjunto unitário cujo único elemento é o vazio.</p>
  </> },
  { id: "c4", t: "4. Subconjuntos e conjunto das partes", body: <>
    <p>O <strong>conjunto das partes</strong> P(A) reúne todos os subconjuntos de A. Se n(A) = n, então n(P(A)) = 2ⁿ, porque cada elemento pode estar ou não estar em cada subconjunto (2 escolhas por elemento).</p>
    <Ex>A = {"{a, b}"} ⇒ P(A) = {"{ ∅, {a}, {b}, {a, b} }"} → 2² = 4</Ex>
    <p>Na computação, isso é exatamente o que um número binário de n bits representa: cada bit diz se o elemento está (1) ou não (0) no subconjunto.</p>
  </> },
  { id: "c5", t: "5. Operações entre conjuntos", body: <>
    <T h={["Operação", "Símbolo", "Definição", "Lógica equivalente"]} r={[
      ["União", "A ∪ B", "{x | x ∈ A ou x ∈ B}", "∨"],
      ["Interseção", "A ∩ B", "{x | x ∈ A e x ∈ B}", "∧"],
      ["Diferença", "A − B", "{x | x ∈ A e x ∉ B}", "p ∧ ¬q"],
      ["Complementar", "Aᶜ = U − A", "{x ∈ U | x ∉ A}", "¬"],
      ["Diferença simétrica", "A Δ B", "(A − B) ∪ (B − A)", "⊻"],
      ["Produto cartesiano", "A × B", "{(a, b) | a ∈ A, b ∈ B}", "—"],
    ]} />
    <Ex>A = {"{1,2,3,4}"}, B = {"{3,4,5}"}, U = {"{1,…,6}"}<br />
      A ∪ B = {"{1,2,3,4,5}"} · A ∩ B = {"{3,4}"} · A − B = {"{1,2}"}<br />
      B − A = {"{5}"} · A Δ B = {"{1,2,5}"} · Aᶜ = {"{5,6}"}</Ex>
    <p>Repare na coluna “Lógica”: cada operação de conjuntos corresponde a um conectivo. É por isso que conjuntos e lógica são estudados juntos.</p>
  </> },
  { id: "c6", t: "6. Propriedades das operações", body: <>
    <T h={["Propriedade", "União", "Interseção"]} r={[
      ["Comutativa", "A ∪ B = B ∪ A", "A ∩ B = B ∩ A"],
      ["Associativa", "(A ∪ B) ∪ C = A ∪ (B ∪ C)", "(A ∩ B) ∩ C = A ∩ (B ∩ C)"],
      ["Distributiva", "A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)", "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"],
      ["Elemento neutro", "A ∪ ∅ = A", "A ∩ U = A"],
      ["Idempotência", "A ∪ A = A", "A ∩ A = A"],
      ["De Morgan", "(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ", "(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ"],
    ]} />
    <p>Teste cada uma na calculadora da aba Conjuntos: digite os dois lados e compare os resultados.</p>
  </> },
  { id: "c7", t: "7. Cardinalidade e inclusão-exclusão", body: <>
    <p>A <strong>cardinalidade</strong> n(A) é o número de elementos de A. Para contar uma união, somamos e retiramos o que foi contado duas vezes:</p>
    <Ex>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)<br />n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C)</Ex>
    <p><strong>Problema típico:</strong> numa turma de 40 alunos, 25 gostam de Python, 18 de Java e 8 dos dois. Quantos não gostam de nenhum?</p>
    <Ex>n(P ∪ J) = 25 + 18 − 8 = 35 ⇒ nenhum = 40 − 35 = 5</Ex>
  </> },
  { id: "c8", t: "8. Conjuntos numéricos", body: <>
    <T h={["Conjunto", "Descrição", "Exemplos"]} r={[
      ["ℕ naturais", "0, 1, 2, 3, …", "0, 5, 100"],
      ["ℤ inteiros", "naturais e seus opostos", "−3, 0, 8"],
      ["ℚ racionais", "frações a/b com b ≠ 0", "1/2, −0,75, 0,333…"],
      ["𝕀 irracionais", "decimais infinitos não periódicos", "√2, π, e"],
      ["ℝ reais", "ℚ ∪ 𝕀", "todos acima"],
    ]} />
    <Ex>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ e ℚ ∩ 𝕀 = ∅</Ex>
  </> },
  { id: "c9", t: "9. Conjuntos e os limites da computação", body: <>
    <p>Dois conjuntos infinitos podem ter “tamanhos” diferentes. ℕ e ℤ têm a mesma cardinalidade (são <strong>enumeráveis</strong>), mas Georg Cantor provou que ℝ é maior: não dá para listar todos os reais.</p>
    <p className="mt-2">Todo programa é uma sequência de bits — ou seja, um número inteiro. Já o conjunto de problemas se compara aos reais. Logo, há <strong>mais problemas do que programas</strong>, e alguns problemas não podem ser resolvidos por nenhum programa.</p>
    <Def>O <strong>problema da parada</strong> (Turing, 1936): não existe algoritmo que, dado qualquer programa e entrada, decida sempre se ele termina ou roda para sempre.</Def>
  </> },
];

const LOG: Topico[] = [
  { id: "l1", t: "1. Frase, sentença e proposição", body: <>
    <Def>Uma <strong>proposição</strong> é uma sentença declarativa que pode ser classificada como <strong>verdadeira (V)</strong> ou <strong>falsa (F)</strong>, mas não ambas.</Def>
    <T h={["Sentença", "É proposição?", "Por quê"]} r={[
      ["“Recife é capital de PE.”", "Sim (V)", "declarativa, julgável"],
      ["“2 + 2 = 5”", "Sim (F)", "falsa, mas julgável"],
      ["“Feche a porta!”", "Não", "ordem"],
      ["“Que horas são?”", "Não", "pergunta"],
      ["“Que lindo!”", "Não", "exclamação"],
      ["“x + 1 = 3”", "Não", "sentença aberta (depende de x)"],
      ["“Esta frase é falsa.”", "Não", "paradoxo: não pode ser V nem F"],
    ]} />
  </> },
  { id: "l2", t: "2. Princípios da lógica clássica", body: <>
    <ul className="ml-5 list-disc space-y-1">
      <li><strong>Identidade:</strong> uma proposição verdadeira é verdadeira; uma falsa é falsa.</li>
      <li><strong>Não contradição:</strong> nenhuma proposição é V e F ao mesmo tempo.</li>
      <li><strong>Terceiro excluído:</strong> toda proposição é V ou F — não há terceira opção.</li>
    </ul>
    <p className="mt-2">Proposições <strong>simples</strong> (p, q, r) não contêm outras; <strong>compostas</strong> combinam simples usando conectivos.</p>
  </> },
  { id: "l3", t: "3. Conectivos lógicos", body: <>
    <T h={["Conectivo", "Símbolo", "Leitura", "Quando é V"]} r={[
      ["Negação", "¬p", "não p", "quando p é F"],
      ["Conjunção", "p ∧ q", "p e q", "as duas V"],
      ["Disjunção", "p ∨ q", "p ou q", "pelo menos uma V"],
      ["Disjunção exclusiva", "p ⊻ q", "ou p ou q", "exatamente uma V"],
      ["Condicional", "p → q", "se p, então q", "sempre, exceto V → F"],
      ["Bicondicional", "p ↔ q", "p se e somente se q", "valores iguais"],
    ]} />
    <Ex>p: “Está chovendo”. q: “Levo guarda-chuva”.<br />p → q: “Se está chovendo, então levo guarda-chuva.”<br />Só é mentira se chover e eu não levar (V → F).</Ex>
    <p>No condicional, p é o <strong>antecedente</strong> (condição suficiente) e q o <strong>consequente</strong> (condição necessária). Em programação: <code>if (p) {"{ q }"}</code>, <code>&amp;&amp;</code> = ∧, <code>||</code> = ∨, <code>!</code> = ¬.</p>
  </> },
  { id: "l4", t: "4. Construindo tabelas-verdade", body: <>
    <p>Com <strong>n</strong> proposições simples, a tabela tem <strong>2ⁿ linhas</strong>. Passo a passo:</p>
    <ol className="ml-5 list-decimal space-y-1">
      <li>Conte as variáveis e calcule 2ⁿ linhas.</li>
      <li>Na 1ª coluna, alterne em blocos de 2ⁿ⁻¹ (metade V, metade F); na 2ª, blocos de 2ⁿ⁻²; e assim por diante.</li>
      <li>Resolva primeiro as negações, depois parênteses, depois ∧, ∨, → e por último ↔.</li>
      <li>Crie uma coluna para cada parte, até chegar à proposição inteira.</li>
    </ol>
    <Ex>¬p ∨ q (2 variáveis → 4 linhas)<br />p q | ¬p | ¬p ∨ q<br />V V |  F |   V<br />V F |  F |   F<br />F V |  V |   V<br />F F |  V |   V</Ex>
    <p>Use o gerador na aba Tabela-verdade com “passo a passo” ligado para ver todas as colunas.</p>
  </> },
  { id: "l5", t: "5. Tautologia, contradição e contingência", body: <>
    <T h={["Classificação", "Última coluna", "Exemplo"]} r={[
      ["Tautologia", "só V", "p ∨ ¬p"],
      ["Contradição", "só F", "p ∧ ¬p"],
      ["Contingência", "V e F", "p → q"],
    ]} />
  </> },
  { id: "l6", t: "6. Equivalências lógicas", body: <>
    <p>Duas proposições são <strong>equivalentes (≡)</strong> quando têm a mesma tabela-verdade — ou seja, quando P ↔ Q é tautologia.</p>
    <T h={["Nome", "Equivalência"]} r={[
      ["Dupla negação", "¬¬p ≡ p"],
      ["De Morgan", "¬(p ∧ q) ≡ ¬p ∨ ¬q"],
      ["De Morgan", "¬(p ∨ q) ≡ ¬p ∧ ¬q"],
      ["Condicional", "p → q ≡ ¬p ∨ q"],
      ["Contrapositiva", "p → q ≡ ¬q → ¬p"],
      ["Negação do condicional", "¬(p → q) ≡ p ∧ ¬q"],
      ["Bicondicional", "p ↔ q ≡ (p → q) ∧ (q → p)"],
      ["Distributiva", "p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)"],
    ]} />
    <Ex>Negar “Estudo e passo” → “Não estudo ou não passo”.<br />Negar “Se chove, fico em casa” → “Chove e não fico em casa”.</Ex>
    <p><strong>Cuidado:</strong> a recíproca (q → p) e a inversa (¬p → ¬q) <em>não</em> são equivalentes a p → q.</p>
  </> },
  { id: "l7", t: "7. Sentenças abertas e quantificadores", body: <>
    <p>Uma <strong>sentença aberta</strong> tem variável e só vira proposição quando substituímos a variável ou usamos um quantificador.</p>
    <T h={["Quantificador", "Símbolo", "Leitura", "Exemplo"]} r={[
      ["Universal", "∀x", "para todo x", "∀x ∈ ℝ, x² ≥ 0 (V)"],
      ["Existencial", "∃x", "existe x", "∃x ∈ ℕ, x + 3 = 5 (V)"],
      ["Existência única", "∃!x", "existe um único x", "∃!x ∈ ℝ, 2x = 6 (V)"],
    ]} />
    <p><strong>Conjunto-verdade:</strong> os valores que tornam a sentença V. Em x + 1 = 3, com x ∈ ℕ, V = {"{2}"}.</p>
    <Def><strong>Negação de quantificadores:</strong> ¬(∀x, P(x)) ≡ ∃x, ¬P(x) e ¬(∃x, P(x)) ≡ ∀x, ¬P(x).<br />Negar “Todo aluno passou” → “Existe aluno que não passou”.</Def>
  </> },
  { id: "l8", t: "8. Argumentos e regras de inferência", body: <>
    <p>Um argumento é <strong>válido</strong> quando, se as premissas forem verdadeiras, a conclusão é necessariamente verdadeira.</p>
    <T h={["Regra", "Forma", "Exemplo"]} r={[
      ["Modus ponens", "p → q, p ⊢ q", "Se chove, molha. Choveu. Logo, molhou."],
      ["Modus tollens", "p → q, ¬q ⊢ ¬p", "Se chove, molha. Não molhou. Logo, não choveu."],
      ["Silogismo hipotético", "p → q, q → r ⊢ p → r", "encadear condicionais"],
      ["Silogismo disjuntivo", "p ∨ q, ¬p ⊢ q", "É café ou chá. Não é café. Logo, chá."],
    ]} />
    <p><strong>Falácia comum</strong> (afirmar o consequente): p → q, q ⊢ p é inválido.</p>
  </> },
  { id: "l9", t: "9. Técnicas de demonstração", body: <>
    <ul className="ml-5 list-disc space-y-2">
      <li><strong>Prova direta:</strong> assume p e, por passos lógicos, chega em q.<br /><span className="font-mono text-sm">Se n é par, n² é par: n = 2k ⇒ n² = 4k² = 2(2k²).</span></li>
      <li><strong>Contrapositiva:</strong> prova ¬q → ¬p, que equivale a p → q.<br /><span className="font-mono text-sm">Se n² é par, n é par ⟸ se n é ímpar, n² é ímpar.</span></li>
      <li><strong>Redução ao absurdo:</strong> supõe o contrário e chega a uma contradição.<br /><span className="font-mono text-sm">√2 é irracional: supor √2 = a/b irredutível leva a a e b pares.</span></li>
      <li><strong>Contraexemplo:</strong> derruba um “∀” mostrando um caso falso.<br /><span className="font-mono text-sm">“Todo primo é ímpar” é falso: 2 é primo e par.</span></li>
      <li><strong>Indução matemática:</strong> prova P(1) e que P(k) ⇒ P(k+1).<br /><span className="font-mono text-sm">1 + 2 + … + n = n(n+1)/2.</span></li>
    </ul>
  </> },
];

export function Estudo() {
  return (
    <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <nav className="space-y-4 rounded-xl border-2 border-foreground bg-card p-4 text-sm">
          {[["Teoria dos Conjuntos", CONJ], ["Lógica Matemática", LOG]].map(([h, list]) => (
            <div key={h as string}>
              <p className="font-display text-lg">{h as string}</p>
              <ul className="mt-1 space-y-1">{(list as Topico[]).map((x) => <li key={x.id}><a href={`#${x.id}`} className="hover:underline">{x.t}</a></li>)}</ul>
            </div>
          ))}
        </nav>
      </aside>
      <div className="space-y-12 leading-relaxed">
        {[["Parte 1 — Teoria dos Conjuntos", CONJ], ["Parte 2 — Lógica Matemática", LOG]].map(([h, list]) => (
          <div key={h as string} className="space-y-6">
            <h3 className="font-display text-3xl">{h as string}</h3>
            {(list as Topico[]).map((x) => (
              <article key={x.id} id={x.id} className="scroll-mt-24 rounded-2xl border-2 border-foreground bg-card p-6 shadow-pop">
                <h4 className="mb-3 font-display text-2xl">{x.t}</h4>
                {x.body}
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
