import React from 'react';
import './ItemListContainer.css';

// ItemListContainer recibe la prop "greeting" desde App.jsx
const ItemListContainer = ({ greeting }) => {

  const featuredCategories = [
    { id: 1, name: 'Joyería',    description: 'Piezas únicas hechas a mano',       icon: '💎', count: 48 },
    { id: 2, name: 'Perfumes',   description: 'Fragancias de autor exclusivas',      icon: '🌹', count: 24 },
    { id: 3, name: 'Accesorios', description: 'Detalles que definen el estilo',      icon: '✦',  count: 36 },
  ];

  return (
    <main className="item-list-container" id="catalogo">

      {/* Hero / Bienvenida */}
      <section className="hero" id="inicio">
        <div className="hero__content">
          <p className="hero__tagline">✦ Nueva Colección 2025 ✦</p>
          <h1 className="hero__title">
            Luminosidad<br />
            <em>que perdura</em>
          </h1>

          {/* Mensaje de bienvenida recibido por prop */}
          <p className="hero__greeting">{greeting}</p>

          <div className="hero__actions">
            <a href="#catalogo-grid" className="btn btn--primary">Explorar colección</a>
            <a href="#nosotros"      className="btn btn--ghost">Nuestra historia</a>
          </div>
        </div>
        <div className="hero__decoration" aria-hidden="true">
          <div className="hero__circle hero__circle--1" />
          <div className="hero__circle hero__circle--2" />
          <div className="hero__circle hero__circle--3" />
        </div>
      </section>

      {/* Divisor */}
      <div className="section-divider" aria-hidden="true">
        <span className="section-divider__line" />
        <span className="section-divider__icon">✦</span>
        <span className="section-divider__line" />
      </div>

      {/* Categorías */}
      <section className="categories" id="catalogo-grid">
        <div className="categories__header">
          <h2 className="categories__title">Explorar por categoría</h2>
          <p className="categories__subtitle">
            Cada pieza de nuestra colección es seleccionada con rigor y pasión por la artesanía.
          </p>
        </div>
        <div className="categories__grid">
          {featuredCategories.map((cat, index) => (
            <article
              key={cat.id}
              className="category-card"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <div className="category-card__icon">{cat.icon}</div>
              <h3 className="category-card__name">{cat.name}</h3>
              <p className="category-card__desc">{cat.description}</p>
              <span className="category-card__count">{cat.count} productos</span>
              <div className="category-card__hover-line" />
            </article>
          ))}
        </div>
      </section>

      {/* Banner de valores */}
      <section className="value-banner" id="nosotros">
        <div className="value-banner__inner">
          {[
            { icon: '🚚', title: 'Envío gratis',   desc: 'En pedidos mayores a $5,000' },
            { icon: '🔒', title: 'Pago seguro',    desc: 'Encriptación SSL de 256 bits' },
            { icon: '↩️', title: 'Devoluciones',   desc: '30 días sin preguntas'        },
            { icon: '💬', title: 'Soporte 24/7',   desc: 'Atención personalizada'       },
          ].map((item) => (
            <div key={item.title} className="value-item">
              <span className="value-item__icon">{item.icon}</span>
              <div>
                <strong className="value-item__title">{item.title}</strong>
                <p className="value-item__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer" id="contacto">
        <p className="site-footer__logo">✦ Luminary</p>
        <p className="site-footer__copy">© 2025 Luminary Store. Todos los derechos reservados.</p>
      </footer>

    </main>
  );
};

export default ItemListContainer;
