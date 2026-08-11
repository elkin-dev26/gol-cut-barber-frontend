/**
 * @file AppointmentBooking.jsx
 * @description Componente Front-End para el agendamiento de citas en Gol Cut Barber.
 * @evidence GA7-220501096-AA4-EV03
 */

import React, { useState } from 'react';

const BARBEROS = [
  { id: 1, nombre: 'Carlos Gómez', especialidad: 'Corte Urbano & Barba' },
  { id: 2, nombre: 'Mateo Morales', especialidad: 'Diseños & Degradados' }
];

const SERVICIOS = [
  { id: 's1', nombre: 'Corte de Cabello', precio: 25000 },
  { id: 's2', nombre: 'Arreglo de Barba', precio: 15000 },
  { id: 's3', nombre: 'Combo Gol Cut (Corte + Barba)', precio: 35000 }
];

export const AppointmentBooking = () => {
  const [formData, setFormData] = useState({
    clienteNombre: '',
    clienteTelefono: '',
    barberoId: '',
    servicioId: '',
    fecha: '',
    hora: ''
  });

  const [reservaConfirmada, setReservaConfirmada] = useState(null);
  const [errorMensaje, setErrorMensaje] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitReserva = (e) => {
    e.preventDefault();
    setErrorMensaje('');

    const { clienteNombre, clienteTelefono, barberoId, servicioId, fecha, hora } = formData;
    if (!clienteNombre || !clienteTelefono || !barberoId || !servicioId || !fecha || !hora) {
      setErrorMensaje('Por favor complete todos los campos obligatorios para agendar la cita.');
      return;
    }

    const barberoSeleccionado = BARBEROS.find(b => b.id === parseInt(barberoId));
    const servicioSeleccionado = SERVICIOS.find(s => s.id === servicioId);

    setReservaConfirmada({
      ...formData,
      barberoNombre: barberoSeleccionado ? barberoSeleccionado.nombre : '',
      servicioNombre: servicioSeleccionado ? servicioSeleccionado.nombre : '',
      precioTotal: servicioSeleccionado ? servicioSeleccionado.precio : 0
    });
  };

  return (
    <div style={{ maxWidth: '500px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'sans-serif' }}>
      <h2>Gol Cut Barber - Agendamiento de Citas</h2>
      
      {errorMensaje && <p style={{ color: 'red' }}>{errorMensaje}</p>}

      <form onSubmit={handleSubmitReserva}>
        <div style={{ marginBottom: '12px' }}>
          <label>Nombre Completo:</label>
          <input type="text" name="clienteNombre" value={formData.clienteNombre} onChange={handleInputChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label>Teléfono:</label>
          <input type="tel" name="clienteTelefono" value={formData.clienteTelefono} onChange={handleInputChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label>Barbero:</label>
          <select name="barberoId" value={formData.barberoId} onChange={handleInputChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
            <option value="">-- Seleccionar --</option>
            {BARBEROS.map(b => <option key={b.id} value={b.id}>{b.nombre} ({b.especialidad})</option>)}
          </select>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label>Servicio:</label>
          <select name="servicioId" value={formData.servicioId} onChange={handleInputChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }}>
            <option value="">-- Seleccionar --</option>
            {SERVICIOS.map(s => <option key={s.id} value={s.id}>{s.nombre} - ${s.precio.toLocaleString('es-CO')}</option>)}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
          <div style={{ flex: 1 }}>
            <label>Fecha:</label>
            <input type="date" name="fecha" value={formData.fecha} onChange={handleInputChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label>Hora:</label>
            <input type="time" name="hora" value={formData.hora} onChange={handleInputChange} style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
          </div>
        </div>

        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
          Confirmar Reserva
        </button>
      </form>

      {reservaConfirmada && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e9f5ff', border: '1px solid #b8daff', borderRadius: '4px' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#004085' }}>¡Reserva Confirmada Exitosamente!</h4>
          <p><strong>Cliente:</strong> {reservaConfirmada.clienteNombre}</p>
          <p><strong>Barbero:</strong> {reservaConfirmada.barberoNombre}</p>
          <p><strong>Servicio:</strong> {reservaConfirmada.servicioNombre}</p>
          <p><strong>Fecha y Hora:</strong> {reservaConfirmada.fecha} a las {reservaConfirmada.hora}</p>
          <p><strong>Total:</strong> ${reservaConfirmada.precioTotal.toLocaleString('es-CO')}</p>
        </div>
      )}
    </div>
  );
};

export default AppointmentBooking;