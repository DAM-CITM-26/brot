# Components, hooks i utils

El projecte separa la vista de la lògica: els components de `src/components/` i `src/pages/` només pinten; l'estat i les peticions viuen a `src/hooks/`; els càlculs purs a `src/utils/`; i les crides a l'API a `src/data/api.js`.

## Estructura general

```text
App (Routes)
├── Layout (Outlet + BarraNavegacio)
│   ├── /               → PantallaReceptes → Pantalla, MissatgeError, TargetaRecepta
│   ├── /receptes/:id   → PantallaDetallRecepta → CapcaleraTornar, MissatgeError, DetallRecepta
│   ├── /balanc         → PantallaBalanc → SelectorSetmana, Vitamines, BarraNutrient, AvisDades, AvisOrientatiu
│   ├── /perfil         → PantallaPerfil → Pantalla
│   └── *               → Pantalla ("No trobada")
└── /balanc/apats       → PantallaApatsRegistrats → CapcaleraTornar, SelectorSetmana, TargetaRecepta
```

## Arrel

- **`main.jsx`**: munta l'aplicació dins `<StrictMode>` i `<BrowserRouter>`.
- **`App.jsx`**: defineix les rutes de l'app. L'estat compartit és a `BrotProvider`.

## Pàgines (`src/pages/`)

- **`PantallaReceptes.jsx`**: pantalla principal (`/`). Gestiona el cercador (amb `useRef` per tornar-hi el focus en esborrar), els filtres (`useFiltres`), la càrrega de receptes (`useReceptes`) i els 3 estats (carregant, error amb reintentar i sense resultats).
- **`PantallaDetallRecepta.jsx`**: pantalla de detall (`/receptes/:id`). Carrega una recepta per `id` amb `useRecepta` i mostra carregant, error, no trobat o `<DetallRecepta />`.
- **`PantallaBalanc.jsx`**: pantalla de "Balanç setmanal" (`/balanc`), resum de la setmana (comptador, suplements i barres).
- **`PantallaPerfil.jsx`**: pantalla de "Perfil" (`/perfil`), configuració del perfil i dels suplements.
- **`PantallaApatsRegistrats.jsx`**: àpats de la setmana (`/balanc/apats`), sense barra inferior.

## Components (`src/components/`)

- **`Layout.jsx`**: marc comú de totes les pantalles amb `<Outlet />` per al contingut actiu i `<BarraNavegacio />` a la part inferior.
- **`BarraNavegacio.jsx`**: barra inferior fixa amb `<NavLink>` cap a `/`, `/balanc` i `/perfil`, i les icones importades des de `src/assets/`.
- **`Pantalla.jsx`**: contenidor comú amb capçalera fixa (`titol`) i cos (`children`).
- **`TargetaRecepta.jsx`**: targeta individual de la llista amb `<Link>` cap al detall (`/receptes/:id`) i botó independent per guardar (`♡` / `♥`).
- **`DetallRecepta.jsx`**: pinta una recepta ja carregada (imatge, descripció, temps, selector de racions amb `useRacions`, ingredients escalats, passos, nutrició, al·lèrgens i botons d'acció).
- **`MissatgeError.jsx`**: caixa d'avís d'error amb botó **Reintentar** (`missatge`, `onReintentar`).
- **`CapcaleraTornar.jsx`**: capçalera amb botó per tornar.
- **`SelectorSetmana.jsx`**: fletxes i text de la setmana.
- **`Vitamines.jsx`**: botons dels suplements.
- **`BarraNutrient.jsx`**: barra d'un nutrient amb les pastanagues.
- **`AvisDades.jsx`**: avís quan hi ha menys de 2 àpats.
- **`AvisOrientatiu.jsx`**: text informatiu.

## Custom hooks (`src/hooks/`)

- **`useReceptes.js`**: demana la llista inicial o els resultats de cerca a l'API (`{ receptes, carregant, error, reintentar }`).
- **`useRecepta.js`**: demana el detall d'una recepta per `id` (`{ recepta, carregant, error, reintentar }`).
- **`useBalancSetmanal.js`**: dades de la setmana triada.
- **`useLocalStorage.js`**: desa un estat a `localStorage`.
- **`useFiltres.js`**: guarda `filtresActius` i `alternaFiltre(id)`.
- **`useRacions.js`**: controla el comptador de racions (`racions`, `sumar`, `restar`, mínim 1).

## Funcions pures (`src/utils/`)

- **`filtreReceptes.js`**: `FILTRES` i `filtrarReceptes(receptes, cerca, filtresActius)`.
- **`etiquetes.js`**: `conteIngredient`, `obtenirEtiquetes`, `obtenirAllergens` i `esFontIode`.
- **`racions.js`**: `calcularQuantitat(quantitat, racionsActuals, racionsBase)`.
- **`nutrients.js`**: `valorTotal`, `sumaIngredients` i `calcularNutrients`.
- **`dates.js`**: dates i setmanes.
- **`objectius.js`**: `calcularObjectiuSetmanal`, taules i situacions.
- **`balanc.js`**: `registresDeSetmana`, `sumarNutrient` i `calcularValor`.
- **`origen.js`**: `TEXT_ORIGEN`.

## Dades (`src/data/`)

- **`api.js`**: únic fitxer amb `fetch` cap a Spoonacular (`obtenirReceptes`, `cercarReceptes`, `obtenirDetallRecepta`) i adaptadors al model de l'app.
- **`nutrients.js`**: llista de nutrients previstos per al balanç setmanal.
- **`vitamines.js`**: llista de suplements.
