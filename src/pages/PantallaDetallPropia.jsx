import { useParams, useNavigate } from "react-router";
import DetallRecepta from "../components/DetallRecepta";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaDetallRecepta.module.css";

export default function PantallaDetallPropia() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { perfil, guardades, alternaGuardada, afegirRegistre } = useBrot();
  const recepta = (perfil.receptesPropies ?? []).find((propia) => propia.id === id);

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Detall de recepta" onTornar={() => navigate("/perfil/propies")} />

      <div className={estils.cos}>
        {!recepta && <p>Aquesta recepta no existeix.</p>}

        {recepta && (
          <DetallRecepta
            recepta={{
              ingredients: [],
              passos: [],
              nutricio: { proteines: 0, hidrats: 0, fibra: 0 },
              allergens: [],
              ...recepta,
            }}
            guardada={guardades.includes(recepta.id)}
            alternaGuardada={alternaGuardada}
            onAfegirDia={afegirRegistre}
          />
        )}
      </div>
    </div>
  );
}
