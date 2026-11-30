import { useState } from "react";

// Controla el comptador de racions al detall d'una recepta (mínim 1)
export function useRacions(inicials = 1) {
  const [racions, setRacions] = useState(inicials);

  function sumar() {
    setRacions((actuals) => actuals + 1);
  }

  function restar() {
    setRacions((actuals) => (actuals > 1 ? actuals - 1 : 1));
  }

  return { racions, sumar, restar };
}
