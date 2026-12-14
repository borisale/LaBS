import { Link } from "react-router-dom";
import "./RutinaDetail.css";

export default function RutinaDetail({ exercise, isSaved, onToggleSaved }) {
  const videos = Array.isArray(exercise.videos)
    ? exercise.videos.filter((video) => video.video)
    : [];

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
        {videos.length > 0 && (
          <section className="detail-videos" aria-label="Vídeos del ejercicio">
            {videos.map((video) => (
              <video
                key={video.id || video.video}
                controls
                preload="metadata"
                aria-label={`Vídeo de ${exercise.name}`}
              >
                <source src={video.video} type="video/mp4" />
                Tu navegador no permite reproducir este vídeo.
              </video>
            ))}
          </section>
        )}
        <button className="button button-primary" type="button" onClick={onToggleSaved}>
          {isSaved ? "Quitar de mi rutina" : "Guardar en mi rutina"}
        </button>
      </article>
    </main>
  );
}
