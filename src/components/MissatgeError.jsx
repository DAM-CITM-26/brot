// Mostra un missatge d'error amb botó per tornar a demanar les dades
export default function MissatgeError({ missatge, onReintentar }) {
  return (
    <div className="missatge-error" role="alert">
      <p>{missatge}</p>
      <button type="button" className="boto-reintentar" onClick={onReintentar}>
        Reintentar
      </button>
    </div>
  );
}
