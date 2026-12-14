import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Pantalla from "./components/Pantalla";
import PantallaReceptes from "./pages/PantallaReceptes";
import PantallaDetallRecepta from "./pages/PantallaDetallRecepta";
import PantallaBalanc from "./pages/PantallaBalanc";
import PantallaApatsRegistrats from "./pages/PantallaApatsRegistrats";
import PantallaPerfil from "./pages/PantallaPerfil";
import PantallaDadesPersonals from "./pages/PantallaDadesPersonals";
import PantallaGuardades from "./pages/PantallaGuardades";
import PantallaPropies from "./pages/PantallaPropies";
import PantallaNovaRecepta from "./pages/PantallaNovaRecepta";
import PantallaNovaLlista from "./pages/PantallaNovaLlista";
import PantallaDetallPropia from "./pages/PantallaDetallPropia";
import PantallaLlista from "./pages/PantallaLlista";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<PantallaReceptes />} />
        <Route path="/receptes/:id" element={<PantallaDetallRecepta />} />
        <Route path="/balanc" element={<PantallaBalanc />} />
        <Route path="/perfil" element={<PantallaPerfil />} />
        <Route path="/perfil/dades" element={<PantallaDadesPersonals />} />
        <Route path="/perfil/guardades" element={<PantallaGuardades />} />
        <Route path="/perfil/propies" element={<PantallaPropies />} />
        <Route path="/perfil/propies/nova" element={<PantallaNovaRecepta />} />
        <Route path="/perfil/propies/:id" element={<PantallaDetallPropia />} />
        <Route path="/perfil/propies/:id/editar" element={<PantallaNovaRecepta />} />
        <Route path="/perfil/llistes/nova" element={<PantallaNovaLlista />} />
        <Route path="/perfil/llistes/:id" element={<PantallaLlista />} />
        <Route
          path="*"
          element={
            <Pantalla titol="No trobada">
              <p>Aquesta pàgina no existeix.</p>
            </Pantalla>
          }
        />
      </Route>
      {/* Fora del Layout: sense barra de navegació */}
      <Route path="/balanc/apats" element={<PantallaApatsRegistrats />} />
    </Routes>
  );
}
