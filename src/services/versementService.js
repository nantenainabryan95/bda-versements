// src/services/versementService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/versements';

export const getAllVersements = () => {
  return axios.get(BASE_URL);
};

export const getVersementById = (id) => {
  return axios.get(`${BASE_URL}/${id}`);
};

export const createVersement = (data) => {
  return axios.post(BASE_URL, data);
};

export const updateVersement = (id, data) => {
  return axios.put(`${BASE_URL}/${id}`, data);
};

export const deleteVersement = (id) => {
  return axios.delete(`${BASE_URL}/${id}`);
};