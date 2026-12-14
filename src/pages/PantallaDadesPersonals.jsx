import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import { SITUACIONS, TAULES, obtenirTaula } from "../utils/objectius";
import { VITAMINES, VITAMINES_PER_DEFECTE } from "../data/vitamines";
import estils from "./PantallaDadesPersonals.module.css";

const ALLERGIES = ["Gluten", "Soja", "Fruits secs", "Sèsam", "Cacauets", "Altres"];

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

  const allergies = perfil.allergies ?? [];

  function alternarAllergia(nom) {
    actualitzarPerfil({
      allergies: allergies.includes(nom)
        ? allergies.filter((a) => a !== nom)
        : [...allergies, nom],
    });
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Dades personals" onTornar={() => navigate("/perfil")} />

      <div className={estils.formulari}>
        <p className={estils.intro}>
          Completa aquestes dades per contextualitzar el balanç setmanal orientatiu.
        </p>

        <h2 className={estils.subtitol}>Identificació</h2>

        <label className={estils.camp}>
          Nom
          <input
            type="text"
            value={perfil.nom ?? ""}
            onChange={(e) => actualitzarPerfil({ nom: e.target.value })}
          />
        </label>

        <label className={estils.camp}>
          Correu electrònic
          <input
            type="email"
            value={perfil.correu ?? ""}
            onChange={(e) => actualitzarPerfil({ correu: e.target.value })}
          />
        </label>

        <h2 className={estils.subtitol}>Dades demogràfiques</h2>

        <label className={estils.camp}>
          Data de naixement
          <input
            type="date"
            value={perfil.naixement ?? ""}
            onChange={(e) => actualitzarPerfil({ naixement: e.target.value })}
          />
        </label>

        <div className={estils.fila}>
          <label className={estils.camp}>
            Pes
            <span className={estils.ambUnitat}>
              <input
                type="number"
                min="30"
                max="250"
                value={perfil.pes ?? ""}
                onChange={(e) => actualitzarPerfil({ pes: e.target.value })}
              />
              kg
            </span>
          </label>

          <label className={estils.camp}>
            Alçada
            <span className={estils.ambUnitat}>
              <input
                type="number"
                min="100"
                max="250"
                value={perfil.alcada ?? ""}
                onChange={(e) => actualitzarPerfil({ alcada: e.target.value })}
              />
              cm
            </span>
          </label>
        </div>

        <h2 className={estils.subtitol}>Bloc fisiològic</h2>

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

        <h2 className={estils.subtitol}>Al·lèrgies i intoleràncies</h2>
        <p className={estils.ajuda}>Selecciona totes les que corresponguin</p>
        <div className={estils.opcions}>
          {ALLERGIES.map((nom) => (
            <button
              key={nom}
              type="button"
              className={allergies.includes(nom) ? `${estils.xip} ${estils.xipActiu}` : estils.xip}
              aria-pressed={allergies.includes(nom)}
              onClick={() => alternarAllergia(nom)}
            >
              {nom}
            </button>
          ))}
        </div>

        <h2 className={estils.subtitol}>Consentiment i avís</h2>

        <div className={estils.grup}>
          <strong>Consentiment explícit</strong>
          <p className={estils.ajuda}>
            Accepto que les dades de salut es tractin per personalitzar el balanç
            setmanal orientatiu. Entenc que aquesta eina no és diagnòstica i no
            substitueix l'avaluació professional.
          </p>
          <label className={estils.camp}>
            <select
              aria-label="Consentiment explícit"
              value={perfil.consentiment ? "si" : "no"}
              onChange={(e) => actualitzarPerfil({ consentiment: e.target.value === "si" })}
            >
              <option value="no">No accepto</option>
              <option value="si">Accepto</option>
            </select>
          </label>
        </div>

        <div className={estils.avis}>
          <strong>Avís orientatiu</strong>
          <p className={estils.ajuda}>
            El balanç és orientatiu. Les DRV varien per sexe, edat, embaràs,
            lactància i altres factors. Si tens dubtes, consulta un professional
            de la salut.
          </p>
        </div>

        <button type="button" className={estils.guardar} onClick={() => navigate("/perfil")}>
          Guardar dades
        </button>
      </div>
    </div>
  );
}
