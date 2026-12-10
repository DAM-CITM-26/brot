import estils from "./MissatgeError.module.css";

// Mostra un missatge d'error amb botó per tornar a demanar les dades
export default function MissatgeError({ missatge, onReintentar }) {
  return (
    <div className={estils.missatgeError} role="alert">
      <p>{missatge}</p>
      <button type="button" className={estils.botoReintentar} onClick={onReintentar}>
        Reintentar
      </button>
    </div>
  );
}
