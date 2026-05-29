import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const heroImg = "/hero.png";

  return (
    <section className="hero" style={{ paddingTop: 0 }}>
      <img src={heroImg} alt="Interior de la cafetería" className="hero-bg" />
      <div className="hero-overlay"></div>
      <div className="container relative z-10" style={{ zIndex: 10, position: 'relative' }}>
        <div className="hero-content">
          <h1>El arte del café, en cada taza.</h1>
          <p>Descubre un refugio de sabor y tranquilidad. Tostamos nuestros granos diariamente para ofrecerte la experiencia definitiva en cada sorbo.</p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn btn-primary">Ver Menú</Link>
            <Link to="/nosotros" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Nuestra Historia</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
