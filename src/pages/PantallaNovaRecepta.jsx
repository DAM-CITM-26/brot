import { useState } from "react";
import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaDadesPersonals.module.css";

export default function PantallaNovaRecepta() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const [nom, setNom] = useState("");
  const [minuts, setMinuts] = useState("");
  const [racions, setRacions] = useState("2");

  function guardar(event) {
    event.preventDefault();
    const nova = {
      id: `meva-${Date.now()}`,
      nom: nom.trim(),
      origen: "meves",
      minuts: Number(minuts) || null,
      racions: Number(racions) || 1,
    };
    actualitzarPerfil({ receptesPropies: [nova, ...(perfil.receptesPropies ?? [])] });
    navigate("/perfil/propies");
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Crear recepta" onTornar={() => navigate("/perfil")} />

      <form className={estils.formulari} onSubmit={guardar}>
        <label className={estils.camp}>
          Nom de la recepta
          <input type="text" required value={nom} onChange={(e) => setNom(e.target.value)} />
        </label>

        <div className={estils.fila}>
          <label className={estils.camp}>
            Temps
            <span className={estils.ambUnitat}>
              <input type="number" min="1" value={minuts} onChange={(e) => setMinuts(e.target.value)} />
              min
            </span>
          </label>

          <label className={estils.camp}>
            Racions
            <input type="number" min="1" value={racions} onChange={(e) => setRacions(e.target.value)} />
          </label>
        </div>

        <button type="submit" className={estils.guardar}>
          Guardar recepta
        </button>
      </form>
    </div>
  );
}
