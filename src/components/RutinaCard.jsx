import { Link } from "react-router-dom";
import "./RutinaCard.css";

export default function RutinaCard({ exercise, onRemove }) {
  return (
    <article className="routine-item">
      <div>
        <span>{exercise.category?.name || "Ejercicio"}</span>
        <h2>{exercise.name || `Ejercicio ${exercise.id}`}</h2>
      </div>
      <Link to={`/rutinas/${exercise.id}`}>Ver detalles</Link>
      {onRemove && (
        <button type="button" onClick={() => onRemove(exercise.id)}>
          Quitar
        </button>
      )}
    </article>
  );
}