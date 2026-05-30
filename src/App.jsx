import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TransparentImage from './components/TransparentImage';
import Booking from './components/Booking';
import AdminDashboard from './components/AdminDashboard';
import { 
  Scissors, Calendar, Shield, MapPin, Phone, Mail, Clock, 
  ChevronRight, Star, Award, TrendingUp 
} from 'lucide-react';

// Default mock database structure to be initialized in localStorage if empty
const DEFAULT_SERVICES = [
  {
    id: 'SRV-1',
    name: 'Corte de Cabello Clásico',
    description: 'Corte clásico con tijera y máquina, lavado premium, peinado e hidratación.',
    duration: 30,
    price: 20
  },
  {
    id: 'SRV-2',
    name: 'Afeitado Toalla Caliente',
    description: 'Afeitado tradicional con navaja libre, espuma humectante y toalla vaporizada.',
    duration: 25,
    price: 15
  },
  {
    id: 'SRV-3',
    name: 'Tatuaje Personalizado VIP',
    description: 'Diseño exclusivo personalizado realizado en cabina esterilizada de alta calidad.',
    duration: 120,
    price: 80
  },
  {
    id: 'SRV-4',
    name: 'Combo Barba y Cabello',
    description: 'Servicio integral de corte premium más perfilado e hidratación profunda de barba.',
    duration: 50,
    price: 30
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'PRD-1',
    name: 'Aceite Texas Beard Co.',
    description: 'Aceite orgánico premium con extractos naturales para hidratar y perfumar tu barba.',
    price: 13.25,
    stock: 15,
    src: '/imagenes/WhatsApp Image 2026-05-30 at 14.08.08.jpeg',
    badge: 'POPULAR'
  },
  {
    id: 'PRD-2',
    name: 'Pomada Uppercut Deluxe',
    description: 'Fijación fuerte y brillo natural, ideal para peinados modernos con base acuosa fácil de lavar.',
    price: 20.00,
    stock: 12,
    src: '/imagenes/WhatsApp Image 2026-05-30 at 14.08.09.jpeg',
    badge: 'NUEVO'
  },
  {
    id: 'PRD-3',
    name: 'Brocha de Afeitar Tradicional',
    description: 'Brocha clásica de cerdas naturales que genera una espuma rica y exfolia tu rostro con suavidad.',
    price: 25.00,
    stock: 8,
    src: '/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (2).jpeg',
    badge: ''
  },
  {
    id: 'PRD-4',
    name: 'Navaja Libre de Acero',
    description: 'Navaja clásica plegable de acero inoxidable premium para un perfilado extremadamente preciso.',
    price: 45.00,
    stock: 4,
    src: '/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (3).jpeg',
    badge: 'EXCLUSIVO'
  }
];

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'admin'
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);

  // Initialize data stores from localStorage or default configurations
  useEffect(() => {
    const savedServices = localStorage.getItem('services_custom');
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      setServices(DEFAULT_SERVICES);
      localStorage.setItem('services_custom', JSON.stringify(DEFAULT_SERVICES));
    }

    const savedProducts = localStorage.getItem('products_custom');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(DEFAULT_PRODUCTS);
      localStorage.setItem('products_custom', JSON.stringify(DEFAULT_PRODUCTS));
    }

    // Initialize an empty appointments array if not exist
    if (!localStorage.getItem('appointments')) {
      localStorage.setItem('appointments', JSON.stringify([]));
    }
  }, []);

  const handleNavigate = (newView) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // 1. ADMIN VIEW
  if (view === 'admin') {
    return (
      <AdminDashboard 
        onLogout={() => handleNavigate('home')}
        services={services}
        setServices={setServices}
        products={products}
        setProducts={setProducts}
      />
    );
  }

  // 2. PUBLIC HOME VIEW
  return (
    <div>
      {/* Navigation */}
      <Navbar onNavigate={handleNavigate} currentView={view} />

      {/* Hero Section */}
      <header id="inicio" className="hero">
        <div className="hero-content">
          <p className="hero-subtitle">Estilo, Precisión y Tradición</p>
          <div className="hero-ornament">
            <Scissors />
          </div>
          <h1 className="hero-title">
            BARBER SHOP
            <span>EST. 1987</span>
          </h1>
          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' })}
            >
              Reservar Cita
            </button>
            <button 
              className="btn-secondary"
              onClick={() => document.getElementById('productos').scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Tienda
            </button>
          </div>
        </div>
        <div className="scroll-down" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
          <span>Desplazarse</span>
          <ChevronRight style={{ transform: 'rotate(90deg)' }} />
        </div>
      </header>

      {/* Welcome / About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrapper">
              <img 
                src="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (1).jpeg" 
                alt="Barbershop Interior" 
                className="about-img"
              />
            </div>
            <div>
              <p className="text-gold" style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem' }}>
                Bienvenidos a Nuestra Sede
              </p>
              <h2 style={{ fontSize: '2.5rem', textTransform: 'uppercase', marginBottom: '2rem', lineHeight: '1.2' }}>
                UNA EXPERIENCIA DE CORTE SUPERIOR
              </h2>
              <p className="about-quote">
                "No solo esculpimos cortes de cabello, moldeamos la confianza y preservamos la gran tradición de la barbería clásica."
              </p>
              <p className="about-text">
                En nuestro estudio combinamos el arte clásico de la navaja libre con las tendencias y técnicas modernas. Contamos con un espacio diseñado para tu comodidad y relajación total, donde cada servicio se realiza con minuciosa dedicación y productos orgánicos de la más alta calidad.
              </p>
              <p className="about-text">
                Además de cortes y perfilados de barba premium, contamos con una cabina privada certificada para tatuajes personalizados en un ambiente totalmente esterilizado e higiénico.
              </p>
              <div className="about-signature">
                <div className="signature-img">Abdiel Soto</div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase' }}>Abdiel Soto</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Fundador & Director Estilista</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="services-section">
        <div className="container">
          <div className="section-header">
            <p className="text-gold" style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600 }}>Nuestros Servicios</p>
            <h2 className="section-title">Servicios & Tarifas</h2>
            <div className="section-divider">
              <Scissors />
            </div>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon-wrapper">
                  <Scissors size={24} />
                </div>
                <h3 className="service-title">{service.name}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-price-tag">${service.price}</div>
                <div className="service-duration">{service.duration} minutos de servicio</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section (Shop) */}
      <section id="productos" className="shop-section">
        <div className="container">
          <div className="section-header">
            <p className="text-gold" style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600 }}>Tienda Exclusiva</p>
            <h2 className="section-title">Productos Premium</h2>
            <div className="section-divider">
              <Scissors />
            </div>
          </div>

          <div className="shop-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  {/* Custom image background remover component */}
                  <TransparentImage 
                    src={product.src} 
                    alt={product.name} 
                    className="product-image"
                    tolerance={45} 
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-price-section">
                    <span className="product-price">${product.price}</span>
                    <span className="product-stock">({product.stock} en stock)</span>
                  </div>
                  <button className="btn-add-cart">
                    Comprar Ahora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="gallery-section">
        <div className="container">
          <div className="section-header">
            <p className="text-gold" style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600 }}>Nuestra Galería</p>
            <h2 className="section-title">Trabajos & Resultados</h2>
            <div className="section-divider">
              <Scissors />
            </div>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (1).jpeg" alt="Corte Clásico" className="gallery-image" />
              <div className="gallery-overlay">
                <h4 className="gallery-title">Estudio & Sillas</h4>
                <p className="gallery-category">Nuestras Instalaciones</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08.jpeg" alt="Perfilado de Barba" className="gallery-image" />
              <div className="gallery-overlay">
                <h4 className="gallery-title">Elixir de Barba</h4>
                <p className="gallery-category">Cuidado Premium</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (3).jpeg" alt="Navaja Libre" className="gallery-image" />
              <div className="gallery-overlay">
                <h4 className="gallery-title">Perfilados a Navaja</h4>
                <p className="gallery-category">Tradición Clásica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="reservar" className="booking-section">
        <div className="container">
          <div className="section-header">
            <p className="text-gold" style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600 }}>Agenda Hoy Mismo</p>
            <h2 className="section-title">Reservas en Línea</h2>
            <div className="section-divider">
              <Scissors />
            </div>
          </div>

          <Booking services={services} />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="logo footer-info-logo">
                <Scissors className="logo-icon" size={20} />
                <span>SALON BD</span>
              </div>
              <p className="footer-info-desc">
                Uniendo el arte clásico de la barbería de toalla caliente con la vanguardia moderna. Visítanos y descubre un espacio diseñado exclusivamente para el caballero contemporáneo.
              </p>
            </div>
            
            <div>
              <h4 className="footer-title">Horarios de Atención</h4>
              <ul className="footer-links" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <li style={{ display: 'flex', justifyContent: 'between', marginBottom: '0.8rem' }}>
                  <span>Lunes - Viernes:</span>
                  <span style={{ marginLeft: 'auto' }} className="text-gold">9:00 AM - 8:00 PM</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'between', marginBottom: '0.8rem' }}>
                  <span>Sábados:</span>
                  <span style={{ marginLeft: 'auto' }} className="text-gold">9:00 AM - 6:00 PM</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'between', marginBottom: '0.8rem' }}>
                  <span>Domingos:</span>
                  <span style={{ marginLeft: 'auto' }} className="text-gold">Cerrado</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Contacto</h4>
              <div className="footer-contact-item">
                <MapPin size={18} />
                <span>100 metros Norte del Parque Central, San José, Costa Rica</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={18} />
                <span>+506 2222-2222</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} />
                <span>contacto@barberiasbd.com</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} SALON BARBERÍA BD. Todos los derechos reservados.</p>
            <p style={{ display: 'flex', gap: '15px' }}>
              <a href="#admin" onClick={(e) => { e.preventDefault(); handleNavigate('admin'); }} className="text-gold" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Shield size={12} /> Acceso Administrativo
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
