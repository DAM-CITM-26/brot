import { useSearchParams } from "react-router";
import { useBrot } from "../context/BrotContext";
import { BARRES, calcularObjectiuSetmanal } from "../utils/objectius";
import { VITAMINES, VITAMINES_PER_DEFECTE } from "../data/vitamines";
import { calcularValor, registresDeSetmana, sumarNutrient } from "../utils/balanc";
import { formatarData, llegirData, obtenirDataAvui, obtenirDilluns, sumarDies } from "../utils/dates";

// Tot el que necessiten les pantalles de balanç. La setmana es guarda a la URL
export function useBalancSetmanal() {
  const { registres, perfil, vitaminesPreses, alternaVitamina } = useBrot();
  const [parametres, setParametres] = useSearchParams();

  const dillunsActual = obtenirDilluns();
  const text = parametres.get("setmana");
  const dilluns = text ? obtenirDilluns(llegirData(text)) : dillunsActual;
  const clau = formatarData(dilluns);
  const esActual = clau === formatarData(dillunsActual);

  const apats = registresDeSetmana(registres, dilluns);
  const dies = esActual ? (new Date().getDay() + 6) % 7 : 7;
  const objectius = calcularObjectiuSetmanal(perfil);

  const barres = BARRES.map((barra) => ({
    ...barra,
    valor: calcularValor(sumarNutrient(apats, barra.id), objectius[barra.id], dies),
  }));

  const triades = perfil.vitamines ?? VITAMINES_PER_DEFECTE;
  const avui = obtenirDataAvui();
  const teAlga = apats.some((apat) => apat.fontIode);

  const vitamines = VITAMINES.filter((vitamina) => triades.includes(vitamina.id)).map((vitamina) => {
    const diaria = perfil.frequencies?.[vitamina.id] === "diaria";
    const clauPresa = diaria ? `dia:${avui}` : clau;
    const marcada = vitaminesPreses[clauPresa]?.includes(vitamina.id) ?? false;
    const perAlga = vitamina.id === "iode" && teAlga;
    let presa = marcada || perAlga;
    let estat = presa ? "presa" : "falta prendre";

    // Suplement diari en una setmana passada: només es compten els dies
    if (diaria && !esActual) {
      const total = [0, 1, 2, 3, 4, 5, 6].filter((dia) =>
        vitaminesPreses[`dia:${formatarData(sumarDies(dilluns, dia))}`]?.includes(vitamina.id)
      ).length;
      presa = total === 7;
      estat = `${total}/7 dies`;
    } else if (diaria) {
      estat = presa ? "presa avui" : "falta avui";
    }

    return { ...vitamina, presa, estat, clauPresa, bloquejada: diaria && !esActual };
  });

  function canviarSetmana(passos) {
    const nova = formatarData(sumarDies(dilluns, passos * 7));
    setParametres({ setmana: nova }, { replace: true });
  }

  return {
    dilluns,
    clau,
    esActual,
    apats,
    barres,
    vitamines,
    canviarSetmana,
    alternaVitamina: (vitamina) => alternaVitamina(vitamina.clauPresa, vitamina.id),
  };
}
