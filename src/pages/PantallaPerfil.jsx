import { Link } from "react-router";
import Pantalla from "../components/Pantalla";
import { useBrot } from "../context/BrotContext";
import iconaPerfil from "../assets/perfil.svg";
import estils from "./PantallaPerfil.module.css";

export default function PantallaPerfil() {
  const { perfil } = useBrot();

  return (
    <Pantalla titol="Perfil">
      <div className={estils.contingut}>
        <Link to="/perfil/dades" className={estils.targeta}>
          <span className={estils.foto}>
            <img src={iconaPerfil} alt="" />
          </span>
          <span>
            <strong className={estils.nom}>{perfil.nom || "El teu nom"}</strong>
            <span className={estils.correu}>{perfil.correu || "Afegeix les teves dades"}</span>
          </span>
        </Link>

        <div className={estils.botons}>
          <Link to="/perfil/propies/nova" className={estils.boto}>
            + Crear recepta
          </Link>
        </div>

        <Link to="/perfil/propies" className={estils.fila}>
          <span className={estils.iconaFila} aria-hidden="true">📓</span>
          <span className={estils.textFila}>
            <strong>Receptes pròpies</strong>
            <span>Consulta, edita o elimina les teves receptes</span>
          </span>
          <span aria-hidden="true">›</span>
        </Link>

        <Link to="/perfil/guardades" className={estils.fila}>
          <span className={estils.iconaFila} aria-hidden="true">🔖</span>
          <span className={estils.textFila}>
            <strong>Totes les receptes guardades</strong>
            <span>Receptes que has marcat per consultar després</span>
          </span>
          <span aria-hidden="true">›</span>
        </Link>
      </div>
    </Pantalla>
  );
}
