import { BrotContext } from "./BrotContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { obtenirDataAvui } from "../utils/dates";

const PERFIL_INICIAL = {
  sexe: "altre",
  situacio: "cap",
};

// Proveïdor global amb l'estat compartit i persistència a localStorage
export function BrotProvider({ children }) {
  const [receptesGuardades, setReceptesGuardades] = useLocalStorage("brot_receptes_guardades", []);
  const [registres, setRegistres] = useLocalStorage("brot_registres", []);
  const [perfil, setPerfil] = useLocalStorage("brot_perfil", PERFIL_INICIAL);
  // { "2026-12-07": ["b12"] }  (la clau és el dilluns de cada setmana)
  const [vitaminesPreses, setVitaminesPreses] = useLocalStorage("brot_vitamines", {});

  const guardades = receptesGuardades.map((recepta) => recepta.id);

  function alternaGuardada(recepta) {
    const { id, nom, imatge, origen, racions } = recepta;
    const minuts = recepta.minutsTotals ?? recepta.minuts ?? null;

    setReceptesGuardades((actuals) =>
      actuals.some((guardada) => guardada.id === id)
        ? actuals.filter((guardada) => guardada.id !== id)
        : [...actuals, { id, nom, imatge, origen, minuts, racions }]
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
    receptesGuardades,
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
