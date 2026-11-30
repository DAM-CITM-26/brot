import { NUTRIENTS } from "../data/nutrients";
 
const CLAU = import.meta.env.VITE_SPOONACULAR_KEY;
const URL_API = "https://api.spoonacular.com/recipes/complexSearch";
const URL_DETALL = "https://api.spoonacular.com/recipes";
const NUM_RECEPTES = 20;        // recetas de la pantalla inicial
const NUM_RESULTATS_CERCA = 10; // recetas por búsqueda (menos = menos puntos)
const CLAU_CACHE = `brot-receptes-v3-${NUM_RECEPTES}`;
const CLAU_CACHE_DETALL = "brot-detall-v1-";
 
// Palabras que, si aparecen en el nombre de un ingrediente, activan la etiqueta
const FRUITS_SECS = ["almond", "walnut", "hazelnut", "cashew", "pistachio", "pecan", "pine nut", "macadamia"];
const ALGUES = ["seaweed", "kelp", "kombu", "wakame", "nori", "dulse", "hijiki", "sea vegetable"];
const LACTICS = ["milk", "cheese", "butter", "cream", "yogurt", "whey", "parmesan", "mozzarella", "cheddar", "ricotta"];
const GLUTEN = ["wheat", "flour", "pasta", "bread", "barley", "rye", "spaghetti", "noodle", "cracker", "couscous"];
const SOJA = ["soy", "tofu", "edamame", "tamari", "miso", "tempeh"];
const OUS = ["egg"];
const SESAM = ["sesame", "tahini"];
const CACAUETS = ["peanut"];
 
// ¿Algún ingrediente contiene alguna de estas palabras?
function conteIngredient(ingredients, paraules) {
  return ingredients.some((i) =>
    paraules.some((p) => i.name.toLowerCase().includes(p))
  );
}
 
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
 
  const etiquetes = [];
  if (r.dairyFree) etiquetes.push("sense-lactics");
  if (proteines >= 15) etiquetes.push("alt-proteines");
  if (!conteIngredient(ingredients, FRUITS_SECS)) etiquetes.push("sense-fruits-secs");
 
  return {
    id: r.id,
    nom: r.title,
    origen: "app",
    minuts: r.readyInMinutes,
    racions: r.servings,
    imatge: r.image,
    etiquetes,
    fontIode: conteIngredient(ingredients, ALGUES), // true si lleva alga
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
 
// ---------- Lista inicial (se guarda en el navegador) ----------
async function carregar() {
  const guardades = localStorage.getItem(CLAU_CACHE);
  if (guardades) return JSON.parse(guardades);
 
  const receptes = await demanar(`number=${NUM_RECEPTES}`);
  localStorage.setItem(CLAU_CACHE, JSON.stringify(receptes));
  return receptes;
}
 
let peticio = null;
export function obtenirReceptes() {
  if (!peticio) {
    peticio = carregar().catch((error) => {
      peticio = null; // si falla, la próxima vez se vuelve a intentar
      throw error;
    });
  }
  return peticio;
}
 
// ---------- Búsqueda (se recuerda mientras la página está abierta) ----------
const cacheCerques = new Map();
 
export async function cercarReceptes(text, signal) {
  const clau = text.trim().toLowerCase();
  if (cacheCerques.has(clau)) return cacheCerques.get(clau);
 
  const receptes = await demanar(
    `number=${NUM_RESULTATS_CERCA}&query=${encodeURIComponent(clau)}`,
    signal
  );
  cacheCerques.set(clau, receptes);
  return receptes;
}

function netejarResum(html) {
  if (!html) return "";
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const frases = text.split(/(?<=[.!?])\s+/);
  return frases.slice(0, 2).join(" ");
}

function obtenirAllergens(r, ingredients) {
  const llista = [];
  if (r.dairyFree === false || conteIngredient(ingredients, LACTICS)) llista.push("Làctics");
  if (r.glutenFree === false || conteIngredient(ingredients, GLUTEN)) llista.push("Gluten");
  if (conteIngredient(ingredients, FRUITS_SECS)) llista.push("Fruits secs");
  if (conteIngredient(ingredients, CACAUETS)) llista.push("Cacauets");
  if (conteIngredient(ingredients, SOJA)) llista.push("Soja");
  if (conteIngredient(ingredients, OUS)) llista.push("Ous");
  if (conteIngredient(ingredients, SESAM)) llista.push("Sèsam");
  return llista;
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
  };
}

const cacheDetalls = new Map();

export async function obtenirDetallRecepta(id, signal) {
  if (cacheDetalls.has(id)) return cacheDetalls.get(id);

  const clauLocal = `${CLAU_CACHE_DETALL}${id}`;
  const guardat = localStorage.getItem(clauLocal);
  if (guardat) {
    const detall = JSON.parse(guardat);
    cacheDetalls.set(id, detall);
    return detall;
  }

  const url = `${URL_DETALL}/${id}/information?includeNutrition=true&apiKey=${CLAU}`;
  const resposta = await fetch(url, { signal });
  if (!resposta.ok) throw new Error(`Error de l'API: ${resposta.status}`);
  const dades = await resposta.json();
  const detall = adaptarDetall(dades);

  cacheDetalls.set(id, detall);
  localStorage.setItem(clauLocal, JSON.stringify(detall));
  return detall;
}
 