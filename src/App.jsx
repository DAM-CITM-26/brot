import { useState } from "react";
import "./App.css";
import "./index.css";
import BarraNavegacio from "./components/BarraNavegacio";
import PantallaReceptes from "./pages/PantallaReceptes";
import PantallaBalanc from "./pages/PantallaBalanc";
import PantallaPerfil from "./pages/PantallaPerfil";
import { useGuardades } from "./hooks/useGuardades";

export default function App() {
  const [pestanya, setPestanya] = useState("receptes");
  // Es guarda aquí un sol cop perquè llista i detall comparteixin les favorites
  const { guardades, alternaGuardada } = useGuardades();

  return (
    <div className="app">
      <main>
        {pestanya === "receptes" && (
          <PantallaReceptes guardades={guardades} alternaGuardada={alternaGuardada} />
        )}
        {pestanya === "balanc" && <PantallaBalanc />}
        {pestanya === "perfil" && <PantallaPerfil />}
      </main>

      <BarraNavegacio pestanya={pestanya} setPestanya={setPestanya} />
    </div>
  );
}
