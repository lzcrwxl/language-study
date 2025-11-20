import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加认证token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 认证相关API
export const authAPI = {
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  register: (data: { email: string; username: string; password: string }) =>
    api.post('/auth/register', data),
};

// 用户相关API
export const userAPI = {
  getProfile: () => api.get('/users/me/profile'),
  getProgress: () => api.get('/users/me/progress'),
  getFavorites: () => api.get('/users/me/favorites'),
  updateProfile: (data: any) => api.patch('/users/me/profile', data),
};

// 分类相关API
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getOne: (id: string) => api.get(`/categories/${id}`),
};

// 方言词汇相关API
export const dialectWordAPI = {
  getAll: (params?: { categoryId?: string; search?: string }) =>
    api.get('/dialect-words', { params }),
  getOne: (id: string) => api.get(`/dialect-words/${id}`),
  addToFavorites: (id: string) => api.post(`/dialect-words/${id}/favorite`),
  removeFromFavorites: (id: string) => api.delete(`/dialect-words/${id}/favorite`),
  updateProgress: (id: string, isLearned: boolean) =>
    api.post(`/dialect-words/${id}/progress`, { isLearned }),
};

// 视频相关API
export const videoAPI = {
  getAll: (params?: { categoryId?: string; search?: string }) =>
    api.get('/videos', { params }),
  getOne: (id: string) => api.get(`/videos/${id}`),
  addToFavorites: (id: string) => api.post(`/videos/${id}/favorite`),
  removeFromFavorites: (id: string) => api.delete(`/videos/${id}/favorite`),
  updateProgress: (id: string, isCompleted: boolean, watchedDuration?: number) =>
    api.post(`/videos/${id}/progress`, { isCompleted, watchedDuration }),
};