import axios from 'axios'
import { getToken, clearToken } from './storage'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearToken()
      window.location.href = '/signin'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  signIn: (email: string, password: string) =>
    api.post('/auth/signin', { email, password }),
  signUp: (data: {
    name: string
    email: string
    password: string
    avatar?: File
  }) => {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)
    formData.append('password', data.password)
    if (data.avatar) {
      formData.append('avatar', data.avatar)
    }
    return api.post('/auth/signup', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  getProfile: () => api.get('/auth/profile'),
}

// Products API
export const productsApi = {
  getProducts: (params?: { search?: string; status?: string }) =>
    api.get('/products', { params }),
  getProduct: (id: string) => api.get(`/products/${id}`),
  createProduct: (data: FormData) =>
    api.post('/products', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateProduct: (id: string, data: FormData) =>
    api.put(`/products/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteProduct: (id: string) => api.delete(`/products/${id}`),
  updateProductStatus: (id: string, status: string) =>
    api.patch(`/products/${id}/status`, { status }),
}

// Dashboard API
export const dashboardApi = {
  getMetrics: () => api.get('/dashboard/metrics'),
  getViewsChart: () => api.get('/dashboard/views-chart'),
}
