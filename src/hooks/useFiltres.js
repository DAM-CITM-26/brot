import { useState } from "react";

// Gestiona els botons de filtre activats a la llista de receptes
export function useFiltres() {
  const [filtresActius, setFiltresActius] = useState([]);

  function alternaFiltre(id) {
    setFiltresActius((actius) =>
      actius.includes(id)
        ? actius.filter((f) => f !== id)
        : [...actius, id]
    );
  }

  return { filtresActius, alternaFiltre };
}
