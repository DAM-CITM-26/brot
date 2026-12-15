import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import TargetaRecepta from "../components/TargetaRecepta";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaGuardades.module.css";

export default function PantallaGuardades() {
  const navigate = useNavigate();
  const { receptesGuardades, alternaGuardada } = useBrot();

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Receptes guardades" onTornar={() => navigate("/perfil")} />

      {receptesGuardades.length === 0 && <p>Encara no has guardat cap recepta.</p>}

      {receptesGuardades.map((recepta) => (
        <TargetaRecepta
          key={recepta.id}
          recepta={recepta}
          guardada
          alternaGuardada={alternaGuardada}
        />
      ))}
    </div>
  );
}
