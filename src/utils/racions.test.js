import { describe, it, expect } from "vitest";
import { calcularQuantitat } from "./racions";

describe("calcularQuantitat", () => {
  it("recalcula la quantitat segons les racions (cas normal)", () => {
    expect(calcularQuantitat(100, 3, 2)).toBe("150");
  });

  it("si la recepta té 0 racions, les compta com a 1 (cas límit)", () => {
    expect(calcularQuantitat(100, 2, 0)).toBe("200");
  });
});
