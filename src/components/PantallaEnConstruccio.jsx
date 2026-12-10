import estils from "./PantallaEnConstruccio.module.css";

const IMATGE_CONSTRUCCIO = "./Hello Kitty en construcción.png";

export default function PantallaEnConstruccio() {
  return (
    <img
      src={IMATGE_CONSTRUCCIO}
      alt="En construcció"
      className={estils.imatge}
    />
  );
}
