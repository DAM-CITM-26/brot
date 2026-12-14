# brot.

Aplicació web feta amb React i Vite per explorar, cercar, filtrar i guardar receptes vegetarianes (DAM · CITM).

## Què inclou

- Llistat i cerca de receptes vegetarianes carregades des de l'API pública de **Spoonacular** (`src/data/api.js`).
- Filtres combinables (sense làctics, menys de 30 minuts, alt en proteïnes i sense fruits secs).
- Pantalla de detall de cada recepta (`/receptes/:id`) amb descripció, temps, selector de racions, ingredients escalats, passos, informació nutricional orientativa i al·lèrgens.
- Botó per marcar receptes com a guardades (estat compartit entre llista i detall).
- Navegació amb **React Router** (`BrowserRouter`, `Routes`, `Route`, `Layout` amb `Outlet`, `NavLink` i `Link`) i pàgina de "No trobada" (`*`).
- Gestió dels estats de càrrega, error amb botó **Reintentar** i sense resultats.
- Barra de navegació inferior amb les pestanyes de Receptes, Balanç setmanal i Perfil.
- **Balanç setmanal** (`/balanc`): navegació per setmanes, comptador d'àpats, suplements i una barra per nutrient.
- **Àpats registrats** (`/balanc/apats`): llista de només lectura dels àpats de la setmana.
- **Perfil** (`/perfil`): taula de referència, situació, pes i suplements (diaris o setmanals).
- Proves unitàries amb **Vitest** de les funcions de `src/utils/`.

## Estructura del projecte

```text
├── docs/
│   ├── componentes.md      # Components, pantalles, hooks i utils
│   ├── datos.md            # API de Spoonacular, model de dades i estat
│   └── rutas.md            # Arbre i detall de les rutes amb React Router
├── public/                 # Favicon i recursos estàtics
└── src/
    ├── assets/             # Icones de la barra i pastanagues del balanç
    ├── components/         # Components reutilitzables (només pinten)
    ├── data/               # Crides a l'API (api.js) i catàleg de nutrients (nutrients.js)
    ├── hooks/              # Custom hooks d'estat i càrrega de dades
    ├── pages/              # Pantalles de cada ruta
    ├── utils/              # Funcions pures i les seves proves
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

## Com executar el projecte

1. Instal·lar les dependències:

```bash
npm install
```

2. Crear un fitxer `.env` a l'arrel del projecte amb la clau de l'API de Spoonacular (aquest fitxer no es puja a GitHub):

```env
VITE_SPOONACULAR_KEY=la_teva_clau
```

3. Obrir el servidor de desenvolupament:

```bash
npm run dev
```

4. Comprovar l'estil del codi i generar la versió de producció:

```bash
npm test
npm run lint
npm run build
```

## Documentació

- [Dades i API](docs/datos.md)
- [Components, hooks i utils](docs/componentes.md)
- [Rutes](docs/rutas.md)
