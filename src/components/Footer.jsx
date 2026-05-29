import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Lumina Café</h3>
            <p style={{ color: '#ccc', marginBottom: '1.5rem', maxWidth: '300px' }}>
              Tu refugio diario para un café excepcional y momentos inolvidables.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="social-icon" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4.01c-1 .49-1.98.68-3 .99-1.12-1.25-2.74-2-4.5-2-3.23 0-5.85 2.62-5.85 5.85 0 .46.05.9.15 1.33C4.14 9.94 1.83 5.48 1.83 5.48s-1.02 2.76.71 4.92c-.89-.03-1.74-.28-2.48-.68v.07c0 2.66 1.89 4.88 4.4 5.38-.48.13-1.01.2-1.55.2-.37 0-.74-.04-1.09-.11.7 2.18 2.73 3.77 5.14 3.82-1.88 1.47-4.25 2.35-6.83 2.35-.47 0-.94-.03-1.4-.08 2.44 1.56 5.34 2.47 8.44 2.47 10.13 0 15.67-8.39 15.67-15.67 0-.24 0-.48-.02-.72 1.08-.78 2.02-1.75 2.76-2.88z"></path></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="footer-title">Contacto</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <MapPin size={18} color="#d4a373" />
                <span>Av. Los Pinos 456, Ciudad central</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={18} color="#d4a373" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="footer-title">Horario</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Clock size={18} color="#d4a373" style={{ marginTop: '4px' }} />
                <div>
                  <span style={{ display: 'block' }}>Lunes - Viernes</span>
                  <span style={{ color: '#aaa' }}>7:00 AM - 8:00 PM</span>
                </div>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginTop: '10px' }}>
                <div style={{ width: '18px' }}></div>
                <div>
                  <span style={{ display: 'block' }}>Sábados - Domingos</span>
                  <span style={{ color: '#aaa' }}>8:00 AM - 9:00 PM</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Lumina Café. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
