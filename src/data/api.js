import { NUTRIENTS } from "./nutrients";
import { obtenirEtiquetes, obtenirAllergens, esFontIode } from "../utils/etiquetes";
 
const CLAU = import.meta.env.VITE_SPOONACULAR_KEY;
const URL_API = "https://api.spoonacular.com/recipes/complexSearch";
const URL_DETALL = "https://api.spoonacular.com/recipes";
const NUM_RECEPTES = 20;        // recetas de la pantalla inicial
const NUM_RESULTATS_CERCA = 10; // recetas por búsqueda (menos = menos puntos)
 
// Valor de un nutriente en el total de la receta (por ración)
function valorTotal(nutrients, nomApi) {
  const trobat = nutrients.find((n) => n.name === nomApi);
  return trobat ? trobat.amount : null;
}
 
// Suma un nutriente a través de todos los ingredientes (por ración)
function sumaIngredients(ingredients, nomApi) {
  let total = 0;
  let trobat = false;
  for (const ing of ingredients) {
    const n = (ing.nutrients ?? []).find((x) => x.name === nomApi);
    if (n) {
      total += n.amount;
      trobat = true;
    }
  }
  return trobat ? Math.round(total * 100) / 100 : null;
}
 
// Devuelve { ferro: 3, zinc: 1.78, ... } solo con los nutrientes de tipo "numeric"
function calcularNutrients(nutrition) {
  const totals = nutrition?.nutrients ?? [];
  const ingredients = nutrition?.ingredients ?? [];
  const resultat = {};
  for (const n of NUTRIENTS) {
    if (n.tipus === "numeric") {
      resultat[n.id] = valorTotal(totals, n.api) ?? sumaIngredients(ingredients, n.api);
    }
  }
  return resultat;
}
 
// Traduce una receta de Spoonacular al formato que usa tu app
function adaptarRecepta(r) {
  const totals = r.nutrition?.nutrients ?? [];
  const ingredients = r.nutrition?.ingredients ?? [];
 
  const proteines = valorTotal(totals, "Protein") ?? 0;
  const etiquetes = obtenirEtiquetes(r, proteines, ingredients);
 
  return {
    id: r.id,
    nom: r.title,
    origen: "app",
    minuts: r.readyInMinutes,
    racions: r.servings,
    imatge: r.image,
    etiquetes,
    fontIode: esFontIode(ingredients),              // true si lleva alga
    nutrients: calcularNutrients(r.nutrition),      // valores por ración
  };
}
 
// Petición común a la API. `parametres` es el trozo que cambia (number, query...)
async function demanar(parametres, signal) {
  const url = `${URL_API}?diet=vegetarian&addRecipeNutrition=true&${parametres}&apiKey=${CLAU}`;
  const resposta = await fetch(url, { signal });
  if (!resposta.ok) throw new Error(`Error de l'API: ${resposta.status}`);
  const dades = await resposta.json();
  return dades.results.map(adaptarRecepta);
}
 
// ---------- Llista inicial i cerca ----------
export async function obtenirReceptes(signal) {
  return demanar(`number=${NUM_RECEPTES}`, signal);
}

export async function cercarReceptes(text, signal) {
  const clau = text.trim().toLowerCase();
  return demanar(
    `number=${NUM_RESULTATS_CERCA}&query=${encodeURIComponent(clau)}`,
    signal
  );
}

function netejarResum(html) {
  if (!html) return "";
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const frases = text.split(/(?<=[.!?])\s+/);
  return frases.slice(0, 2).join(" ");
}

function adaptarDetall(r) {
  const totals = r.nutrition?.nutrients ?? [];
  const ingredientsApi = r.extendedIngredients ?? [];
  const passosApi = (r.analyzedInstructions ?? []).flatMap((bloc) =>
    (bloc.steps ?? []).map((s) => s.step)
  );
  const passos =
    passosApi.length > 0
      ? passosApi
      : r.instructions
        ? r.instructions
            .replace(/<[^>]+>/g, "\n")
            .split("\n")
            .map((linia) => linia.trim())
            .filter(Boolean)
        : [];

  return {
    id: r.id,
    nom: r.title,
    origen: "app",
    imatge: r.image,
    descripcio: netejarResum(r.summary),
    minutsTotals: r.readyInMinutes ?? null,
    minutsPreparacio: r.preparationMinutes > 0 ? r.preparationMinutes : null,
    minutsCoccio: r.cookingMinutes > 0 ? r.cookingMinutes : null,
    racions: r.servings || 1,
    ingredients: ingredientsApi.map((ing, index) => ({
      id: `${ing.id ?? "ing"}-${index}`,
      nom: ing.nameClean || ing.name || ing.original,
      quantitat: ing.measures?.metric?.amount ?? ing.amount ?? 0,
      unitat: ing.measures?.metric?.unitShort || ing.unit || "",
    })),
    passos,
    nutricio: {
      proteines: Math.round(valorTotal(totals, "Protein") ?? 0),
      hidrats: Math.round(valorTotal(totals, "Carbohydrates") ?? 0),
      fibra: Math.round(valorTotal(totals, "Fiber") ?? 0),
    },
    allergens: obtenirAllergens(r, ingredientsApi),
    fontIode: esFontIode(ingredientsApi),
    nutrients: calcularNutrients(r.nutrition),
  };
}

// ---------- Detall d'una recepta ----------
export async function obtenirDetallRecepta(id, signal) {
  const url = `${URL_DETALL}/${id}/information?includeNutrition=true&apiKey=${CLAU}`;
  const resposta = await fetch(url, { signal });
  if (resposta.status === 404) throw new Error("NO_TROBAT");
  if (!resposta.ok) throw new Error(`Error de l'API: ${resposta.status}`);
  const dades = await resposta.json();
  return adaptarDetall(dades);
}
