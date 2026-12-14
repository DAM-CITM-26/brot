import { describe, it, expect } from "vitest";
import { obtenirTaula } from "./objectius";

describe("obtenirTaula", () => {
  it("retorna la taula que té el perfil (cas normal)", () => {
    expect(obtenirTaula({ taula: "B" })).toBe("B");
  });

  it("retorna la taula A si el perfil és buit (cas límit)", () => {
    expect(obtenirTaula({})).toBe("A");
  });
});