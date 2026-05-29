import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const aboutImg = "https://upload.wikimedia.org/wikipedia/commons/e/e4/Latte_and_dark_coffee.jpg";

  return (
    <section className="about section-padding" style={{ minHeight: 'calc(100vh - 200px)', display: 'flex', alignItems: 'center' }}>
      <div className="container about-grid">
        <div className="about-image">
          <img src={aboutImg} alt="Barista preparando café" />
        </div>
        <div className="about-text">
          <h2>Pasión por el Grano Perfecto</h2>
          <p>En Lumina Café, creemos que un buen café tiene el poder de cambiar tu día. Fundada en 2018, nuestra misión ha sido siempre conectar a las personas a través de la calidez de una taza excepcional.</p>
          <p>Trabajamos directamente con pequeños productores en Colombia y Etiopía, asegurando un comercio justo y los granos de la más alta calidad. Cada taza es preparada con precisión, cuidado y mucho amor por nuestros baristas expertos.</p>
          <Link to="/menu" className="btn btn-primary" style={{ marginTop: '1rem', textDecoration: 'none' }}>
            Explora nuestro menú <ChevronRight size={18} style={{ marginLeft: '8px' }} />
          </Link>
        </div>
      </div>
    </section>
  );
}
