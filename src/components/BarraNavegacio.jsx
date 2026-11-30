import { NavLink, useLocation } from "react-router";
import iconaReceptes from "../assets/receptes.svg";
import iconaBalanc from "../assets/balanc.svg";
import iconaPerfil from "../assets/perfil.svg";

const PESTANYES = [
  { id: "receptes", ruta: "/", etiqueta: "Receptes", icona: iconaReceptes },
  { id: "balanc", ruta: "/balanc", etiqueta: "Balanç", icona: iconaBalanc },
  { id: "perfil", ruta: "/perfil", etiqueta: "Perfil", icona: iconaPerfil },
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
