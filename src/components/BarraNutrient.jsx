import pastanaga from "../assets/pastanaga.svg";
import pastanagaOmbra from "../assets/pastanaga-ombra.svg";
import estils from "./BarraNutrient.module.css";

export default function BarraNutrient({ nom, valor }) {
  return (
    <article className={estils.caixa}>
      <h3 className={estils.nom}>{nom}</h3>
      <div
        className={estils.barra}
        role="meter"
        aria-label={nom}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={valor}
      >
        <div className={estils.ple} style={{ width: `${valor}%` }} />
        <img src={pastanagaOmbra} alt="" className={estils.pastanaga} style={{ left: "100%" }} />
        <img src={pastanaga} alt="" className={estils.pastanaga} style={{ left: `${valor}%` }} />
      </div>
      <p className={estils.estat}>
        {valor >= 50 ? "Dins del rang orientatiu" : "Per sota del rang orientatiu"}
      </p>
    </article>
  );
}
