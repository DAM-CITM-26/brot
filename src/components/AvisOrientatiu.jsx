import estils from "./AvisOrientatiu.module.css";

export default function AvisOrientatiu() {
  return (
    <div className={estils.avis}>
      <strong>ⓘ Informació orientativa</strong>
      <p>
        Aquest resum serveix per fer seguiment general i no és un diagnòstic
        mèdic. Davant de dubtes, consulta un professional sanitari.
      </p>
    </div>
  );
}
