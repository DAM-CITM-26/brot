import { createContext, useContext } from "react";

export const BrotContext = createContext(null);

// Hook per llegir i modificar l'estat compartit de l'app des de qualsevol component
export function useBrot() {
  const context = useContext(BrotContext);
  if (!context) {
    throw new Error("useBrot s'ha d'utilitzar dins d'un BrotProvider");
  }
  return context;
}
