import React, { useState, useEffect } from 'react';
import { 
  Lock, LayoutDashboard, Calendar, ShoppingBag, Scissors, 
  LogOut, Plus, Trash2, Check, X, CheckSquare, Edit, RefreshCw 
} from 'lucide-react';

export default function AdminDashboard({ onLogout, services, setServices, products, setProducts }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Dashboard view selection: 'stats', 'appointments', 'services', 'products'
  const [activeTab, setActiveTab] = useState('stats');
  
  // Simulated DB states
  const [appointments, setAppointments] = useState([]);
  
  // Editing and creation states (Modals & Forms)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'add_appointment', 'edit_service', 'add_service', 'edit_product', 'add_product'
  const [currentEditItem, setCurrentEditItem] = useState(null);

  // Form states - Service
  const [serviceName, setServiceName] = useState('');
  const [serviceDesc, setServiceDesc] = useState('');
  const [serviceDuration, setServiceDuration] = useState('');
  const [servicePrice, setServicePrice] = useState('');

  // Form states - Product
  const [productName, setProductName] = useState('');
  const [productDesc, setProductDesc] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productStock, setProductStock] = useState('');
  const [productImage, setProductImage] = useState('');
  const [productBadge, setProductBadge] = useState('');

  // Form states - Manual Appointment
  const [appClientName, setAppClientName] = useState('');
  const [appClientPhone, setAppClientPhone] = useState('');
  const [appServiceId, setAppServiceId] = useState('');
  const [appDate, setAppDate] = useState('');
  const [appTime, setAppTime] = useState('');
  const [appNotes, setAppNotes] = useState('');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Load appointments from localStorage
  useEffect(() => {
    const savedApps = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(savedApps);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.toLowerCase() === 'abdiel' && password === 'SotoMontero2012!') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Usuario o contraseña incorrectos.');
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = appointments.map(app => {
      if (app.id === id) {
        return { ...app, status: newStatus };
      }
      return app;
    });
    setAppointments(updated);
    localStorage.setItem('appointments', JSON.stringify(updated));
  };

  const handleDeleteAppointment = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este registro de cita permanentemente?')) {
      const updated = appointments.filter(app => app.id !== id);
      setAppointments(updated);
      localStorage.setItem('appointments', JSON.stringify(updated));
    }
  };

  // Service Operations
  const handleOpenAddService = () => {
    setServiceName('');
    setServiceDesc('');
    setServiceDuration('30');
    setServicePrice('15');
    setModalType('add_service');
    setIsModalOpen(true);
  };

  const handleOpenEditService = (service) => {
    setCurrentEditItem(service);
    setServiceName(service.name);
    setServiceDesc(service.description);
    setServiceDuration(service.duration);
    setServicePrice(service.price);
    setModalType('edit_service');
    setIsModalOpen(true);
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!serviceName || !servicePrice) return;

    let updatedServices;
    if (modalType === 'add_service') {
      const newService = {
        id: 'SRV-' + Math.floor(1000 + Math.random() * 9000),
        name: serviceName,
        description: serviceDesc,
        duration: parseInt(serviceDuration) || 30,
        price: parseFloat(servicePrice) || 0
      };
      updatedServices = [...services, newService];
    } else {
      updatedServices = services.map(s => {
        if (s.id === currentEditItem.id) {
          return {
            ...s,
            name: serviceName,
            description: serviceDesc,
            duration: parseInt(serviceDuration) || 30,
            price: parseFloat(servicePrice) || 0
          };
        }
        return s;
      });
    }

    setServices(updatedServices);
    localStorage.setItem('services_custom', JSON.stringify(updatedServices));
    setIsModalOpen(false);
  };

  const handleDeleteService = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este servicio? No se mostrará más en el catálogo público.')) {
      const updated = services.filter(s => s.id !== id);
      setServices(updated);
      localStorage.setItem('services_custom', JSON.stringify(updated));
    }
  };

  // Product Operations
  const handleOpenAddProduct = () => {
    setProductName('');
    setProductDesc('');
    setProductPrice('20');
    setProductStock('10');
    setProductImage('');
    setProductBadge('');
    setModalType('add_product');
    setIsModalOpen(true);
  };

  const handleOpenEditProduct = (product) => {
    setCurrentEditItem(product);
    setProductName(product.name);
    setProductDesc(product.description || '');
    setProductPrice(product.price);
    setProductStock(product.stock || 0);
    setProductImage(product.src || '');
    setProductBadge(product.badge || '');
    setModalType('edit_product');
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productName || !productPrice) return;

    let updatedProducts;
    if (modalType === 'add_product') {
      const newProduct = {
        id: 'PRD-' + Math.floor(1000 + Math.random() * 9000),
        name: productName,
        description: productDesc,
        price: parseFloat(productPrice) || 0,
        stock: parseInt(productStock) || 0,
        src: productImage || '/imagenes/WhatsApp Image 2026-05-30 at 14.08.08.jpeg', // Fallback to a default uploaded image
        badge: productBadge
      };
      updatedProducts = [...products, newProduct];
    } else {
      updatedProducts = products.map(p => {
        if (p.id === currentEditItem.id) {
          return {
            ...p,
            name: productName,
            description: productDesc,
            price: parseFloat(productPrice) || 0,
            stock: parseInt(productStock) || 0,
            src: productImage || p.src,
            badge: productBadge
          };
        }
        return p;
      });
    }

    setProducts(updatedProducts);
    localStorage.setItem('products_custom', JSON.stringify(updatedProducts));
    setIsModalOpen(false);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este producto?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      localStorage.setItem('products_custom', JSON.stringify(updated));
    }
  };

  // Manual Appointment Operations
  const handleOpenAddAppointment = () => {
    setAppClientName('');
    setAppClientPhone('');
    setAppServiceId(services[0]?.id || '');
    setAppDate('');
    setAppTime('09:00 AM');
    setAppNotes('');
    setModalType('add_appointment');
    setIsModalOpen(true);
  };

  const handleSaveManualAppointment = (e) => {
    e.preventDefault();
    if (!appClientName || !appClientPhone || !appDate) return;

    const selectedSrv = services.find(s => s.id === appServiceId);
    const newApp = {
      id: 'BK-MAN-' + Math.floor(1000 + Math.random() * 9000),
      serviceId: appServiceId,
      serviceName: selectedSrv ? selectedSrv.name : 'Servicio Manual',
      price: selectedSrv ? selectedSrv.price : 0,
      duration: selectedSrv ? selectedSrv.duration : 30,
      date: appDate,
      time: appTime,
      clientName: appClientName,
      clientPhone: appClientPhone,
      clientNotes: appNotes,
      status: 'confirmed', // Manually added are usually confirmed
      createdAt: new Date().toISOString()
    };

    const updated = [newApp, ...appointments];
    setAppointments(updated);
    localStorage.setItem('appointments', JSON.stringify(updated));
    setIsModalOpen(false);
  };

  // Analytics helper variables
  const totalBookings = appointments.length;
  const pendingBookings = appointments.filter(a => a.status === 'pending').length;
  const confirmedBookings = appointments.filter(a => a.status === 'confirmed').length;
  const completedBookings = appointments.filter(a => a.status === 'completed').length;
  
  const estimatedRevenue = appointments
    .filter(a => a.status === 'confirmed' || a.status === 'completed')
    .reduce((sum, app) => sum + parseFloat(app.price || 0), 0);

  const realRevenue = appointments
    .filter(a => a.status === 'completed')
    .reduce((sum, app) => sum + parseFloat(app.price || 0), 0);

  // Filter and search appointments
  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = 
      app.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.clientPhone.includes(searchQuery) ||
      app.id.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Login view if not logged in
  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <div className="admin-login-card">
          <div className="login-header">
            <h2>Acceso Administrativo</h2>
            <p>Ingresa tus credenciales para gestionar el sistema</p>
          </div>
          {loginError && <div className="login-error">{loginError}</div>}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Usuario</label>
              <input 
                type="text" 
                className="form-input" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Nombre de usuario"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input 
                type="password" 
                className="form-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                required
              />
            </div>
            <button type="submit" className="btn-primary btn-login">
              <Lock size={14} />
              Iniciar Sesión
            </button>
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={onLogout} 
              style={{ width: '100%', marginTop: '0.8rem', border: 'none' }}
            >
              Volver al Inicio
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-view-wrapper">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-sans)', fontWeight: 700, color: 'var(--text-gold)' }}>
            PANEL ADMIN
          </h2>
        </div>
        <ul className="admin-sidebar-menu">
          <li 
            className={`admin-menu-item ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            <LayoutDashboard />
            <span>Resumen</span>
          </li>
          <li 
            className={`admin-menu-item ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            <Calendar />
            <span>Citas ({pendingBookings > 0 ? pendingBookings : totalBookings})</span>
          </li>
          <li 
            className={`admin-menu-item ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            <Scissors />
            <span>Servicios</span>
          </li>
          <li 
            className={`admin-menu-item ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <ShoppingBag />
            <span>Productos</span>
          </li>
        </ul>
        <div className="admin-sidebar-footer">
          <button className="btn-admin-logout" onClick={() => setIsAuthenticated(false)}>
            <LogOut size={14} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="admin-main-content">
        
        {/* STATS OVERVIEW TAB */}
        {activeTab === 'stats' && (
          <div>
            <div className="admin-page-header">
              <div className="admin-page-title">
                <h1>Panel de Resumen</h1>
                <p>Estadísticas del negocio e ingresos acumulados</p>
              </div>
              <button className="btn-primary" onClick={handleOpenAddAppointment}>
                <Plus size={14} />
                Agregar Cita Manual
              </button>
            </div>

            <div className="admin-analytics-grid">
              <div className="analytics-card">
                <div className="analytics-info">
                  <h3>Ingreso Realizado</h3>
                  <div className="value">${realRevenue}</div>
                </div>
                <div className="analytics-icon-wrapper">
                  <CheckSquare size={24} />
                </div>
              </div>
              <div className="analytics-card">
                <div className="analytics-info">
                  <h3>Ingreso Proyectado</h3>
                  <div className="value">${estimatedRevenue}</div>
                </div>
                <div className="analytics-icon-wrapper">
                  <ShoppingBag size={24} />
                </div>
              </div>
              <div className="analytics-card">
                <div className="analytics-info">
                  <h3>Total Reservas</h3>
                  <div className="value">{totalBookings}</div>
                </div>
                <div className="analytics-icon-wrapper">
                  <Calendar size={24} />
                </div>
              </div>
              <div className="analytics-card">
                <div className="analytics-info">
                  <h3>Citas Pendientes</h3>
                  <div className="value" style={{ color: pendingBookings > 0 ? 'var(--gold-primary)' : 'inherit' }}>
                    {pendingBookings}
                  </div>
                </div>
                <div className="analytics-icon-wrapper">
                  <RefreshCw size={24} />
                </div>
              </div>
            </div>

            <h2 style={{ textTransform: 'uppercase', fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 600 }}>
              Citas Pendientes de Aprobación
            </h2>
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Cliente</th>
                    <th>Teléfono</th>
                    <th>Servicio</th>
                    <th>Fecha & Hora</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.filter(a => a.status === 'pending').length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic', padding: '2rem' }}>
                        No hay citas pendientes por el momento.
                      </td>
                    </tr>
                  ) : (
                    appointments.filter(a => a.status === 'pending').map((app) => (
                      <tr key={app.id}>
                        <td><strong>{app.id}</strong></td>
                        <td>{app.clientName}</td>
                        <td>{app.clientPhone}</td>
                        <td>{app.serviceName}</td>
                        <td>{app.date} @ {app.time}</td>
                        <td>${app.price}</td>
                        <td>
                          <div className="action-buttons-cell">
                            <button 
                              className="btn-action" 
                              onClick={() => handleStatusChange(app.id, 'confirmed')}
                              title="Confirmar Cita"
                            >
                              <Check size={14} style={{ color: '#5cb85c' }} />
                            </button>
                            <button 
                              className="btn-action" 
                              onClick={() => handleStatusChange(app.id, 'cancelled')}
                              title="Cancelar Cita"
                            >
                              <X size={14} style={{ color: '#d9534f' }} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* APPOINTMENTS MANAGER TAB */}
        {activeTab === 'appointments' && (
          <div>
            <div className="admin-page-header">
              <div className="admin-page-title">
                <h1>Gestión de Citas</h1>
                <p>Monitorea, confirma, edita o cancela reservas registradas</p>
              </div>
              <button className="btn-primary" onClick={handleOpenAddAppointment}>
                <Plus size={14} />
                Agregar Cita
              </button>
            </div>

            {/* Filter and Search Bar */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Buscar por cliente, teléfono o código..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ flexGrow: 1 }}
              />
              <select 
                className="form-input" 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{ width: '200px' }}
              >
                <option value="all">Todos los Estados</option>
                <option value="pending">Pendientes</option>
                <option value="confirmed">Confirmadas</option>
                <option value="completed">Completadas</option>
                <option value="cancelled">Canceladas</option>
              </select>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Cliente</th>
                    <th>Teléfono</th>
                    <th>Servicio</th>
                    <th>Fecha & Hora</th>
                    <th>Precio</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', color: 'var(--text-muted)', fontStyle: 'italic', padding: '2rem' }}>
                        No se encontraron citas con los filtros aplicados.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((app) => (
                      <tr key={app.id}>
                        <td><strong>{app.id}</strong></td>
                        <td>
                          <div>{app.clientName}</div>
                          {app.clientNotes && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nota: {app.clientNotes}</div>}
                        </td>
                        <td>{app.clientPhone}</td>
                        <td>{app.serviceName}</td>
                        <td>{app.date} @ {app.time}</td>
                        <td>${app.price}</td>
                        <td>
                          <span className={`status-badge ${app.status}`}>
                            {app.status === 'pending' && 'Pendiente'}
                            {app.status === 'confirmed' && 'Confirmada'}
                            {app.status === 'completed' && 'Realizada'}
                            {app.status === 'cancelled' && 'Cancelada'}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons-cell">
                            {app.status === 'pending' && (
                              <button 
                                className="btn-action" 
                                onClick={() => handleStatusChange(app.id, 'confirmed')}
                                title="Confirmar Cita"
                              >
                                <Check size={14} style={{ color: '#5cb85c' }} />
                              </button>
                            )}
                            {app.status === 'confirmed' && (
                              <button 
                                className="btn-action" 
                                onClick={() => handleStatusChange(app.id, 'completed')}
                                title="Marcar Realizada"
                              >
                                <CheckSquare size={14} style={{ color: '#5cb85c' }} />
                              </button>
                            )}
                            {app.status !== 'cancelled' && app.status !== 'completed' && (
                              <button 
                                className="btn-action" 
                                onClick={() => handleStatusChange(app.id, 'cancelled')}
                                title="Cancelar Cita"
                              >
                                <X size={14} style={{ color: '#d9534f' }} />
                              </button>
                            )}
                            <button 
                              className="btn-action delete" 
                              onClick={() => handleDeleteAppointment(app.id)}
                              title="Eliminar Registro"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SERVICES CRUD TAB */}
        {activeTab === 'services' && (
          <div>
            <div className="admin-page-header">
              <div className="admin-page-title">
                <h1>Servicios Ofrecidos</h1>
                <p>Crea, edita o elimina cortes, afeitados y servicios de tatuajes</p>
              </div>
              <button className="btn-primary" onClick={handleOpenAddService}>
                <Plus size={14} />
                Nuevo Servicio
              </button>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Duración</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((srv) => (
                    <tr key={srv.id}>
                      <td><strong>{srv.name}</strong></td>
                      <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {srv.description}
                      </td>
                      <td>{srv.duration} mins</td>
                      <td className="text-gold">${srv.price}</td>
                      <td>
                        <div className="action-buttons-cell">
                          <button className="btn-action" onClick={() => handleOpenEditService(srv)} title="Editar Servicio">
                            <Edit size={14} />
                          </button>
                          <button className="btn-action delete" onClick={() => handleDeleteService(srv.id)} title="Eliminar Servicio">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUCTS CRUD TAB */}
        {activeTab === 'products' && (
          <div>
            <div className="admin-page-header">
              <div className="admin-page-title">
                <h1>Catálogo de Productos</h1>
                <p>Administra los aceites, ceras, navajas y mercadería en stock</p>
              </div>
              <button className="btn-primary" onClick={handleOpenAddProduct}>
                <Plus size={14} />
                Nuevo Producto
              </button>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Imagen</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Etiqueta</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod) => (
                    <tr key={prod.id}>
                      <td>
                        <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '3px' }}>
                          <img src={prod.src} alt={prod.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                        </div>
                      </td>
                      <td><strong>{prod.name}</strong></td>
                      <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {prod.description}
                      </td>
                      <td className="text-gold">${prod.price}</td>
                      <td>
                        <span style={{ color: prod.stock <= 2 ? '#d9534f' : 'inherit', fontWeight: prod.stock <= 2 ? 600 : 'normal' }}>
                          {prod.stock} unidades
                        </span>
                      </td>
                      <td>
                        {prod.badge ? (
                          <span className="status-badge confirmed" style={{ fontSize: '0.6rem' }}>{prod.badge}</span>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>-</span>
                        )}
                      </td>
                      <td>
                        <div className="action-buttons-cell">
                          <button className="btn-action" onClick={() => handleOpenEditProduct(prod)} title="Editar Producto">
                            <Edit size={14} />
                          </button>
                          <button className="btn-action delete" onClick={() => handleDeleteProduct(prod.id)} title="Eliminar Producto">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* FORM MODAL COMPONENT (POPUP DIALOG) */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>
                {modalType === 'add_appointment' && 'Crear Cita Manual'}
                {modalType === 'add_service' && 'Agregar Nuevo Servicio'}
                {modalType === 'edit_service' && 'Editar Servicio'}
                {modalType === 'add_product' && 'Agregar Nuevo Producto'}
                {modalType === 'edit_product' && 'Editar Producto'}
              </h2>
              <button className="btn-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* SERVICE FORM */}
            {(modalType === 'add_service' || modalType === 'edit_service') && (
              <form onSubmit={handleSaveService}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Nombre del Servicio</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={serviceName} 
                      onChange={(e) => setServiceName(e.target.value)}
                      placeholder="ej. Corte de Cabello VIP" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Descripción</label>
                    <textarea 
                      className="form-input" 
                      value={serviceDesc} 
                      onChange={(e) => setServiceDesc(e.target.value)}
                      placeholder="ej. Incluye lavado, hidratación, corte premium y peinado con cera." 
                      rows="3" 
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Duración (minutos)</label>
                      <input 
                        type="number" 
                        className="form-input" 
                        value={serviceDuration} 
                        onChange={(e) => setServiceDuration(e.target.value)}
                        placeholder="30" 
                        min="5"
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Precio ($)</label>
                      <input 
                        type="number" 
                        className="form-input" 
                        value={servicePrice} 
                        onChange={(e) => setServicePrice(e.target.value)}
                        placeholder="25" 
                        min="0"
                        step="0.01"
                        required 
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary">Guardar Servicio</button>
                </div>
              </form>
            )}

            {/* PRODUCT FORM */}
            {(modalType === 'add_product' || modalType === 'edit_product') && (
              <form onSubmit={handleSaveProduct}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Nombre del Producto</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={productName} 
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="ej. Pomada Uppercut Deluxe" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Descripción</label>
                    <textarea 
                      className="form-input" 
                      value={productDesc} 
                      onChange={(e) => setProductDesc(e.target.value)}
                      placeholder="ej. Pomada fijadora de base acuosa y fuerte duración." 
                      rows="3" 
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Precio ($)</label>
                      <input 
                        type="number" 
                        className="form-input" 
                        value={productPrice} 
                        onChange={(e) => setProductPrice(e.target.value)}
                        placeholder="20" 
                        min="0"
                        step="0.01"
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Cantidad en Stock</label>
                      <input 
                        type="number" 
                        className="form-input" 
                        value={productStock} 
                        onChange={(e) => setProductStock(e.target.value)}
                        placeholder="10" 
                        min="0"
                        required 
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Ruta de Imagen (Public folder)</label>
                    <select 
                      className="form-input"
                      value={productImage}
                      onChange={(e) => setProductImage(e.target.value)}
                    >
                      <option value="">Seleccionar una de tus imágenes...</option>
                      <option value="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08.jpeg">Aceite Barber (WhatsApp Image 1)</option>
                      <option value="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (1).jpeg">Salón/Silla Barber (WhatsApp Image 2)</option>
                      <option value="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (2).jpeg">Brocha Afeitar (WhatsApp Image 3)</option>
                      <option value="/imagenes/WhatsApp Image 2026-05-30 at 14.08.08 (3).jpeg">Navaja Libre (WhatsApp Image 4)</option>
                      <option value="/imagenes/WhatsApp Image 2026-05-30 at 14.08.09.jpeg">Lata Pomada (WhatsApp Image 5)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Etiqueta Especial (ej. POPULAR, NUEVO, 10% OFF)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={productBadge} 
                      onChange={(e) => setProductBadge(e.target.value)}
                      placeholder="Ninguno" 
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary">Guardar Producto</button>
                </div>
              </form>
            )}

            {/* MANUAL APPOINTMENT FORM */}
            {modalType === 'add_appointment' && (
              <form onSubmit={handleSaveManualAppointment}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Nombre del Cliente</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={appClientName} 
                      onChange={(e) => setAppClientName(e.target.value)}
                      placeholder="Nombre del cliente" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Teléfono</label>
                    <input 
                      type="tel" 
                      className="form-input" 
                      value={appClientPhone} 
                      onChange={(e) => setAppClientPhone(e.target.value)}
                      placeholder="ej. +506 8888 8888" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Servicio Requerido</label>
                    <select 
                      className="form-input" 
                      value={appServiceId} 
                      onChange={(e) => setAppServiceId(e.target.value)}
                      required
                    >
                      {services.map(s => (
                        <option key={s.id} value={s.id}>{s.name} (${s.price})</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Fecha</label>
                      <input 
                        type="date" 
                        className="form-input" 
                        value={appDate} 
                        onChange={(e) => setAppDate(e.target.value)}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Hora</label>
                      <select 
                        className="form-input" 
                        value={appTime} 
                        onChange={(e) => setAppTime(e.target.value)}
                        required
                      >
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="01:00 PM">01:00 PM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="05:00 PM">05:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                        <option value="07:00 PM">07:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Notas Adicionales</label>
                    <textarea 
                      className="form-input" 
                      value={appNotes} 
                      onChange={(e) => setAppNotes(e.target.value)}
                      placeholder="Notas especiales para la cita..." 
                      rows="2" 
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary">Registrar Cita</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
