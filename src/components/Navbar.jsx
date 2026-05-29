import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coffee } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar" style={{ position: 'sticky' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" className="logo">
          <Coffee size={28} />
          <span>Lumina Café</span>
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" style={{ color: location.pathname === '/' ? 'var(--color-primary)' : 'inherit' }}>Inicio</Link>
          </li>
          <li>
            <Link to="/nosotros" style={{ color: location.pathname === '/nosotros' ? 'var(--color-primary)' : 'inherit' }}>Nuestra Historia</Link>
          </li>
          <li>
            <Link to="/menu" style={{ color: location.pathname === '/menu' ? 'var(--color-primary)' : 'inherit' }}>Menú</Link>
          </li>
          <li>
            <Link to="/contacto" style={{ color: location.pathname === '/contacto' ? 'var(--color-primary)' : 'inherit' }}>Contacto</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
