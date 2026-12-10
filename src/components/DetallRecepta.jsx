import { useRacions } from "../hooks/useRacions";
import { calcularQuantitat } from "../utils/racions";
import estils from "./DetallRecepta.module.css";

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
        <img src={recepta.imatge} alt={recepta.nom} className={estils.imatge} />
      ) : (
        <div className={estils.imatgePlaceholder}>Placeholder d'imatge</div>
      )}

      <span className={`${estils.insignia} ${estils[recepta.origen]}`}>
        {TEXT_ORIGEN[recepta.origen]}
      </span>

      <h1 className={estils.titol}>{recepta.nom}</h1>
      <p className={estils.descripcio}>{recepta.descripcio}</p>

      <div className={estils.temps}>
        {recepta.minutsPreparacio && (
          <span className={estils.pill}>Preparació: {recepta.minutsPreparacio} min</span>
        )}
        {recepta.minutsCoccio && (
          <span className={estils.pill}>Cocció: {recepta.minutsCoccio} min</span>
        )}
      </div>

      <div className={estils.racions}>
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

      <h2 className={estils.subtitol}>Ingredients</h2>
      <ul className={estils.ingredients}>
        {recepta.ingredients.map((ingredient) => (
          <li key={ingredient.id} className={estils.ingredient}>
            <span>{ingredient.nom}</span>
            <span>
              {calcularQuantitat(ingredient.quantitat, racions, recepta.racions)}{" "}
              {ingredient.unitat}
            </span>
          </li>
        ))}
      </ul>

      <h2 className={estils.subtitol}>Passos</h2>
      <ol className={estils.passos}>
        {recepta.passos.map((pas, index) => (
          <li key={index}>{pas}</li>
        ))}
      </ol>

      <h2 className={estils.subtitol}>Informació nutricional orientativa</h2>
      <div className={estils.nutricio}>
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

      <h2 className={estils.subtitol}>Al·lèrgens</h2>
      <p>
        {recepta.allergens.length > 0
          ? `Conté: ${recepta.allergens.join(", ")}.`
          : recepta.notaAllergens || "Cap al·lergen declarat."}
      </p>

      <div className={estils.avis}>
        <strong>ⓘ Valors orientatius</strong>
        <p>Les quantitats poden variar segons els ingredients i les racions.</p>
      </div>

      <button
        type="button"
        className={estils.botoPrincipal}
        onClick={() => onAfegirDia?.(recepta, racions)}
      >
        Afegir al dia menjat
      </button>
      {afegit && (
        <p className={estils.confirmacio} role="status">
          Afegit als àpats d&apos;avui.
        </p>
      )}
      <button
        type="button"
        className={estils.botoSecundari}
        onClick={() => alternaGuardada(recepta.id)}
      >
        {guardada ? "Recepta guardada" : "Guardar recepta"}
      </button>
    </>
  );
}
