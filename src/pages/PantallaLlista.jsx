import { useNavigate, useParams } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import TargetaRecepta from "../components/TargetaRecepta";
import { useBrot } from "../context/BrotContext";
import { useReceptes } from "../hooks/useReceptes";
import estils from "./PantallaGuardades.module.css";

export default function PantallaLlista() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { perfil, actualitzarPerfil, guardades } = useBrot();
  const { receptes } = useReceptes("");
  const llistes = perfil.llistes ?? [];
  const llista = llistes.find((actual) => actual.id === id);

  const disponibles = [
    ...(perfil.receptesPropies ?? []),
    ...receptes.filter((recepta) => guardades.includes(recepta.id)),
  ].filter((recepta) => !llista?.receptes.some((afegida) => afegida.id === recepta.id));

  function canviarReceptes(noves) {
    actualitzarPerfil({
      llistes: llistes.map((actual) => (actual.id === id ? { ...actual, receptes: noves } : actual)),
    });
  }

  function afegir(recepta) {
    const { nom, imatge, origen, minuts, racions } = recepta;
    canviarReceptes([...llista.receptes, { id: recepta.id, nom, imatge, origen, minuts, racions }]);
  }

  function treure(idRecepta) {
    canviarReceptes(llista.receptes.filter((recepta) => recepta.id !== idRecepta));
  }

  function eliminarLlista() {
    if (!window.confirm(`Vols eliminar la llista "${llista.nom}"?`)) return;
    actualitzarPerfil({ llistes: llistes.filter((actual) => actual.id !== id) });
    navigate("/perfil");
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text={llista ? llista.nom : "Llista"} onTornar={() => navigate("/perfil")} />

      {!llista && <p>Aquesta llista no existeix.</p>}

      {llista && (
        <>
          {llista.receptes.length === 0 && <p>Aquesta llista encara no té receptes.</p>}

          {llista.receptes.map((recepta) => (
            <div key={recepta.id} className={estils.propia}>
              <TargetaRecepta recepta={recepta} nomesLectura />
              <button type="button" className={estils.eliminar} onClick={() => treure(recepta.id)}>
                Treure de la llista
              </button>
            </div>
          ))}

          <h2 className={estils.subtitol}>Afegir receptes</h2>
          {disponibles.length === 0 && (
            <p>Guarda o crea receptes per poder-les afegir aquí.</p>
          )}
          {disponibles.map((recepta) => (
            <div key={recepta.id} className={estils.propia}>
              <TargetaRecepta recepta={recepta} nomesLectura />
              <button type="button" className={estils.eliminar} onClick={() => afegir(recepta)}>
                + Afegir a la llista
              </button>
            </div>
          ))}

          <button type="button" className={estils.eliminarLlista} onClick={eliminarLlista}>
            Eliminar llista
          </button>
        </>
      )}
    </div>
  );
}
