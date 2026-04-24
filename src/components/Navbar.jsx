import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <nav className="navbar-container">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          URBAN THREADS
        </NavLink>

        <button
          className="navbar-toggle"
          type="button"
          aria-label="Abrir menú"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? "navbar-menu-open" : ""}`}>
          <li>
            <NavLink to="/" className="navbar-link" onClick={closeMenu}>
              Inicio
            </NavLink>
          </li>

          <li>
            <NavLink to="/productos" className="navbar-link" onClick={closeMenu}>
              Productos
            </NavLink>
          </li>

          <li>
            <NavLink to="/contacto" className="navbar-link" onClick={closeMenu}>
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;