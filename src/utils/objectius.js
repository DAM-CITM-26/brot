// Objectius setmanals: ingestes de referència de l'EFSA (diàries x 7)
// A: dona cis   B: home trans amb úter
// C: dona trans D: home cis o home trans sense úter
export const TAULES = [
  { id: "A", nom: "Dona cis" },
  { id: "B", nom: "Home trans amb úter" },
  { id: "C", nom: "Dona trans" },
  { id: "D", nom: "Home cis o home trans sense úter" },
];

// Només per a les taules A i B
export const SITUACIONS = [
  { id: "cap", nom: "Fora de la menstruació" },
  { id: "menstruacio", nom: "Menstruació" },
  { id: "embaras1", nom: "Embaràs, 1r trimestre" },
  { id: "embaras2", nom: "Embaràs, 2n trimestre" },
  { id: "embaras3", nom: "Embaràs, 3r trimestre" },
  { id: "lactancia", nom: "Lactància" },
  { id: "premenopausia", nom: "Premenopausa" },
  { id: "menopausia", nom: "Menopausa" },
];

export const BARRES = [
  { id: "proteina", nom: "Proteïnes" },
  { id: "riboflavina", nom: "Vitamina B2" },
  { id: "ferro", nom: "Ferro" },
  { id: "zinc", nom: "Zinc" },
  { id: "seleni", nom: "Seleni" },
  { id: "colina", nom: "Colina" },
  { id: "vitaminaD", nom: "Vitamina D" },
  { id: "calci", nom: "Calci" },
];

const FACTOR_FERRO_VEGETAL = 1.8;
const ZINC_BASE = { A: 71.4, B: 98, C: 71.4, D: 98 };
const EXTRA_PROTEINA = { embaras1: 7, embaras2: 63, embaras3: 196, lactancia: 133 };
const PES_PER_DEFECTE = { A: 58.5, B: 58.5, C: 68.1, D: 68.1 };

export function obtenirTaula(perfil) {
  return perfil.taula ?? (perfil.sexe === "home" ? "D" : "A");
}

export function calcularObjectiuSetmanal(perfil) {
  const dades = perfil ?? {};
  const taula = obtenirTaula(dades);
  const teUter = taula === "A" || taula === "B";
  const coneguda = SITUACIONS.some((opcio) => opcio.id === dades.situacio);
  const situacio = teUter && coneguda ? dades.situacio : "cap";
  const embaras = situacio.startsWith("embaras");
  const lactancia = situacio === "lactancia";
  const mesFerro =
    embaras || lactancia || situacio === "menstruacio" || situacio === "premenopausia";
  const pes = Number(dades.pes) || PES_PER_DEFECTE[taula];

  return {
    ferro: (mesFerro ? 112 : 77) * FACTOR_FERRO_VEGETAL,
    zinc: lactancia ? 91.7 : embaras ? 82.6 : ZINC_BASE[taula],
    vitaminaD: 105,
    calci: taula === "C" ? 7000 : 6650,
    seleni: lactancia ? 595 : 490,
    colina: lactancia ? 3640 : embaras ? 3360 : 2800,
    riboflavina: lactancia ? 14 : embaras ? 13.3 : 11.2,
    proteina: 5.81 * pes + (EXTRA_PROTEINA[situacio] ?? 0),
  };
}
