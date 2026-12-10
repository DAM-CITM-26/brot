import { Link } from "react-router";
import estils from "./TargetaRecepta.module.css";

export default function TargetaRecepta({ recepta, guardada, alternaGuardada }) {
  return (
    <article className={estils.targeta}>
      <Link to={`/receptes/${recepta.id}`} className={estils.enllac}>
        <img src={recepta.imatge} alt={recepta.nom} className={estils.imatge} />

        <div className={estils.info}>
          <span className={`${estils.insignia} ${estils[recepta.origen]}`}>
            {recepta.origen.toUpperCase()}
          </span>
          <h2 className={estils.nom}>{recepta.nom}</h2>
          <p className={estils.meta}>
            {recepta.minuts} min - {recepta.racions} {recepta.racions === 1 ? "ració" : "racions"}
          </p>
        </div>
      </Link>

      <button
        type="button"
        className={estils.guardar}
        onClick={() => alternaGuardada(recepta.id)}
        aria-label={guardada ? "Treure de guardades" : "Guardar recepta"}
      >
        {guardada ? "♥" : "♡"}
      </button>
    </article>
  );
}
