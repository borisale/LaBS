import { NavLink } from "react-router-dom";
import "./header.css";

export default function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="LaBS">
        <span className="brand__mark">AF</span>
      </NavLink>
      <nav className="site-nav" aria-label="Navegacion principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/explorar">Ejercicios</NavLink>
        <NavLink to="/rutinas">Mis rutinas</NavLink>
      </nav>
    </header>
  );
}