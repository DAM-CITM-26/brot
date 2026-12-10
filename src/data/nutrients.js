// tipus: "numeric"   = suma de quantitats que retorna l'API
//        "alga"      = marca sí/no segons els ingredients de la recepta
//        "suplement" = sempre es recomana suplement
export const NUTRIENTS = [
  { id: "ferro", nom: "Ferro", unitat: "mg", tipus: "numeric", api: "Iron" },
  { id: "zinc", nom: "Zinc", unitat: "mg", tipus: "numeric", api: "Zinc" },
  { id: "b12", nom: "Vitamina B12", unitat: "µg", tipus: "numeric", api: "Vitamin B12" },
  { id: "vitaminaD", nom: "Vitamina D", unitat: "µg", tipus: "numeric", api: "Vitamin D" },
  { id: "calci", nom: "Calci", unitat: "mg", tipus: "numeric", api: "Calcium" },
  { id: "seleni", nom: "Seleni", unitat: "µg", tipus: "numeric", api: "Selenium" },
  { id: "colina", nom: "Colina", unitat: "mg", tipus: "numeric", api: "Choline" },
  { id: "riboflavina", nom: "Riboflavina (B2)", unitat: "mg", tipus: "numeric", api: "Vitamin B2" },
  { id: "proteina", nom: "Proteïna", unitat: "g", tipus: "numeric", api: "Protein" },
  { id: "iode", nom: "Iode", tipus: "alga" },
  { id: "omega3", nom: "Omega-3", tipus: "suplement" },
];