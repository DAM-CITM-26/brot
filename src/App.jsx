import { Routes, Route } from "react-router";
import "./App.css";
import Layout from "./components/Layout";
import Pantalla from "./components/Pantalla";
import PantallaReceptes from "./pages/PantallaReceptes";
import PantallaDetallRecepta from "./pages/PantallaDetallRecepta";
import PantallaBalanc from "./pages/PantallaBalanc";
import PantallaPerfil from "./pages/PantallaPerfil";
import { useGuardades } from "./hooks/useGuardades";

export default function App() {
  const { guardades, alternaGuardada } = useGuardades();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={<PantallaReceptes guardades={guardades} alternaGuardada={alternaGuardada} />}
        />
        <Route
          path="/receptes/:id"
          element={<PantallaDetallRecepta guardades={guardades} alternaGuardada={alternaGuardada} />}
        />
        <Route path="/balanc" element={<PantallaBalanc />} />
        <Route path="/perfil" element={<PantallaPerfil />} />
        <Route
          path="*"
          element={
            <Pantalla titol="No trobada">
              <p>Aquesta pàgina no existeix.</p>
            </Pantalla>
          }
        />
      </Route>
    </Routes>
  );
}
