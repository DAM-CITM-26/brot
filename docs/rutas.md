# Rutes

La navegació de l'aplicació es gestiona amb **React Router** (`react-router`), muntat amb `<BrowserRouter>` a `src/main.jsx` i amb un `<Layout />` comú que manté la barra de pestanyes fixa mitjançant `<Outlet />`.

## Arbre de rutes

```text
<BrowserRouter>
├── <Layout>                 (Outlet + BarraNavegacio)
│   ├── /                    PantallaReceptes         (llista, cerca i filtres)
│   ├── /receptes/:id        PantallaDetallRecepta    (detall d'una recepta)
│   ├── /balanc              PantallaBalanc           (balanç setmanal)
│   ├── /perfil              PantallaPerfil           (dades i suplements)
│   └── *                    Pantalla "No trobada"    (adreça inexistent)
└── /balanc/apats            PantallaApatsRegistrats  (sense barra inferior)
```

## Detall de cada ruta

| Adreça | Pantalla | Com s'hi arriba | Notes |
| --- | --- | --- | --- |
| `/` | `PantallaReceptes` | Pestanya **Receptes** (`NavLink`) o entrada inicial | Llista de receptes de l'API, cercador i filtres |
| `/receptes/:id` | `PantallaDetallRecepta` | Clicant una targeta (`Link`) o escrivint la URL | Carrega la recepta corresponent a l'`id` de la URL |
| `/balanc` | `PantallaBalanc` | Pestanya **Balanç** (`NavLink`) | Setmana a la URL (`?setmana=`) |
| `/balanc/apats` | `PantallaApatsRegistrats` | Tocant **Àpats registrats** (`Link`) | Llista de només lectura |
| `/perfil` | `PantallaPerfil` | Pestanya **Perfil** (`NavLink`) | Perfil i suplements |
| `*` | `Pantalla` ("No trobada") | Qualsevol adreça que no coincideixi | Mostra l'avís "Aquesta pàgina no existeix." dins del layout |

## Com funciona la navegació

- **Layout comú (`src/components/Layout.jsx`):** les rutes, excepte `/balanc/apats`, estan niades dins `<Route element={<Layout />}>`. `<Outlet />` pinta la pantalla activa mentre `BarraNavegacio` es manté visible a sota.
- **Pestanyes (`src/components/BarraNavegacio.jsx`):** fa servir `<NavLink>` per navegar entre `/`, `/balanc` i `/perfil`.
- **Targetes (`src/components/TargetaRecepta.jsx`):** cada targeta enllaça al seu detall amb `<Link to={"/receptes/" + recepta.id}>`, mantenint el botó de guardar independent.
- **Casos de "No trobat":**
  1. **Adreça inventada** (ex. `/qualsevol-cosa`): entra a `<Route path="*" />` i mostra "Aquesta pàgina no existeix.".
  2. **Recepta inexistent** (ex. `/receptes/99999999`): `api.js` detecta l'estat HTTP `404` (`NO_TROBAT`) i la pantalla de detall avisa que la recepta no existeix.
