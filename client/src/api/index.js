import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('bazario_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Products API
export const getAllProducts = async (params) => {
  const response = await api.get('/products', { params });
  return response.data;
};

export const getProductById = async (id, params) => {
  const response = await api.get(`/products/${id}`, { params });
  return response.data;
};

export const createProduct = async (data) => {
  const response = await api.post('/products', data);
  return response.data;
};

export const updateProduct = async (id, data) => {
  const response = await api.put(`/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

// Auth API
export const loginUser = async (email, pass) => {
  const response = await api.post('/auth/login', { email, password: pass });
  return response.data;
};

export const registerUser = async (name, email, pass) => {
  const response = await api.post('/auth/register', { name, email, password: pass });
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

// User order functions
export const placeOrder = async (orderData) => {
  const response = await api.post('/orders', orderData);
  return response.data;
};

export const getMyOrders = async (params) => {
  const response = await api.get('/orders/my-orders', { params });
  return response.data;
};

export const getMyOrderById = async (id) => {
  const response = await api.get(`/orders/my-orders/${id}`);
  return response.data;
};

export const cancelMyOrder = async (id) => {
  const response = await api.put(`/orders/my-orders/${id}/cancel`);
  return response.data;
};

// Admin order functions
export const getAllOrders = async (params) => {
  const response = await api.get('/orders', { params });
  return response.data;
};

export const getOrderById = async (id) => {
  const response = await api.get(`/orders/${id}`);
  return response.data;
};

export const updateOrderStatus = async (id, data) => {
  const response = await api.put(`/orders/${id}/status`, data);
  return response.data;
};

export const getOrderStats = async () => {
  const response = await api.get('/orders/stats');
  return response.data;
};

export default api;
