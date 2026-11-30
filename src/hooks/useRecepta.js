import { useState, useEffect } from "react";
import { obtenirDetallRecepta } from "../services/receptesApi";

// Carrega el detall complet d'una recepta concreta a partir del seu id
export function useRecepta(id) {
  const [recepta, setRecepta] = useState(null);
  const [carregant, setCarregant] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelat = false;

    async function carregar() {
      setCarregant(true);
      setError(null);

      try {
        const detall = await obtenirDetallRecepta(id);
        if (!cancelat) setRecepta(detall);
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
  }, [id, intento]);

  function reintentar() {
    setIntento((prev) => prev + 1);
  }

  return { recepta, carregant, error, reintentar };
}
