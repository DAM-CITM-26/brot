import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import CapcaleraTornar from "../components/CapcaleraTornar";
import { useBrot } from "../context/BrotContext";
import estils from "./PantallaDadesPersonals.module.css";

function crearId() {
  return `meva-${Date.now()}`;
}

export default function PantallaNovaRecepta() {
  const navigate = useNavigate();
  const { perfil, actualitzarPerfil } = useBrot();
  const { id } = useParams();
  const propies = perfil.receptesPropies ?? [];
  const existent = propies.find((propia) => propia.id === id);

  const [nom, setNom] = useState(existent?.nom ?? "");
  const [descripcio, setDescripcio] = useState(existent?.descripcio ?? "");
  const [preparacio, setPreparacio] = useState(existent?.minutsPreparacio ?? "");
  const [coccio, setCoccio] = useState(existent?.minutsCoccio ?? "");
  const [imatge, setImatge] = useState(existent?.imatge ?? "");
  const [ingredients, setIngredients] = useState(
    existent?.ingredients?.length
      ? existent.ingredients.map((ing) => ({ nom: ing.nom, grams: ing.quantitat }))
      : [{ nom: "", grams: "" }]
  );

  function triarFoto(event) {
    const fitxer = event.target.files[0];
    if (!fitxer) return;
    const lector = new FileReader();
    lector.onload = () => setImatge(lector.result);
    lector.readAsDataURL(fitxer);
  }

  function canviarIngredient(index, camp, valor) {
    setIngredients((actuals) =>
      actuals.map((ing, posicio) => (posicio === index ? { ...ing, [camp]: valor } : ing))
    );
  }

  function afegirIngredient() {
    setIngredients((actuals) => [...actuals, { nom: "", grams: "" }]);
  }

  function treureIngredient(index) {
    setIngredients((actuals) => actuals.filter((_, posicio) => posicio !== index));
  }

  const [passos, setPassos] = useState(existent?.passos?.length ? existent.passos : [""]);

  function canviarPas(index, valor) {
    setPassos((actuals) => actuals.map((pas, posicio) => (posicio === index ? valor : pas)));
  }

  function afegirPas() {
    setPassos((actuals) => [...actuals, ""]);
  }

  const [previa, setPrevia] = useState(false);

  function construirRecepta() {
    return {
      nom: nom.trim(),
      descripcio: descripcio.trim(),
      origen: "meves",
      imatge,
      minutsPreparacio: Number(preparacio) || null,
      minutsCoccio: Number(coccio) || null,
      minuts: Number(preparacio) + Number(coccio) || null,
      ingredients: ingredients
        .filter((ing) => ing.nom.trim())
        .map((ing, index) => ({
          id: `ing-${index}`,
          nom: ing.nom.trim(),
          quantitat: Number(ing.grams) || 0,
          unitat: "g",
        })),
      passos: passos.map((pas) => pas.trim()).filter(Boolean),
      racions: 1,
    };
  }

  const recepta = construirRecepta();

  function guardar(event) {
    event.preventDefault();
    const nova = { ...recepta, id: existent?.id ?? crearId() };
    actualitzarPerfil({
      receptesPropies: existent
        ? propies.map((propia) => (propia.id === existent.id ? nova : propia))
        : [nova, ...propies],
    });
    navigate("/perfil/propies");
  }

  return (
    <div className={estils.pantalla}>
      <CapcaleraTornar
        text={existent ? "Editar recepta" : "Crear recepta"}
        onTornar={() => navigate(existent ? "/perfil/propies" : "/perfil")}
      />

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

        <label className={estils.camp}>
          Foto opcional
          <span className={estils.foto}>
            {imatge ? (
              <img src={imatge} alt="Foto de la recepta" />
            ) : (
              "Afegeix una foto (opcional)"
            )}
            <input type="file" accept="image/*" onChange={triarFoto} />
          </span>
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

        <button type="button" className={estils.previa} onClick={() => setPrevia(!previa)}>
          {previa ? "Amagar vista prèvia" : "Vista prèvia"}
        </button>

        {previa && (
          <section className={estils.grup}>
            {recepta.imatge && <img src={recepta.imatge} alt="" className={estils.previaImatge} />}
            <strong>{recepta.nom || "Sense nom"}</strong>
            {recepta.descripcio && <p className={estils.ajuda}>{recepta.descripcio}</p>}
            {recepta.minuts && <p className={estils.ajuda}>{recepta.minuts} min</p>}
            <ul className={estils.ajuda}>
              {recepta.ingredients.map((ing) => (
                <li key={ing.id}>{ing.nom} · {ing.quantitat} g</li>
              ))}
            </ul>
            <ol className={estils.ajuda}>
              {recepta.passos.map((pas, index) => (
                <li key={index}>{pas}</li>
              ))}
            </ol>
          </section>
        )}

        <button type="submit" className={estils.guardar}>
          Guardar recepta
        </button>
      </form>
    </div>
  );
}
