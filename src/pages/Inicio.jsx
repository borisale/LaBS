import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <main className="home">
      <section className="hero-panel">
        <p className="eyebrow">Entrena con datos reales</p>
        <h1>Descubre tu siguiente ejercicio</h1>
        <p className="hero-copy">
          Explora una biblioteca de ejercicios obtenida directamente desde la API
          publica de wger y guarda tus favoritos para crear tu rutina.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/explorar">
            Explorar ejercicios
          </Link>
          <Link className="button button-secondary" to="/rutinas">
            Ver mis rutinas
          </Link>
        </div>
      </section>

    </main>
  );
}