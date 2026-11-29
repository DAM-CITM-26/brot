import { NUTRIENTS } from "../data/nutrients";
 
const CLAU = import.meta.env.VITE_SPOONACULAR_KEY;
const URL_API = "https://api.spoonacular.com/recipes/complexSearch";
const NUM_RECEPTES = 20;        // recetas de la pantalla inicial
const NUM_RESULTATS_CERCA = 10; // recetas por búsqueda (menos = menos puntos)
const CLAU_CACHE = `brot-receptes-v3-${NUM_RECEPTES}`;
 
// Palabras que, si aparecen en el nombre de un ingrediente, activan la etiqueta
const FRUITS_SECS = ["almond", "walnut", "hazelnut", "cashew", "pistachio", "pecan", "pine nut", "macadamia"];
const ALGUES = ["seaweed", "kelp", "kombu", "wakame", "nori", "dulse", "hijiki", "sea vegetable"];
 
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
 