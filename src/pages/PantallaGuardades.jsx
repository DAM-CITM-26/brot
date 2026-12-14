import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import TargetaRecepta from "../components/TargetaRecepta";
import MissatgeError from "../components/MissatgeError";
import { useReceptes } from "../hooks/useReceptes";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaGuardades.module.css";

export default function PantallaGuardades() {
  const navigate = useNavigate();
  const { guardades, alternaGuardada } = useBrot();
  const { receptes, carregant, error, reintentar } = useReceptes("");

  const receptesGuardades = receptes.filter((recepta) => guardades.includes(recepta.id));

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Receptes guardades" onTornar={() => navigate("/perfil")} />

      {carregant && <p>Carregant receptes…</p>}

      {!carregant && error && (
        <MissatgeError missatge="No s'han pogut carregar les receptes." onReintentar={reintentar} />
      )}

      {!carregant && !error && receptesGuardades.length === 0 && (
        <p>Encara no has guardat cap recepta.</p>
      )}

      {!carregant &&
        !error &&
        receptesGuardades.map((recepta) => (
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
