// Validacions pures del formulari de dades personals.
// Cada validador retorna "" si és correcte o el missatge d'error en català.

export const LIMITS = {
  pes: { min: 30, max: 250 },
  alcada: { min: 100, max: 250 },
};

export const DATA_MINIMA = "1900-01-01";

// Format "pràctic" de l'especificació HTML, amb domini de com a mínim un punt.
const REGEX_CORREU =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function dataAvui() {
  const d = new Date();
  const dosXifres = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dosXifres(d.getMonth() + 1)}-${dosXifres(d.getDate())}`;
}

export function validarNom(valor) {
  const nom = String(valor ?? "").trim();
  if (!nom) return "Escriu el teu nom.";
  if (nom.length > 80) return "El nom no pot tenir més de 80 caràcters.";
  return "";
}

export function validarCorreu(valor) {
  const correu = String(valor ?? "").trim();
  if (!correu) return "Escriu el teu correu electrònic.";
  const incorrecte =
    correu.length > 254 ||
    !REGEX_CORREU.test(correu) ||
    !/\.[a-zA-Z0-9-]{2,}$/.test(correu) || // extensió de 2 o més caràcters
    /(^\.|\.\.|\.@)/.test(correu); // punt inicial, doble o abans de l'@
  return incorrecte
    ? "El correu electrònic no és vàlid. Ha de tenir el format nom@exemple.cat."
    : "";
}

export function validarNaixement(valor, avui = dataAvui()) {
  if (!valor) return "";
  const trossos = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!trossos) return "La data de naixement no és vàlida.";
  const [any, mes, dia] = [Number(trossos[1]), Number(trossos[2]), Number(trossos[3])];
  const data = new Date(Date.UTC(any, mes - 1, dia));
  const existeix =
    data.getUTCFullYear() === any && data.getUTCMonth() === mes - 1 && data.getUTCDate() === dia;
  if (!existeix) return "La data de naixement no és vàlida.";
  if (valor > avui) return "La data de naixement no pot ser futura.";
  if (valor < DATA_MINIMA) return "La data de naixement ha de ser posterior a 1900.";
  return "";
}

export function validarRang(valor, { etiqueta, min, max, unitat }) {
  if (valor === "" || valor === null || valor === undefined) return "";
  const numero = Number(valor);
  if (!Number.isFinite(numero) || numero < min || numero > max) {
    return `${etiqueta} ha d'estar entre ${min} i ${max} ${unitat}.`;
  }
  return "";
}

export function validarDosi(valor, nomSuplement) {
  if (valor === "" || valor === null || valor === undefined) return "";
  const numero = Number(valor);
  if (!Number.isFinite(numero) || numero < 0) {
    return `La dosi de ${nomSuplement} ha de ser un número igual o superior a 0.`;
  }
  return "";
}

// Retorna un objecte { clau: missatge } només amb els camps que tenen error.
// Les claus són les que fa servir la pantalla per construir els id (`camp-${clau}`).
export function validarFormulari(perfil, suplements = [], avui = dataAvui()) {
  const errors = {};
  const afegir = (clau, missatge) => {
    if (missatge) errors[clau] = missatge;
  };

  afegir("nom", validarNom(perfil.nom));
  afegir("correu", validarCorreu(perfil.correu));
  afegir("naixement", validarNaixement(perfil.naixement, avui));
  afegir("pes", validarRang(perfil.pes, { etiqueta: "El pes", ...LIMITS.pes, unitat: "kg" }));
  afegir(
    "alcada",
    validarRang(perfil.alcada, { etiqueta: "L'alçada", ...LIMITS.alcada, unitat: "cm" }),
  );
  suplements.forEach(({ id, dosi }) => afegir(`dosi-${id}`, validarDosi(perfil.dosis?.[id], dosi)));
  if (!perfil.consentiment) {
    errors.consentiment = "Per continuar has d'acceptar el consentiment explícit.";
  }

  return errors;
}