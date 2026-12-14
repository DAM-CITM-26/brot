import { Link } from "react-router";
import Pantalla from "../components/Pantalla";
import { useBrot } from "../context/BrotContext";
import iconaPerfil from "../assets/perfil.svg";
import estils from "./PantallaPerfil.module.css";

export default function PantallaPerfil() {
  const { perfil } = useBrot();

  return (
    <Pantalla titol="Perfil">
      <Link to="/perfil/dades" className={estils.targeta}>
        <span className={estils.foto}>
          <img src={iconaPerfil} alt="" />
        </span>
        <span>
          <strong className={estils.nom}>{perfil.nom || "El teu nom"}</strong>
          <span className={estils.correu}>{perfil.correu || "Afegeix les teves dades"}</span>
        </span>
      </Link>
    </Pantalla>
  );
}
