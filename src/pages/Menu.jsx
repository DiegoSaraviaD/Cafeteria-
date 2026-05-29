import React from 'react';

export default function Menu() {
  const MENU_ITEMS = [
    {
      id: 1,
      title: "Espresso Perfecto",
      price: "$3.50",
      desc: "Un shot concentrado de nuestro blend de la casa, notas de chocolate oscuro y caramelo.",
      img: "/espresso.png"
    },
    {
      id: 2,
      title: "Latte Arte",
      price: "$4.50",
      desc: "Espresso suave con leche vaporizada y una capa de espuma sedosa.",
      img: "/latte.png"
    },
    {
      id: 3,
      title: "Cappuccino Clásico",
      price: "$4.25",
      desc: "Partes iguales de espresso, leche vaporizada y espuma cremosa.",
      img: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 4,
      title: "Croissant de Mantequilla",
      price: "$3.00",
      desc: "Recién horneado, crujiente por fuera y suave por dentro.",
      img: "/croissant.png"
    },
    {
      id: 5,
      title: "Tarta de Queso con Frutos Rojos",
      price: "$5.50",
      desc: "Cheesecake estilo NY con coulis de frambuesa casero.",
      img: "/cheesecake.png"
    },
    {
      id: 6,
      title: "Matcha Latte",
      price: "$5.00",
      desc: "Té verde matcha premium importado, mezclado con leche de avena.",
      img: "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section className="menu section-padding" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <div className="container">
        <div className="text-center">
          <h2 className="title">Nuestro Menú</h2>
          <p className="subtitle">Una selección de nuestras bebidas y repostería artesanal más populares. Hechos al momento, solo para ti.</p>
        </div>
        
        <div className="menu-grid">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="menu-item">
              <img src={item.img} alt={item.title} className="menu-item-img" />
              <div className="menu-item-content">
                <div className="menu-item-header">
                  <h3 className="menu-item-title">{item.title}</h3>
                  <span className="menu-item-price">{item.price}</span>
                </div>
                <p className="menu-item-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center" style={{ marginTop: '4rem' }}>
          <a href="/menu.pdf" download="Menu_Lumina_Cafe.pdf" className="btn btn-outline" style={{ display: 'inline-flex', textDecoration: 'none' }}>Descargar Menú Completo (PDF)</a>
        </div>
      </div>
    </section>
  );
}
