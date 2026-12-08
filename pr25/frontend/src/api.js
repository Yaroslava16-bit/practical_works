import axios from 'axios';

// Используем переменную окружения (в CRA она должна начинаться с REACT_APP_)
// Если переменной нет, используем localhost
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/items';

export const api = {
  getItems: () => axios.get(API_URL),
  createItem: (data) => axios.post(API_URL, data),
  updateItem: (id, data) => axios.put(`${API_URL}/${id}`, data),
  deleteItem: (id) => axios.delete(`${API_URL}/${id}`)
};
