import { describe, it, expect } from "vitest";
import { calcularObjectiuSetmanal } from "./objectius";

describe("calcularObjectiuSetmanal", () => {
  // Cas normal: perfil de dona sense situació especial
  it("calcula els objectius setmanals per a un perfil de dona estàndard", () => {
    const objectius = calcularObjectiuSetmanal({ sexe: "dona", situacio: "cap" });

    expect(objectius).toEqual({
      ferro: 126,
      zinc: 56,
      b12: 16.8,
      vitaminaD: 105,
      calci: 7000,
      seleni: 385,
      colina: 2975,
      riboflavina: 7.7,
      proteina: 350,
    });
  });

  // Cas normal: aplica els ajustos per embaràs i per esportista
  it("ajusta els objectius quan la situació és embaràs o esportista", () => {
    const embaras = calcularObjectiuSetmanal({ sexe: "dona", situacio: "embaras" });
    const esportista = calcularObjectiuSetmanal({ sexe: "home", situacio: "esportista" });

    expect(embaras.ferro).toBe(189);
    expect(embaras.proteina).toBe(490);
    expect(embaras.b12).toBe(19.6);

    expect(esportista.ferro).toBe(70);
    expect(esportista.proteina).toBe(595);
    expect(esportista.riboflavina).toBe(11.2);
  });

  // Cas límit: perfil absent, nul o buit
  it("retorna els valors per defecte si no es passa cap perfil o és nul", () => {
    const sensePerfil = calcularObjectiuSetmanal();
    const perfilNul = calcularObjectiuSetmanal(null);
    const perfilBuit = calcularObjectiuSetmanal({});

    expect(sensePerfil.ferro).toBe(91);
    expect(sensePerfil.zinc).toBe(66.5);
    expect(sensePerfil.proteina).toBe(385);
    expect(perfilNul).toEqual(sensePerfil);
    expect(perfilBuit).toEqual(sensePerfil);
  });

  // Cas límit: valors desconeguts i exclusió de nutrients no numèrics
  it("ignora valors de perfil desconeguts i només retorna nutrients numèrics", () => {
    const objectius = calcularObjectiuSetmanal({
      sexe: "desconegut",
      situacio: "inventada",
    });

    expect(objectius).toEqual(calcularObjectiuSetmanal({ sexe: "altre", situacio: "cap" }));
    expect(objectius).not.toHaveProperty("iode");
    expect(objectius).not.toHaveProperty("omega3");
  });
});
