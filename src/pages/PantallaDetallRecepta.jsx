import { useParams, useNavigate } from "react-router";
import DetallRecepta from "../components/DetallRecepta";
import MissatgeError from "../components/MissatgeError";
import { useRecepta } from "../hooks/useRecepta";
import { useBrot } from "../context/BrotContext";

// Carrega la recepta a partir de l'id de la URL i la passa a DetallRecepta per pintar-la
export default function PantallaDetallRecepta() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { guardades, alternaGuardada } = useBrot();
  const { recepta: detall, carregant, error, reintentar } = useRecepta(id);

  return (
    <div className="pantalla pantalla-detall">
      <header className="capcalera capcalera-detall">
        <button type="button" className="boto-tornar" onClick={() => navigate(-1)}>
          ‹ Detall de recepta
        </button>
      </header>

      <div className="cos cos-detall">
        {carregant && <p>Carregant la recepta…</p>}

        {!carregant && error === "NO_TROBAT" && (
          <p>Aquesta recepta no existeix.</p>
        )}

        {!carregant && error && error !== "NO_TROBAT" && (
          <MissatgeError
            missatge="No s'ha pogut carregar la recepta."
            onReintentar={reintentar}
          />
        )}

        {!carregant && !error && detall && (
          <DetallRecepta
            recepta={detall}
            guardada={guardades.includes(detall.id)}
            alternaGuardada={alternaGuardada}
          />
        )}
      </div>
    </div>
  );
}
