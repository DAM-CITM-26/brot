import { Link } from "react-router";
import Pantalla from "../components/Pantalla";
import SelectorSetmana from "../components/SelectorSetmana";
import Vitamines from "../components/Vitamines";
import BarraNutrient from "../components/BarraNutrient";
import AvisDades from "../components/AvisDades";
import AvisOrientatiu from "../components/AvisOrientatiu";
import { useBalancSetmanal } from "../hooks/useBalancSetmanal";
import estils from "./PantallaBalanc.module.css";

const MIN_APATS = 2; // amb menys àpats no es mostra el resum

export default function PantallaBalanc() {
  const balanc = useBalancSetmanal();
  const total = balanc.apats.length;

  return (
    <Pantalla titol="Balanç setmanal">
      <div className={estils.contingut}>
        <SelectorSetmana
          dilluns={balanc.dilluns}
          esActual={balanc.esActual}
          onCanviar={balanc.canviarSetmana}
        />

        <Link to={`/balanc/apats?setmana=${balanc.clau}`} className={estils.comptador}>
          <span>Àpats registrats</span>
          <span>{total}</span>
        </Link>

        <Vitamines vitamines={balanc.vitamines} onAlternar={balanc.alternaVitamina} />

        {total < MIN_APATS ? (
          <AvisDades total={total} />
        ) : (
          <>
            <h2 className={estils.subtitol}>Resum orientatiu</h2>
            {balanc.barres.map((barra) => (
              <BarraNutrient key={barra.id} nom={barra.nom} valor={barra.valor} />
            ))}
          </>
        )}

        <AvisOrientatiu />
      </div>
    </Pantalla>
  );
}
