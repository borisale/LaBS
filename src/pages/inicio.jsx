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

      <section className="feature-grid" aria-label="Funciones">
        <article>
          <span>01</span>
          <h2>API conectada</h2>
          <p>Consulta nombres, categorias, musculos y equipamiento actualizados.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Busqueda sencilla</h2>
          <p>Encuentra ejercicios por nombre, categoria o descripcion.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Rutina local</h2>
          <p>Guarda tus ejercicios favoritos en el navegador.</p>
        </article>
      </section>
    </main>
  );
}