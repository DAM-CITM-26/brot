import { NavLink, useLocation } from "react-router";
import iconaReceptes from "../assets/receptes.svg";
import iconaBalanc from "../assets/balanc.svg";
import iconaPerfil from "../assets/perfil.svg";
import estils from "./BarraNavegacio.module.css";

const PESTANYES = [
  { id: "receptes", ruta: "/", etiqueta: "Receptes", icona: iconaReceptes },
  { id: "balanc", ruta: "/balanc", etiqueta: "Balanç", icona: iconaBalanc },
  { id: "perfil", ruta: "/perfil", etiqueta: "Perfil", icona: iconaPerfil },
];

export default function BarraNavegacio() {
  const { pathname } = useLocation();
  const pestanyaActiva = pathname.split("/")[1] || "receptes";
  const indexActiu = PESTANYES.findIndex(
    (pestanya) => pestanya.id === pestanyaActiva
  );

  return (
    <nav className={estils.barra}>
      {indexActiu !== -1 && (
        <div
          className={estils.indicador}
          style={{ transform: `translateX(${indexActiu * 100}%)` }}
        />
      )}
      {PESTANYES.map((pestanya) => (
        <NavLink key={pestanya.id} to={pestanya.ruta} className={estils.pestanya}>
          <img src={pestanya.icona} alt="" className={estils.icona} />
          <span>{pestanya.etiqueta}</span>
        </NavLink>
      ))}
    </nav>
  );
}
