import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001/api/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.response.use(
  response => response,
  error => {
    if (!error.response) {
      error.friendlyMessage = 'No se puede conectar con el servidor. Verifica tu red.';
    } else {
      const messages = {
        400: 'Datos inválidos. Revisa los campos del formulario.',
        404: 'El recurso solicitado no existe.',
        500: 'Error interno del servidor. Intenta más tarde.',
      };
      error.friendlyMessage = messages[error.response.status]
        || `Error inesperado (${error.response.status}).`;
    }
    return Promise.reject(error);
  }
);

export default api;
