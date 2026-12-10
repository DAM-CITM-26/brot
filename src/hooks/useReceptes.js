import { useState, useEffect } from "react";
import { obtenirReceptes, cercarReceptes } from "../data/api";

// Carrega la llista inicial o els resultats d'una cerca des de l'API
export function useReceptes(consulta) {
  const [receptes, setReceptes] = useState([]);
  const [carregant, setCarregant] = useState(true);
  const [error, setError] = useState(null);
  const [intent, setIntent] = useState(0);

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
      } catch (errorApi) {
        if (!cancelat) setError(errorApi.message);
      } finally {
        if (!cancelat) setCarregant(false);
      }
    }

    carregar();

    return () => {
      cancelat = true;
    };
  }, [consulta, intent]);

  function reintentar() {
    setIntent((anterior) => anterior + 1);
  }

  return { receptes, carregant, error, reintentar };
}
