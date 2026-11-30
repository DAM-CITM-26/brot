# Dades i API

Les receptes es carreguen des de l'API pública **Spoonacular Food API** (`https://api.spoonacular.com`). Totes les peticions i l'adaptació de dades viuen en un únic fitxer: `src/data/api.js`.

## Endpoints utilitzats

- **Llista inicial i cerca (`PantallaReceptes`):**
  - `GET /recipes/complexSearch?diet=vegetarian&addRecipeNutrition=true&number=20` (llista inicial)
  - `GET /recipes/complexSearch?diet=vegetarian&addRecipeNutrition=true&number=10&query=...` (cerca per nom)
- **Detall d'una recepta (`PantallaDetallRecepta`):**
  - `GET /recipes/{id}/information?includeNutrition=true`

## Clau de l'API

La clau es llegeix des de la variable d'entorn `VITE_SPOONACULAR_KEY` definida en un fitxer `.env` local (que no s'ha de pujar a GitHub).

## Model de dades adaptat

`src/data/api.js` transforma la resposta de Spoonacular al format propi de l'app perquè els components no depenguin dels noms de l'API:

### Recepta de la llista

```js
{
  id: 715497,
  nom: "Berry Banana Breakfast Smoothie",
  origen: "app",
  minuts: 5,
  racions: 1,
  imatge: "https://...",
  etiquetes: ["sense-lactics", "sense-fruits-secs"],
  fontIode: false,
  nutrients: { ferro: 2.1, zinc: 0.9, ... },
}
```

### Detall d'una recepta

```js
{
  id: 715497,
  nom: "Berry Banana Breakfast Smoothie",
  origen: "app",
  imatge: "https://...",
  descripcio: "Resum breu en text pla...",
  minutsTotals: 5,
  minutsPreparacio: 5,
  minutsCoccio: null,
  racions: 1,
  ingredients: [{ id: "9040-0", nom: "banana", quantitat: 1, unitat: "" }],
  passos: ["Pas 1...", "Pas 2..."],
  nutricio: { proteines: 12, hidrats: 45, fibra: 6 },
  allergens: ["Làctics"],
}
```

## Catàleg de nutrients

`src/data/nutrients.js` defineix els nutrients previstos per al balanç setmanal (`ferro`, `zinc`, `b12`, `vitaminaD`, `calci`, `seleni`, `colina`, `riboflavina`, `proteina`, `iode` i `omega3`), amb la seva unitat, nom a l'API i tipus (`numeric`, `alga` o `suplement`).

## Estats de càrrega i errors

Les pantalles que demanen dades a l'API gestionen tres estats:

- **Carregant:** mostra un missatge mentre arriba la resposta.
- **Error:** mostra el component `MissatgeError` amb el botó **Reintentar** per tornar a fer la petició. Si l'API respon `404` en demanar un detall, es llança `"NO_TROBAT"` per mostrar l'avís de recepta inexistent.
- **Sense resultats:** quan la petició acaba bé però la llista filtrada queda buida.

## Filtres, etiquetes i càlculs (`src/utils/`)

- `src/utils/filtreReceptes.js`: defineix `FILTRES` (`sense-lactics`, `menys-30`, `alt-proteines`, `sense-fruits-secs`) i la funció pura `filtrarReceptes(receptes, cerca, filtresActius)`.
- `src/utils/etiquetes.js`: calcula `obtenirEtiquetes`, `obtenirAllergens` i `esFontIode` a partir dels ingredients.
- `src/utils/racions.js`: funció pura `calcularQuantitat(quantitat, racionsActuals, racionsBase)` per escalar i arrodonir les quantitats d'ingredients.

## Estat local (`src/hooks/`)

No hi ha persistència (`localStorage`) ni `Context` en aquest sprint (arriben al Sprint 3). Tot l'estat viu en custom hooks:

- `useGuardades` (`src/App.jsx`): llista d'`id` de receptes marcades com a guardades, compartida per props entre llista i detall.
- `useReceptes` i `useFiltres` (`src/pages/PantallaReceptes.jsx`): càrrega/cerca de receptes i filtres activats.
- `useRecepta` (`src/pages/PantallaDetallRecepta.jsx`) i `useRacions` (`src/components/DetallRecepta.jsx`): càrrega del detall i comptador de racions.
