// Escala la quantitat d'un ingredient segons les racions triades i l'arrodoneix a 1 decimal
export function calcularQuantitat(quantitat, racionsActuals, racionsBase) {
  const factor = racionsActuals / (racionsBase || 1);
  const resultat = Math.round(quantitat * factor * 10) / 10;
  return String(resultat).replace(".", ",");
}
