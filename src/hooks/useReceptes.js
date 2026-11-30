import { useState, useEffect } from "react";
import { obtenirReceptes, cercarReceptes } from "../services/receptesApi";

// Carrega la llista inicial o els resultats d'una cerca des de l'API
export function useReceptes(consulta) {
  const [receptes, setReceptes] = useState([]);
  const [carregant, setCarregant] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelat = false;

    async function carregar() {
      setCarregant(true);
      setError(null);

      try {
        const llista = consulta
          ? await cercarReceptes(consulta)
          : await obtenirReceptes();

        if (!cancelat) setReceptes(llista);
      } catch (e) {
        if (!cancelat) setError(e.message);
      } finally {
        if (!cancelat) setCarregant(false);
      }
    }

    carregar();

    return () => {
      cancelat = true;
    };
  }, [consulta, intento]);

  function reintentar() {
    setIntento((prev) => prev + 1);
  }

  return { receptes, carregant, error, reintentar };
}
