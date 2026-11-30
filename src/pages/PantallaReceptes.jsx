import { useState, useRef } from "react";
import Pantalla from "../components/Pantalla";
import TargetaRecepta from "../components/TargetaRecepta";
import MissatgeError from "../components/MissatgeError";
import PantallaDetallRecepta from "./PantallaDetallRecepta";
import { useReceptes } from "../hooks/useReceptes";
import { useFiltres } from "../hooks/useFiltres";
import { FILTRES, filtrarReceptes } from "../utils/filtreReceptes";

export default function PantallaReceptes({ guardades, alternaGuardada }) {
  const [cerca, setCerca] = useState("");
  const [consulta, setConsulta] = useState("");
  const [seleccionada, setSeleccionada] = useState(null);
  const campCerca = useRef(null);

  const { filtresActius, alternaFiltre } = useFiltres();
  const { receptes, carregant, error, reintentar } = useReceptes(consulta);

  const enviaCerca = () => setConsulta(cerca.trim().toLowerCase());

  const canviaText = (e) => {
    setCerca(e.target.value);
    if (e.target.value === "") setConsulta("");
  };

  function esborrarCerca() {
    setCerca("");
    setConsulta("");
    campCerca.current.focus();
  }

  // El nom ja el filtra l'API, aquí només apliquem els botons de filtre
  const receptesFiltrades = filtrarReceptes(receptes, "", filtresActius);

  if (seleccionada) {
    return (
      <PantallaDetallRecepta
        recepta={seleccionada}
        onTornar={() => setSeleccionada(null)}
        guardada={guardades.includes(seleccionada.id)}
        alternaGuardada={alternaGuardada}
      />
    );
  }

  return (
    <Pantalla titol="Receptes">
      <div>
        <div className="buscador">
          <svg
            className="buscador-icona"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <line x1="15.5" y1="15.5" x2="21" y2="21" />
          </svg>
          <input
            ref={campCerca}
            type="search"
            enterKeyHint="search"
            placeholder="Cerca receptes vegetarianes"
            aria-label="Cerca receptes vegetarianes"
            value={cerca}
            onChange={canviaText}
            onKeyDown={(e) => {
              if (e.key === "Enter") enviaCerca();
            }}
          />
          {cerca !== "" && (
            <button
              type="button"
              className="buscador-esborrar"
              onClick={esborrarCerca}
              aria-label="Esborrar cerca"
            >
              ✕
            </button>
          )}
        </div>

        <div className="filtres">
          {FILTRES.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filtre ${filtresActius.includes(f.id) ? "filtre-actiu" : ""}`}
              onClick={() => alternaFiltre(f.id)}
              aria-pressed={filtresActius.includes(f.id)}
            >
              {f.text}
            </button>
          ))}
        </div>

        <div className="llista">
          {carregant && <p>Carregant receptes…</p>}

          {!carregant &&
            !error &&
            receptesFiltrades.map((r) => (
              <TargetaRecepta
                key={r.id}
                recepta={r}
                guardada={guardades.includes(r.id)}
                alternaGuardada={alternaGuardada}
                onObrir={() => setSeleccionada(r)}
              />
            ))}

          {!carregant && error && (
            <MissatgeError
              missatge="No s'han pogut carregar les receptes."
              onReintentar={reintentar}
            />
          )}

          {!carregant && !error && receptesFiltrades.length === 0 && (
            <p>No s'ha trobat cap recepta.</p>
          )}
        </div>
      </div>
    </Pantalla>
  );
}
