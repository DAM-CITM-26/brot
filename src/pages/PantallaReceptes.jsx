import { useState, useEffect } from "react";
import Pantalla from "../components/Pantalla";
import TargetaRecepta from "../components/TargetaRecepta";
import PantallaDetallRecepta from "./PantallaDetallRecepta";
import { getReceptes } from "../data/receptes";
import { obtenirReceptes, cercarReceptes } from "../services/receptesApi";
import { FILTRES, filtrarReceptes } from "../utils/filtreReceptes";
 
export default function PantallaReceptes({ guardades, alternaGuardada }) {
  const [cerca, setCerca] = useState("");       // lo que hay escrito en el cuadro
  const [consulta, setConsulta] = useState(""); // lo que se envió con Enter ("" = lista inicial)
  const [filtresActius, setFiltresActius] = useState([]);
  // `clau` indica a qué consulta corresponde la lista
  const [resultats, setResultats] = useState({ clau: null, llista: [], error: false });
  const [seleccionada, setSeleccionada] = useState(null);
 
  useEffect(() => {
    const controller = new AbortController();
    const cercantApi = consulta !== "";
 
    const peticio = cercantApi
      ? cercarReceptes(consulta, controller.signal)
      : obtenirReceptes();
 
    peticio
      .then((llista) => {
        if (!controller.signal.aborted) {
          setResultats({ clau: consulta, llista, error: false });
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return; // la hemos cancelado nosotros
        console.error(error);
        setResultats(
          cercantApi
            ? { clau: consulta, llista: [], error: true }
            : { clau: "", llista: getReceptes(), error: false } // plan B local
        );
      });
 
    // Si se envía otra búsqueda mientras esta carga, cancelamos la anterior
    return () => controller.abort();
  }, [consulta]);
 
  const enviaCerca = () => setConsulta(cerca.trim().toLowerCase());
 
  const canviaText = (e) => {
    setCerca(e.target.value);
    // Si se borra el texto (también con la X del buscador), volvemos a la lista inicial
    if (e.target.value === "") setConsulta("");
  };
 
  const alternaFiltre = (id) => {
    setFiltresActius((actius) =>
      actius.includes(id) ? actius.filter((f) => f !== id) : [...actius, id]
    );
  };
 
  // Mientras la lista no corresponde a la consulta enviada, estamos cargando
  const carregant = resultats.clau !== consulta;
 
  // El nombre ya lo filtra la API, aquí solo aplicamos los filtros de los botones
  const receptesFiltrades = filtrarReceptes(resultats.llista, "", filtresActius);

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
        <label className="buscador">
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
        </label>
 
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
            receptesFiltrades.map((r) => (
              <TargetaRecepta
                key={r.id}
                recepta={r}
                guardada={guardades.includes(r.id)}
                alternaGuardada={alternaGuardada}
                onObrir={() => setSeleccionada(r)}
              />
            ))}
 
          {!carregant && resultats.error && (
            <p>No s'ha pogut fer la cerca. Torna-ho a provar.</p>
          )}
 
          {!carregant && !resultats.error && receptesFiltrades.length === 0 && (
            <p>No s'ha trobat cap recepta.</p>
          )}
        </div>
      </div>
    </Pantalla>
  );
}
 