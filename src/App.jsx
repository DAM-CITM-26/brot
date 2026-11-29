import { useState } from "react";
import "./App.css";
import "./index.css";
import BarraNavegacio from "./components/BarraNavegacio";
import PantallaReceptes from "./pages/PantallaReceptes";
import PantallaBalanc from "./pages/PantallaBalanc";
import PantallaPerfil from "./pages/PantallaPerfil";
 
export default function App() {
  const [pestanya, setPestanya] = useState("receptes");
  // Ids de las recetas guardadas. Vive aquí, en App, para que no se pierda
  // al cambiar de pestaña (las pantallas se destruyen al salir).
  const [guardades, setGuardades] = useState([]);
  
 
  const alternaGuardada = (id) =>
    setGuardades((actuals) =>
      actuals.includes(id) ? actuals.filter((g) => g !== id) : [...actuals, id]
    );
 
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
 