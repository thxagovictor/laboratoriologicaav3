import { describe, it, expect } from "vitest";
import { BANK, pickQuestions } from "@/lib/quizBank";

describe("pickQuestions", () => {
  it("escolhe 12 perguntas diferentes do banco", () => {
    const qs = pickQuestions();
    expect(qs).toHaveLength(12);
    expect(new Set(qs.map((q) => q.p)).size).toBe(12);
    qs.forEach((q) => expect(BANK).toContain(q));
  });
});
