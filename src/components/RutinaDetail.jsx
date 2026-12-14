import { Link } from "react-router-dom";
import "./RutinaDetail.css";

export default function RutinaDetail({ exercise, isSaved, onToggleSaved }) {
  return (
    <main className="detail-page">
      <Link className="back-link" to="/explorar">
        - Volver al catalogo
      </Link>
      <article className="detail-card">
        <p className="eyebrow">{exercise.category?.name || "Ejercicio"}</p>
        <h1>{exercise.name}</h1>
        <div
          className="detail-description"
          dangerouslySetInnerHTML={{ __html: exercise.description }}
        />
        <button className="button button-primary" type="button" onClick={onToggleSaved}>
          {isSaved ? "Quitar de mi rutina" : "Guardar en mi rutina"}
        </button>
      </article>
    </main>
  );
}
