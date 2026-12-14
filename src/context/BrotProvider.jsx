import { BrotContext } from "./BrotContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { obtenirDataAvui } from "../utils/dates";

const PERFIL_INICIAL = {
  sexe: "altre",
  situacio: "cap",
};

// Proveïdor global amb l'estat compartit i persistència a localStorage
export function BrotProvider({ children }) {
  const [guardades, setGuardades] = useLocalStorage("brot_guardades", []);
  const [registres, setRegistres] = useLocalStorage("brot_registres", []);
  const [perfil, setPerfil] = useLocalStorage("brot_perfil", PERFIL_INICIAL);
  // { "2026-12-07": ["b12"] }  (la clau és el dilluns de cada setmana)
  const [vitaminesPreses, setVitaminesPreses] = useLocalStorage("brot_vitamines", {});

  function alternaGuardada(id) {
    setGuardades((actuals) =>
      actuals.includes(id)
        ? actuals.filter((guardadaId) => guardadaId !== id)
        : [...actuals, id]
    );
  }

  function afegirRegistre(recepta, racions = 1, data = obtenirDataAvui()) {
    const nouRegistre = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      data,
      idRecepta: recepta.id,
      nom: recepta.nom,
      imatge: recepta.imatge,
      origen: recepta.origen,
      minuts: recepta.minutsTotals ?? recepta.minuts ?? null,
      racions,
      nutrients: recepta.nutrients ?? {},
      fontIode: Boolean(recepta.fontIode),
    };

    setRegistres((actuals) => [nouRegistre, ...actuals]);
  }

  function eliminarRegistre(idRegistre) {
    setRegistres((actuals) =>
      actuals.filter((registre) => registre.id !== idRegistre)
    );
  }

  function actualitzarPerfil(nouPerfil) {
    setPerfil((actual) => ({ ...actual, ...nouPerfil }));
  }

  function alternaVitamina(setmana, id) {
    setVitaminesPreses((actuals) => {
      const preses = actuals[setmana] ?? [];
      const noves = preses.includes(id)
        ? preses.filter((presa) => presa !== id)
        : [...preses, id];
      return { ...actuals, [setmana]: noves };
    });
  }

  const valor = {
    guardades,
    alternaGuardada,
    registres,
    afegirRegistre,
    eliminarRegistre,
    perfil,
    actualitzarPerfil,
    vitaminesPreses,
    alternaVitamina,
  };

  return <BrotContext.Provider value={valor}>{children}</BrotContext.Provider>;
}
