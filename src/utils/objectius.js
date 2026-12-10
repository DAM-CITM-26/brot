import { NUTRIENTS } from "../data/nutrients";

const DIES_SETMANA = 7;

// Valors diaris orientatius de referència segons el sexe
const OBJECTIUS_DIARIS = {
  dona: {
    ferro: 18,
    zinc: 8,
    b12: 2.4,
    vitaminaD: 15,
    calci: 1000,
    seleni: 55,
    colina: 425,
    riboflavina: 1.1,
    proteina: 50,
  },
  home: {
    ferro: 8,
    zinc: 11,
    b12: 2.4,
    vitaminaD: 15,
    calci: 1000,
    seleni: 55,
    colina: 550,
    riboflavina: 1.3,
    proteina: 60,
  },
  altre: {
    ferro: 13,
    zinc: 9.5,
    b12: 2.4,
    vitaminaD: 15,
    calci: 1000,
    seleni: 55,
    colina: 485,
    riboflavina: 1.2,
    proteina: 55,
  },
};

// Ajustos diaris addicionals segons la situació personal
const AJUSTOS_SITUACIO = {
  cap: {},
  embaras: {
    ferro: 9,
    zinc: 3,
    b12: 0.4,
    calci: 200,
    seleni: 5,
    colina: 25,
    riboflavina: 0.3,
    proteina: 20,
  },
  esportista: {
    ferro: 2,
    zinc: 2,
    riboflavina: 0.3,
    proteina: 25,
  },
};

// Calcula l'objectiu setmanal orientatiu per a cada nutrient numèric segons el perfil
export function calcularObjectiuSetmanal(perfil = {}) {
  const { sexe = "altre", situacio = "cap" } = perfil ?? {};
  const baseDiaria = OBJECTIUS_DIARIS[sexe] ?? OBJECTIUS_DIARIS.altre;
  const ajustDiari = AJUSTOS_SITUACIO[situacio] ?? AJUSTOS_SITUACIO.cap;
  const objectius = {};

  for (const nutrient of NUTRIENTS) {
    if (nutrient.tipus === "numeric") {
      const valorDiari =
        (baseDiaria[nutrient.id] ?? 0) + (ajustDiari[nutrient.id] ?? 0);
      objectius[nutrient.id] = Math.round(valorDiari * DIES_SETMANA * 10) / 10;
    }
  }

  return objectius;
}
