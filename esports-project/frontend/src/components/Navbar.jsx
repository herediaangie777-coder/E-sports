import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <h1 className="navbar-title">ESPORTS CENTER</h1>
      </div>
      
      <div className="navbar-menu">
        <Link 
          to="/plataformas" 
          className={`nav-link ${isActive('/plataformas') ? 'active' : ''}`}
        >
          <span className="nav-icon">monitors</span>
          <span className="nav-text">Plataformas</span>
        </Link>
        
        <Link 
          to="/juegos" 
          className={`nav-link ${isActive('/juegos') ? 'active' : ''}`}
        >
          <span className="nav-icon">gamepad</span>
          <span className="nav-text">Juegos</span>
        </Link>
        
        <Link 
          to="/equipos" 
          className={`nav-link ${isActive('/equipos') ? 'active' : ''}`}
        >
          <span className="nav-icon">users</span>
          <span className="nav-text">Equipos</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
