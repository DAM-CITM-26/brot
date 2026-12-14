import { describe, it, expect } from "vitest";
import { registresDeSetmana, sumarNutrient, calcularValor } from "./balanc";
import { obtenirDilluns, formatarData, textSetmana } from "./dates";
import { obtenirObjectius } from "../data/objectius";

describe("dates", () => {
  it("el diumenge pertany a la setmana del dilluns anterior", () => {
    const dilluns = obtenirDilluns(new Date(2026, 11, 13));
    expect(formatarData(dilluns)).toBe("2026-12-07");
  });

  it("escriu la setmana en català", () => {
    expect(textSetmana(new Date(2026, 9, 5))).toBe("5–11 d’octubre");
  });
});

describe("balanç", () => {
  it("només agafa els àpats de la setmana", () => {
    const registres = [{ data: "2026-12-07" }, { data: "2026-12-14" }];
    expect(registresDeSetmana(registres, new Date(2026, 11, 7))).toHaveLength(1);
  });

  it("multiplica per les racions", () => {
    const registres = [{ racions: 2, nutrients: { ferro: 3 } }];
    expect(sumarNutrient(registres, "ferro")).toBe(6);
  });

  it("comença al centre i arriba al final amb l'objectiu complert", () => {
    expect(calcularValor(0, 10, 0)).toBe(50);
    expect(calcularValor(10, 10, 7)).toBe(100);
    expect(calcularValor(30, 10, 0)).toBe(100);
  });

  it("baixa si passen els dies sense el nutrient", () => {
    expect(calcularValor(0, 10, 7)).toBe(25);
  });

  it("calcula l'objectiu segons el perfil", () => {
    const perfil = { taula: "A", situacio: "embaras2", pes: 60 };
    expect(obtenirObjectius(perfil).proteina).toBeCloseTo(411.6);
    expect(obtenirObjectius(perfil).colina).toBe(3360);
  });
});
