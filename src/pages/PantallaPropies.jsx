import { Link, useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import TargetaRecepta from "../components/TargetaRecepta";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaGuardades.module.css";

export default function PantallaPropies() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const propies = perfil.receptesPropies ?? [];

  function eliminar(recepta) {
    if (!window.confirm(`Vols eliminar "${recepta.nom}"?`)) return;
    actualitzarPerfil({ receptesPropies: propies.filter((propia) => propia.id !== recepta.id) });
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Receptes pròpies" onTornar={() => navigate("/perfil")} />

      {propies.length === 0 && <p>Encara no has creat cap recepta.</p>}

      {propies.map((recepta) => (
        <div key={recepta.id} className={estils.propia}>
          <Link to={`/perfil/propies/${recepta.id}`} className={estils.enllac}>
            <TargetaRecepta recepta={recepta} nomesLectura />
          </Link>
          <div className={estils.accions}>
            <Link to={`/perfil/propies/${recepta.id}/editar`} className={estils.eliminar}>
              Editar
            </Link>
            <button type="button" className={estils.eliminar} onClick={() => eliminar(recepta)}>
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
