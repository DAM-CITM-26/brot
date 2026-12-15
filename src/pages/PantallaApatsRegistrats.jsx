import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import SelectorSetmana from "../components/SelectorSetmana";
import TargetaRecepta from "../components/TargetaRecepta";
import { useBalancSetmanal } from "../hooks/useBalancSetmanal";
import estils from "./PantallaApatsRegistrats.module.css";

export default function PantallaApatsRegistrats() {
  const navigate = useNavigate();
  const { dilluns, clau, esActual, apats, canviarSetmana } = useBalancSetmanal();

  return (
    <main className={estils.pantalla}>
      <CapcaleraTornar
        text="Balanç setmanal"
        onTornar={() => navigate(`/balanc?setmana=${clau}`)}
      />

      <SelectorSetmana dilluns={dilluns} esActual={esActual} onCanviar={canviarSetmana} />

      <p className={estils.comptador}>
        <span>Àpats registrats</span>
        <span>{apats.length}</span>
      </p>

      {apats.map((apat) => (
        <TargetaRecepta
          key={apat.id}
          nomesLectura
          recepta={{
            id: apat.idRecepta,
            nom: apat.nom,
            imatge: apat.imatge,
            origen: apat.origen ?? "app",
            minuts: apat.minuts,
            racions: apat.racions,
          }}
        />
      ))}
    </main>
  );
}
