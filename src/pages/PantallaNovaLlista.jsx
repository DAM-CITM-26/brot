import { useState } from "react";
import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaDadesPersonals.module.css";

export default function PantallaNovaLlista() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const [nom, setNom] = useState("");

  function guardar(event) {
    event.preventDefault();
    const nova = { id: `llista-${Date.now()}`, nom: nom.trim(), receptes: [] };
    actualitzarPerfil({ llistes: [...(perfil.llistes ?? []), nova] });
    navigate(`/perfil/llistes/${nova.id}`);
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Crear llista" onTornar={() => navigate("/perfil")} />

      <form className={estils.formulari} onSubmit={guardar}>
        <label className={estils.camp}>
          Nom de la llista
          <input
            type="text"
            required
            placeholder="Per exemple: Sopars ràpids"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
        </label>

        <button type="submit" className={estils.guardar}>
          Crear llista
        </button>
      </form>
    </div>
  );
}
