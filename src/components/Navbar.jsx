import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const Navbar = ({ tema, toggleTema }) => {
  return (
    <nav className={`navbar navbar-expand-lg ${tema === 'dark' ? 'navbar-dark bg-dark border-bottom border-secondary' : 'navbar-light bg-light border-bottom'}`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">Mi Portafolio</Link>
        
        <div className="d-flex align-items-center">
          <ul className="navbar-nav me-auto flex-row gap-3">
            <li className="nav-item">
              <Link className="nav-link" to="/about">Sobre Mí</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/projects">Proyectos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contacto</Link>
            </li>
          </ul>
          
          <button onClick={toggleTema} className="btn btn-outline-primary btn-sm ms-4">
            {tema === 'light' ? '🌙 Oscuro' : '☀️ Claro'}
          </button>
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  tema: PropTypes.string.isRequired,
  toggleTema: PropTypes.func.isRequired,
};

export default Navbar;