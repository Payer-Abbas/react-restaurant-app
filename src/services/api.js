import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://staging.fastor.ai/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, 
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);


export const authAPI = {
  
  register: async (phone, dialCode) => {
    const params = new URLSearchParams();
    params.append('phone', phone);
    params.append('dial_code', dialCode);

    const response = await api.post('/pwa/user/register', params);
    return response.data;
  },

  login: async (phone, otp, dialCode) => {
    const params = new URLSearchParams();
    params.append('phone', phone);
    params.append('otp', otp);
    params.append('dial_code', dialCode);

    const response = await api.post('/pwa/user/login', params);
    return response.data;
  },
};

export const restaurantAPI = {
  getRestaurants: async (cityId = 118) => {
    const response = await api.get('/m/restaurant', {
      params: { city_id: cityId },
    });
    return response.data;
  },
};

export default api;
