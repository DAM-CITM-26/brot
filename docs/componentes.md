# Components, hooks i utils

El projecte separa la vista de la lògica: els components de `src/components/` i `src/pages/` només pinten; l'estat i les peticions viuen a `src/hooks/`; els càlculs purs a `src/utils/`; i les crides a l'API a `src/data/api.js`.

## Estructura general

```text
App (useGuardades + Routes)
└── Layout (Outlet + BarraNavegacio)
    ├── /               → PantallaReceptes
    │                     ├── Pantalla
    │                     ├── MissatgeError
    │                     └── TargetaRecepta (Link a /receptes/:id)
    ├── /receptes/:id   → PantallaDetallRecepta
    │                     ├── MissatgeError
    │                     └── DetallRecepta (useRacions + calcularQuantitat)
    ├── /balanc         → PantallaBalanc
    │                     └── Pantalla → PantallaEnConstruccio
    ├── /perfil         → PantallaPerfil
    │                     └── Pantalla → PantallaEnConstruccio
    └── *               → Pantalla ("No trobada")
```

## Arrel

- **`main.jsx`**: munta l'aplicació dins `<StrictMode>` i `<BrowserRouter>`.
- **`App.jsx`**: guarda les receptes favorites amb `useGuardades()` i defineix totes les rutes de l'app dins `<Layout />`.

## Pàgines (`src/pages/`)

- **`PantallaReceptes.jsx`**: pantalla principal (`/`). Gestiona el cercador (amb `useRef` per tornar-hi el focus en esborrar), els filtres (`useFiltres`), la càrrega de receptes (`useReceptes`) i els 3 estats (carregant, error amb reintentar i sense resultats).
- **`PantallaDetallRecepta.jsx`**: pantalla de detall (`/receptes/:id`). Carrega una recepta per `id` amb `useRecepta` i mostra carregant, error, no trobat o `<DetallRecepta />`.
- **`PantallaBalanc.jsx`**: pantalla de "Balanç setmanal" (`/balanc`), de moment en construcció.
- **`PantallaPerfil.jsx`**: pantalla de "Perfil" (`/perfil`), de moment en construcció.

## Components (`src/components/`)

- **`Layout.jsx`**: marc comú de totes les pantalles amb `<Outlet />` per al contingut actiu i `<BarraNavegacio />` a la part inferior.
- **`BarraNavegacio.jsx`**: barra inferior fixa amb `<NavLink>` cap a `/`, `/balanc` i `/perfil`, i les icones importades des de `src/assets/`.
- **`Pantalla.jsx`**: contenidor comú amb capçalera fixa (`titol`) i cos (`children`).
- **`TargetaRecepta.jsx`**: targeta individual de la llista amb `<Link>` cap al detall (`/receptes/:id`) i botó independent per guardar (`♡` / `♥`).
- **`DetallRecepta.jsx`**: pinta una recepta ja carregada (imatge, descripció, temps, selector de racions amb `useRacions`, ingredients escalats, passos, nutrició, al·lèrgens i botons d'acció).
- **`MissatgeError.jsx`**: caixa d'avís d'error amb botó **Reintentar** (`missatge`, `onReintentar`).
- **`PantallaEnConstruccio.jsx`**: contingut provisional per a les pantalles pendents.

## Custom hooks (`src/hooks/`)

- **`useReceptes.js`**: demana la llista inicial o els resultats de cerca a l'API (`{ receptes, carregant, error, reintentar }`).
- **`useRecepta.js`**: demana el detall d'una recepta per `id` (`{ recepta, carregant, error, reintentar }`).
- **`useGuardades.js`**: guarda la llista d'`id` de favorites i `alternaGuardada(id)`.
- **`useFiltres.js`**: guarda `filtresActius` i `alternaFiltre(id)`.
- **`useRacions.js`**: controla el comptador de racions (`racions`, `sumar`, `restar`, mínim 1).

## Funcions pures (`src/utils/`)

- **`filtreReceptes.js`**: `FILTRES` i `filtrarReceptes(receptes, cerca, filtresActius)`.
- **`etiquetes.js`**: `conteIngredient`, `obtenirEtiquetes`, `obtenirAllergens` i `esFontIode`.
- **`racions.js`**: `calcularQuantitat(quantitat, racionsActuals, racionsBase)`.

## Dades (`src/data/`)

- **`api.js`**: únic fitxer amb `fetch` cap a Spoonacular (`obtenirReceptes`, `cercarReceptes`, `obtenirDetallRecepta`) i adaptadors al model de l'app.
- **`nutrients.js`**: llista de nutrients previstos per al balanç setmanal.
