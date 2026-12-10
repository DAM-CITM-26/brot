// Paraules clau per detectar etiquetes i al·lèrgens a partir dels ingredients
const FRUITS_SECS = ["almond", "walnut", "hazelnut", "cashew", "pistachio", "pecan", "pine nut", "macadamia"];
const ALGUES = ["seaweed", "kelp", "kombu", "wakame", "nori", "dulse", "hijiki", "sea vegetable"];
const LACTICS = ["milk", "cheese", "butter", "cream", "yogurt", "whey", "parmesan", "mozzarella", "cheddar", "ricotta"];
const GLUTEN = ["wheat", "flour", "pasta", "bread", "barley", "rye", "spaghetti", "noodle", "cracker", "couscous"];
const SOJA = ["soy", "tofu", "edamame", "tamari", "miso", "tempeh"];
const OUS = ["egg"];
const SESAM = ["sesame", "tahini"];
const CACAUETS = ["peanut"];

// Comprova si algun ingredient conté alguna paraula de la llista
export function conteIngredient(ingredients, paraules) {
  return ingredients.some((ingredient) =>
    paraules.some((paraula) => ingredient.name.toLowerCase().includes(paraula))
  );
}

// Calcula les etiquetes de filtre d'una recepta
export function obtenirEtiquetes(receptaApi, proteines, ingredients) {
  const etiquetes = [];

  if (receptaApi.dairyFree) etiquetes.push("sense-lactics");
  if (proteines >= 15) etiquetes.push("alt-proteines");
  if (!conteIngredient(ingredients, FRUITS_SECS)) etiquetes.push("sense-fruits-secs");

  return etiquetes;
}

// Comprova si la recepta aporta iode (porta algues)
export function esFontIode(ingredients) {
  return conteIngredient(ingredients, ALGUES);
}

// Calcula la llista d'al·lèrgens d'una recepta
export function obtenirAllergens(receptaApi, ingredients) {
  const llista = [];

  if (receptaApi.dairyFree === false || conteIngredient(ingredients, LACTICS)) llista.push("Làctics");
  if (receptaApi.glutenFree === false || conteIngredient(ingredients, GLUTEN)) llista.push("Gluten");
  if (conteIngredient(ingredients, FRUITS_SECS)) llista.push("Fruits secs");
  if (conteIngredient(ingredients, CACAUETS)) llista.push("Cacauets");
  if (conteIngredient(ingredients, SOJA)) llista.push("Soja");
  if (conteIngredient(ingredients, OUS)) llista.push("Ous");
  if (conteIngredient(ingredients, SESAM)) llista.push("Sèsam");

  return llista;
}
