import estils from "./AvisDades.module.css";

const BUIDES = ["Proteïnes", "Hidrats de carboni", "Vitamines"];

export default function AvisDades({ total }) {
  return (
    <>
      <div className={estils.avis}>
        <span className={estils.icona} aria-hidden="true">⚠</span>
        <h2>No hi ha prou dades</h2>
        <p>
          Has registrat {total} {total === 1 ? "àpat" : "àpats"} aquesta setmana.
          Calen més àpats per mostrar un resum orientatiu.
        </p>
      </div>
      {BUIDES.map((nom) => (
        <div key={nom} className={estils.buida}>
          <h3>{nom}</h3>
          <div className={estils.linia} />
          <p>Encara sense valor orientatiu</p>
        </div>
      ))}
    </>
  );
}
