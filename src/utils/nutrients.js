import { NUTRIENTS } from "../data/nutrients";

// Valor d'un nutrient en el total de la recepta (per ració)
export function valorTotal(nutrients, nomApi) {
  const trobat = nutrients.find((nutrient) => nutrient.name === nomApi);
  return trobat ? trobat.amount : null;
}

// Suma un nutrient a través de tots els ingredients (per ració)
export function sumaIngredients(ingredients, nomApi) {
  let total = 0;
  let trobat = false;
  for (const ingredient of ingredients) {
    const nutrient = (ingredient.nutrients ?? []).find(
      (item) => item.name === nomApi
    );
    if (nutrient) {
      total += nutrient.amount;
      trobat = true;
    }
  }
  return trobat ? Math.round(total * 100) / 100 : null;
}

// Retorna { ferro: 3, zinc: 1.78, ... } només amb els nutrients de tipus "numeric"
export function calcularNutrients(nutrition) {
  const totals = nutrition?.nutrients ?? [];
  const ingredients = nutrition?.ingredients ?? [];
  const resultat = {};
  for (const nutrient of NUTRIENTS) {
    if (nutrient.tipus === "numeric") {
      resultat[nutrient.id] =
        valorTotal(totals, nutrient.api) ??
        sumaIngredients(ingredients, nutrient.api);
    }
  }
  return resultat;
}
