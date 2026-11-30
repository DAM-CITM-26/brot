import DetallRecepta from "../components/DetallRecepta";
import { useRecepta } from "../hooks/useRecepta";

// Carrega la recepta per id i, quan la té, la passa a DetallRecepta per pintar-la
export default function PantallaDetallRecepta({
  recepta,
  onTornar,
  guardada,
  alternaGuardada,
  onAfegirDia,
}) {
  const { recepta: detall, carregant, error } = useRecepta(recepta.id);

  return (
    <div className="pantalla pantalla-detall">
      <header className="capcalera capcalera-detall">
        <button type="button" className="boto-tornar" onClick={onTornar}>
          ‹ Detall de recepta
        </button>
      </header>

      <div className="cos cos-detall">
        {carregant && <p>Carregant la recepta…</p>}
        {!carregant && error && <p>No s'ha pogut carregar la recepta.</p>}

        {!carregant && detall && (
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
