import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import { TAULES, obtenirTaula } from "../utils/objectius";
import { VITAMINES_PER_DEFECTE } from "../data/vitamines";
import { DATA_MINIMA, LIMITS, dataAvui, validarFormulari } from "../utils/validacions";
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

// Missatge d'error enllaçat al camp amb aria-describedby.
function MissatgeError({ id, error }) {
  if (!error) return null;
  return (
    <p id={id} className={estils.error}>
      <span className={estils.nomesLector}>Error: </span>
      {error}
    </p>
  );
}

// Camp amb etiqueta, ajuda i error associats. `children` rep les props d'accessibilitat
// que s'han d'escampar sobre el control (id, aria-*, onBlur).
function Camp({ id, etiqueta, obligatori = false, ajuda, error, alSortir, children }) {
  const idAjuda = ajuda ? `${id}-ajuda` : undefined;
  const idError = error ? `${id}-error` : undefined;
  const descripcio = [idAjuda, idError].filter(Boolean).join(" ") || undefined;

  return (
    <div className={estils.camp}>
      <label htmlFor={id}>
        {etiqueta}
        {obligatori && <span className={estils.obligatori}> (obligatori)</span>}
      </label>
      {ajuda && (
        <p id={idAjuda} className={estils.ajuda}>
          {ajuda}
        </p>
      )}
      {children({
        id,
        onBlur: alSortir,
        "aria-describedby": descripcio,
        "aria-invalid": error ? true : undefined,
        "aria-required": obligatori ? true : undefined,
      })}
      <MissatgeError id={idError} error={error} />
    </div>
  );
}

// Sí / No com a grup de ràdios (fieldset + legend), amb aspecte de xips.
function SiNo({ nom, etiqueta, valor, onCanviar, textSi = "Sí", idDescripcio }) {
  return (
    <fieldset className={estils.camp} aria-describedby={idDescripcio}>
      <legend>{etiqueta}</legend>
      <div className={estils.siNo}>
        <label className={estils.opcioXip}>
          <input type="radio" name={nom} checked={valor} onChange={() => onCanviar(true)} />
          <span className={estils.xip}>{textSi}</span>
        </label>
        <label className={estils.opcioXip}>
          <input type="radio" name={nom} checked={!valor} onChange={() => onCanviar(false)} />
          <span className={estils.xip}>No</span>
        </label>
      </div>
    </fieldset>
  );
}

export default function PantallaDadesPersonals() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const [tocats, setTocats] = useState({});
  const [intentat, setIntentat] = useState(false);
  const [estat, setEstat] = useState("");
  const resumRef = useRef(null);

  const triades = perfil.vitamines ?? VITAMINES_PER_DEFECTE;

  const taula = obtenirTaula(perfil);
  const teUter = taula === "A" || taula === "B";
  const fisiologic = perfil.fisiologic ?? {};

  const avui = dataAvui();
  const errors = validarFormulari(perfil, SUPLEMENTS, avui);
  const clausAmbError = Object.keys(errors);

  // Un error només es mostra quan el camp s'ha abandonat o s'ha intentat guardar.
  const tocar = (clau) => setTocats((anteriors) => ({ ...anteriors, [clau]: true }));
  const errorVisible = (clau) => (intentat || tocats[clau] ? errors[clau] : undefined);

  function canviarFisiologic(canvis) {
    const nou = { ...fisiologic, ...canvis };
    let avisEstat = "";
    // Regles de compatibilitat: peri/menopausa i menopausa no poden ser sí alhora
    if (canvis.menopausa) {
      if (fisiologic.perimenopausa) avisEstat = "Perimenopausa desmarcada: no pot coincidir amb la menopausa.";
      nou.perimenopausa = false;
    }
    if (canvis.perimenopausa) {
      if (fisiologic.menopausa) avisEstat = "Menopausa desmarcada: no pot coincidir amb la perimenopausa.";
      nou.menopausa = false;
    }
    setEstat(avisEstat);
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

  function enviar(esdeveniment) {
    esdeveniment.preventDefault();
    setIntentat(true);
    if (clausAmbError.length === 0) {
      navigate("/perfil");
      return;
    }
    // El resum es pinta després d'aquest render: hi portem el focus perquè es llegeixi.
    setTimeout(() => resumRef.current?.focus(), 0);
  }

  function anarAlCamp(esdeveniment, clau) {
    esdeveniment.preventDefault();
    document.getElementById(`camp-${clau}`)?.focus();
  }

  const errorConsentiment = errorVisible("consentiment");

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Dades personals" onTornar={() => navigate("/perfil")} />

      <form className={estils.formulari} onSubmit={enviar} noValidate aria-label="Dades personals">
        <p className={estils.intro}>
          Completa aquestes dades per contextualitzar el balanç setmanal orientatiu. Els camps
          marcats com a obligatoris cal omplir-los per guardar.
        </p>

        {/* Missatges d'estat per a lectors de pantalla (4.1.3) */}
        <p role="status" className={estils.nomesLector}>
          {estat}
        </p>

        {intentat && clausAmbError.length > 0 && (
          <div
            ref={resumRef}
            tabIndex={-1}
            role="group"
            aria-labelledby="resum-errors-titol"
            className={`${estils.avis} ${estils.resumErrors}`}
          >
            <strong id="resum-errors-titol">
              {clausAmbError.length === 1
                ? "Hi ha 1 error al formulari"
                : `Hi ha ${clausAmbError.length} errors al formulari`}
            </strong>
            <ul className={estils.llistaErrors}>
              {clausAmbError.map((clau) => (
                <li key={clau}>
                  <a href={`#camp-${clau}`} onClick={(e) => anarAlCamp(e, clau)}>
                    {errors[clau]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <h2 className={estils.subtitol}>Identificació</h2>

        <Camp id="camp-nom" etiqueta="Nom" obligatori error={errorVisible("nom")} alSortir={() => tocar("nom")}>
          {(props) => (
            <input
              {...props}
              className={estils.control}
              type="text"
              autoComplete="name"
              maxLength={80}
              value={perfil.nom ?? ""}
              onChange={(e) => actualitzarPerfil({ nom: e.target.value })}
            />
          )}
        </Camp>

        <Camp
          id="camp-correu"
          etiqueta="Correu electrònic"
          obligatori
          ajuda="Per exemple: nom@exemple.cat"
          error={errorVisible("correu")}
          alSortir={() => tocar("correu")}
        >
          {(props) => (
            <input
              {...props}
              className={estils.control}
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              maxLength={254}
              value={perfil.correu ?? ""}
              onChange={(e) => actualitzarPerfil({ correu: e.target.value })}
            />
          )}
        </Camp>

        <h2 className={estils.subtitol}>Dades demogràfiques</h2>

        <Camp
          id="camp-naixement"
          etiqueta="Data de naixement"
          error={errorVisible("naixement")}
          alSortir={() => tocar("naixement")}
        >
          {(props) => (
            <input
              {...props}
              className={estils.control}
              type="date"
              autoComplete="bday"
              min={DATA_MINIMA}
              max={avui}
              value={perfil.naixement ?? ""}
              onChange={(e) => actualitzarPerfil({ naixement: e.target.value })}
            />
          )}
        </Camp>

        <div className={estils.fila}>
          <Camp
            id="camp-pes"
            etiqueta="Pes (kg)"
            error={errorVisible("pes")}
            alSortir={() => tocar("pes")}
          >
            {(props) => (
              <span className={estils.ambUnitat}>
                <input
                  {...props}
                  className={estils.control}
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  min={LIMITS.pes.min}
                  max={LIMITS.pes.max}
                  value={perfil.pes ?? ""}
                  onChange={(e) => actualitzarPerfil({ pes: e.target.value })}
                />
                <span aria-hidden="true">kg</span>
              </span>
            )}
          </Camp>

          <Camp
            id="camp-alcada"
            etiqueta="Alçada (cm)"
            error={errorVisible("alcada")}
            alSortir={() => tocar("alcada")}
          >
            {(props) => (
              <span className={estils.ambUnitat}>
                <input
                  {...props}
                  className={estils.control}
                  type="number"
                  inputMode="numeric"
                  min={LIMITS.alcada.min}
                  max={LIMITS.alcada.max}
                  value={perfil.alcada ?? ""}
                  onChange={(e) => actualitzarPerfil({ alcada: e.target.value })}
                />
                <span aria-hidden="true">cm</span>
              </span>
            )}
          </Camp>
        </div>

        <h2 className={estils.subtitol}>Bloc fisiològic</h2>

        <Camp id="camp-taula" etiqueta="Perfil">
          {(props) => (
            <select
              {...props}
              className={estils.control}
              value={taula}
              onChange={(e) => actualitzarPerfil({ taula: e.target.value })}
            >
              {TAULES.map((opcio) => (
                <option key={opcio.id} value={opcio.id}>{opcio.nom}</option>
              ))}
            </select>
          )}
        </Camp>

        {teUter && (
          <>
            <SiNo
              nom="embaras"
              etiqueta="Embaràs"
              valor={Boolean(fisiologic.embaras)}
              onCanviar={(valor) => canviarFisiologic({ embaras: valor })}
            />
            {fisiologic.embaras && (
              <Camp id="camp-trimestre" etiqueta="Trimestre">
                {(props) => (
                  <select
                    {...props}
                    className={estils.control}
                    value={fisiologic.trimestre ?? "1"}
                    onChange={(e) => canviarFisiologic({ trimestre: e.target.value })}
                  >
                    <option value="1">1r trimestre</option>
                    <option value="2">2n trimestre</option>
                    <option value="3">3r trimestre</option>
                  </select>
                )}
              </Camp>
            )}
            <SiNo
              nom="lactancia"
              etiqueta="Lactància"
              valor={Boolean(fisiologic.lactancia)}
              onCanviar={(valor) => canviarFisiologic({ lactancia: valor })}
            />
            <SiNo
              nom="perimenopausa"
              etiqueta="Perimenopausa"
              idDescripcio="regles-compatibilitat"
              valor={Boolean(fisiologic.perimenopausa)}
              onCanviar={(valor) => canviarFisiologic({ perimenopausa: valor })}
            />
            <SiNo
              nom="menopausa"
              etiqueta="Menopausa (≥12 mesos sense regla)"
              idDescripcio="regles-compatibilitat"
              valor={Boolean(fisiologic.menopausa)}
              onCanviar={(valor) => canviarFisiologic({ menopausa: valor })}
            />

            <div className={estils.avis} role="note">
              <strong>Regles de compatibilitat</strong>
              <p id="regles-compatibilitat" className={estils.ajuda}>
                Perimenopausa i menopausa no poden ser sí alhora. Embaràs i
                lactància sí que poden coincidir.
              </p>
            </div>
          </>
        )}

        <h2 className={estils.subtitol}>Suplements</h2>
        {SUPLEMENTS.map((suplement) => {
          const pren = triades.includes(suplement.id);
          const clauDosi = `dosi-${suplement.id}`;
          return (
            <div key={suplement.id} className={estils.formulari}>
              <SiNo
                nom={`suplement-${suplement.id}`}
                etiqueta={suplement.nom}
                valor={pren}
                onCanviar={(valor) => canviarSuplement(suplement.id, valor)}
              />
              {pren && (
                <Camp id={`camp-frequencia-${suplement.id}`} etiqueta={`Freqüència de ${suplement.nom}`}>
                  {(props) => (
                    <select
                      {...props}
                      className={estils.control}
                      value={perfil.frequencies?.[suplement.id] ?? "setmanal"}
                      onChange={(e) => canviarFrequencia(suplement.id, e.target.value)}
                    >
                      <option value="setmanal">Setmanal</option>
                      <option value="diaria">Diària</option>
                    </select>
                  )}
                </Camp>
              )}
              <Camp
                id={`camp-${clauDosi}`}
                etiqueta={`Dosi de ${suplement.dosi}, en ${suplement.unitat} (si prens)`}
                error={errorVisible(clauDosi)}
                alSortir={() => tocar(clauDosi)}
              >
                {(props) => (
                  <span className={estils.ambUnitat}>
                    <input
                      {...props}
                      className={estils.control}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      value={perfil.dosis?.[suplement.id] ?? ""}
                      onChange={(e) => canviarDosi(suplement.id, e.target.value)}
                    />
                    <span aria-hidden="true">{suplement.unitat}</span>
                  </span>
                )}
              </Camp>
            </div>
          );
        })}

        <h2 id="titol-allergies" className={estils.subtitol}>Al·lèrgies i intoleràncies</h2>
        <p id="ajuda-allergies" className={estils.ajuda}>Selecciona totes les que corresponguin</p>
        <div
          role="group"
          aria-labelledby="titol-allergies"
          aria-describedby="ajuda-allergies"
          className={estils.opcions}
        >
          {ALLERGIES.map((nom) => (
            <label key={nom} className={estils.opcioXip}>
              <input
                type="checkbox"
                checked={allergies.includes(nom)}
                onChange={() => alternarAllergia(nom)}
              />
              <span className={estils.xip}>{nom}</span>
            </label>
          ))}
        </div>

        <h2 className={estils.subtitol}>Consentiment i avís</h2>

        <div className={estils.grup} role="group" aria-labelledby="titol-consentiment">
          <strong id="titol-consentiment" className={estils.legend}>
            Consentiment explícit<span className={estils.obligatori}> (obligatori)</span>
          </strong>
          <label className={estils.casella}>
            <input
              id="camp-consentiment"
              type="checkbox"
              checked={Boolean(perfil.consentiment)}
              onChange={(e) => actualitzarPerfil({ consentiment: e.target.checked })}
              onBlur={() => tocar("consentiment")}
              aria-required="true"
              aria-invalid={errorConsentiment ? true : undefined}
              aria-describedby={errorConsentiment ? "camp-consentiment-error" : undefined}
            />
            <span>
              Accepto que les dades de salut es tractin per personalitzar el balanç
              setmanal orientatiu. Entenc que aquesta eina no és diagnòstica i no
              substitueix l'avaluació professional.
            </span>
          </label>
          <MissatgeError id="camp-consentiment-error" error={errorConsentiment} />
        </div>

        <div className={estils.avis} role="note">
          <strong>Avís orientatiu</strong>
          <p className={estils.ajuda}>
            El balanç és orientatiu. Les DRV varien per sexe, edat, embaràs,
            lactància i altres factors. Si tens dubtes, consulta un professional
            de la salut.
          </p>
        </div>

        <button type="submit" className={estils.guardar}>
          Guardar dades
        </button>
      </form>
    </div>
  );
}