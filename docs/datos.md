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
  fontIode: false,
  nutrients: { ferro: 2.1, zinc: 0.9, ... },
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
- `src/utils/dates.js`: setmanes (de dilluns a diumenge) i dates locals.
- `src/utils/objectius.js`: `calcularObjectiuSetmanal(perfil)`.
- `src/utils/balanc.js`: suma de nutrients i valor de cada barra.

## Estat compartit i persistència (`src/context/` + `localStorage`)

L'estat compartit entre pantalles es gestiona amb React Context (`src/context/BrotContext.js` i `src/context/BrotProvider.jsx`), muntat a `src/main.jsx` dins de `<BrowserRouter>`. Qualsevol pantalla o component hi pot accedir amb el hook `useBrot()`.

La persistència es fa mitjançant el hook `useLocalStorage(clau, valorInicial)` (`src/hooks/useLocalStorage.js`), que llegeix l'estat inicial de `localStorage` (dins d'un `try/catch`) i desa automàticament cada canvi.

### Claus guardades a `localStorage`

1. **`brot_guardades`** — Receptes marcades com a guardades (array d'`id` numèrics):

```json
[715497, 716429]
```

- Exposat des de `useBrot()`: `guardades`, `alternaGuardada(id)`.

2. **`brot_registres`** — Registre d'àpats menjats (array d'objectes ordenats del més recent al més antic):

```json
[
  {
    "id": "1765378000000-a1b2c3",
    "data": "2026-12-10",
    "idRecepta": 715497,
    "nom": "Berry Banana Breakfast Smoothie",
    "imatge": "https://...",
    "origen": "app",
    "minuts": 5,
    "racions": 1,
    "nutrients": {
      "ferro": 2.1,
      "zinc": 0.9,
      "b12": 0.4,
      "vitaminaD": 1.2,
      "calci": 180,
      "seleni": 4.5,
      "colina": 32,
      "riboflavina": 0.3,
      "proteina": 12
    },
    "fontIode": false
  }
]
```

- Exposat des de `useBrot()`: `registres`, `afegirRegistre(recepta, racions, data)` (per defecte `racions = 1` i `data` d'avui en format local `YYYY-MM-DD`), `eliminarRegistre(idRegistre)`.
- Cada entrada desa els `nutrients` per ració i `fontIode` perquè la pantalla de Balanç pugui calcular l'acumulat setmanal sense fer peticions extra a l'API.

3. **`brot_perfil`** — Dades per calcular els objectius i triar els suplements:

```json
{
  "taula": "A",
  "situacio": "cap",
  "pes": "60",
  "vitamines": ["b12", "omega3", "iode"],
  "frequencies": { "b12": "diaria" }
}
```

- `taula`: `"A"` dona cis, `"B"` home trans amb úter, `"C"` dona trans, `"D"` home cis o home trans sense úter.
- `situacio` (taules A i B): `cap`, `menstruacio`, `embaras1`, `embaras2`, `embaras3`, `lactancia`, `premenopausia`, `menopausia`.
- Exposat des de `useBrot()`: `perfil`, `actualitzarPerfil(nouPerfil)`.

4. **`brot_vitamines`** — Suplements marcats. Els setmanals usen la data del dilluns i els diaris el prefix `dia:`:

```json
{ "2026-12-07": ["b12"], "dia:2026-12-14": ["omega3"] }
```

- Exposat des de `useBrot()`: `vitaminesPreses`, `alternaVitamina(clau, id)`.

## Càlcul del balanç setmanal

- `I` = Σ (racions × contingut del nutrient per ració)
- `p` = I / O, on O és l'objectiu setmanal
- `t` = dies transcorreguts / 7
- `x` = p − 0,5 · max(0, t − p). El 0 és el centre de la barra i l'1 el final.

Els objectius parteixen de les ingestes de referència de l'EFSA multiplicades per 7 (*Dietary Reference Values*, 2017). Al ferro s'hi aplica un factor 1,8 per dieta vegetal, que no prové d'aquest informe de l'EFSA. El iode es marca sol si algun àpat de la setmana porta alga. Els valors són orientatius.

## Estat local (`src/hooks/`)

- `useLocalStorage`: sincronitza qualsevol clau d'estat amb `localStorage`.
- `useReceptes` i `useFiltres` (`src/pages/PantallaReceptes.jsx`): càrrega/cerca de receptes i filtres activats.
- `useBalancSetmanal` (`PantallaBalanc` i `PantallaApatsRegistrats`): dades de la setmana triada, guardada a la URL (`?setmana=`).
- `useRecepta` (`src/pages/PantallaDetallRecepta.jsx`) i `useRacions` (`src/components/DetallRecepta.jsx`): càrrega del detall i comptador de racions.
