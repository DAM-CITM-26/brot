const PESTANYES = [
  { id: "receptes", etiqueta: "Receptes", icona: `${import.meta.env.BASE_URL}receptes.svg` },
  { id: "balanc", etiqueta: "Balanç", icona: `${import.meta.env.BASE_URL}balanc.svg` },
  { id: "perfil", etiqueta: "Perfil", icona: `${import.meta.env.BASE_URL}perfil.svg` },
];

export default function BarraNavegacio({ pestanya, setPestanya }) {
  const indexActiu = PESTANYES.findIndex((p) => p.id === pestanya);

  return (
    <nav className="barra">
      {indexActiu !== -1 && (
        <div
          className="indicador"
          style={{ transform: `translateX(${indexActiu * 100}%)` }}
        />
      )}
      {PESTANYES.map((p) => (
        <button
          key={p.id}
          type="button"
          className={p.id === pestanya ? "pestanya activa" : "pestanya"}
          onClick={() => setPestanya(p.id)}
        >
          <img src={p.icona} alt="" className="icona" />
          <span>{p.etiqueta}</span>
        </button>
      ))}
    </nav>
  );
}
