import { Outlet } from "react-router";
import BarraNavegacio from "./BarraNavegacio";

export default function Layout() {
  return (
    <div className="app">
      <main>
        <Outlet />
      </main>
      <BarraNavegacio />
    </div>
  );
}
