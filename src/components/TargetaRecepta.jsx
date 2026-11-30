import { Link } from "react-router";

export default function TargetaRecepta({ recepta, guardada, alternaGuardada }) {
  return (
    <article className="targeta">
      <Link to={`/receptes/${recepta.id}`} className="targeta-enllac">
        <img src={recepta.imatge} alt={recepta.nom} className="targeta-imatge" />

        <div className="targeta-info">
          <span className={`insignia insignia-${recepta.origen}`}>
            {recepta.origen.toUpperCase()}
          </span>
          <h2 className="targeta-nom">{recepta.nom}</h2>
          <p className="targeta-meta">
            {recepta.minuts} min - {recepta.racions} {recepta.racions === 1 ? "ració" : "racions"}
          </p>
        </div>
      </Link>

      <button
        type="button"
        className="targeta-guardar"
        onClick={() => alternaGuardada(recepta.id)}
        aria-label={guardada ? "Treure de guardades" : "Guardar recepta"}
      >
        {guardada ? "♥" : "♡"}
      </button>
    </article>
  );
}
