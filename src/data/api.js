import { obtenirEtiquetes, obtenirAllergens, esFontIode } from "../utils/etiquetes";
import { valorTotal, calcularNutrients } from "../utils/nutrients";
 
const CLAU = import.meta.env.VITE_SPOONACULAR_KEY;
const URL_API = "https://api.spoonacular.com/recipes/complexSearch";
const URL_DETALL = "https://api.spoonacular.com/recipes";
const NUM_RECEPTES = 20; // receptes de la pantalla inicial
const NUM_RESULTATS_CERCA = 10; // receptes per cerca (menys = menys punts)

// Tradueix una recepta de Spoonacular al format de l'app
function adaptarRecepta(recepta) {
  const totals = recepta.nutrition?.nutrients ?? [];
  const ingredients = recepta.nutrition?.ingredients ?? [];
 
  const proteines = valorTotal(totals, "Protein") ?? 0;
  const etiquetes = obtenirEtiquetes(recepta, proteines, ingredients);
 
  return {
    id: recepta.id,
    nom: recepta.title,
    origen: "app",
    minuts: recepta.readyInMinutes,
    racions: recepta.servings,
    imatge: recepta.image,
    etiquetes,
    fontIode: esFontIode(ingredients), // true si porta alga
    nutrients: calcularNutrients(recepta.nutrition), // valors per ració
  };
}

// Petició comuna a l'API (`parametres` és la part que canvia: number, query...)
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

function adaptarDetall(recepta) {
  const totals = recepta.nutrition?.nutrients ?? [];
  const ingredientsApi = recepta.extendedIngredients ?? [];
  const passosApi = (recepta.analyzedInstructions ?? []).flatMap((bloc) =>
    (bloc.steps ?? []).map((pas) => pas.step)
  );
  const passos =
    passosApi.length > 0
      ? passosApi
      : recepta.instructions
        ? recepta.instructions
            .replace(/<[^>]+>/g, "\n")
            .split("\n")
            .map((linia) => linia.trim())
            .filter(Boolean)
        : [];

  return {
    id: recepta.id,
    nom: recepta.title,
    origen: "app",
    imatge: recepta.image,
    descripcio: netejarResum(recepta.summary),
    minutsTotals: recepta.readyInMinutes ?? null,
    minutsPreparacio: recepta.preparationMinutes > 0 ? recepta.preparationMinutes : null,
    minutsCoccio: recepta.cookingMinutes > 0 ? recepta.cookingMinutes : null,
    racions: recepta.servings || 1,
    ingredients: ingredientsApi.map((ingredient, index) => ({
      id: `${ingredient.id ?? "ing"}-${index}`,
      nom: ingredient.nameClean || ingredient.name || ingredient.original,
      quantitat: ingredient.measures?.metric?.amount ?? ingredient.amount ?? 0,
      unitat: ingredient.measures?.metric?.unitShort || ingredient.unit || "",
    })),
    passos,
    nutricio: {
      proteines: Math.round(valorTotal(totals, "Protein") ?? 0),
      hidrats: Math.round(valorTotal(totals, "Carbohydrates") ?? 0),
      fibra: Math.round(valorTotal(totals, "Fiber") ?? 0),
    },
    allergens: obtenirAllergens(recepta, ingredientsApi),
    fontIode: esFontIode(ingredientsApi),
    nutrients: calcularNutrients(recepta.nutrition),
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
