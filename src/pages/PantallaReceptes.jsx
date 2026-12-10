import { useState, useRef } from "react";
import Pantalla from "../components/Pantalla";
import TargetaRecepta from "../components/TargetaRecepta";
import MissatgeError from "../components/MissatgeError";
import { useReceptes } from "../hooks/useReceptes";
import { useFiltres } from "../hooks/useFiltres";
import { useBrot } from "../context/BrotContext";
import { FILTRES, filtrarReceptes } from "../utils/filtreReceptes";
import estils from "./PantallaReceptes.module.css";

export default function PantallaReceptes() {
  const [cerca, setCerca] = useState("");
  const [consulta, setConsulta] = useState("");
  const campCerca = useRef(null);

  const { guardades, alternaGuardada } = useBrot();
  const { filtresActius, alternaFiltre } = useFiltres();
  const { receptes, carregant, error, reintentar } = useReceptes(consulta);

  const enviaCerca = () => setConsulta(cerca.trim().toLowerCase());

  const canviaText = (event) => {
    setCerca(event.target.value);
    if (event.target.value === "") setConsulta("");
  };

  function esborrarCerca() {
    setCerca("");
    setConsulta("");
    campCerca.current.focus();
  }

  // El nom ja el filtra l'API, aquí només apliquem els botons de filtre
  const receptesFiltrades = filtrarReceptes(receptes, "", filtresActius);

  return (
    <Pantalla titol="Receptes">
      <div>
        <div className={estils.buscador}>
          <svg
            className={estils.buscadorIcona}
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
            onKeyDown={(event) => {
              if (event.key === "Enter") enviaCerca();
            }}
          />
          {cerca !== "" && (
            <button
              type="button"
              className={estils.buscadorEsborrar}
              onClick={esborrarCerca}
              aria-label="Esborrar cerca"
            >
              ✕
            </button>
          )}
        </div>

        <div className={estils.filtres}>
          {FILTRES.map((filtre) => (
            <button
              key={filtre.id}
              type="button"
              className={`${estils.filtre} ${filtresActius.includes(filtre.id) ? estils.filtreActiu : ""}`}
              onClick={() => alternaFiltre(filtre.id)}
              aria-pressed={filtresActius.includes(filtre.id)}
            >
              {filtre.text}
            </button>
          ))}
        </div>

        <div className={estils.llista}>
          {carregant && <p>Carregant receptes…</p>}

          {!carregant &&
            !error &&
            receptesFiltrades.map((recepta) => (
              <TargetaRecepta
                key={recepta.id}
                recepta={recepta}
                guardada={guardades.includes(recepta.id)}
                alternaGuardada={alternaGuardada}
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
