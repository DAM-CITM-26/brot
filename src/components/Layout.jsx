import { Outlet } from "react-router";
import BarraNavegacio from "./BarraNavegacio";
import estils from "./Layout.module.css";

export default function Layout() {
  return (
    <div className={estils.app}>
      <main>
        <Outlet />
      </main>
      <BarraNavegacio />
    </div>
  );
}
