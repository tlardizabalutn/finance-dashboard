import api from './api';

const transactionService = {
  // Obtener todas las transacciones
  getAll: async () => {
    const response = await api.get('/transactions');
    return response.data;
  },

  // Obtener una transacción por ID
  getById: async (id) => {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  // Crear una nueva transacción
  create: async (transactionData) => {
    const response = await api.post('/transactions', transactionData);
    return response.data;
  },

  // Actualizar una transacción
  update: async (id, transactionData) => {
    const response = await api.put(`/transactions/${id}`, transactionData);
    return response.data;
  },

  // Eliminar una transacción
  delete: async (id) => {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  },

  // Obtener resumen financiero
  getSummary: async () => {
    const response = await api.get('/transactions/summary');
    return response.data;
  },

  // Verificar estado del servidor
  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};

export default transactionService;
