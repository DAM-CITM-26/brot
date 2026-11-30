import { useState } from "react";

// Guarda els ids de les receptes marcades com a favorites
export function useGuardades() {
  const [guardades, setGuardades] = useState([]);

  function alternaGuardada(id) {
    setGuardades((actuals) =>
      actuals.includes(id)
        ? actuals.filter((g) => g !== id)
        : [...actuals, id]
    );
  }

  return { guardades, alternaGuardada };
}
