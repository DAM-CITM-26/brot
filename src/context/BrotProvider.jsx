import { BrotContext } from "./BrotContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

const PERFIL_INICIAL = {
  sexe: "altre",
  situacio: "cap",
};

// Retorna la data local d'avui en format YYYY-MM-DD
function obtenirDataAvui() {
  const avui = new Date();
  const any = avui.getFullYear();
  const mes = String(avui.getMonth() + 1).padStart(2, "0");
  const dia = String(avui.getDate()).padStart(2, "0");
  return `${any}-${mes}-${dia}`;
}

// Proveïdor global amb l'estat compartit i persistència a localStorage
export function BrotProvider({ children }) {
  const [guardades, setGuardades] = useLocalStorage("brot_guardades", []);
  const [registres, setRegistres] = useLocalStorage("brot_registres", []);
  const [perfil, setPerfil] = useLocalStorage("brot_perfil", PERFIL_INICIAL);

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

  const valor = {
    guardades,
    alternaGuardada,
    registres,
    afegirRegistre,
    eliminarRegistre,
    perfil,
    actualitzarPerfil,
  };

  return <BrotContext.Provider value={valor}>{children}</BrotContext.Provider>;
}
