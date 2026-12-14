import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import TargetaRecepta from "../components/TargetaRecepta";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaGuardades.module.css";

export default function PantallaPropies() {
  const navigate = useNavigate();
  const { perfil, guardades, alternaGuardada } = useBrot();
  const propies = perfil.receptesPropies ?? [];

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Receptes pròpies" onTornar={() => navigate("/perfil")} />

      {propies.length === 0 && <p>Encara no has creat cap recepta.</p>}

      {propies.map((recepta) => (
        <TargetaRecepta
          key={recepta.id}
          recepta={recepta}
          guardada={guardades.includes(recepta.id)}
          alternaGuardada={alternaGuardada}
        />
      ))}
    </div>
  );
}
