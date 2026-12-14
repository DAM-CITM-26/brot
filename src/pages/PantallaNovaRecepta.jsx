import { useState } from "react";
import { useNavigate } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaDadesPersonals.module.css";

export default function PantallaNovaRecepta() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const [nom, setNom] = useState("");
  const [descripcio, setDescripcio] = useState("");
  const [preparacio, setPreparacio] = useState("");
  const [coccio, setCoccio] = useState("");
  const [ingredients, setIngredients] = useState([{ nom: "", grams: "" }]);

  function canviarIngredient(index, camp, valor) {
    setIngredients((actuals) =>
      actuals.map((ing, i) => (i === index ? { ...ing, [camp]: valor } : ing))
    );
  }

  function afegirIngredient() {
    setIngredients((actuals) => [...actuals, { nom: "", grams: "" }]);
  }

  function treureIngredient(index) {
    setIngredients((actuals) => actuals.filter((_, i) => i !== index));
  }

  const [passos, setPassos] = useState([""]);

  function canviarPas(index, valor) {
    setPassos((actuals) => actuals.map((pas, i) => (i === index ? valor : pas)));
  }

  function afegirPas() {
    setPassos((actuals) => [...actuals, ""]);
  }

  function guardar(event) {
    event.preventDefault();
    const nova = {
      id: `meva-${Date.now()}`,
      nom: nom.trim(),
      descripcio: descripcio.trim(),
      origen: "meves",
      minutsPreparacio: Number(preparacio) || null,
      minutsCoccio: Number(coccio) || null,
      minuts: Number(preparacio) + Number(coccio) || null,
      ingredients: ingredients
        .filter((ing) => ing.nom.trim())
        .map((ing, i) => ({
          id: `ing-${i}`,
          nom: ing.nom.trim(),
          quantitat: Number(ing.grams) || 0,
          unitat: "g",
        })),
      passos: passos.map((pas) => pas.trim()).filter(Boolean),
      racions: 1,
    };
    actualitzarPerfil({ receptesPropies: [nova, ...(perfil.receptesPropies ?? [])] });
    navigate("/perfil/propies");
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar text="Crear recepta" onTornar={() => navigate("/perfil")} />

      <form className={estils.formulari} onSubmit={guardar}>
        <label className={estils.camp}>
          Nom de la recepta
          <input type="text" required value={nom} onChange={(e) => setNom(e.target.value)} />
        </label>

        <label className={estils.camp}>
          Descripció
          <textarea
            rows="3"
            placeholder="Descriu breument la recepta"
            value={descripcio}
            onChange={(e) => setDescripcio(e.target.value)}
          />
        </label>

        <h2 className={estils.subtitol}>Ingredients i grams</h2>
        <div className={estils.ingredient}>
          <span className={estils.ajuda}>INGREDIENT</span>
          <span className={estils.ajuda}>GRAMS</span>
        </div>
        {ingredients.map((ing, index) => (
          <div key={index} className={estils.ingredient}>
            <input
              type="text"
              aria-label={`Ingredient ${index + 1}`}
              value={ing.nom}
              onChange={(e) => canviarIngredient(index, "nom", e.target.value)}
            />
            <span className={estils.ambUnitat}>
              <input
                type="number"
                min="0"
                aria-label={`Grams de l'ingredient ${index + 1}`}
                value={ing.grams}
                onChange={(e) => canviarIngredient(index, "grams", e.target.value)}
              />
              g
            </span>
            <button
              type="button"
              className={estils.treure}
              aria-label={`Treure l'ingredient ${index + 1}`}
              onClick={() => treureIngredient(index)}
            >
              ✕
            </button>
          </div>
        ))}
        <button type="button" className={estils.afegir} onClick={afegirIngredient}>
          + Afegir ingredient
        </button>

        <h2 className={estils.subtitol}>Passos</h2>
        {passos.map((pas, index) => (
          <label key={index} className={estils.camp}>
            Pas {index + 1}
            <textarea rows="2" value={pas} onChange={(e) => canviarPas(index, e.target.value)} />
          </label>
        ))}
        <button type="button" className={estils.afegir} onClick={afegirPas}>
          + Afegir pas
        </button>

        <div className={estils.fila}>
          <label className={estils.camp}>
            Preparació
            <span className={estils.ambUnitat}>
              <input type="number" min="0" value={preparacio} onChange={(e) => setPreparacio(e.target.value)} />
              min
            </span>
          </label>

          <label className={estils.camp}>
            Cocció
            <span className={estils.ambUnitat}>
              <input type="number" min="0" value={coccio} onChange={(e) => setCoccio(e.target.value)} />
              min
            </span>
          </label>
        </div>

        <div className={estils.avis}>
          <strong>Càlcul automàtic</strong>
          <p className={estils.ajuda}>
            Els valors nutricionals i els al·lèrgens es calculen automàticament a
            partir de la base de dades d'ingredients.
          </p>
        </div>

        <button type="submit" className={estils.guardar}>
          Guardar recepta
        </button>
      </form>
    </div>
  );
}
