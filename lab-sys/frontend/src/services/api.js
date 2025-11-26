import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const createCrudService = (endpoint) => {
  return {
    getAll: async () => {
      const response = await axios.get(`${API_BASE_URL}/${endpoint}`);
      return response.data;
    },
    getById: async (id) => {
      const response = await axios.get(`${API_BASE_URL}/${endpoint}/${id}`);
      return response.data;
    },
    create: async (data) => {
      const response = await axios.post(`${API_BASE_URL}/${endpoint}`, data);
      return response.data;
    },
    update: async (id, data) => {
      const response = await axios.put(`${API_BASE_URL}/${endpoint}/${id}`, data);
      return response.data;
    },
    delete: async (id) => {
      const response = await axios.delete(`${API_BASE_URL}/${endpoint}/${id}`);
      return response.data;
    }
  };
};

export { createCrudService };