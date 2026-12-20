import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/health`;

const getHealthData = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const addHealthData = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

const updateHealthData = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

const deleteHealthData = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

const healthService = {
  getHealthData,
  addHealthData,
  updateHealthData,
  deleteHealthData,
};

export default healthService;
