import { NavLink } from "react-router-dom";
import "./Header.css";
import logo from '../assets/logo.png';

export default function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="LaBS">
       <img src={logo} alt="LaBS" width="90px" height="90px" />
      </NavLink>
      <nav className="site-nav" aria-label="Navegacion principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/explorar">Ejercicios</NavLink>
        <NavLink to="/rutinas">Mis rutinas</NavLink>
      </nav>
    </header>
  );
}