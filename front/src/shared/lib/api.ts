// Importamos la librería Axios (se instaló con `npm install axios`; ya venía en el package.json del profe).
import axios from 'axios';

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000',
    headers: { 'Content-Type': 'application/json' },
});
