const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Ocurrio un error al conectar con el servidor');
  }

  return data;
};

export const getEmpleados = () => request('/empleados');

export const getAsistenciasHoy = () => request('/asistencias/hoy');

export const registrarEntrada = (empleadoId) =>
  request('/asistencias/entrada', {
    method: 'POST',
    body: JSON.stringify({ empleado_id: empleadoId })
  });

export const registrarSalida = (empleadoId) =>
  request('/asistencias/salida', {
    method: 'POST',
    body: JSON.stringify({ empleado_id: empleadoId })
  });
