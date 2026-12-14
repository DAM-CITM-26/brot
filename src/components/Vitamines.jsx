import estils from "./Vitamines.module.css";

export default function Vitamines({ vitamines, onAlternar }) {
  return (
    <section>
      <h2 className={estils.titol}>Vitamines</h2>
      <div className={estils.graella}>
        {vitamines.map((vitamina) => (
          <button
            key={vitamina.id}
            type="button"
            className={vitamina.presa ? `${estils.boto} ${estils.presa}` : estils.boto}
            aria-pressed={vitamina.presa}
            disabled={vitamina.bloquejada}
            onClick={() => onAlternar(vitamina)}
          >
            <strong>{vitamina.nom}</strong>
            <span>{vitamina.estat}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
