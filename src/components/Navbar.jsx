import React, { useEffect, useState } from 'react';
import { Scissors, Calendar, User } from 'lucide-react';

export default function Navbar({ onNavigate, currentView }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (currentView !== 'home') {
      onNavigate('home');
      // Wait for re-render then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); onNavigate('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>
          <Scissors className="logo-icon" size={24} />
          <span>SALON BD</span>
        </a>

        <ul className="nav-links">
          <li><a href="#inicio" onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}>Inicio</a></li>
          <li><a href="#servicios" onClick={(e) => { e.preventDefault(); scrollToSection('servicios'); }}>Servicios</a></li>
          <li><a href="#productos" onClick={(e) => { e.preventDefault(); scrollToSection('productos'); }}>Productos</a></li>
          <li><a href="#galeria" onClick={(e) => { e.preventDefault(); scrollToSection('galeria'); }}>Galería</a></li>
          <li>
            <button 
              className="btn-primary nav-btn-book"
              onClick={() => scrollToSection('reservar')}
            >
              <Calendar size={14} />
              Reservar
            </button>
          </li>
          <li>
            <a 
              href="#admin" 
              onClick={(e) => { e.preventDefault(); onNavigate('admin'); }}
              title="Panel de Administración"
              style={{ display: 'flex', alignItems: 'center', opacity: 0.7 }}
            >
              <User size={16} />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
