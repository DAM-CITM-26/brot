import { textSetmana } from "../utils/dates";
import estils from "./SelectorSetmana.module.css";

export default function SelectorSetmana({ dilluns, esActual, onCanviar }) {
  return (
    <div className={estils.selector}>
      <button type="button" className={estils.fletxa} onClick={() => onCanviar(-1)} aria-label="Setmana anterior">
        ‹
      </button>
      <p className={estils.text}>
        <span>SETMANA</span>
        {textSetmana(dilluns)}
      </p>
      <button type="button" className={estils.fletxa} onClick={() => onCanviar(1)} disabled={esActual} aria-label="Setmana següent">
        ›
      </button>
    </div>
  );
}
