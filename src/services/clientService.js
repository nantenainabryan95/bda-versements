// src/services/clientService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/clients'; // ✅ sans /api/

export const getAllClients  = ()           => axios.get(BASE_URL);
export const getClientById = (id)         => axios.get(`${BASE_URL}/${id}`);
export const createClient  = (data)       => axios.post(BASE_URL, data);
export const updateClient  = (id, data)   => axios.put(`${BASE_URL}/${id}`, data);
export const deleteClient  = (id)         => axios.delete(`${BASE_URL}/${id}`);