import estils from "./CapcaleraTornar.module.css";

export default function CapcaleraTornar({ text, onTornar }) {
  return (
    <header className={estils.capcalera}>
      <button type="button" className={estils.boto} onClick={onTornar}>
        ‹ {text}
      </button>
    </header>
  );
}
