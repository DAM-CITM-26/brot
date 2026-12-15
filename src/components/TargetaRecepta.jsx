import { Link } from "react-router";
import { TEXT_ORIGEN } from "../utils/origen";
import estils from "./TargetaRecepta.module.css";

export default function TargetaRecepta({ recepta, guardada, alternaGuardada, nomesLectura }) {
  const enllac =
    recepta.origen === "meves" ? `/perfil/propies/${recepta.id}` : `/receptes/${recepta.id}`;
  const contingut = (
    <>
      {recepta.imatge ? (
        <img src={recepta.imatge} alt="" className={estils.imatge} />
      ) : (
        <div className={estils.imatge} />
      )}

      <div className={estils.info}>
        <span className={`${estils.insignia} ${estils[recepta.origen]}`}>
          {TEXT_ORIGEN[recepta.origen]}
        </span>
        <h2 className={estils.nom}>{recepta.nom}</h2>
        <p className={estils.meta}>
          {recepta.minuts ? `${recepta.minuts} min · ` : ""}
          {recepta.racions} {recepta.racions === 1 ? "ració" : "racions"}
        </p>
      </div>
    </>
  );

  return (
    <article className={estils.targeta}>
      {nomesLectura ? (
        <div className={estils.enllac}>{contingut}</div>
      ) : (
        <>
          <Link to={enllac} className={estils.enllac}>
            {contingut}
          </Link>
          {alternaGuardada && (
            <button
              type="button"
              className={estils.guardar}
              onClick={() => alternaGuardada(recepta)}
              aria-label={guardada ? "Treure de guardades" : "Guardar recepta"}
            >
              {guardada ? "♥" : "♡"}
            </button>
          )}
        </>
      )}
    </article>
  );
}
