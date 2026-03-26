// src/services/auditService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8080/audit'; // ✅ sans /api/

export const getAllAudit = () => axios.get(BASE_URL);