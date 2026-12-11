import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { ApiService } from "../services/apiService";
import './Rutinas.css';

const api = new ApiService();

export default function Rutinas() {
  const { id } = useParams();
  const [saved, setSaved] = useLocalStorage("api-fitness-routine", []);

  if (id) {
    return <ExerciseDetail id={id} saved={saved} setSaved={setSaved} />;
  }

  return (
    <main className="routine-page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Tu seleccion</p>
          <h1>Mis rutinas</h1>
        </div>
        <span className="routine-count">{saved.length} ejercicios</span>
      </header>

      {saved.length === 0 ? (
        <div className="empty-state">
          <h2>Tu rutina esta vacia</h2>
          <p>Guarda ejercicios desde el catalogo para encontrarlos aqui.</p>
          <Link className="button button-primary" to="/explorar">Explorar ejercicios</Link>
        </div>
      ) : (
        <div className="routine-list">
          {saved.map((exercise) => (
            <article className="routine-item" key={exercise.id}>
              <div>
                <span>{exercise.category?.name || "Ejercicio"}</span>
                <h2>{exercise.name || `Ejercicio ${exercise.id}`}</h2>
              </div>
              <Link to={`/rutinas/${exercise.id}`}>Ver detalles</Link>
              <button type="button" onClick={() =>
                setSaved((current) => current.filter((item) => item.id !== exercise.id))
              }>
                Quitar
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

function ExerciseDetail({ id, saved, setSaved }) {
  const [exercise, setExercise] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getExercise(id)
      .then(setExercise)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [id]);

  const isSaved = saved.some((item) => item.id === Number(id));

  function toggleSaved() {
    setSaved((current) =>
      isSaved
        ? current.filter((item) => item.id !== Number(id))
        : [...current, exercise],
    );
  }

  if (loading) return <main className="routine-page status-message">Cargando ejercicio...</main>;
  if (error) return <main className="routine-page status-message status-message--error">{error}</main>;

  return (
    <main className="detail-page">
      <Link className="back-link" to="/explorar">- Volver al catalogo</Link>
      <article className="detail-card">
        <p className="eyebrow">{exercise.category?.name || "Ejercicio"}</p>
        <h1>{exercise.name}</h1>
        <div className="detail-description" dangerouslySetInnerHTML={{ __html: exercise.description }} />
        <button className="button button-primary" type="button" onClick={toggleSaved}>
          {isSaved ? "Quitar de mi rutina" : "Guardar en mi rutina"}
        </button>
      </article>
    </main>
  );
}