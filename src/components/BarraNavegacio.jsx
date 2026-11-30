import { NavLink, useLocation } from "react-router";

const PESTANYES = [
  { id: "receptes", ruta: "/", etiqueta: "Receptes", icona: `${import.meta.env.BASE_URL}receptes.svg` },
  { id: "balanc", ruta: "/balanc", etiqueta: "Balanç", icona: `${import.meta.env.BASE_URL}balanc.svg` },
  { id: "perfil", ruta: "/perfil", etiqueta: "Perfil", icona: `${import.meta.env.BASE_URL}perfil.svg` },
];

export default function BarraNavegacio() {
  const { pathname } = useLocation();
  const pestanya = pathname.split("/")[1] || "receptes";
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
        <NavLink key={p.id} to={p.ruta} className="pestanya">
          <img src={p.icona} alt="" className="icona" />
          <span>{p.etiqueta}</span>
        </NavLink>
      ))}
    </nav>
  );
}
