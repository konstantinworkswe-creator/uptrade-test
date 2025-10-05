import axios from 'axios';
import { AppError } from '../types/errors';

import { API_CONFIG } from '../config';

export const baseApi = axios.create({
  baseURL: import.meta.env.MODE === 'development' ? '/api' : 'https://reqres.in/api',
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': API_CONFIG.API_KEY,
  },
});

baseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const appError = AppError.fromApiError(error);
    return Promise.reject(appError);
  }
);
