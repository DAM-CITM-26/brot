import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import { TAULES, obtenirTaula } from "../utils/objectius";
import { VITAMINES_PER_DEFECTE } from "../data/vitamines";
import estils from "./PantallaDadesPersonals.module.css";

const ALLERGIES = ["Gluten", "Soja", "Fruits secs", "Sèsam", "Cacauets", "Altres"];

const SUPLEMENTS = [
  { id: "ferro", nom: "Ferro", dosi: "ferro", unitat: "mg/dia" },
  { id: "b12", nom: "Vitamina B12", dosi: "B12", unitat: "mcg/dia" },
  { id: "vitaminaD", nom: "Vitamina D", dosi: "D", unitat: "mcg/dia" },
  { id: "omega3", nom: "Omega-3 d'algues", dosi: "omega-3", unitat: "mg/dia" },
  { id: "iode", nom: "Iode", dosi: "iode", unitat: "mcg/dia" },
];

// Converteix les respostes del bloc fisiològic en la situació que fan servir els objectius.
// La menstruació no es registra a l'app. Si hi ha embaràs i lactància alhora,
// objectius.js ho llegeix directament de `fisiologic` i es queda amb el valor més alt.
function calcularSituacio(respostes) {
  if (respostes.embaras) return ["1", "2", "3"].includes(String(respostes.trimestre)) ? `embaras${respostes.trimestre}` : "embaras1";
  if (respostes.lactancia) return "lactancia";
  if (respostes.menopausa) return "menopausia";
  if (respostes.perimenopausa) return "premenopausia";
  return "cap";
}

function SiNo({ etiqueta, valor, onCanviar, textSi = "Sí" }) {
  return (
    <div className={estils.camp}>
      {etiqueta}
      <div className={estils.siNo}>
        <button
          type="button"
          className={valor ? `${estils.xip} ${estils.xipActiu}` : estils.xip}
          aria-pressed={valor}
          onClick={() => onCanviar(true)}
        >
          {textSi}
        </button>
        <button
          type="button"
          className={!valor ? `${estils.xip} ${estils.xipActiu}` : estils.xip}
          aria-pressed={!valor}
          onClick={() => onCanviar(false)}
        >
          No
        </button>
      </div>
    </div>
  );
}

export default function PantallaDadesPersonals() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const triades = perfil.vitamines ?? VITAMINES_PER_DEFECTE;

  const taula = obtenirTaula(perfil);
  const teUter = taula === "A" || taula === "B";
  const fisiologic = perfil.fisiologic ?? {};

  function canviarFisiologic(canvis) {
    const nou = { ...fisiologic, ...canvis };
    // Regles de compatibilitat: peri/menopausa i menopausa no poden ser sí alhora
    if (canvis.menopausa) nou.perimenopausa = false;
    if (canvis.perimenopausa) nou.menopausa = false;
    actualitzarPerfil({ fisiologic: nou, situacio: calcularSituacio(nou) });
  }

  function canviarSuplement(id, pren) {
    const sense = triades.filter((triada) => triada !== id);
    actualitzarPerfil({ vitamines: pren ? [...sense, id] : sense });
  }

  function canviarDosi(id, valor) {
    actualitzarPerfil({ dosis: { ...perfil.dosis, [id]: valor } });
  }

  function canviarFrequencia(id, frequencia) {
    actualitzarPerfil({ frequencies: { ...perfil.frequencies, [id]: frequencia } });
  }

  const allergies = perfil.allergies ?? [];

  function alternarAllergia(nom) {
    actualitzarPerfil({
      allergies: allergies.includes(nom)
        ? allergies.filter((allergia) => allergia !== nom)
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
            {TAULES.map((opcio) => (
              <option key={opcio.id} value={opcio.id}>{opcio.nom}</option>
            ))}
          </select>
        </label>

        {teUter && (
          <>
            <SiNo
              etiqueta="Embaràs"
              valor={Boolean(fisiologic.embaras)}
              onCanviar={(valor) => canviarFisiologic({ embaras: valor })}
            />
            {fisiologic.embaras && (
              <label className={estils.camp}>
                Trimestre
                <select
                  value={fisiologic.trimestre ?? "1"}
                  onChange={(e) => canviarFisiologic({ trimestre: e.target.value })}
                >
                  <option value="1">1r trimestre</option>
                  <option value="2">2n trimestre</option>
                  <option value="3">3r trimestre</option>
                </select>
              </label>
            )}
            <SiNo
              etiqueta="Lactància"
              valor={Boolean(fisiologic.lactancia)}
              onCanviar={(valor) => canviarFisiologic({ lactancia: valor })}
            />
            <SiNo
              etiqueta="Perimenopausa"
              valor={Boolean(fisiologic.perimenopausa)}
              onCanviar={(valor) => canviarFisiologic({ perimenopausa: valor })}
            />
            <SiNo
              etiqueta="Menopausa (≥12 mesos sense regla)"
              valor={Boolean(fisiologic.menopausa)}
              onCanviar={(valor) => canviarFisiologic({ menopausa: valor })}
            />

            <div className={estils.avis}>
              <strong>Regles de compatibilitat</strong>
              <p className={estils.ajuda}>
                Perimenopausa i menopausa no poden ser sí alhora. Embaràs i
                lactància sí que poden coincidir.
              </p>
            </div>
          </>
        )}

        <h2 className={estils.subtitol}>Suplements</h2>
        {SUPLEMENTS.map((suplement) => {
          const pren = triades.includes(suplement.id);
          return (
            <div key={suplement.id} className={estils.formulari}>
              <SiNo
                etiqueta={suplement.nom}
                valor={pren}
                onCanviar={(valor) => canviarSuplement(suplement.id, valor)}
              />
              {pren && (
                <label className={estils.camp}>
                  Freqüència
                  <select
                    value={perfil.frequencies?.[suplement.id] ?? "setmanal"}
                    onChange={(e) => canviarFrequencia(suplement.id, e.target.value)}
                  >
                    <option value="setmanal">Setmanal</option>
                    <option value="diaria">Diària</option>
                  </select>
                </label>
              )}
              <label className={estils.camp}>
                Dosi de {suplement.dosi} (si prens)
                <span className={estils.ambUnitat}>
                  <input
                    type="number"
                    min="0"
                    value={perfil.dosis?.[suplement.id] ?? ""}
                    onChange={(e) => canviarDosi(suplement.id, e.target.value)}
                  />
                  {suplement.unitat}
                </span>
              </label>
            </div>
          );
        })}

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
