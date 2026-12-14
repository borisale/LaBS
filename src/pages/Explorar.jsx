import { useState } from "react";
import { Link } from "react-router-dom";
import { useExplorar } from "../hooks/useExplorar";
import { useLocalStorage } from "../hooks/useLocalStorage";
import "./Explorar.css";

function plainText(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function shortDescription(value = "") {
  const text = plainText(value);
  const firstSentence = text.match(/^(.+?[.!?])(?:\s|$)/)?.[1];

  if (firstSentence && firstSentence.length <= 140) return firstSentence;
  if (text.length <= 140) return text;

  const cutoff = text.lastIndexOf(" ", 140);
  return `${text.slice(0, cutoff > 0 ? cutoff : 140).trimEnd()}…`;
}

export default function Explorar() {
  const [search, setSearch] = useState("");
  const { exercises, loading, error } = useExplorar({ search });
  const [saved, setSaved] = useLocalStorage("api-fitness-routine", []);

  function toggleSaved(exercise) {
    setSaved((current) =>
      current.some((item) => item.id === exercise.id)
        ? current.filter((item) => item.id !== exercise.id)
        : [...current, exercise],
    );
  }

  return (
    <main className="explore-page">
      <header className="page-heading">
        <div>
          <h1>Explorar ejercicios</h1>
        </div>
        <label className="search-box">
          <span className="sr-only">Buscar ejercicios</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nombre o categoria"
          />
        </label>
      </header>

      {loading && <p className="status-message">Cargando ejercicios desde la API...</p>}
      {error && <p className="status-message status-message--error">{error}</p>}

      {!loading && !error && (
        <div className="exercise-grid">
          {exercises.map((exercise) => {
            const isSaved = saved.some((item) => item.id === exercise.id);
            const description = shortDescription(exercise.description);
            const images = Array.isArray(exercise.images) ? exercise.images : [];
            const mainImage =
              images.find((image) => image.is_main) || images[0];
            const imageUrl =
              mainImage?.thumbnails?.medium ||
              mainImage?.thumbnails?.small ||
              mainImage?.image;

            return (
              <article className="exercise-card" key={exercise.id}>
                {imageUrl && (
                  <img
                    className="exercise-card__image"
                    src={imageUrl}
                    alt={`Imagen de ${exercise.name || "ejercicio"}`}
                    loading="lazy"
                  />
                )}
                <div className="exercise-card__content">
                  <div className="exercise-card__top">
                    <span className="exercise-category">
                      {exercise.category?.name || "Sin categoria"}
                    </span>
                    <button
                      className={isSaved ? "save-button is-saved" : "save-button"}
                      type="button"
                      onClick={() => toggleSaved(exercise)}
                      aria-label={isSaved ? "Quitar de mi rutina" : "Guardar en mi rutina"}
                    >
                      {isSaved ? "Guardado" : "Guardar"}
                    </button>
                  </div>
                  <h2>{exercise.name || `Ejercicio ${exercise.id}`}</h2>
                  {description && <p>{description}</p>}
                  <Link className="card-link" to={`/rutinas/${exercise.id}`}>
                    Ver detalles <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!loading && !error && exercises.length === 0 && (
        <p className="status-message">No hay ejercicios que coincidan con tu busqueda.</p>
      )}
    </main>
  );
}