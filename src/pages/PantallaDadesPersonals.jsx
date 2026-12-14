import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import { SITUACIONS, TAULES, obtenirTaula } from "../utils/objectius";
import { VITAMINES, VITAMINES_PER_DEFECTE } from "../data/vitamines";
import estils from "./PantallaDadesPersonals.module.css";

export default function PantallaDadesPersonals() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const triades = perfil.vitamines ?? VITAMINES_PER_DEFECTE;

  const taula = obtenirTaula(perfil);

  function canviarFrequencia(id, frequencia) {
    actualitzarPerfil({ frequencies: { ...perfil.frequencies, [id]: frequencia } });
  }

  function alternar(id) {
    const vitamines = triades.includes(id)
      ? triades.filter((triada) => triada !== id)
      : [...triades, id];
    actualitzarPerfil({ vitamines });
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Dades personals" onTornar={() => navigate("/perfil")} />

      <div className={estils.formulari}>
        <label className={estils.camp}>
          Nom
          <input
            type="text"
            value={perfil.nom ?? ""}
            onChange={(e) => actualitzarPerfil({ nom: e.target.value })}
          />
        </label>

        <label className={estils.camp}>
          Correu
          <input
            type="email"
            value={perfil.correu ?? ""}
            onChange={(e) => actualitzarPerfil({ correu: e.target.value })}
          />
        </label>

        <label className={estils.camp}>
          Perfil
          <select value={taula} onChange={(e) => actualitzarPerfil({ taula: e.target.value })}>
            {TAULES.map((t) => (
              <option key={t.id} value={t.id}>{t.nom}</option>
            ))}
          </select>
        </label>

        {(taula === "A" || taula === "B") && (
          <label className={estils.camp}>
            Situació
            <select value={perfil.situacio} onChange={(e) => actualitzarPerfil({ situacio: e.target.value })}>
              {SITUACIONS.map((s) => (
                <option key={s.id} value={s.id}>{s.nom}</option>
              ))}
            </select>
          </label>
        )}

        <label className={estils.camp}>
          Pes (kg)
          <input
            type="number"
            min="30"
            max="250"
            value={perfil.pes ?? ""}
            onChange={(e) => actualitzarPerfil({ pes: e.target.value })}
          />
        </label>

        <fieldset className={estils.grup}>
          <legend>Suplements que vull controlar</legend>
          {VITAMINES.map((vitamina) => (
            <div key={vitamina.id} className={estils.opcio}>
              <label>
                <input
                  type="checkbox"
                  checked={triades.includes(vitamina.id)}
                  onChange={() => alternar(vitamina.id)}
                />{" "}
                {vitamina.nom}
              </label>
              <select
                aria-label={`Freqüència de ${vitamina.nom}`}
                value={perfil.frequencies?.[vitamina.id] ?? "setmanal"}
                onChange={(e) => canviarFrequencia(vitamina.id, e.target.value)}
              >
                <option value="setmanal">Setmanal</option>
                <option value="diaria">Diària</option>
              </select>
            </div>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
