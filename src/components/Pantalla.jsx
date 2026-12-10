import estils from "./Pantalla.module.css";

export default function Pantalla({ titol, children }) {
  return (
    <div className={estils.pantalla}>
      <header className={estils.capcalera}>
        <h1 className={estils.titol}>{titol}</h1>
      </header>
      <div className={estils.cos}>{children}</div>
    </div>
  );
}
