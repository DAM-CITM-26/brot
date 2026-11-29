export default function TargetaRecepta({ recepta, guardada, alternaGuardada, onObrir }) {
  return (
    <article className="targeta" onClick={onObrir}>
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

      <button
        type="button"
        className="targeta-guardar"
        onClick={(e) => {
          e.stopPropagation();
          alternaGuardada(recepta.id);
        }}
        aria-label={guardada ? "Treure de guardades" : "Guardar recepta"}
      >
        {guardada ? "♥" : "♡"}
      </button>
    </article>
  );
}
