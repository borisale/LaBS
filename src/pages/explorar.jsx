import { useState } from "react";
import { Link } from "react-router-dom";
import { useExplorar } from "../hooks/useExplorar";
import { useLocalStorage } from "../hooks/useLocalStorage";
import "./explorar.css";

function plainText(value = "") {
  return value.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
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
          <p className="eyebrow">Biblioteca wger</p>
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
            const description = plainText(exercise.description);
            return (
              <article className="exercise-card" key={exercise.id}>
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
                <p>{description || "Consulta los detalles de este ejercicio."}</p>
                <Link className="card-link" to={`/rutinas/${exercise.id}`}>
                  Ver detalles <span aria-hidden="true">-&gt;</span>
                </Link>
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