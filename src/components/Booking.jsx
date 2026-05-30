import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, FileText, Check } from 'lucide-react';

export default function Booking({ services }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);

  // Load booked slots from localStorage to simulate double booking prevention
  useEffect(() => {
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    setBookedSlots(appointments);
  }, [step]);

  // Standard work hours time slots
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '01:00 PM', '02:00 PM', 
    '03:00 PM', '04:00 PM', '05:00 PM', 
    '06:00 PM', '07:00 PM'
  ];

  // Helper to check if a specific time is already booked for the selected date
  const isTimeSlotBooked = (time) => {
    return bookedSlots.some(
      (app) => app.date === bookingDate && app.time === time && app.status !== 'cancelled'
    );
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleDateTimeConfirm = () => {
    if (bookingDate && bookingTime) {
      setStep(3);
    }
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    // Create the new appointment object
    const newAppointment = {
      id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      duration: selectedService.duration,
      date: bookingDate,
      time: bookingTime,
      clientName,
      clientPhone,
      clientNotes,
      status: 'pending', // pending, confirmed, completed, cancelled
      createdAt: new Date().toISOString()
    };

    // Save appointment to simulated database in localStorage
    const currentAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    localStorage.setItem('appointments', JSON.stringify([newAppointment, ...currentAppointments]));

    // Proceed to success step
    setStep(4);
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedService(null);
    setBookingDate('');
    setBookingTime('');
    setClientName('');
    setClientPhone('');
    setClientNotes('');
  };

  // Get minimum date (today) for date picker
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className="booking-wrapper">
      <div className="booking-header">
        <h2>Reserva tu Cita</h2>
        <p className="text-gold">Sencillo, rápido y sin contratiempos</p>
      </div>

      {step < 4 && (
        <div className="booking-steps-nav">
          <div className={`booking-step-indicator ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            1. Servicio
          </div>
          <div className={`booking-step-indicator ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            2. Fecha y Hora
          </div>
          <div className={`booking-step-indicator ${step >= 3 ? 'active' : ''}`}>
            3. Detalles
          </div>
        </div>
      )}

      <div className="booking-body">
        {/* STEP 1: Select Service */}
        {step === 1 && (
          <div className="booking-step-content">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', fontWeight: 600 }}>
              Selecciona un Servicio
            </h3>
            <div className="services-list-booking">
              {services.map((service) => (
                <div 
                  key={service.id} 
                  className={`service-select-item ${selectedService?.id === service.id ? 'selected' : ''}`}
                  onClick={() => handleServiceSelect(service)}
                >
                  <div>
                    <h4 style={{ textTransform: 'uppercase', fontSize: '1rem', fontWeight: 600 }}>{service.name}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>{service.description}</p>
                    <div className="service-duration">{service.duration} mins</div>
                  </div>
                  <div className="service-price-tag">${service.price}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Choose Date & Time */}
        {step === 2 && (
          <div className="booking-step-content">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', fontWeight: 600 }}>
              Elige la Fecha y Hora
            </h3>
            <div className="booking-grid-datetime">
              <div>
                <div className="form-group">
                  <label className="form-label">Fecha de Reserva</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="date" 
                      className="form-input" 
                      min={getTodayDateString()}
                      value={bookingDate}
                      onChange={(e) => { setBookingDate(e.target.value); setBookingTime(''); }}
                      required
                    />
                  </div>
                </div>
                {bookingDate && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Mostrando horarios disponibles para el: <strong className="text-gold">{bookingDate}</strong>
                  </p>
                )}
              </div>

              <div>
                <label className="form-label">Horarios Disponibles</label>
                {bookingDate ? (
                  <div className="time-slots-grid">
                    {timeSlots.map((time) => {
                      const booked = isTimeSlotBooked(time);
                      return (
                        <button
                          key={time}
                          type="button"
                          className={`time-slot ${bookingTime === time ? 'selected' : ''}`}
                          disabled={booked}
                          style={{
                            opacity: booked ? 0.3 : 1,
                            cursor: booked ? 'not-allowed' : 'pointer',
                            border: booked ? '1px solid rgba(255,255,255,0.05)' : ''
                          }}
                          onClick={() => !booked && setBookingTime(time)}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    Por favor selecciona una fecha primero.
                  </p>
                )}
              </div>
            </div>

            <div className="booking-footer">
              <button className="btn-secondary" onClick={() => setStep(1)}>Atrás</button>
              <button 
                className="btn-primary" 
                disabled={!bookingDate || !bookingTime}
                onClick={handleDateTimeConfirm}
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Client Info */}
        {step === 3 && (
          <div className="booking-step-content">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', fontWeight: 600 }}>
              Información de Contacto
            </h3>
            <form onSubmit={handleSubmitBooking}>
              <div className="form-group">
                <label className="form-label">Nombre Completo</label>
                <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="ej. Abdiel Soto"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Teléfono / WhatsApp</label>
                <input 
                  type="tel" 
                  className="form-input" 
                  placeholder="ej. +506 8888 8888"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Notas Adicionales (Opcional)</label>
                <textarea 
                  className="form-input" 
                  rows="3"
                  placeholder="ej. Algún requerimiento o preferencia especial..."
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                />
              </div>

              <div className="booking-summary-card">
                <h4 style={{ textTransform: 'uppercase', fontSize: '0.85rem', color: 'var(--text-gold)', marginBottom: '1rem', fontWeight: 600 }}>
                  Resumen de la Cita
                </h4>
                <div className="summary-row">
                  <span>Servicio:</span>
                  <strong>{selectedService?.name}</strong>
                </div>
                <div className="summary-row">
                  <span>Precio:</span>
                  <strong className="text-gold">${selectedService?.price}</strong>
                </div>
                <div className="summary-row">
                  <span>Fecha:</span>
                  <strong>{bookingDate}</strong>
                </div>
                <div className="summary-row">
                  <span>Hora:</span>
                  <strong>{bookingTime}</strong>
                </div>
              </div>

              <div className="booking-footer">
                <button type="button" className="btn-secondary" onClick={() => setStep(2)}>Atrás</button>
                <button type="submit" className="btn-primary">Confirmar Reserva</button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 4: Success Message */}
        {step === 4 && (
          <div className="booking-step-content booking-success-card">
            <div className="success-icon-wrapper">
              <Check size={40} />
            </div>
            <h3 style={{ fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>
              ¡Reserva Recibida!
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxW: '500px', margin: '0 auto 2rem' }}>
              Tu cita ha sido agendada exitosamente. Estará en estado <span className="status-badge pending">Pendiente</span> hasta que sea verificada en nuestro panel de control.
            </p>

            <div className="booking-summary-card" style={{ maxWidth: '500px', margin: '0 auto 2rem' }}>
              <div className="summary-row">
                <span>Servicio:</span>
                <strong>{selectedService?.name}</strong>
              </div>
              <div className="summary-row">
                <span>Fecha:</span>
                <strong>{bookingDate}</strong>
              </div>
              <div className="summary-row">
                <span>Hora:</span>
                <strong>{bookingTime}</strong>
              </div>
              <div className="summary-row">
                <span>Cliente:</span>
                <strong>{clientName}</strong>
              </div>
            </div>

            <button className="btn-primary" onClick={resetBooking}>
              Hacer Otra Reserva
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
