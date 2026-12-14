const MESOS = [
  "gener", "febrer", "març", "abril", "maig", "juny",
  "juliol", "agost", "setembre", "octubre", "novembre", "desembre",
];

// Data local en format YYYY-MM-DD
export function formatarData(data) {
  const any = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${any}-${mes}-${dia}`;
}

export function obtenirDataAvui() {
  return formatarData(new Date());
}

// Converteix "2026-12-07" en una data local
export function llegirData(text) {
  const [any, mes, dia] = text.split("-").map(Number);
  return new Date(any, mes - 1, dia);
}

export function sumarDies(data, dies) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate() + dies);
}

// Dilluns de la setmana de la data
export function obtenirDilluns(data = new Date()) {
  return sumarDies(data, -((data.getDay() + 6) % 7));
}

// "de març" o "d’octubre"
function deMes(data) {
  const mes = MESOS[data.getMonth()];
  return /^[aeiou]/.test(mes) ? `d’${mes}` : `de ${mes}`;
}

export function textSetmana(dilluns) {
  const diumenge = sumarDies(dilluns, 6);
  if (dilluns.getMonth() === diumenge.getMonth()) {
    return `${dilluns.getDate()}–${diumenge.getDate()} ${deMes(diumenge)}`;
  }
  return `${dilluns.getDate()} ${deMes(dilluns)} – ${diumenge.getDate()} ${deMes(diumenge)}`;
}
