import { useState, useEffect } from "react";
import { obtenirDetallRecepta } from "../services/receptesApi";
import "./PantallaDetallRecepta.css";

const TEXT_ORIGEN = {
  app: "DE L'APP",
  meves: "MEVES",
  comunitat: "COMUNITAT",
};

const MIN_RACIONS = 1;
const MAX_RACIONS = 12;

function formatarQuantitat(valor) {
  if (!Number.isFinite(valor)) return "";
  if (valor >= 100) return String(Math.round(valor));
  const arrodonit = Math.round(valor * 10) / 10;
  return String(arrodonit).replace(".", ",");
}

function IconaTornar() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function IconaImatge() {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function IconaMenys() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function IconaMes() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="12" y1="8" x2="12" y2="16" />
    </svg>
  );
}

function IconaInfo() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function IconaCalendari() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function IconaGuardar({ plena }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill={plena ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ContingutDetall({ detall, recepta, guardada, alternaGuardada, onAfegirDia }) {
  const racionsBase = detall.racions || 1;
  const [racions, setRacions] = useState(racionsBase);
  const factor = racions / racionsBase;

  const { minutsPreparacio: prep, minutsCoccio: coccio } = detall;
  const total = detall.minutsTotals || detall.minuts || recepta.minuts;

  const ingredients = detall.ingredients ?? [];
  const passos = detall.passos ?? [];
  const nutricio = detall.nutricio ?? { proteines: 0, hidrats: 0, fibra: 0 };
  const allergens = detall.allergens ?? [];

  const textAllergens =
    allergens.length === 0
      ? detall.notaAllergens || "Cap al·lergen declarat."
      : `Conté: ${allergens.join(", ")}.`;

  return (
    <>
      <h1 className="detall-titol">{detall.nom}</h1>

      {detall.descripcio && <p className="detall-descripcio">{detall.descripcio}</p>}

      <div className="detall-temps">
        {prep != null && <span className="detall-pill">Preparació: {prep} min</span>}
        {coccio != null && <span className="detall-pill">Cocció: {coccio} min</span>}
        {prep == null && coccio == null && total && (
          <span className="detall-pill">Temps total: {total} min</span>
        )}
      </div>

      {/* racions */}
      <div className="detall-racions">
        <span className="detall-racions-etiqueta">Racions</span>
        <div className="detall-racions-control">
          <button
            type="button"
            className="detall-racions-boto"
            onClick={() => setRacions((r) => Math.max(MIN_RACIONS, r - 1))}
            disabled={racions <= MIN_RACIONS}
            aria-label="Reduir una ració"
          >
            <IconaMenys />
          </button>
          <span className="detall-racions-valor" aria-live="polite">{racions}</span>
          <button
            type="button"
            className="detall-racions-boto"
            onClick={() => setRacions((r) => Math.min(MAX_RACIONS, r + 1))}
            disabled={racions >= MAX_RACIONS}
            aria-label="Augmentar una ració"
          >
            <IconaMes />
          </button>
        </div>
      </div>

      {/* ingredients */}
      <section className="detall-seccio">
        <h2 className="detall-subtitol">Ingredients</h2>
        {ingredients.length === 0 ? (
          <p className="detall-buit">Aquesta recepta no té ingredients disponibles.</p>
        ) : (
          <ul className="detall-ingredients">
            {ingredients.map((ing) => (
              <li key={ing.id} className="detall-ingredient">
                <span>{ing.nom}</span>
                <span className="detall-ingredient-quantitat">
                  {formatarQuantitat(ing.quantitat * factor)} {ing.unitat}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* passos */}
      <section className="detall-seccio">
        <h2 className="detall-subtitol">Passos</h2>
        {passos.length === 0 ? (
          <p className="detall-buit">Aquesta recepta no té passos disponibles.</p>
        ) : (
          <ol className="detall-passos">
            {passos.map((pas, i) => (
              <li key={i} className="detall-pas">
                <span className="detall-pas-numero">{i + 1}</span>
                <span>{pas}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* nutrició */}
      <section className="detall-seccio">
        <h2 className="detall-subtitol">Informació nutricional orientativa</h2>
        <div className="detall-nutricio">
          <div className="detall-nutrient">
            <strong>{nutricio.proteines} g</strong>
            <span>Proteïnes</span>
          </div>
          <div className="detall-nutrient">
            <strong>{nutricio.hidrats} g</strong>
            <span>Hidrats</span>
          </div>
          <div className="detall-nutrient">
            <strong>{nutricio.fibra} g</strong>
            <span>Fibra</span>
          </div>
        </div>
      </section>

      {/* al·lèrgens */}
      <section className="detall-seccio">
        <h2 className="detall-subtitol">Al·lèrgens</h2>
        <p className="detall-allergens">{textAllergens}</p>
      </section>

      {/* avís */}
      <div className="detall-avis" role="note">
        <span className="detall-avis-icona"><IconaInfo /></span>
        <div>
          <strong>Valors orientatius</strong>
          <p>Les quantitats poden variar segons els ingredients i les racions.</p>
        </div>
      </div>

      {/* accions */}
      <div className="detall-accions">
        <button
          type="button"
          className="detall-boto detall-boto-principal"
          onClick={() => onAfegirDia?.(detall, racions)}
        >
          <IconaCalendari />
          Afegir al dia menjat
        </button>
        <button
          type="button"
          className="detall-boto detall-boto-secundari"
          onClick={() => alternaGuardada?.(detall.id)}
          aria-pressed={guardada}
        >
          <IconaGuardar plena={guardada} />
          {guardada ? "Recepta guardada" : "Guardar recepta"}
        </button>
      </div>
    </>
  );
}


export default function PantallaDetallRecepta({
  recepta,
  onTornar,
  guardada = false,
  alternaGuardada,
  onAfegirDia,
}) {
  const teDetallLocal = Boolean(recepta.ingredients && recepta.passos);
  const [estat, setEstat] = useState({ id: null, detall: null, error: false });
  const [intent, setIntent] = useState(0);
  const [imatgeFallida, setImatgeFallida] = useState(null);

  useEffect(() => {
    if (teDetallLocal) return;

    const controller = new AbortController();

    obtenirDetallRecepta(recepta.id, controller.signal)
      .then((detall) => {
        if (!controller.signal.aborted) {
          setEstat({ id: recepta.id, detall, error: false });
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setEstat({ id: recepta.id, detall: null, error: true });
      });

    return () => controller.abort();
  }, [recepta.id, teDetallLocal, intent]);

  const reintentar = () => {
    setEstat({ id: null, detall: null, error: false });
    setIntent((n) => n + 1);
  };

  const carregant = !teDetallLocal && estat.id !== recepta.id;
  const hiHaError = !teDetallLocal && estat.id === recepta.id && estat.error;
  const detall = teDetallLocal ? recepta : estat.detall;

  const origen = detall?.origen || recepta.origen || "app";
  const srcImatge = detall?.imatge || recepta.imatge;
  const mostraImatge = Boolean(srcImatge) && imatgeFallida !== srcImatge;

  return (
    <div className="pantalla pantalla-detall">
      <header className="capcalera capcalera-detall">
        <button type="button" className="boto-tornar" onClick={onTornar}>
          <IconaTornar />
          <span>Detall de recepta</span>
        </button>
      </header>

      <div className="cos cos-detall">
        <div className="detall-imatge-marc">
          {mostraImatge ? (
            <img
              src={srcImatge}
              alt={detall?.nom || recepta.nom}
              className="detall-imatge"
              onError={() => setImatgeFallida(srcImatge)}
            />
          ) : (
            <div className="detall-imatge-placeholder">
              <IconaImatge />
              <span>Placeholder d'imatge</span>
            </div>
          )}
        </div>

        <span className={`detall-insignia detall-insignia-${origen}`}>
          {TEXT_ORIGEN[origen] || origen.toUpperCase()}
        </span>

        {carregant && (
          <p className="detall-estat" role="status">Carregant la recepta…</p>
        )}

        {hiHaError && (
          <div className="detall-estat detall-estat-error" role="alert">
            <p>No s'ha pogut carregar la recepta. Comprova la connexió i torna-ho a provar.</p>
            <button type="button" className="detall-boto detall-boto-secundari" onClick={reintentar}>
              Reintentar
            </button>
          </div>
        )}

        {detall && (
          <ContingutDetall
            key={detall.id}
            detall={detall}
            recepta={recepta}
            guardada={guardada}
            alternaGuardada={alternaGuardada}
            onAfegirDia={onAfegirDia}
          />
        )}
      </div>
    </div>
  );
}