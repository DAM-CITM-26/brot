import { Routes, Route, useLocation, useNavigate } from "react-router";
import "./App.css";
import BarraNavegacio from "./components/BarraNavegacio";
import Pantalla from "./components/Pantalla";
import PantallaReceptes from "./pages/PantallaReceptes";
import PantallaDetallRecepta from "./pages/PantallaDetallRecepta";
import PantallaBalanc from "./pages/PantallaBalanc";
import PantallaPerfil from "./pages/PantallaPerfil";
import { useGuardades } from "./hooks/useGuardades";

export default function App() {
  const { guardades, alternaGuardada } = useGuardades();
  const location = useLocation();
  const navigate = useNavigate();

  const pestanya = location.pathname.split("/")[1] || "receptes";

  return (
    <div className="app">
      <main>
        <Routes>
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
        </Routes>
      </main>

      <BarraNavegacio
        pestanya={pestanya}
        setPestanya={(p) => navigate(p === "receptes" ? "/" : `/${p}`)}
      />
    </div>
  );
}
