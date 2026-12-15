import { formatarData, sumarDies } from "./dates";

export function registresDeSetmana(registres, dilluns) {
  const inici = formatarData(dilluns);
  const final = formatarData(sumarDies(dilluns, 6));
  return registres.filter((registre) => registre.data >= inici && registre.data <= final);
}

// Els nutrients es guarden per ració
export function sumarNutrient(registres, id) {
  return registres.reduce(
    (total, registre) => total + (registre.nutrients?.[id] ?? 0) * registre.racions,
    0
  );
}

// Valor de la barra, de 0 a 100 (50 és el centre)
// p = aportat / objectiu, t = dies / 7, x = p - 0,5 * max(0, t - p)
export function calcularValor(aportat, objectiu, dies) {
  const p = aportat / objectiu;
  const t = dies / 7;
  const x = p - 0.5 * Math.max(0, t - p);
  return Math.round(Math.min(100, Math.max(0, 50 + 50 * x)));
}
