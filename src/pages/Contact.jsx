import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section className="section-padding" style={{ minHeight: 'calc(100vh - 200px)', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        <div className="text-center">
          <h2 className="title">Contáctanos</h2>
          <p className="subtitle">¿Tienes alguna pregunta, sugerencia o quieres hacer un pedido grande? Estamos aquí para escucharte.</p>
        </div>

        <div className="about-grid" style={{ marginTop: '3rem' }}>
          <div style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>Envíanos un mensaje</h3>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Nombre completo</label>
                <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }} placeholder="Tu nombre" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Correo electrónico</label>
                <input type="email" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }} placeholder="tu@correo.com" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Mensaje</label>
                <textarea rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd', resize: 'vertical' }} placeholder="¿En qué podemos ayudarte?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Enviar Mensaje</button>
            </form>
          </div>

          <div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-text)' }}>Información de Visita</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <MapPin size={24} color="var(--color-primary)" />
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Nuestra Ubicación</h4>
                  <p style={{ color: '#666' }}>Av. Los Pinos 456<br/>Ciudad central, CP 10000</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Clock size={24} color="var(--color-primary)" />
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Horario de Atención</h4>
                  <p style={{ color: '#666' }}>Lunes a Viernes: 7:00 AM - 8:00 PM<br/>Sábados y Domingos: 8:00 AM - 9:00 PM</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Phone size={24} color="var(--color-primary)" />
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Teléfono</h4>
                  <p style={{ color: '#666' }}>+1 (555) 123-4567</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Mail size={24} color="var(--color-primary)" />
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Email</h4>
                  <p style={{ color: '#666' }}>hola@luminacafe.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
