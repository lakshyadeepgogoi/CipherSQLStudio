import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add session ID to req
api.interceptors.request.use((config) => {
    let sessionId = sessionStorage.getItem('cipher_session_id');
    if (!sessionId) {
        sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
        sessionStorage.setItem('cipher_session_id', sessionId);
    }
    config.headers['x-session-id'] = sessionId;
    return config;
});


// ASSIGNMENTS API


export const fetchAssignments = async () => {
    const response = await api.get('/assignments');
    return response.data;
};

export const fetchAssignmentById = async (id) => {
    const response = await api.get(`/assignments/${id}`);
    return response.data;
};


// QUERY EXECUTION API


export const executeQuery = async (query, assignmentId) => {
    const response = await api.post('/query/execute', { query, assignmentId });
    return response.data;
};


// HINT API


export const fetchHint = async ({ question, tableSchemas, userQuery, errorMessage }) => {
    const response = await api.post('/hint', {
        question,
        tableSchemas,
        userQuery,
        errorMessage,
    });
    return response.data;
};

export default api;
