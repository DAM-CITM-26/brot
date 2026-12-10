export const FILTRES = [
  {
    id: "sense-lactics",
    text: "Sense làctics",
    compleix: (recepta) => recepta.etiquetes?.includes("sense-lactics"),
  },
  {
    id: "menys-30",
    text: "Menys de 30 minuts",
    compleix: (recepta) => recepta.minuts < 30,
  },
  {
    id: "alt-proteines",
    text: "Alt en proteïnes",
    compleix: (recepta) => recepta.etiquetes?.includes("alt-proteines"),
  },
  {
    id: "sense-fruits-secs",
    text: "Sense fruits secs",
    compleix: (recepta) => recepta.etiquetes?.includes("sense-fruits-secs"),
  },
];

export function filtrarReceptes(receptes, cerca, filtresActius) {
  return receptes.filter((recepta) => {
    const coincideixNom = recepta.nom
      .toLowerCase()
      .includes(cerca.toLowerCase().trim());

    const compleixFiltres = FILTRES.filter((filtre) =>
      filtresActius.includes(filtre.id)
    ).every((filtre) => filtre.compleix(recepta));

    return coincideixNom && compleixFiltres;
  });
}
