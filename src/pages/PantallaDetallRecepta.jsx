import { useState, useEffect } from "react";
import { obtenirDetallRecepta } from "../data/api";

const TEXT_ORIGEN = {
  app: "DE L'APP",
  meves: "MEVES",
  comunitat: "COMUNITAT",
};

function arrodonir(valor) {
  return String(Math.round(valor * 10) / 10).replace(".", ",");
}

export default function PantallaDetallRecepta({
  recepta,
  onTornar,
  guardada,
  alternaGuardada,
  onAfegirDia,
}) {
  const teDetall = Boolean(recepta.ingredients && recepta.passos);
  const [detallApi, setDetallApi] = useState(null);
  const [error, setError] = useState(false);
  const [noTrobat, setNoTrobat] = useState(false);
  const [racions, setRacions] = useState(recepta.racions || 1);

  useEffect(() => {
    if (teDetall) return;

    const controller = new AbortController();

    async function carregar() {
      try {
        const d = await obtenirDetallRecepta(recepta.id, controller.signal);
        setDetallApi(d);
        setRacions(d.racions);
      } catch (e) {
        if (e.name === "AbortError") return;
        if (e.message === "NO_TROBAT") setNoTrobat(true);
        else setError(true);
      }
    }

    carregar();
    return () => controller.abort();
  }, [recepta.id, teDetall]);

  const detall = teDetall ? recepta : detallApi;
  const factor = detall ? racions / (detall.racions || 1) : 1;

  return (
    <div className="pantalla pantalla-detall">
      <header className="capcalera capcalera-detall">
        <button type="button" className="boto-tornar" onClick={onTornar}>
          ‹ Detall de recepta
        </button>
      </header>

      <div className="cos cos-detall">
        {recepta.imatge ? (
          <img src={recepta.imatge} alt={recepta.nom} className="detall-imatge" />
        ) : (
          <div className="detall-imatge-placeholder">Placeholder d'imatge</div>
        )}

        <span className={`insignia insignia-${recepta.origen}`}>
          {TEXT_ORIGEN[recepta.origen]}
        </span>

        {!detall && !error && !noTrobat && <p>Carregant la recepta…</p>}
        {error && <p>No s'ha pogut carregar la recepta.</p>}
        {noTrobat && <p>Aquesta recepta no existeix.</p>}

        {detall && (
          <>
            <h1 className="detall-titol">{detall.nom}</h1>
            <p className="detall-descripcio">{detall.descripcio}</p>

            <div className="detall-temps">
              {detall.minutsPreparacio && (
                <span className="detall-pill">Preparació: {detall.minutsPreparacio} min</span>
              )}
              {detall.minutsCoccio && (
                <span className="detall-pill">Cocció: {detall.minutsCoccio} min</span>
              )}
            </div>

            <div className="detall-racions">
              <span>Racions</span>
              <div>
                <button
                  type="button"
                  onClick={() => setRacions(racions - 1)}
                  disabled={racions <= 1}
                >
                  −
                </button>
                <span>{racions}</span>
                <button type="button" onClick={() => setRacions(racions + 1)}>
                  +
                </button>
              </div>
            </div>

            <h2 className="detall-subtitol">Ingredients</h2>
            <ul className="detall-ingredients">
              {detall.ingredients.map((ing) => (
                <li key={ing.id} className="detall-ingredient">
                  <span>{ing.nom}</span>
                  <span>
                    {arrodonir(ing.quantitat * factor)} {ing.unitat}
                  </span>
                </li>
              ))}
            </ul>

            <h2 className="detall-subtitol">Passos</h2>
            <ol className="detall-passos">
              {detall.passos.map((pas, i) => (
                <li key={i}>{pas}</li>
              ))}
            </ol>

            <h2 className="detall-subtitol">Informació nutricional orientativa</h2>
            <div className="detall-nutricio">
              <div>
                <strong>{detall.nutricio.proteines} g</strong>
                <span>Proteïnes</span>
              </div>
              <div>
                <strong>{detall.nutricio.hidrats} g</strong>
                <span>Hidrats</span>
              </div>
              <div>
                <strong>{detall.nutricio.fibra} g</strong>
                <span>Fibra</span>
              </div>
            </div>

            <h2 className="detall-subtitol">Al·lèrgens</h2>
            <p>
              {detall.allergens.length > 0
                ? `Conté: ${detall.allergens.join(", ")}.`
                : detall.notaAllergens || "Cap al·lergen declarat."}
            </p>

            <div className="detall-avis">
              <strong>ⓘ Valors orientatius</strong>
              <p>Les quantitats poden variar segons els ingredients i les racions.</p>
            </div>

            <button
              type="button"
              className="detall-boto-principal"
              onClick={() => onAfegirDia?.(detall, racions)}
            >
              Afegir al dia menjat
            </button>
            <button
              type="button"
              className="detall-boto-secundari"
              onClick={() => alternaGuardada(detall.id)}
            >
              {guardada ? "Recepta guardada" : "Guardar recepta"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
