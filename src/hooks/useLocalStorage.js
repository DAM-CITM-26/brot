import { useState, useEffect } from "react";

// Hook que sincronitza un estat de React amb localStorage
export function useLocalStorage(clau, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardat = window.localStorage.getItem(clau);
      return guardat !== null ? JSON.parse(guardat) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(clau, JSON.stringify(valor));
    } catch {
      // Si localStorage no està disponible o és ple, mantenim l'estat en memòria
    }
  }, [clau, valor]);

  return [valor, setValor];
}
