import { useRacions } from "../hooks/useRacions";
import { calcularQuantitat } from "../utils/racions";

const TEXT_ORIGEN = {
  app: "DE L'APP",
  meves: "MEVES",
  comunitat: "COMUNITAT",
};

// Només pinta el contingut d'una recepta quan ja s'ha carregat
export default function DetallRecepta({
  recepta,
  guardada,
  alternaGuardada,
  onAfegirDia,
  afegit,
}) {
  const { racions, sumar, restar } = useRacions(recepta.racions || 1);

  return (
    <>
      {recepta.imatge ? (
        <img src={recepta.imatge} alt={recepta.nom} className="detall-imatge" />
      ) : (
        <div className="detall-imatge-placeholder">Placeholder d'imatge</div>
      )}

      <span className={`insignia insignia-${recepta.origen}`}>
        {TEXT_ORIGEN[recepta.origen]}
      </span>

      <h1 className="detall-titol">{recepta.nom}</h1>
      <p className="detall-descripcio">{recepta.descripcio}</p>

      <div className="detall-temps">
        {recepta.minutsPreparacio && (
          <span className="detall-pill">Preparació: {recepta.minutsPreparacio} min</span>
        )}
        {recepta.minutsCoccio && (
          <span className="detall-pill">Cocció: {recepta.minutsCoccio} min</span>
        )}
      </div>

      <div className="detall-racions">
        <span>Racions</span>
        <div>
          <button
            type="button"
            onClick={restar}
            disabled={racions <= 1}
            aria-label="Restar una ració"
          >
            −
          </button>
          <span>{racions}</span>
          <button
            type="button"
            onClick={sumar}
            aria-label="Sumar una ració"
          >
            +
          </button>
        </div>
      </div>

      <h2 className="detall-subtitol">Ingredients</h2>
      <ul className="detall-ingredients">
        {recepta.ingredients.map((ingredient) => (
          <li key={ingredient.id} className="detall-ingredient">
            <span>{ingredient.nom}</span>
            <span>
              {calcularQuantitat(ingredient.quantitat, racions, recepta.racions)}{" "}
              {ingredient.unitat}
            </span>
          </li>
        ))}
      </ul>

      <h2 className="detall-subtitol">Passos</h2>
      <ol className="detall-passos">
        {recepta.passos.map((pas, index) => (
          <li key={index}>{pas}</li>
        ))}
      </ol>

      <h2 className="detall-subtitol">Informació nutricional orientativa</h2>
      <div className="detall-nutricio">
        <div>
          <strong>{recepta.nutricio.proteines} g</strong>
          <span>Proteïnes</span>
        </div>
        <div>
          <strong>{recepta.nutricio.hidrats} g</strong>
          <span>Hidrats</span>
        </div>
        <div>
          <strong>{recepta.nutricio.fibra} g</strong>
          <span>Fibra</span>
        </div>
      </div>

      <h2 className="detall-subtitol">Al·lèrgens</h2>
      <p>
        {recepta.allergens.length > 0
          ? `Conté: ${recepta.allergens.join(", ")}.`
          : recepta.notaAllergens || "Cap al·lergen declarat."}
      </p>

      <div className="detall-avis">
        <strong>ⓘ Valors orientatius</strong>
        <p>Les quantitats poden variar segons els ingredients i les racions.</p>
      </div>

      <button
        type="button"
        className="detall-boto-principal"
        onClick={() => onAfegirDia?.(recepta, racions)}
      >
        Afegir al dia menjat
      </button>
      {afegit && (
        <p className="detall-confirmacio" role="status">
          Afegit als àpats d&apos;avui.
        </p>
      )}
      <button
        type="button"
        className="detall-boto-secundari"
        onClick={() => alternaGuardada(recepta.id)}
      >
        {guardada ? "Recepta guardada" : "Guardar recepta"}
      </button>
    </>
  );
}
