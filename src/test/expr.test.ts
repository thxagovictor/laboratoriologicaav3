import { describe, expect, it } from "vitest";
import { parse, evaluate, classify } from "@/lib/expr";

describe("expr", () => {
  it("condicional só é falso em V → F", () => {
    const a = parse("p → q");
    expect(evaluate(a, { p: true, q: false })).toBe(false);
    expect(evaluate(a, { p: false, q: false })).toBe(true);
  });
  it("classifica", () => {
    expect(classify(parse("p ∨ ¬p"))).toBe("tautologia");
    expect(classify(parse("p ∧ ¬p"))).toBe("contradição");
    expect(classify(parse("p → q"))).toBe("contingência");
    expect(classify(parse("¬(p ∧ q) ↔ (¬p ∨ ¬q)"))).toBe("tautologia");
  });
  it("conjuntos: diferença e complementar", () => {
    const d = parse("A − B"), c = parse("(A ∪ B)ᶜ");
    expect(evaluate(d, { A: true, B: false })).toBe(true);
    expect(evaluate(d, { A: true, B: true })).toBe(false);
    expect(evaluate(c, { A: false, B: false })).toBe(true);
  });
  it("precedência: ∧ antes de ∨", () => {
    expect(evaluate(parse("p ∨ q ∧ r"), { p: true, q: false, r: false })).toBe(true);
  });
});
