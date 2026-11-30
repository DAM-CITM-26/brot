import { useParams, useNavigate } from "react-router";
import DetallRecepta from "../components/DetallRecepta";
import MissatgeError from "../components/MissatgeError";
import { useRecepta } from "../hooks/useRecepta";

// Carrega la recepta per id i, quan la té, la passa a DetallRecepta per pintar-la
export default function PantallaDetallRecepta({
  guardades,
  alternaGuardada,
  onAfegirDia,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const onTornar = () => navigate(-1);
  const guardada = guardades.includes(Number(id));
  const { recepta: detall, carregant, error, reintentar } = useRecepta(id);

  return (
    <div className="pantalla pantalla-detall">
      <header className="capcalera capcalera-detall">
        <button type="button" className="boto-tornar" onClick={onTornar}>
          ‹ Detall de recepta
        </button>
      </header>

      <div className="cos cos-detall">
        {carregant && <p>Carregant la recepta…</p>}

        {!carregant && error && (
          <MissatgeError
            missatge="No s'ha pogut carregar la recepta."
            onReintentar={reintentar}
          />
        )}

        {!carregant && !error && !detall && (
          <p>No s'ha trobat aquesta recepta.</p>
        )}

        {!carregant && !error && detall && (
          <DetallRecepta
            recepta={detall}
            guardada={guardada}
            alternaGuardada={alternaGuardada}
            onAfegirDia={onAfegirDia}
          />
        )}
      </div>
    </div>
  );
}
