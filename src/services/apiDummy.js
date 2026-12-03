import axios from 'axios';

// Dejamos solo la URL base del dominio para armar cada endpoint limpio desde la vista
export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});