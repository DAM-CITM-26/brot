import { describe, it, expect } from "vitest";
import { calcularObjectiuSetmanal } from "./objectius";

describe("calcularObjectiuSetmanal", () => {
  it("calcula els objectius d'una dona cis fora de la menstruació", () => {
    const objectius = calcularObjectiuSetmanal({ taula: "A", situacio: "cap" });
    expect(objectius.zinc).toBe(71.4);
    expect(objectius.calci).toBe(6650);
    expect(objectius.ferro).toBeCloseTo(138.6);
  });

  it("ajusta els objectius durant l'embaràs", () => {
    const objectius = calcularObjectiuSetmanal({ taula: "A", situacio: "embaras2", pes: 60 });
    expect(objectius.colina).toBe(3360);
    expect(objectius.proteina).toBeCloseTo(411.6);
  });

  it("fa servir valors per defecte si no hi ha perfil", () => {
    expect(calcularObjectiuSetmanal()).toEqual(calcularObjectiuSetmanal({ taula: "A" }));
    expect(calcularObjectiuSetmanal(null)).toEqual(calcularObjectiuSetmanal({}));
  });

  it("ignora la situació a les taules sense úter", () => {
    const objectius = calcularObjectiuSetmanal({ taula: "D", situacio: "embaras1" });
    expect(objectius.colina).toBe(2800);
  });
});
